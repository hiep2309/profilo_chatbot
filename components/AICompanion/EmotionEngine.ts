/**
 * @deprecated Import from `@/lib/companion/emotion` instead.
 * Kept as a thin re-export so existing imports keep working.
 */
export {
  EmotionEngine,
  getEmotion,
  getEmotionVisuals,
  pickReaction,
  getRobotFloatKey,
  EMOTION_CATALOG,
  CORE_EMOTIONS,
} from "@/lib/companion/emotion";

export type {
  EmotionVisuals,
  EmotionDefinition,
  EmotionGlow,
  EmotionSpeechBubble,
  EyeShape,
  MouthShape,
} from "@/lib/companion/emotion";
