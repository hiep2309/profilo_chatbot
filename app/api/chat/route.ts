import {
  streamText,
  convertToModelMessages,
  isStepCount,
  APICallError,
  type UIMessage,
} from "ai";
import type { CompanionContext } from "@/types/companion";
import {
  gemini,
  DEFAULT_GEMINI_MODEL,
  GEMINI_TIMEOUT_MS,
  isGeminiConfigured,
  checkGeminiRateLimit,
  getClientRateLimitKey,
} from "@/lib/gemini";
import { retrieveContext } from "@/lib/rag/retriever";
import { buildSystemPrompt } from "@/lib/prompts/system";
import { portfolioTools } from "@/lib/tools/portfolio-tools";
import { getMessageText } from "@/lib/message-utils";
import { validateChatRequest, CHAT_MESSAGE_LIMIT } from "@/lib/api/chat-schema";

export const maxDuration = 60;

const GREETING_PATTERN = /^(hi|hello|hey|xin chào|chào|안녕)[\s!.?]*$/i;

function getLastUserQuery(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") {
      return getMessageText(messages[i]);
    }
  }
  return "";
}

function trimMessages(messages: UIMessage[]): UIMessage[] {
  if (messages.length <= CHAT_MESSAGE_LIMIT) return messages;
  const system = messages.filter((m) => m.role === "system");
  const rest = messages.filter((m) => m.role !== "system");
  const trimmed = rest.slice(-CHAT_MESSAGE_LIMIT);
  return [...system, ...trimmed];
}

function jsonError(
  error: string,
  status: number,
  extraHeaders?: HeadersInit
): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
  });
}

function isTimeoutError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  if (error.name === "AbortError" || error.name === "TimeoutError") return true;
  const msg = error.message.toLowerCase();
  return (
    msg.includes("timeout") ||
    msg.includes("timed out") ||
    msg.includes("aborted")
  );
}

function mapChatError(error: unknown): Response {
  if (APICallError.isInstance(error)) {
    const status = error.statusCode ?? 502;

    if (status === 429) {
      return jsonError(
        "Gemini rate limit exceeded. Please try again shortly.",
        429,
        { "Retry-After": "60" }
      );
    }

    if (status === 401 || status === 403) {
      return jsonError(
        "Invalid or unauthorized Gemini API key. Check GEMINI_API_KEY in .env.local",
        401
      );
    }

    if (status === 400) {
      return jsonError(error.message || "Invalid request to Gemini", 400);
    }

    return jsonError(
      error.message || "Gemini API request failed",
      status >= 400 && status < 600 ? status : 502
    );
  }

  if (isTimeoutError(error)) {
    return jsonError("Chat request timed out. Please try again.", 504);
  }

  console.error("[chat/gemini]", error);
  return jsonError("Chat request failed", 500);
}

export async function POST(req: Request) {
  try {
    if (!isGeminiConfigured()) {
      return jsonError(
        "GEMINI_API_KEY is not configured. Add it to .env.local",
        500
      );
    }

    const rate = checkGeminiRateLimit(getClientRateLimitKey(req));
    if (!rate.ok) {
      return jsonError(
        "Too many requests. Please wait a moment and try again.",
        429,
        { "Retry-After": String(rate.retryAfterSec) }
      );
    }

    const body = await req.json();
    const validated = validateChatRequest(body);

    if (!validated.ok) {
      return jsonError(validated.error, 400);
    }

    const { messages: rawMessages, companion } = validated.data as {
      messages: UIMessage[];
      companion?: CompanionContext;
    };

    const messages = trimMessages(rawMessages);
    const query = getLastUserQuery(messages);
    const skipRag = !query || GREETING_PATTERN.test(query.trim());

    const { context, sources } = skipRag
      ? { context: "", sources: [] as string[] }
      : await retrieveContext(query, 6);

    const result = streamText({
      model: gemini(DEFAULT_GEMINI_MODEL),
      system: buildSystemPrompt(context, sources, companion),
      messages: await convertToModelMessages(messages, {
        tools: portfolioTools,
      }),
      tools: portfolioTools,
      temperature: 0.2,
      maxOutputTokens: 1400,
      stopWhen: isStepCount(4),
      abortSignal: req.signal,
      timeout: { totalMs: GEMINI_TIMEOUT_MS },
      maxRetries: 1,
    });

    return result.toUIMessageStreamResponse({
      messageMetadata: () => ({
        sources,
        retrievedAt: Date.now(),
      }),
      onError: (error) => {
        if (isTimeoutError(error)) {
          return "Chat request timed out. Please try again.";
        }
        if (APICallError.isInstance(error) && error.statusCode === 429) {
          return "Gemini rate limit exceeded. Please try again shortly.";
        }
        if (APICallError.isInstance(error)) {
          return error.message || "Gemini API request failed";
        }
        console.error("[chat/gemini/stream]", error);
        return "Chat request failed";
      },
    });
  } catch (error) {
    return mapChatError(error);
  }
}
