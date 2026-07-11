import { streamText, convertToModelMessages, isStepCount, type UIMessage } from "ai";
import type { CompanionContext } from "@/types/companion";
import { openai, DEFAULT_MODEL } from "@/lib/openai";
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = validateChatRequest(body);

    if (!validated.ok) {
      return new Response(JSON.stringify({ error: validated.error }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { messages: rawMessages, companion } = validated.data as {
      messages: UIMessage[];
      companion?: CompanionContext;
    };

    if (!process.env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({
          error: "OPENAI_API_KEY is not configured. Add it to .env.local",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const messages = trimMessages(rawMessages);
    const query = getLastUserQuery(messages);
    const skipRag = !query || GREETING_PATTERN.test(query.trim());

    const { context, sources } = skipRag
      ? { context: "", sources: [] as string[] }
      : await retrieveContext(query, 6);

    const result = streamText({
      model: openai(DEFAULT_MODEL),
      system: buildSystemPrompt(context, sources, companion),
      messages: await convertToModelMessages(messages, { tools: portfolioTools }),
      tools: portfolioTools,
      temperature: 0.2,
      maxOutputTokens: 1400,
      stopWhen: isStepCount(4),
    });

    return result.toUIMessageStreamResponse({
      messageMetadata: () => ({
        sources,
        retrievedAt: Date.now(),
      }),
    });
  } catch (error) {
    console.error("[chat/rag]", error);
    return new Response(
      JSON.stringify({ error: "Chat request failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
