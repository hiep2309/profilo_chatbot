import { EMOTION_CATALOG } from "@/lib/companion/emotion";
import type { EmotionType } from "@/types/companion";

/** Companion design tokens — inspired by premium dark AI UI, not pixel-copy */
export const companionTokens = {
  bg: "#0a0e1a",
  surface: "#111827",
  surfaceElevated: "#1a2236",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(59,130,246,0.25)",
  primary: "#3b82f6",
  primaryGlow: "rgba(59,130,246,0.35)",
  accent: "#60a5fa",
  heart: "#ec4899",
  text: "#f1f5f9",
  textMuted: "#94a3b8",
  success: "#22c55e",
  radius: "1.25rem",
  radiusLg: "1.5rem",
} as const;

/** Labels derived from Emotion Engine — no duplicated map */
export const emotionLabels: Record<EmotionType, string> = Object.fromEntries(
  Object.values(EMOTION_CATALOG).map((e) => [e.id, e.label])
) as Record<EmotionType, string>;
