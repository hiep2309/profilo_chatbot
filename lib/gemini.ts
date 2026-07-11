import { createGoogleGenerativeAI } from "@ai-sdk/google";
import type { LanguageModel } from "ai";

/** Prefer GEMINI_API_KEY; fall back to Google AI SDK env names. Never hardcode. */
export function getGeminiApiKey(): string | undefined {
  const key =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim();
  return key || undefined;
}

export function isGeminiConfigured(): boolean {
  return Boolean(getGeminiApiKey());
}

/** Fast default; override with GEMINI_MODEL in .env.local */
export const DEFAULT_GEMINI_MODEL =
  process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

/** Total request timeout for Gemini calls (ms) */
export const GEMINI_TIMEOUT_MS = Number(
  process.env.GEMINI_TIMEOUT_MS ?? 45_000
);

const RATE_LIMIT_WINDOW_MS = Number(
  process.env.GEMINI_RATE_LIMIT_WINDOW_MS ?? 60_000
);
const RATE_LIMIT_MAX = Number(process.env.GEMINI_RATE_LIMIT_MAX ?? 20);

type RateBucket = number[];

const rateBuckets = new Map<string, RateBucket>();

export type RateLimitResult =
  | { ok: true }
  | { ok: false; retryAfterSec: number };

/** Simple in-memory sliding-window rate limit (per key, e.g. IP). */
export function checkGeminiRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const recent = (rateBuckets.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    rateBuckets.set(key, recent);
    return { ok: false, retryAfterSec };
  }

  recent.push(now);
  rateBuckets.set(key, recent);
  return { ok: true };
}

export function getClientRateLimitKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Lazy provider so the key is read from env at call time
 * (avoids capturing undefined at module load before .env.local is ready).
 */
export function gemini(modelId: string = DEFAULT_GEMINI_MODEL): LanguageModel {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Add it to .env.local"
    );
  }

  const provider = createGoogleGenerativeAI({ apiKey });
  return provider(modelId);
}
