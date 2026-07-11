import type { EmotionType } from "@/types/companion";

export type EyeShape =
  | "round"
  | "happy"
  | "angry"
  | "sad"
  | "wide"
  | "heart"
  | "star"
  | "closed"
  | "shy"
  | "focus";

export type MouthShape =
  | "smile"
  | "grin"
  | "flat"
  | "frown"
  | "open"
  | "o"
  | "pout"
  | "sleep"
  | "smirk";

export type FloatAnimationKey = "idle" | "excited" | "sleepy" | "thinking" | "typing";

export type SpeechBubbleTone = "neutral" | "warm" | "playful" | "cool" | "alert" | "soft";

/** Face geometry driven by emotion */
export interface EmotionFace {
  eyeShape: EyeShape;
  mouthShape: MouthShape;
  eyebrowTilt: number;
  blush: boolean;
  tear: boolean;
  sweat: boolean;
  crossArms: boolean;
  bodyTilt: number;
  showZzz: boolean;
}

/** Eye-specific motion / accent */
export interface EmotionEyes {
  shape: EyeShape;
  scale: number;
  sparkle: boolean;
  lookSpeed: number;
}

/** Ambient glow behind the robot */
export interface EmotionGlow {
  color: string;
  opacity: number;
  blurPx: number;
  pulseScale: number;
  pulseDuration: number;
}

/** Body / float animation profile */
export interface EmotionAnimation {
  floatKey: FloatAnimationKey;
  breatheScale: number;
  bounce: boolean;
  antennaPulse: boolean;
  shake: boolean;
}

/** Speech bubble styling + default lines */
export interface EmotionSpeechBubble {
  tone: SpeechBubbleTone;
  borderColor: string;
  background: string;
  textColor: string;
  shadowColor: string;
  phrases: string[];
}

/**
 * Complete emotion definition — single source of truth.
 * Robot face, eyes, glow, animation, speech bubble, and core color
 * all resolve from this object. No duplicated per-component maps.
 */
export interface EmotionDefinition {
  id: EmotionType;
  label: string;
  coreColor: string;
  face: EmotionFace;
  eyes: EmotionEyes;
  glow: EmotionGlow;
  animation: EmotionAnimation;
  speechBubble: EmotionSpeechBubble;
}

/** Backward-compatible flat visuals used by RobotFace */
export interface EmotionVisuals {
  eyeShape: EyeShape;
  mouthShape: MouthShape;
  eyebrowTilt: number;
  glowColor: string;
  blush: boolean;
  tear: boolean;
  sweat: boolean;
  bodyTilt: number;
  antennaPulse: boolean;
  crossArms: boolean;
  showZzz: boolean;
  coreColor: string;
  floatKey: FloatAnimationKey;
  glow: EmotionGlow;
  speechBubble: EmotionSpeechBubble;
  eyes: EmotionEyes;
  animation: EmotionAnimation;
}
