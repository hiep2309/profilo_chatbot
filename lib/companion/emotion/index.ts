/**
 * Reusable Emotion Engine
 * Catalog → face / eyes / glow / animation / speech bubble / core color
 */

export type {
  EyeShape,
  MouthShape,
  FloatAnimationKey,
  SpeechBubbleTone,
  EmotionFace,
  EmotionEyes,
  EmotionGlow,
  EmotionAnimation,
  EmotionSpeechBubble,
  EmotionDefinition,
  EmotionVisuals,
} from "./types";

export { EMOTION_CATALOG, CORE_EMOTIONS } from "./catalog";

export {
  EmotionEngine,
  getEmotion,
  getEmotionVisuals,
  pickReaction,
  getRobotFloatKey,
} from "./engine";
