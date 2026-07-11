"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { EmotionType, InteractionId, RobotMemory } from "@/types/companion";
import { INTERACTIONS_CONFIG } from "@/components/AICompanion/Animations";
import { pickReaction } from "@/lib/companion/emotion";
import {
  clampFriendship,
  FRIENDSHIP_DEFAULT,
} from "@/components/AICompanion/FriendshipSystem";
import { recordInteraction, DEFAULT_MEMORY } from "@/components/AICompanion/Memory";
import { playSound, hapticForSound } from "@/components/AICompanion/Sounds";
import { getMemoryChatContext, useMemoryStore } from "@/hooks/useMemoryStore";

interface CompanionState {
  emotion: EmotionType;
  friendship: number;
  memory: RobotMemory;
  voiceBubble: string | null;
  isSleeping: boolean;
  isFrozen: boolean;
  isIgnoring: boolean;
  ignoringUntil: number | null;
  slapStreak: number;
  lastSlapAt: number;
  soundMuted: boolean;
  menuOpen: boolean;
  isWaving: boolean;
  isChatOpen: boolean;
  lookAt: { x: number; y: number } | null;
  isBlinking: boolean;

  setEmotion: (emotion: EmotionType) => void;
  setLookAt: (point: { x: number; y: number } | null) => void;
  setBlinking: (blinking: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setChatOpen: (open: boolean) => void;
  setSoundMuted: (muted: boolean) => void;
  setMemory: (memory: RobotMemory) => void;
  wave: () => void;
  triggerInteraction: (id: InteractionId) => void;
  showVoiceBubble: (text: string, durationMs?: number) => void;
  resetToIdle: () => void;
  canChat: () => boolean;
}

let bubbleTimer: ReturnType<typeof setTimeout> | null = null;
let emotionTimer: ReturnType<typeof setTimeout> | null = null;
let ignoreTimer: ReturnType<typeof setTimeout> | null = null;

export const useCompanionStore = create<CompanionState>()(
  persist(
    (set, get) => ({
      emotion: "idle",
      friendship: FRIENDSHIP_DEFAULT,
      memory: DEFAULT_MEMORY,
      voiceBubble: null,
      isSleeping: false,
      isFrozen: false,
      isIgnoring: false,
      ignoringUntil: null,
      slapStreak: 0,
      lastSlapAt: 0,
      soundMuted: false,
      menuOpen: false,
      isWaving: false,
      isChatOpen: false,
      lookAt: null,
      isBlinking: false,

      setEmotion: (emotion) => set({ emotion }),
      setLookAt: (lookAt) => set({ lookAt }),
      setBlinking: (isBlinking) => set({ isBlinking }),
      setMenuOpen: (menuOpen) => set({ menuOpen }),
      setChatOpen: (isChatOpen) => set({ isChatOpen }),
      setSoundMuted: (soundMuted) => set({ soundMuted }),
      setMemory: (memory) => set({ memory }),

      wave: () => {
        set({ isWaving: true, emotion: "happy" });
        setTimeout(() => set({ isWaving: false }), 1200);
      },

      showVoiceBubble: (text, durationMs = 2800) => {
        if (bubbleTimer) clearTimeout(bubbleTimer);
        set({ voiceBubble: text });
        bubbleTimer = setTimeout(() => set({ voiceBubble: null }), durationMs);
      },

      resetToIdle: () => {
        const { isSleeping, isFrozen } = get();
        if (isSleeping) set({ emotion: "sleepy" });
        else if (isFrozen) set({ emotion: "frozen" });
        else set({ emotion: "idle" });
      },

      canChat: () => {
        const { isIgnoring, ignoringUntil } = get();
        if (!isIgnoring) return true;
        if (ignoringUntil && Date.now() > ignoringUntil) {
          set({ isIgnoring: false, ignoringUntil: null, slapStreak: 0, emotion: "sad" });
          return true;
        }
        return false;
      },

      triggerInteraction: (id) => {
        const state = get();
        if (state.isIgnoring && id !== "wake_up") {
          state.showVoiceBubble("...");
          return;
        }

        const config = INTERACTIONS_CONFIG.find((c) => c.id === id) as
          | (typeof INTERACTIONS_CONFIG)[number]
          | undefined;
        if (!config) return;

        if ("disabledWhen" in config && config.disabledWhen === "asleep" && state.isSleeping) return;
        if ("disabledWhen" in config && config.disabledWhen === "awake" && !state.isSleeping) return;
        if ("disabledWhen" in config && config.disabledWhen === "frozen" && state.isFrozen) return;

        playSound(config.sound, state.soundMuted);
        hapticForSound(config.sound);

        const reaction = pickReaction([...config.reactions]);
        state.showVoiceBubble(reaction, config.durationMs);

        let friendship = clampFriendship(state.friendship + config.friendshipDelta);
        let isSleeping = state.isSleeping;
        let isFrozen = state.isFrozen;
        let isIgnoring = state.isIgnoring;
        let slapStreak = state.slapStreak;
        let lastSlapAt = state.lastSlapAt;

        if (id === "sleep") isSleeping = true;
        if (id === "wake_up") {
          isSleeping = false;
          isFrozen = false;
        }
        if (id === "freeze") isFrozen = true;
        if (id === "warm_hug") isFrozen = false;

        if (id === "slap") {
          const now = Date.now();
          slapStreak = now - lastSlapAt < 8000 ? slapStreak + 1 : 1;
          lastSlapAt = now;
          if (slapStreak >= 3) {
            isIgnoring = true;
            const until = now + 10000;
            if (ignoreTimer) clearTimeout(ignoreTimer);
            ignoreTimer = setTimeout(() => {
              set({ isIgnoring: false, ignoringUntil: null, slapStreak: 0 });
              get().showVoiceBubble("Okay... I'll forgive you.");
              get().resetToIdle();
            }, 10000);
            set({
              isIgnoring: true,
              ignoringUntil: until,
              emotion: "angry",
              voiceBubble: "I'm ignoring you for 10 seconds!",
            });
            return;
          }
        } else {
          slapStreak = 0;
        }

        const memory = recordInteraction(state.memory, id);

        set({
          emotion: config.emotion,
          friendship,
          memory,
          isSleeping,
          isFrozen,
          isIgnoring,
          slapStreak,
          lastSlapAt,
          menuOpen: false,
        });

        // Keep unified conversation memory in sync (local; cloud-ready)
        useMemoryStore.getState().setFriendship(friendship);

        if (emotionTimer) clearTimeout(emotionTimer);
        emotionTimer = setTimeout(() => get().resetToIdle(), config.durationMs);
      },
    }),
    {
      name: "hiep-companion",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        friendship: s.friendship,
        memory: s.memory,
        soundMuted: s.soundMuted,
      }),
    }
  )
);

export function getCompanionContext() {
  const s = useCompanionStore.getState();
  const memory = getMemoryChatContext({
    emotion: s.emotion,
    isIgnoring: s.isIgnoring,
    isSleeping: s.isSleeping,
  });

  return {
    friendship: memory.friendship,
    mood: memory.mood,
    emotion: s.emotion,
    userName: memory.userName ?? s.memory.userName,
    favoriteLanguage:
      memory.preferredLanguage ?? s.memory.favoriteLanguage,
    preferredLanguage:
      memory.preferredLanguage ?? s.memory.favoriteLanguage,
    currentPage: memory.currentPage,
    conversationSummary: memory.conversationSummary,
    recentTopics: memory.recentTopics,
    lastUserMessage: memory.lastUserMessage,
    messageCount: memory.messageCount,
    isIgnoring: s.isIgnoring,
    isSleeping: s.isSleeping,
  };
}
