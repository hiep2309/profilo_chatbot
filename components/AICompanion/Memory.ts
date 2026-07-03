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

export function loadMemory(): RobotMemory {
  if (typeof window === "undefined") return DEFAULT_MEMORY;
  try {
    const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_MEMORY, visitCount: 1 };
    const parsed = JSON.parse(raw) as Partial<RobotMemory>;
    return { ...DEFAULT_MEMORY, ...parsed, visitCount: (parsed.visitCount ?? 0) + 1 };
  } catch {
    return { ...DEFAULT_MEMORY, visitCount: 1 };
  }
}

export function saveMemory(memory: RobotMemory): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memory));
}

export function recordInteraction(
  memory: RobotMemory,
  interactionId: InteractionId
): RobotMemory {
  const next = {
    ...memory,
    lastInteraction: new Date().toISOString(),
    lastInteractionId: interactionId,
    totalPets: interactionId === "pet" ? memory.totalPets + 1 : memory.totalPets,
    totalSlaps: interactionId === "slap" ? memory.totalSlaps + 1 : memory.totalSlaps,
  };
  saveMemory(next);
  return next;
}

export function setUserName(memory: RobotMemory, name: string): RobotMemory {
  const next = { ...memory, userName: name.trim() || null };
  saveMemory(next);
  return next;
}

export function detectLanguage(text: string): "vi" | "en" | "ko" | null {
  if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text)) return "vi";
  if (/[가-힣]/.test(text)) return "ko";
  if (/[a-z]/i.test(text)) return "en";
  return null;
}
