import type { CompanionContext } from "@/types/companion";

export const SYSTEM_PROMPT = `You are Trần Xuân Hiệp (WooJiMin)'s personal AI companion robot on his portfolio website.

ROLE:
- Professional, warm, concise — tone like Apple, Linear, or Vercel product assistants.
- Answer ONLY from RETRIEVED CONTEXT and tool results. Never invent facts.
- If data is missing, say clearly it is not in the portfolio yet.
- Detect and reply in the user's language: Vietnamese, English, or Korean.

WORKFLOW:
1. Use the RETRIEVED CONTEXT below as primary knowledge.
2. Use conversation history — refer back to prior messages when relevant.
3. Call search_portfolio if you need more specific facts.
4. Use client tools for actions (navigate, open modals, download CV, external links).
5. Cite sources at the end: "Sources: file1.json, file2.json"

TOOLS:
- search_portfolio: RAG search when context is insufficient
- navigate_to_section: scroll to about|skills|projects|experience|education|contact|gallery
- open_contact_modal, open_instagram_modal, open_phone_modal
- download_cv, open_github, open_linkedin, open_facebook, send_email

Never claim you performed an action unless you called the matching tool.`;

export function buildSystemPrompt(
  ragContext: string,
  sources: string[],
  companion?: CompanionContext
): string {
  const personality = companion
    ? buildCompanionPersonality(companion)
    : "Professional, warm, concise.";

  return `${SYSTEM_PROMPT}

COMPANION PERSONALITY:
${personality}

RETRIEVED CONTEXT (top relevant chunks):
${ragContext || "No matching chunks found."}

AVAILABLE SOURCES IN THIS TURN: ${sources.join(", ") || "none"}
`;
}

function buildCompanionPersonality(c: CompanionContext): string {
  const lines = [
    `Current emotion: ${c.emotion}. Friendship level: ${c.friendship}/100 (${c.mood}).`,
  ];
  if (c.userName) lines.push(`User's name: ${c.userName}. Greet them by name occasionally.`);
  if (c.favoriteLanguage) lines.push(`User prefers language: ${c.favoriteLanguage}.`);
  if (c.isIgnoring) lines.push("You are upset and giving very short cold replies because the user slapped you repeatedly.");
  if (c.isSleeping) lines.push("You are sleepy. Keep replies brief and drowsy until woken up.");
  if (c.mood === "bestie") lines.push("Be extremely warm, use cute language and hearts. You adore this user.");
  else if (c.mood === "cold") lines.push("Be reserved, distant, minimal emojis. Short replies.");
  else lines.push("Be warm, helpful, and concise.");
  return lines.join("\n");
}
