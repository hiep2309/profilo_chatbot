"use client";

import { useEffect } from "react";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { loadMemory } from "@/components/AICompanion/Memory";
import { detectLanguage } from "@/components/AICompanion/Memory";

export function useRobotMemory() {
  const memory = useCompanionStore((s) => s.memory);
  const setMemory = useCompanionStore((s) => s.setMemory);
  const friendship = useCompanionStore((s) => s.friendship);

  useEffect(() => {
    const stored = useCompanionStore.getState().memory;
    if (stored.visitCount === 0) {
      const loaded = loadMemory();
      setMemory(loaded);
      if (loaded.visitCount <= 1) {
        useCompanionStore.getState().showVoiceBubble("Hi! 👋 I'm your AI companion!");
      }
    }
  }, [setMemory]);

  const rememberLanguage = (text: string) => {
    const lang = detectLanguage(text);
    if (lang && lang !== memory.favoriteLanguage) {
      setMemory({ ...memory, favoriteLanguage: lang });
    }
  };

  const extractName = (text: string) => {
    const patterns = [
      /(?:my name is|i'm|i am|mình là|tôi là)\s+([A-Za-zÀ-ỹ가-힣][\wÀ-ỹ가-힣\s]{0,20})/i,
      /(?:call me)\s+([A-Za-zÀ-ỹ가-힣][\wÀ-ỹ가-힣\s]{0,20})/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m?.[1]) {
        const name = m[1].trim().split(/\s+/)[0];
        if (name.length >= 2) {
          setMemory({ ...memory, userName: name });
          useCompanionStore.getState().showVoiceBubble(`Nice to meet you, ${name}!`);
          return name;
        }
      }
    }
    return null;
  };

  return { memory, friendship, rememberLanguage, extractName };
}
