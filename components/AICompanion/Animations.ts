import type { Transition, Variants } from "framer-motion";

/** Apple-like springs: slightly overdamped, no rubber-band wobble */
export const springApple: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const springAppleSnappy: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 36,
  mass: 0.75,
};

export const springAppleSoft: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 1,
};

export const springAppleBounce: Transition = {
  type: "spring",
  stiffness: 480,
  damping: 22,
  mass: 0.7,
};

/** Legacy aliases */
export const springSnappy = springAppleSnappy;
export const springSoft = springAppleSoft;
export const springBouncy = springAppleBounce;

/** Continuous idle float — soft bouncy drift like Douyin mascot */
export const robotFloatY: Variants = {
  idle: {
    y: [0, -12, -5, -14, 0],
    transition: {
      duration: 3.6,
      repeat: Infinity,
      ease: [0.45, 0, 0.55, 1],
      times: [0, 0.25, 0.5, 0.75, 1],
    },
  },
  excited: {
    y: [0, -16, -6, -18, 0],
    x: [0, 3, -3, 2, 0],
    transition: { duration: 0.55, repeat: 4, ease: "easeInOut" },
  },
  sleepy: {
    y: [0, -4, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
  thinking: {
    y: [0, -6, -2, -8, 0],
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
};

/** Subtle squish breathing — bun-like bounce */
export const robotBreathe: Variants = {
  idle: {
    scaleX: [1, 1.02, 0.99, 1.03, 1],
    scaleY: [1, 0.98, 1.03, 0.97, 1],
    transition: {
      duration: 3.2,
      repeat: Infinity,
      ease: [0.42, 0, 0.58, 1],
      times: [0, 0.3, 0.55, 0.8, 1],
    },
  },
};

/** Hover lift + micro tilt */
export const robotHover: Variants = {
  rest: {
    scale: 1,
    y: 0,
    rotate: 0,
    transition: springAppleSoft,
  },
  hover: {
    scale: 1.045,
    y: -4,
    rotate: -2,
    transition: springApple,
  },
  tap: {
    scale: 0.94,
    y: 2,
    rotate: 1,
    transition: springAppleSnappy,
  },
};

/** Dock card entrance */
export const dockEntrance: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springAppleSoft,
  },
};

/** Glow halo pulse behind robot */
export const glowPulse: Variants = {
  idle: {
    opacity: [0.35, 0.65, 0.4],
    scale: [1, 1.12, 1],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

/** Platform shadow under robot */
export const platformPulse: Variants = {
  idle: {
    scaleX: [1, 1.15, 1],
    opacity: [0.35, 0.22, 0.35],
    transition: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
  },
};

/** Eye blink — fast close, spring open */
export const blinkTransition: Transition = {
  type: "spring",
  stiffness: 800,
  damping: 40,
  mass: 0.3,
};

/** Emotion body tilt */
export const emotionBodySpring = springAppleSoft;

export const menuItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.035, ...springAppleSnappy },
  }),
  exit: { opacity: 0, scale: 0.5, transition: { duration: 0.12 } },
};

export const voiceBubbleVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.88 },
  visible: { opacity: 1, y: 0, scale: 1, transition: springAppleSoft },
  exit: { opacity: 0, y: -6, scale: 0.92, transition: { duration: 0.18 } },
};

export const chatWindowVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.93 },
  visible: { opacity: 1, y: 0, scale: 1, transition: springAppleSoft },
  exit: { opacity: 0, y: 28, scale: 0.96, transition: { duration: 0.22 } },
};

/** @deprecated use robotFloatY */
export const floatVariants = robotFloatY;
/** @deprecated use robotBreathe */
export const breatheVariants = robotBreathe;

