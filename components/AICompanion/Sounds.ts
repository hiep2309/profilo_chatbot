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

function ensureRunning(ctx: AudioContext) {
  if (ctx.state === "suspended") void ctx.resume();
}

/** Soft tone with attack/release */
function tone(
  freq: number,
  duration: number,
  type: OscillatorType = "sine",
  gain = 0.08,
  when = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  ensureRunning(ctx);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.connect(g);
  g.connect(ctx.destination);
  const t = ctx.currentTime + when;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

/** Filtered noise burst — crunch / whoosh */
function noiseBurst(duration: number, gain = 0.05, filterFreq = 1200, when = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  ensureRunning(ctx);
  const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = filterFreq;
  filter.Q.value = 1.2;
  const g = ctx.createGain();
  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  const t = ctx.currentTime + when;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  src.start(t);
  src.stop(t + duration + 0.02);
}

function sweep(
  from: number,
  to: number,
  duration: number,
  type: OscillatorType = "sine",
  gain = 0.07
) {
  const ctx = getCtx();
  if (!ctx) return;
  ensureRunning(ctx);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.connect(g);
  g.connect(ctx.destination);
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, to), now + duration);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(gain, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const SOUND_PLAYERS: Record<SoundId, () => void> = {
  /** UI tap */
  pop: () => tone(620, 0.07, "sine", 0.05),

  /** Soft UI click */
  click: () => {
    tone(420, 0.04, "triangle", 0.04);
    tone(280, 0.05, "sine", 0.03, 0.03);
  },

  /** Gentle happy giggle — pet */
  giggle: () => {
    [520, 640, 580, 720].forEach((f, i) => tone(f, 0.07, "sine", 0.045, i * 0.065));
  },

  /** Tickle laugh — faster cascade */
  laugh: () => {
    [480, 560, 640, 720, 680, 760].forEach((f, i) =>
      tone(f, 0.055, "triangle", 0.04, i * 0.05)
    );
  },

  /** Soft head-pat / purr */
  purr: () => {
    tone(180, 0.18, "sine", 0.035);
    tone(220, 0.22, "sine", 0.03, 0.08);
    tone(260, 0.2, "triangle", 0.025, 0.16);
  },

  /** Bouncy spring */
  boing: () => sweep(180, 720, 0.18, "sine", 0.07),

  /** High-five clap */
  clap: () => {
    noiseBurst(0.06, 0.09, 2200);
    tone(180, 0.08, "triangle", 0.05, 0.01);
  },

  /** Two soft taps — handshake */
  handshake: () => {
    tone(340, 0.06, "triangle", 0.05);
    tone(300, 0.07, "triangle", 0.045, 0.12);
  },

  /** Magical sparkle */
  sparkle: () => {
    [880, 1100, 1320, 1560].forEach((f, i) => tone(f, 0.1, "triangle", 0.035, i * 0.055));
  },

  /** Gift unwrap + sparkle */
  gift: () => {
    noiseBurst(0.08, 0.04, 800);
    tone(523, 0.12, "triangle", 0.05, 0.06);
    tone(659, 0.14, "triangle", 0.045, 0.14);
    tone(784, 0.18, "sine", 0.04, 0.24);
  },

  /** Hard slap / bonk */
  bonk: () => {
    sweep(220, 70, 0.16, "square", 0.09);
    noiseBurst(0.05, 0.06, 400, 0.02);
  },

  /** Sleepy snore */
  snore: () => {
    sweep(140, 100, 0.35, "sine", 0.04);
    setTimeout(() => {
      sweep(130, 95, 0.4, "sine", 0.035);
    }, 420);
  },

  /** Soft yawn before sleep */
  yawn: () => sweep(320, 160, 0.45, "sine", 0.045),

  /** Generic slurp */
  slurp: () => {
    sweep(400, 220, 0.12, "sine", 0.05);
    sweep(280, 180, 0.14, "sine", 0.04);
  },

  /** Cookie crunch */
  munch: () => {
    noiseBurst(0.05, 0.07, 1800);
    noiseBurst(0.04, 0.05, 1400, 0.09);
    tone(200, 0.08, "triangle", 0.03, 0.05);
  },

  /** Coffee sip + ahh */
  sip: () => {
    sweep(360, 200, 0.14, "sine", 0.05);
    tone(420, 0.2, "triangle", 0.035, 0.16);
  },

  /** Soft UI chime */
  chime: () => {
    tone(660, 0.22, "triangle", 0.05);
    tone(880, 0.28, "triangle", 0.04, 0.09);
  },

  /** Ice freeze — crystalline descend */
  freeze: () => {
    [1200, 900, 700, 500].forEach((f, i) => tone(f, 0.12, "triangle", 0.04, i * 0.07));
    noiseBurst(0.2, 0.03, 3000, 0.05);
  },

  /** Warm hug — soft pad swell */
  warm: () => {
    tone(220, 0.4, "sine", 0.04);
    tone(277, 0.45, "sine", 0.03, 0.05);
    tone(330, 0.5, "triangle", 0.025, 0.1);
  },

  /** Wake up alarm chirp */
  wake: () => {
    tone(880, 0.1, "square", 0.04);
    tone(880, 0.1, "square", 0.04, 0.14);
    tone(1175, 0.2, "triangle", 0.05, 0.28);
  },
};

export function playSound(id: SoundId, muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    ensureRunning(ctx);
    SOUND_PLAYERS[id]?.();
  } catch {
    // Audio not available
  }
}

const HAPTIC: Partial<Record<SoundId, number | number[]>> = {
  clap: [8, 30, 12],
  bonk: [25, 40, 25],
  giggle: 8,
  laugh: [6, 20, 6, 20, 6],
  purr: 6,
  gift: [10, 40, 10],
  freeze: [15, 30, 15],
  wake: [12, 40, 12],
  munch: [5, 15, 5],
};

export function hapticForSound(sound: SoundId): void {
  const pattern = HAPTIC[sound] ?? 10;
  haptic(pattern);
}

export function haptic(pattern: number | number[] = 10): void {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
}
