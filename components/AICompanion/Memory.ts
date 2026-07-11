import type { InteractionId, RobotMemory } from "@/types/companion";

export const MEMORY_STORAGE_KEY = "hiep-robot-memory";

export const DEFAULT_MEMORY: RobotMemory = {
  userName: null,
  favoriteLanguage: null,
  favoriteProjects: [],
  visitCount: 0,
  lastInteraction: null,
  lastInteractionId: null,
  totalPets: 0,
  totalSlaps: 0,
};

/** One-time migration from legacy standalone localStorage key. */
export function loadLegacyMemory(): RobotMemory | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RobotMemory>;
    return { ...DEFAULT_MEMORY, ...parsed, visitCount: Math.max(parsed.visitCount ?? 1, 1) };
  } catch {
    return null;
  }
}

export function recordInteraction(
  memory: RobotMemory,
  interactionId: InteractionId
): RobotMemory {
  return {
    ...memory,
    lastInteraction: new Date().toISOString(),
    lastInteractionId: interactionId,
    totalPets: interactionId === "pet" ? memory.totalPets + 1 : memory.totalPets,
    totalSlaps: interactionId === "slap" ? memory.totalSlaps + 1 : memory.totalSlaps,
  };
}

export function detectLanguage(text: string): "vi" | "en" | "ko" | null {
  if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text)) return "vi";
  if (/[가-힣]/.test(text)) return "ko";
  if (/[a-z]/i.test(text)) return "en";
  return null;
}
