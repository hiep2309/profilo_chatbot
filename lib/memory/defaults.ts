import type {
  ConversationMemorySnapshot,
  MemoryProfile,
  ConversationContextMemory,
  FriendshipMemory,
  PortfolioPageId,
} from "./types";
import { getFriendshipMood } from "@/components/AICompanion/FriendshipSystem";
import { FRIENDSHIP_DEFAULT } from "@/components/AICompanion/FriendshipSystem";

export const MEMORY_STORAGE_KEY = "hiep-conversation-memory";
export const MEMORY_VERSION = 1 as const;

export function createDefaultProfile(
  partial?: Partial<MemoryProfile>
): MemoryProfile {
  const now = new Date().toISOString();
  return {
    userName: null,
    preferredLanguage: null,
    visitCount: 0,
    favoriteProjects: [],
    createdAt: now,
    updatedAt: now,
    ...partial,
  };
}

export function createDefaultContext(
  partial?: Partial<ConversationContextMemory>
): ConversationContextMemory {
  return {
    summary: null,
    recentTopics: [],
    activeSessionId: null,
    lastUserMessage: null,
    lastAssistantMessage: null,
    messageCount: 0,
    ...partial,
  };
}

export function createDefaultFriendship(
  level = FRIENDSHIP_DEFAULT
): FriendshipMemory {
  return {
    level,
    mood: getFriendshipMood(level),
  };
}

export function createEmptySnapshot(
  partial?: Partial<ConversationMemorySnapshot>
): ConversationMemorySnapshot {
  return {
    version: MEMORY_VERSION,
    provider: "local",
    profile: createDefaultProfile(),
    friendship: createDefaultFriendship(),
    currentPage: "home",
    context: createDefaultContext(),
    lastSyncedAt: null,
    dirty: false,
    ...partial,
  };
}

const PAGE_IDS: PortfolioPageId[] = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "gallery",
  "contact",
];

export function normalizePageId(value: string | null | undefined): PortfolioPageId {
  if (!value) return "home";
  const id = value.replace(/^#/, "").toLowerCase();
  if (id === "photography") return "gallery";
  if (PAGE_IDS.includes(id as PortfolioPageId)) return id as PortfolioPageId;
  return "unknown";
}

export function touchProfile(profile: MemoryProfile): MemoryProfile {
  return { ...profile, updatedAt: new Date().toISOString() };
}
