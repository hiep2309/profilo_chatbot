import type {
  ConversationMemorySnapshot,
  MemoryStorageAdapter,
} from "./types";
import { MEMORY_STORAGE_KEY } from "./defaults";
import { createEmptySnapshot } from "./defaults";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

/**
 * Local persistence adapter (default).
 * Cloud sync will use a different adapter with the same interface.
 */
export class LocalMemoryAdapter implements MemoryStorageAdapter {
  readonly provider = "local" as const;
  private key: string;

  constructor(key = MEMORY_STORAGE_KEY) {
    this.key = key;
  }

  async load(): Promise<ConversationMemorySnapshot | null> {
    if (!canUseStorage()) return null;
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as ConversationMemorySnapshot;
      if (!parsed || parsed.version !== 1) return null;
      return {
        ...createEmptySnapshot(),
        ...parsed,
        provider: "local",
      };
    } catch {
      return null;
    }
  }

  async save(snapshot: ConversationMemorySnapshot): Promise<void> {
    if (!canUseStorage()) return;
    const payload: ConversationMemorySnapshot = {
      ...snapshot,
      provider: "local",
      version: 1,
    };
    localStorage.setItem(this.key, JSON.stringify(payload));
  }

  async clear(): Promise<void> {
    if (!canUseStorage()) return;
    localStorage.removeItem(this.key);
  }
}

export const localMemoryAdapter = new LocalMemoryAdapter();
