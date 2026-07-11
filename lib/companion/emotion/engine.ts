import type { EmotionType } from "@/types/companion";
import { EMOTION_CATALOG, CORE_EMOTIONS } from "./catalog";
import type {
  EmotionDefinition,
  EmotionVisuals,
  EmotionGlow,
  EmotionSpeechBubble,
  FloatAnimationKey,
} from "./types";

/**
 * Emotion Engine — single API for all emotion-driven UI.
 * Face, eyes, glow, animation, speech bubble, and core color
 * resolve from one catalog. No duplicated maps in components.
 */
export class EmotionEngine {
  static get(emotion: EmotionType | string | null | undefined): EmotionDefinition {
    if (emotion && emotion in EMOTION_CATALOG) {
      return EMOTION_CATALOG[emotion as EmotionType];
    }
    return EMOTION_CATALOG.idle;
  }

  static visuals(emotion: EmotionType | string | null | undefined): EmotionVisuals {
    const e = EmotionEngine.get(emotion);
    return {
      eyeShape: e.face.eyeShape,
      mouthShape: e.face.mouthShape,
      eyebrowTilt: e.face.eyebrowTilt,
      glowColor: e.glow.color,
      blush: e.face.blush,
      tear: e.face.tear,
      sweat: e.face.sweat,
      bodyTilt: e.face.bodyTilt,
      antennaPulse: e.animation.antennaPulse,
      crossArms: e.face.crossArms,
      showZzz: e.face.showZzz,
      coreColor: e.coreColor,
      floatKey: e.animation.floatKey,
      glow: e.glow,
      speechBubble: e.speechBubble,
      eyes: e.eyes,
      animation: e.animation,
    };
  }

  static coreColor(emotion: EmotionType | string | null | undefined): string {
    return EmotionEngine.get(emotion).coreColor;
  }

  static glow(emotion: EmotionType | string | null | undefined): EmotionGlow {
    return EmotionEngine.get(emotion).glow;
  }

  static speechBubble(
    emotion: EmotionType | string | null | undefined
  ): EmotionSpeechBubble {
    return EmotionEngine.get(emotion).speechBubble;
  }

  static floatKey(
    emotion: EmotionType | string | null | undefined
  ): FloatAnimationKey {
    return EmotionEngine.get(emotion).animation.floatKey;
  }

  static label(emotion: EmotionType | string | null | undefined): string {
    return EmotionEngine.get(emotion).label;
  }

  static pickPhrase(emotion: EmotionType | string | null | undefined): string {
    const phrases = EmotionEngine.get(emotion).speechBubble.phrases;
    return phrases[Math.floor(Math.random() * phrases.length)] ?? "";
  }

  static pickReaction(reactions: string[]): string {
    if (reactions.length === 0) return "";
    return reactions[Math.floor(Math.random() * reactions.length)]!;
  }

  static listCore(): EmotionType[] {
    return [...CORE_EMOTIONS];
  }

  static listAll(): EmotionType[] {
    return Object.keys(EMOTION_CATALOG) as EmotionType[];
  }

  /** Map chat status → emotion without scattering conditionals */
  static fromChatStatus(status: {
    isThinking?: boolean;
    isStreaming?: boolean;
    hasMessages?: boolean;
  }): EmotionType {
    if (status.isStreaming) return "typing";
    if (status.isThinking) return "thinking";
    if (status.hasMessages) return "happy";
    return "idle";
  }
}

/** Convenience aliases — prefer EmotionEngine.* in new code */
export function getEmotion(emotion: EmotionType | string | null | undefined) {
  return EmotionEngine.get(emotion);
}

export function getEmotionVisuals(
  emotion: EmotionType | string | null | undefined
): EmotionVisuals {
  return EmotionEngine.visuals(emotion);
}

export function pickReaction(reactions: string[]): string {
  return EmotionEngine.pickReaction(reactions);
}

export function getRobotFloatKey(
  emotion: EmotionType | string | null | undefined
): FloatAnimationKey {
  return EmotionEngine.floatKey(emotion);
}
