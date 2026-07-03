import type { UIMessage } from "ai";
import { getMessageText } from "@/lib/message-utils";
import type { ConversationSession } from "@/types/chat";

export function titleFromMessages(messages: UIMessage[]): string {
  const firstUser = messages.find((m) => m.role === "user");
  if (!firstUser) return "New conversation";
  const text = getMessageText(firstUser).trim();
  if (!text) return "New conversation";
  return text.length > 42 ? `${text.slice(0, 42)}…` : text;
}

export function createSession(messages: UIMessage[]): ConversationSession {
  return {
    id: `session-${Date.now()}`,
    title: titleFromMessages(messages),
    updatedAt: Date.now(),
    messages,
  };
}

export function formatSessionDate(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  const sameDay =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (sameDay) return "Today";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear()
  ) {
    return "Yesterday";
  }
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function groupSessionsByDate(
  sessions: ConversationSession[]
): { label: string; items: ConversationSession[] }[] {
  const sorted = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);
  const map = new Map<string, ConversationSession[]>();
  for (const s of sorted) {
    const label = formatSessionDate(s.updatedAt);
    if (!map.has(label)) map.set(label, []);
    map.get(label)!.push(s);
  }
  return Array.from(map.entries()).map(([label, items]) => ({ label, items }));
}
