import type { UIMessage } from "ai";
import type { FriendshipMood } from "@/types/companion";

export type PreferredLanguage = "en" | "vi" | "ko";

export type MemoryProvider = "local" | "cloud";

/** Portfolio section / route the user is viewing */
export type PortfolioPageId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "gallery"
  | "contact"
  | "unknown";

export interface MemoryProfile {
  userName: string | null;
  preferredLanguage: PreferredLanguage | null;
  visitCount: number;
  favoriteProjects: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ConversationContextMemory {
  /** Short rolling summary for the model (not full transcript) */
  summary: string | null;
  /** Recent user topics / intents */
  recentTopics: string[];
  /** Active chat session id */
  activeSessionId: string | null;
  /** Last user message preview */
  lastUserMessage: string | null;
  /** Last assistant message preview */
  lastAssistantMessage: string | null;
  messageCount: number;
}

export interface FriendshipMemory {
  level: number;
  mood: FriendshipMood;
}

/**
 * Full memory snapshot — what gets persisted locally
 * and what a future cloud sync would upload/download.
 */
export interface ConversationMemorySnapshot {
  version: 1;
  provider: MemoryProvider;
  profile: MemoryProfile;
  friendship: FriendshipMemory;
  currentPage: PortfolioPageId;
  context: ConversationContextMemory;
  /**
   * Message history lives primarily in the conversation store.
   * Included here for sync payloads / export — may be truncated.
   */
  messages?: UIMessage[];
  lastSyncedAt: string | null;
  dirty: boolean;
}

/** Context sent to the chat API each turn */
export interface MemoryChatContext {
  userName: string | null;
  preferredLanguage: PreferredLanguage | null;
  friendship: number;
  mood: FriendshipMood;
  emotion?: string;
  currentPage: PortfolioPageId;
  conversationSummary: string | null;
  recentTopics: string[];
  lastUserMessage: string | null;
  messageCount: number;
  isIgnoring?: boolean;
  isSleeping?: boolean;
}

export interface MemoryStorageAdapter {
  readonly provider: MemoryProvider;
  load(): Promise<ConversationMemorySnapshot | null>;
  save(snapshot: ConversationMemorySnapshot): Promise<void>;
  clear(): Promise<void>;
}

export interface MemorySyncResult {
  ok: boolean;
  provider: MemoryProvider;
  syncedAt?: string;
  error?: string;
}
