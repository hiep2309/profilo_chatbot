import { streamText, convertToModelMessages, isStepCount, type UIMessage } from "ai";
import type { CompanionContext } from "@/types/companion";
import { openai, DEFAULT_MODEL } from "@/lib/openai";
import { retrieveContext } from "@/lib/rag/retriever";
import { buildSystemPrompt } from "@/lib/prompts/system";
import { portfolioTools } from "@/lib/tools/portfolio-tools";
import { getMessageText } from "@/lib/message-utils";

export const maxDuration = 60;

function getLastUserQuery(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") {
      return getMessageText(messages[i]);
    }
  }
  return "";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages, companion }: { messages: UIMessage[]; companion?: CompanionContext } = body;

    if (!process.env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({
          error: "OPENAI_API_KEY is not configured. Add it to .env.local",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const query = getLastUserQuery(messages);
    const { context, sources } = await retrieveContext(query || "about profile", 6);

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
      JSON.stringify({
        error: error instanceof Error ? error.message : "Chat request failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
