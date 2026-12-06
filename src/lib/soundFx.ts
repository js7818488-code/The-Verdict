"use client";

export type SfxName =
  | "paper"
  | "stamp"
  | "unlock"
  | "siren"
  | "smoke"
  | "clink"
  | "whoosh"
  | "missile"
  | "kickExplosion"
  | "bossClash"
  | "laserHit"
  | "flashback"
  | "rageAura"
  | "megaFinish"
  | "chatPop"
  | "happyChime";

let sharedCtx: AudioContext | null = null;
let sharedMuted = false;

export function setAudioMuted(muted: boolean) {
  sharedMuted = muted;
}

export function isAudioMuted(): boolean {
  return sharedMuted;
}

function getSfxContext(): AudioContext | null {
  if (typeof window === "undefined" || sharedMuted) return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

function playNoiseBurst(
  ctx: AudioContext,
  duration: number,
  filterType: BiquadFilterType,
  freqStart: number,
  freqEnd: number,
  gainPeak: number,
  delay = 0
) {
  const now = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(freqStart, now);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(40, freqEnd),
    now + duration
  );

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.02, duration * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(now);
  src.stop(now + duration + 0.02);
}

function playTone(
  ctx: AudioContext,
  type: OscillatorType,
  freqStart: number,
  freqEnd: number,
  duration: number,
  gainPeak: number,
  delay = 0
) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(25, freqEnd),
      now + duration
    );
  }

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.015, duration * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(name: SfxName) {
  const ctx = getSfxContext();
  if (!ctx || ctx.state !== "running") return;

  switch (name) {
    case "paper": {
      playNoiseBurst(ctx, 0.09, "bandpass", 1800, 900, 0.07);
      break;
    }

    case "stamp": {
      playTone(ctx, "sine", 160, 46, 0.16, 0.28);
      playNoiseBurst(ctx, 0.06, "lowpass", 950, 280, 0.14);
      break;
    }

    case "unlock": {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(ctx, "triangle", f, f, 0.25, 0.09, idx * 0.07);
      });
      break;
    }

    case "siren": {
      // Two-cycle police siren + heavy door breach thud
      playTone(ctx, "sine", 140, 42, 0.24, 0.28, 0);
      playNoiseBurst(ctx, 0.18, "lowpass", 700, 180, 0.22, 0);
      playTone(ctx, "triangle", 640, 920, 0.26, 0.1, 0.05);
      playTone(ctx, "triangle", 920, 620, 0.26, 0.1, 0.31);
      playTone(ctx, "triangle", 640, 920, 0.24, 0.08, 0.57);
      break;
    }

    case "smoke": {
      playNoiseBurst(ctx, 0.55, "bandpass", 2200, 340, 0.24, 0);
      playTone(ctx, "sine", 190, 50, 0.22, 0.22, 0.12);
      playTone(ctx, "sine", 170, 45, 0.22, 0.2, 0.26);
      break;
    }

    case "clink": {
      playTone(ctx, "triangle", 1950, 1780, 0.16, 0.11, 0);
      playTone(ctx, "sine", 2920, 2650, 0.22, 0.08, 0.03);
      break;
    }

    case "whoosh": {
      playNoiseBurst(ctx, 0.42, "bandpass", 320, 2200, 0.18, 0);
      playTone(ctx, "sine", 220, 620, 0.36, 0.09, 0.02);
      break;
    }

    case "missile": {
      playNoiseBurst(ctx, 0.38, "bandpass", 2600, 480, 0.16, 0);
      playTone(ctx, "sawtooth", 980, 280, 0.34, 0.055, 0);
      break;
    }

    case "kickExplosion": {
      // Crisp kick impact + helicopter boom
      playTone(ctx, "sine", 240, 44, 0.22, 0.32, 0);
      playNoiseBurst(ctx, 0.11, "highpass", 1200, 3200, 0.16, 0);
      playTone(ctx, "sine", 110, 32, 0.55, 0.3, 0.08);
      playNoiseBurst(ctx, 0.62, "lowpass", 1100, 120, 0.28, 0.08);
      break;
    }

    case "bossClash": {
      playTone(ctx, "triangle", 185, 48, 0.2, 0.28, 0);
      playTone(ctx, "sawtooth", 760, 320, 0.14, 0.07, 0);
      playNoiseBurst(ctx, 0.22, "bandpass", 1600, 350, 0.2, 0.01);
      break;
    }

    case "laserHit": {
      playTone(ctx, "sawtooth", 920, 120, 0.45, 0.09, 0);
      playTone(ctx, "sine", 180, 36, 0.48, 0.32, 0.08);
      playNoiseBurst(ctx, 0.52, "lowpass", 2400, 160, 0.26, 0.05);
      break;
    }

    case "flashback": {
      [587.33, 739.99, 880, 1174.66].forEach((f, idx) => {
        playTone(ctx, "sine", f, f, 0.8, 0.06, idx * 0.14);
      });
      break;
    }

    case "rageAura": {
      playTone(ctx, "sawtooth", 140, 560, 0.65, 0.07, 0);
      playTone(ctx, "triangle", 280, 840, 0.65, 0.08, 0.04);
      playNoiseBurst(ctx, 0.6, "bandpass", 600, 3000, 0.16, 0);
      break;
    }

    case "megaFinish": {
      // Massive anime finisher blast + golden ring
      playTone(ctx, "sine", 260, 30, 0.75, 0.38, 0);
      playNoiseBurst(ctx, 0.85, "lowpass", 2200, 110, 0.34, 0);
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(ctx, "sine", f, f, 0.7, 0.065, 0.18 + idx * 0.05);
      });
      break;
    }

    case "chatPop": {
      playTone(ctx, "sine", 520, 780, 0.09, 0.08, 0);
      break;
    }

    case "happyChime": {
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((f, idx) => {
        playTone(ctx, "triangle", f, f, 0.55, 0.065, idx * 0.09);
      });
      break;
    }
  }
}
