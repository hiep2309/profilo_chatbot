import type {
  ConversationMemorySnapshot,
  MemoryStorageAdapter,
  MemorySyncResult,
} from "./types";

/**
 * Future cloud sync adapter.
 * Not implemented — no Firebase / remote backend yet.
 * Swap this in via `setMemoryAdapter(cloudMemoryAdapter)` when ready.
 */
export class CloudMemoryAdapter implements MemoryStorageAdapter {
  readonly provider = "cloud" as const;

  async load(): Promise<ConversationMemorySnapshot | null> {
    // Future: GET /api/memory or third-party sync
    return null;
  }

  async save(_snapshot: ConversationMemorySnapshot): Promise<void> {
    // Future: PUT /api/memory
    throw new Error(
      "Cloud memory sync is not enabled yet. Using local storage only."
    );
  }

  async clear(): Promise<void> {
    throw new Error("Cloud memory sync is not enabled yet.");
  }
}

export const cloudMemoryAdapter = new CloudMemoryAdapter();

/**
 * Push a local snapshot to cloud when a provider is configured.
 * Currently a no-op success for local-only mode.
 */
export async function syncMemoryToCloud(
  snapshot: ConversationMemorySnapshot,
  adapter: MemoryStorageAdapter = cloudMemoryAdapter
): Promise<MemorySyncResult> {
  if (adapter.provider === "local") {
    return {
      ok: true,
      provider: "local",
      syncedAt: new Date().toISOString(),
    };
  }

  try {
    await adapter.save({ ...snapshot, dirty: false });
    return {
      ok: true,
      provider: "cloud",
      syncedAt: new Date().toISOString(),
    };
  } catch (error) {
    return {
      ok: false,
      provider: "cloud",
      error: error instanceof Error ? error.message : "Cloud sync failed",
    };
  }
}
