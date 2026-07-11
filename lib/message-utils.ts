import type { UIMessage } from "ai";

export function getMessageText(message: UIMessage): string {
  return message.parts
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join("");
}

export function extractSources(text: string): { body: string; sources: string[] } {
  const sourcesMatch = text.match(/Sources:\s*(.+)$/im);
  if (!sourcesMatch) return { body: text, sources: [] };

  const sources = sourcesMatch[1]
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const body = text.replace(/Sources:\s*.+$/im, "").trim();
  return { body, sources };
}
