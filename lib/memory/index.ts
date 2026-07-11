/**
 * Conversation memory — local-first, cloud-ready.
 *
 * Current: LocalMemoryAdapter (localStorage)
 * Future: CloudMemoryAdapter (no Firebase yet — plug in when ready)
 */

export type {
  PreferredLanguage,
  MemoryProvider,
  PortfolioPageId,
  MemoryProfile,
  ConversationContextMemory,
  FriendshipMemory,
  ConversationMemorySnapshot,
  MemoryChatContext,
  MemoryStorageAdapter,
  MemorySyncResult,
} from "./types";

export {
  MEMORY_STORAGE_KEY,
  MEMORY_VERSION,
  createEmptySnapshot,
  createDefaultProfile,
  createDefaultContext,
  createDefaultFriendship,
  normalizePageId,
  touchProfile,
} from "./defaults";

export { LocalMemoryAdapter, localMemoryAdapter } from "./local-adapter";
export { CloudMemoryAdapter, cloudMemoryAdapter, syncMemoryToCloud } from "./cloud-adapter";
export {
  buildConversationContext,
  detectPreferredLanguage,
  extractUserName,
} from "./context";
