"use client";

import { create } from "zustand";
import type { UIMessage } from "ai";
import {
  type ConversationMemorySnapshot,
  type MemoryChatContext,
  type MemoryStorageAdapter,
  type PortfolioPageId,
  type PreferredLanguage,
  buildConversationContext,
  createEmptySnapshot,
  localMemoryAdapter,
  syncMemoryToCloud,
  touchProfile,
} from "@/lib/memory";
import { getFriendshipMood } from "@/components/AICompanion/FriendshipSystem";

interface MemoryState {
  snapshot: ConversationMemorySnapshot;
  hydrated: boolean;
  adapter: MemoryStorageAdapter;

  hydrate: () => Promise<void>;
  setAdapter: (adapter: MemoryStorageAdapter) => void;

  setUserName: (userName: string | null) => void;
  setPreferredLanguage: (lang: PreferredLanguage | null) => void;
  setCurrentPage: (page: PortfolioPageId) => void;
  setFriendship: (level: number) => void;
  rememberFavoriteProject: (projectId: string) => void;
  bumpVisit: () => void;

  /** Sync conversation messages → context summary (local) */
  syncFromConversation: (
    messages: UIMessage[],
    activeSessionId: string | null
  ) => void;

  /** Persist snapshot via current adapter */
  persist: () => Promise<void>;

  /** Future cloud sync entrypoint */
  syncToCloud: () => Promise<{ ok: boolean; error?: string }>;

  clearMemory: () => Promise<void>;
}

let persistTimer: ReturnType<typeof setTimeout> | null = null;

function schedulePersist(get: () => MemoryState) {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    void get().persist();
  }, 250);
}

function markDirty(
  snapshot: ConversationMemorySnapshot
): ConversationMemorySnapshot {
  return {
    ...snapshot,
    dirty: true,
    profile: touchProfile(snapshot.profile),
  };
}

export const useMemoryStore = create<MemoryState>((set, get) => ({
  snapshot: createEmptySnapshot(),
  hydrated: false,
  adapter: localMemoryAdapter,

  setAdapter: (adapter) => set({ adapter }),

  hydrate: async () => {
    const loaded = await get().adapter.load();
    if (loaded) {
      set({
        snapshot: { ...createEmptySnapshot(), ...loaded, provider: "local" },
        hydrated: true,
      });
      return;
    }
    const fresh = createEmptySnapshot({
      profile: {
        ...createEmptySnapshot().profile,
        visitCount: 1,
      },
    });
    set({ snapshot: fresh, hydrated: true });
    await get().adapter.save(fresh);
  },

  setUserName: (userName) => {
    set((s) => ({
      snapshot: markDirty({
        ...s.snapshot,
        profile: { ...s.snapshot.profile, userName },
      }),
    }));
    schedulePersist(get);
  },

  setPreferredLanguage: (preferredLanguage) => {
    set((s) => ({
      snapshot: markDirty({
        ...s.snapshot,
        profile: { ...s.snapshot.profile, preferredLanguage },
      }),
    }));
    schedulePersist(get);
  },

  setCurrentPage: (currentPage) => {
    const prev = get().snapshot.currentPage;
    if (prev === currentPage) return;
    set((s) => ({
      snapshot: markDirty({ ...s.snapshot, currentPage }),
    }));
    schedulePersist(get);
  },

  setFriendship: (level) => {
    set((s) => ({
      snapshot: markDirty({
        ...s.snapshot,
        friendship: {
          level,
          mood: getFriendshipMood(level),
        },
      }),
    }));
    schedulePersist(get);
  },

  rememberFavoriteProject: (projectId) => {
    set((s) => {
      const favs = s.snapshot.profile.favoriteProjects;
      if (favs.includes(projectId)) return s;
      return {
        snapshot: markDirty({
          ...s.snapshot,
          profile: {
            ...s.snapshot.profile,
            favoriteProjects: [projectId, ...favs].slice(0, 12),
          },
        }),
      };
    });
    schedulePersist(get);
  },

  bumpVisit: () => {
    set((s) => ({
      snapshot: markDirty({
        ...s.snapshot,
        profile: {
          ...s.snapshot.profile,
          visitCount: Math.max(1, s.snapshot.profile.visitCount + 1),
        },
      }),
    }));
    schedulePersist(get);
  },

  syncFromConversation: (messages, activeSessionId) => {
    set((s) => ({
      snapshot: markDirty({
        ...s.snapshot,
        context: buildConversationContext(
          messages,
          activeSessionId,
          s.snapshot.context
        ),
        // Keep a truncated copy for future cloud sync payloads
        messages: messages.slice(-40),
      }),
    }));
    schedulePersist(get);
  },

  persist: async () => {
    const { adapter, snapshot } = get();
    await adapter.save({ ...snapshot, dirty: false, provider: adapter.provider });
    set((s) => ({
      snapshot: { ...s.snapshot, dirty: false, lastSyncedAt: new Date().toISOString() },
    }));
  },

  syncToCloud: async () => {
    const { snapshot } = get();
    const result = await syncMemoryToCloud(snapshot);
    if (result.ok && result.syncedAt) {
      set((s) => ({
        snapshot: {
          ...s.snapshot,
          dirty: false,
          lastSyncedAt: result.syncedAt!,
        },
      }));
    }
    return { ok: result.ok, error: result.error };
  },

  clearMemory: async () => {
    const empty = createEmptySnapshot();
    await get().adapter.clear();
    set({ snapshot: empty });
    await get().adapter.save(empty);
  },
}));

/** Build API context from memory + live companion flags */
export function getMemoryChatContext(extra?: {
  emotion?: string;
  isIgnoring?: boolean;
  isSleeping?: boolean;
}): MemoryChatContext {
  const { snapshot } = useMemoryStore.getState();
  return {
    userName: snapshot.profile.userName,
    preferredLanguage: snapshot.profile.preferredLanguage,
    friendship: snapshot.friendship.level,
    mood: snapshot.friendship.mood,
    emotion: extra?.emotion,
    currentPage: snapshot.currentPage,
    conversationSummary: snapshot.context.summary,
    recentTopics: snapshot.context.recentTopics,
    lastUserMessage: snapshot.context.lastUserMessage,
    messageCount: snapshot.context.messageCount,
    isIgnoring: extra?.isIgnoring,
    isSleeping: extra?.isSleeping,
  };
}

export function useMemoryHydrated() {
  return useMemoryStore((s) => s.hydrated);
}