export const INTERACTIONS_CONFIG = [
  {
    id: "pet" as const,
    emoji: "❤️",
    label: "Pet Head",
    labelVi: "Xoa đầu",
    friendshipDelta: 2,
    emotion: "love" as const,
    durationMs: 2200,
    reactions: ["I like that 😊", "Hihi~", "You're kind.", "So warm..."],
    sound: "giggle" as const,
  },
  {
    id: "tickle" as const,
    emoji: "😂",
    label: "Tickle",
    labelVi: "Cù lách",
    friendshipDelta: 1,
    emotion: "excited" as const,
    durationMs: 2500,
    reactions: ["Hahaha!", "Stop!! 😂", "Hehe~", "Too much!"],
    sound: "giggle" as const,
  },
  {
    id: "high_five" as const,
    emoji: "👋",
    label: "High Five",
    labelVi: "Đập tay",
    friendshipDelta: 2,
    emotion: "excited" as const,
    durationMs: 1800,
    reactions: ["Nice!", "Let's go!", "High five! ✋"],
    sound: "boing" as const,
  },
  {
    id: "shake_hand" as const,
    emoji: "🤝",
    label: "Shake Hand",
    labelVi: "Bắt tay",
    friendshipDelta: 2,
    emotion: "happy" as const,
    durationMs: 2000,
    reactions: ["Nice to meet you.", "Pleasure!", "Firm handshake!"],
    sound: "click" as const,
  },
  {
    id: "feed_cookie" as const,
    emoji: "🍪",
    label: "Feed Cookie",
    labelVi: "Cho bánh",
    friendshipDelta: 3,
    emotion: "love" as const,
    durationMs: 2400,
    reactions: ["Yummy!", "Delicious~", "More cookies please!"],
    sound: "slurp" as const,
  },
  {
    id: "give_coffee" as const,
    emoji: "☕",
    label: "Give Coffee",
    labelVi: "Cho cà phê",
    friendshipDelta: 3,
    emotion: "excited" as const,
    durationMs: 2200,
    reactions: ["I'm fully charged!", "Ahh~ perfect!", "Caffeine boost! ⚡"],
    sound: "slurp" as const,
  },
  {
    id: "sleep" as const,
    emoji: "😴",
    label: "Put to Sleep",
    labelVi: "Ru ngủ",
    friendshipDelta: 1,
    emotion: "sleepy" as const,
    durationMs: 3000,
    reactions: ["Zzz...", "Good night~", "So sleepy..."],
    sound: "snore" as const,
    disabledWhen: "asleep" as const,
  },
  {
    id: "wake_up" as const,
    emoji: "⚡",
    label: "Wake Up",
    labelVi: "Đánh thức",
    friendshipDelta: 0,
    emotion: "surprised" as const,
    durationMs: 1800,
    reactions: ["Good morning!", "I'm awake!", "Yawn~ hi!"],
    sound: "chime" as const,
    disabledWhen: "awake" as const,
  },
  {
    id: "slap" as const,
    emoji: "😠",
    label: "Slap",
    labelVi: "Tát",
    friendshipDelta: -10,
    emotion: "angry" as const,
    durationMs: 2800,
    reactions: ["Hey!", "That hurts!", "Be nice...", "Why would you do that?!"],
    sound: "bonk" as const,
  },
  {
    id: "freeze" as const,
    emoji: "❄️",
    label: "Freeze",
    labelVi: "Đóng băng",
    friendshipDelta: 0,
    emotion: "frozen" as const,
    durationMs: 2500,
    reactions: ["B-b-brrr!", "So cold!", "Ice cold..."],
    sound: "chime" as const,
    disabledWhen: "frozen" as const,
  },
  {
    id: "warm_hug" as const,
    emoji: "🔥",
    label: "Warm Hug",
    labelVi: "Ôm ấm",
    friendshipDelta: 4,
    emotion: "love" as const,
    durationMs: 2600,
    reactions: ["So warm...", "Thank you 💙", "Best hug ever!"],
    sound: "sparkle" as const,
    disabledWhen: "frozen" as const,
  },
  {
    id: "give_gift" as const,
    emoji: "🎁",
    label: "Give Gift",
    labelVi: "Tặng quà",
    friendshipDelta: 5,
    emotion: "surprised" as const,
    durationMs: 2800,
    reactions: ["For me?!", "Wow! Thank you!", "You're the best! 🎁"],
    sound: "sparkle" as const,
  },
] as const;

export function getRobotFloatKey(
  emotion: string
): "idle" | "excited" | "sleepy" | "thinking" {
  if (emotion === "excited") return "excited";
  if (emotion === "sleepy") return "sleepy";
  if (emotion === "thinking") return "thinking";
  return "idle";
}
