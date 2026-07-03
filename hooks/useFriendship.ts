"use client";

import { useCompanionStore } from "@/hooks/useCompanionStore";
import { getFriendshipMood } from "@/components/AICompanion/FriendshipSystem";

export function useFriendship() {
  const friendship = useCompanionStore((s) => s.friendship);
  const mood = getFriendshipMood(friendship);

  return {
    friendship,
    mood,
    isBestie: mood === "bestie",
    isCold: mood === "cold",
    isFriendly: mood === "friendly" || mood === "bestie",
  };
}
