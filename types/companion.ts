export type EmotionType =
  | "idle"
  | "thinking"
  | "typing"
  | "happy"
  | "excited"
  | "love"
  | "confused"
  | "angry"
  | "sleepy"
  | "proud"
  | "embarrassed"
  | "curious"
  | "sad"
  | "surprised"
  | "shy"
  | "frozen";

export type InteractionId =
  | "pet"
  | "tickle"
  | "high_five"
  | "shake_hand"
  | "feed_cookie"
  | "give_coffee"
  | "sleep"
  | "wake_up"
  | "slap"
  | "freeze"
  | "warm_hug"
  | "give_gift";

export type FriendshipMood = "cold" | "neutral" | "friendly" | "bestie";

export type SoundId =
  | "pop"
  | "click"
  | "giggle"
  | "laugh"
  | "boing"
  | "clap"
  | "handshake"
  | "sparkle"
  | "gift"
  | "bonk"
  | "snore"
  | "yawn"
  | "slurp"
  | "munch"
  | "sip"
  | "chime"
  | "purr"
  | "freeze"
  | "warm"
  | "wake";

export interface InteractionDef {
  id: InteractionId;
  emoji: string;
  label: string;
  labelVi: string;
  friendshipDelta: number;
  emotion: EmotionType;
  durationMs: number;
  reactions: string[];
  sound: SoundId;
  disabledWhen?: "awake" | "asleep" | "frozen";
}

export interface RobotMemory {
  userName: string | null;
  favoriteLanguage: "vi" | "en" | "ko" | null;
  favoriteProjects: string[];
  visitCount: number;
  lastInteraction: string | null;
  lastInteractionId: InteractionId | null;
  totalPets: number;
  totalSlaps: number;
}

export interface CompanionContext {
  friendship: number;
  mood: FriendshipMood;
  emotion: EmotionType;
  userName: string | null;
  favoriteLanguage: string | null;
  preferredLanguage?: string | null;
  currentPage?: string;
  conversationSummary?: string | null;
  recentTopics?: string[];
  lastUserMessage?: string | null;
  messageCount?: number;
  isIgnoring: boolean;
  isSleeping: boolean;
}
