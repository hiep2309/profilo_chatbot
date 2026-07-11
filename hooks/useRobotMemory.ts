"use client";

import { useEffect } from "react";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { useMemoryStore } from "@/hooks/useMemoryStore";
import {
  loadLegacyMemory,
  MEMORY_STORAGE_KEY,
} from "@/components/AICompanion/Memory";
import {
  detectPreferredLanguage,
  extractUserName,
} from "@/lib/memory";

/** Hydrate unified memory + migrate legacy keys once. */
export function useRobotMemoryInit() {
  const hydrate = useMemoryStore((s) => s.hydrate);
  const bumpVisit = useMemoryStore((s) => s.bumpVisit);
  const setUserName = useMemoryStore((s) => s.setUserName);
  const setPreferredLanguage = useMemoryStore((s) => s.setPreferredLanguage);
  const setMemory = useCompanionStore((s) => s.setMemory);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      await hydrate();
      if (cancelled) return;

      const snap = useMemoryStore.getState().snapshot;
      const companionMem = useCompanionStore.getState().memory;

      // Migrate legacy robot memory key → unified store
      const legacy = loadLegacyMemory();
      if (legacy) {
        if (legacy.userName) setUserName(legacy.userName);
        if (legacy.favoriteLanguage) {
          setPreferredLanguage(legacy.favoriteLanguage);
        }
        setMemory({
          ...companionMem,
          ...legacy,
          visitCount: Math.max(legacy.visitCount, 1),
        });
        localStorage.removeItem(MEMORY_STORAGE_KEY);
      } else if (snap.profile.visitCount <= 1 && companionMem.visitCount === 0) {
        bumpVisit();
        setMemory({ ...companionMem, visitCount: 1 });
        useCompanionStore
          .getState()
          .showVoiceBubble("Hi! 👋 I'm your AI companion!");
      }

      // Mirror memory → companion for existing UI
      const next = useMemoryStore.getState().snapshot;
      setMemory({
        ...useCompanionStore.getState().memory,
        userName: next.profile.userName,
        favoriteLanguage: next.profile.preferredLanguage,
        favoriteProjects: next.profile.favoriteProjects,
        visitCount: next.profile.visitCount,
      });

      // Mirror friendship into memory
      useMemoryStore
        .getState()
        .setFriendship(useCompanionStore.getState().friendship);
    })();

    return () => {
      cancelled = true;
    };
  }, [
    hydrate,
    bumpVisit,
    setUserName,
    setPreferredLanguage,
    setMemory,
  ]);
}

export function useRobotMemoryActions() {
  const setUserName = useMemoryStore((s) => s.setUserName);
  const setPreferredLanguage = useMemoryStore((s) => s.setPreferredLanguage);
  const setMemory = useCompanionStore((s) => s.setMemory);

  const rememberLanguage = (text: string) => {
    const lang = detectPreferredLanguage(text);
    if (!lang) return;
    const current =
      useMemoryStore.getState().snapshot.profile.preferredLanguage;
    if (lang === current) return;

    setPreferredLanguage(lang);
    const mem = useCompanionStore.getState().memory;
    setMemory({ ...mem, favoriteLanguage: lang });
  };

  const extractName = (text: string) => {
    const name = extractUserName(text);
    if (!name) return null;

    setUserName(name);
    const mem = useCompanionStore.getState().memory;
    setMemory({ ...mem, userName: name });
    useCompanionStore.getState().showVoiceBubble(`Nice to meet you, ${name}!`);
    return name;
  };

  return { rememberLanguage, extractName };
}
