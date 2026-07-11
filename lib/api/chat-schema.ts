import { z } from "zod";

const MAX_MESSAGES = 40;
const MAX_MESSAGE_CHARS = 4000;
const MAX_BODY_BYTES = 512_000;

const companionSchema = z
  .object({
    friendship: z.number().min(0).max(100).optional(),
    mood: z.string().max(32).optional(),
    emotion: z.string().max(32).optional(),
    userName: z.string().max(64).nullable().optional(),
    favoriteLanguage: z.string().max(8).nullable().optional(),
    preferredLanguage: z.string().max(8).nullable().optional(),
    currentPage: z.string().max(32).optional(),
    conversationSummary: z.string().max(800).nullable().optional(),
    recentTopics: z.array(z.string().max(64)).max(12).optional(),
    lastUserMessage: z.string().max(200).nullable().optional(),
    messageCount: z.number().min(0).max(500).optional(),
    isIgnoring: z.boolean().optional(),
    isSleeping: z.boolean().optional(),
  })
  .optional();

const messageSchema = z.object({
  id: z.string().optional(),
  role: z.enum(["user", "assistant", "system"]),
  parts: z.array(z.unknown()).min(1).max(32),
});

export const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(MAX_MESSAGES),
  companion: companionSchema,
});

export function validateChatRequest(body: unknown):
  | { ok: true; data: z.infer<typeof chatRequestSchema> }
  | { ok: false; error: string } {
  if (body === null || typeof body !== "object") {
    return { ok: false, error: "Invalid request body" };
  }

  const serialized = JSON.stringify(body);
  if (serialized.length > MAX_BODY_BYTES) {
    return { ok: false, error: "Request body too large" };
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, error: "Invalid messages format" };
  }

  let totalChars = 0;
  for (const msg of parsed.data.messages) {
    const text = JSON.stringify(msg.parts);
    totalChars += text.length;
    if (totalChars > MAX_MESSAGE_CHARS * MAX_MESSAGES) {
      return { ok: false, error: "Message content too large" };
    }
  }

  return { ok: true, data: parsed.data };
}

export const CHAT_MESSAGE_LIMIT = MAX_MESSAGES;
