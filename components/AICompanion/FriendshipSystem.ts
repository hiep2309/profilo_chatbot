import type { FriendshipMood } from "@/types/companion";

export const FRIENDSHIP_DEFAULT = 50;
export const FRIENDSHIP_MIN = 0;
export const FRIENDSHIP_MAX = 100;

export function clampFriendship(value: number): number {
  return Math.max(FRIENDSHIP_MIN, Math.min(FRIENDSHIP_MAX, value));
}

export function getFriendshipMood(friendship: number): FriendshipMood {
  if (friendship >= 80) return "bestie";
  if (friendship >= 60) return "friendly";
  if (friendship < 20) return "cold";
  return "neutral";
}

export function getMoodPersonality(mood: FriendshipMood): string {
  switch (mood) {
    case "bestie":
      return "You are extremely warm and affectionate. Use cute language, hearts, and enthusiastic greetings. Call the user friend.";
    case "friendly":
      return "You are warm and helpful with a friendly tone.";
    case "cold":
      return "You are reserved and give short, distant replies. Minimal emojis. You are slightly upset.";
    default:
      return "You are professional, warm, and concise.";
  }
}
