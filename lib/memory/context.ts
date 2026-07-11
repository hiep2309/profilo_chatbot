import type { UIMessage } from "ai";
import { getMessageText } from "@/lib/message-utils";
import type {
  ConversationContextMemory,
  PreferredLanguage,
} from "./types";

const MAX_TOPICS = 8;
const PREVIEW_LEN = 120;

function preview(text: string): string {
  const t = text.trim().replace(/\s+/g, " ");
  if (!t) return "";
  return t.length > PREVIEW_LEN ? `${t.slice(0, PREVIEW_LEN)}…` : t;
}

function topicFromText(text: string): string | null {
  const t = text.trim().replace(/\s+/g, " ");
  if (t.length < 3) return null;
  return t.length > 48 ? `${t.slice(0, 48)}…` : t;
}

/**
 * Build a lightweight conversation context from messages.
 * Full transcripts stay in the conversation store; this is for the model + sync metadata.
 */
export function buildConversationContext(
  messages: UIMessage[],
  activeSessionId: string | null,
  previous?: ConversationContextMemory
): ConversationContextMemory {
  const userMessages = messages.filter((m) => m.role === "user");
  const assistantMessages = messages.filter((m) => m.role === "assistant");

  const lastUser = userMessages[userMessages.length - 1];
  const lastAssistant = assistantMessages[assistantMessages.length - 1];

  const lastUserMessage = lastUser ? preview(getMessageText(lastUser)) : null;
  const lastAssistantMessage = lastAssistant
    ? preview(getMessageText(lastAssistant))
    : null;

  const topics = [...(previous?.recentTopics ?? [])];
  if (lastUser) {
    const topic = topicFromText(getMessageText(lastUser));
    if (topic && topics[0] !== topic) {
      topics.unshift(topic);
    }
  }

  const recentTopics = topics.slice(0, MAX_TOPICS);

  const summaryParts: string[] = [];
  if (recentTopics.length) {
    summaryParts.push(`Recent topics: ${recentTopics.slice(0, 3).join(" · ")}`);
  }
  if (lastUserMessage) {
    summaryParts.push(`Last user: ${lastUserMessage}`);
  }
  if (lastAssistantMessage) {
    summaryParts.push(`Last assistant: ${lastAssistantMessage}`);
  }

  return {
    summary: summaryParts.length ? summaryParts.join(" | ") : null,
    recentTopics,
    activeSessionId,
    lastUserMessage,
    lastAssistantMessage,
    messageCount: messages.length,
  };
}

export function detectPreferredLanguage(
  text: string
): PreferredLanguage | null {
  if (
    /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(
      text
    )
  ) {
    return "vi";
  }
  if (/[가-힣]/.test(text)) return "ko";
  if (/[a-z]/i.test(text)) return "en";
  return null;
}

export function extractUserName(text: string): string | null {
  const patterns = [
    /(?:my name is|i'm|i am|mình là|tôi là|저는|제 이름은)\s+([A-Za-zÀ-ỹ가-힣][\wÀ-ỹ가-힣\s]{0,20})/i,
    /(?:call me|gọi tôi là)\s+([A-Za-zÀ-ỹ가-힣][\wÀ-ỹ가-힣\s]{0,20})/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m?.[1]) {
      const name = m[1].trim().split(/\s+/)[0];
      if (name.length >= 2) return name;
    }
  }
  return null;
}
