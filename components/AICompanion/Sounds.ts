import type { SoundId } from "@/types/companion";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioContext();
    } catch {
      return null;
    }
  }
  return audioCtx;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.08) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  osc.connect(g);
  g.connect(ctx.destination);
  const now = ctx.currentTime;
  g.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.start(now);
  osc.stop(now + duration);
}

const SOUND_PLAYERS: Record<SoundId, () => void> = {
  pop: () => tone(520, 0.08, "sine", 0.06),
  click: () => tone(380, 0.05, "square", 0.04),
  giggle: () => {
    [440, 520, 480, 560].forEach((f, i) => setTimeout(() => tone(f, 0.06, "sine", 0.05), i * 70));
  },
  boing: () => {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    g.gain.value = 0.07;
    osc.connect(g);
    g.connect(ctx.destination);
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.2);
  },
  sparkle: () => {
    [880, 1100, 1320].forEach((f, i) => setTimeout(() => tone(f, 0.1, "triangle", 0.04), i * 50));
  },
  bonk: () => tone(120, 0.15, "square", 0.1),
  snore: () => tone(180, 0.3, "sine", 0.04),
  slurp: () => {
    tone(300, 0.1, "sine", 0.05);
    setTimeout(() => tone(250, 0.15, "sine", 0.04), 100);
  },
  chime: () => {
    tone(660, 0.2, "triangle", 0.06);
    setTimeout(() => tone(880, 0.25, "triangle", 0.05), 80);
  },
};

export function playSound(id: SoundId, muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getCtx();
    if (ctx?.state === "suspended") void ctx.resume();
    SOUND_PLAYERS[id]?.();
  } catch {
    // Audio not available
  }
}

export function haptic(pattern: number | number[] = 10): void {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
}
