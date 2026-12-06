"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX, Music2 } from "lucide-react";
import { setAudioMuted } from "@/lib/soundFx";

type BgmTrack = "desk" | "senso";
type SensoPhase = "calm" | "battle" | "flashback";

interface AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  busGain: GainNode;
  noiseGain: GainNode;
  intervalId: number | null;
  step: number;
}

// MIDI to Hz helper
function mtof(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Cozy detective Rhodes/felt-piano progression: Fmaj7 -> Em7 -> Dm9 -> Cmaj9
const DESK_BARS: {
  bass: number;
  chord: number[];
  melody: (number | null)[];
}[] = [
  {
    bass: 41, // F2
    chord: [53, 57, 60, 64], // F3 A3 C4 E4
    melody: [72, null, 76, null, 79, null, 76, null],
  },
  {
    bass: 40, // E2
    chord: [52, 55, 59, 62], // E3 G3 B3 D4
    melody: [74, null, 71, null, 76, null, null, 74],
  },
  {
    bass: 38, // D2
    chord: [50, 53, 57, 64], // D3 F3 A3 E4
    melody: [72, null, 74, 76, null, 72, null, 69],
  },
  {
    bass: 36, // C2
    chord: [48, 55, 59, 62], // C3 G3 B3 D4
    melody: [71, null, 72, null, 76, null, 79, null],
  },
];

// Emotional heroic/cinematic progression for Senso: Am9 -> Fmaj7 -> Cadd9 -> G6
const SENSO_BARS: {
  bass: number;
  chord: number[];
  melody: (number | null)[];
}[] = [
  {
    bass: 45, // A2
    chord: [57, 60, 64, 71], // A3 C4 E4 B4
    melody: [76, null, 79, 81, 79, null, 76, null],
  },
  {
    bass: 41, // F2
    chord: [53, 57, 60, 64], // F3 A3 C4 E4
    melody: [76, null, 77, 76, 72, null, 74, null],
  },
  {
    bass: 48, // C3
    chord: [55, 60, 64, 62], // G3 C4 E4 D4
    melody: [79, null, 81, null, 84, null, 79, 76],
  },
  {
    bass: 43, // G2
    chord: [55, 59, 62, 64], // G3 B3 D4 E4
    melody: [74, null, 76, 74, 71, null, 72, 74],
  },
];

function BgmPlayerInner() {
  const pathname = usePathname();
  const track: BgmTrack = pathname?.startsWith("/senso") ? "senso" : "desk";

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sensoPhase, setSensoPhase] = useState<SensoPhase>("calm");

  const engineRef = useRef<AudioEngine | null>(null);
  const trackRef = useRef<BgmTrack>(track);
  const phaseRef = useRef<SensoPhase>(sensoPhase);
  const mutedRef = useRef<boolean>(isMuted);

  useEffect(() => {
    trackRef.current = track;
    if (engineRef.current) {
      engineRef.current.step = 0;
    }
  }, [track]);

  useEffect(() => {
    phaseRef.current = sensoPhase;
  }, [sensoPhase]);

  useEffect(() => {
    const onPhase = (e: Event) => {
      const custom = e as CustomEvent<SensoPhase>;
      if (custom.detail) setSensoPhase(custom.detail);
    };
    window.addEventListener("verdict-bgm-phase", onPhase);
    return () => window.removeEventListener("verdict-bgm-phase", onPhase);
  }, []);

  useEffect(() => {
    mutedRef.current = isMuted;
    setAudioMuted(isMuted);
  }, [isMuted]);

  const playFeltNote = useCallback(
    (
      engine: AudioEngine,
      freq: number,
      durationSec: number,
      volume: number,
      when: number,
      isPad = false
    ) => {
      const { ctx, busGain } = engine;
      const voiceGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(isPad ? 950 : 1850, when);

      const osc1 = ctx.createOscillator();
      osc1.type = isPad ? "triangle" : "sine";
      osc1.frequency.setValueAtTime(freq, when);

      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(isPad ? freq * 1.003 : freq * 2, when);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(isPad ? 0.55 : 0.14, when);

      const attack = isPad ? 0.45 : 0.022;
      voiceGain.gain.setValueAtTime(0.0001, when);
      voiceGain.gain.linearRampToValueAtTime(volume, when + attack);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, when + durationSec);

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(busGain);

      osc1.start(when);
      osc2.start(when);
      osc1.stop(when + durationSec + 0.05);
      osc2.stop(when + durationSec + 0.05);
    },
    []
  );

  const scheduleStep = useCallback(
    (engine: AudioEngine) => {
      const { ctx } = engine;
      if (ctx.state !== "running" || mutedRef.current) return;

      const isSenso = trackRef.current === "senso";
      const phase = phaseRef.current;
      const isBattle = isSenso && phase === "battle";
      const isFlashback = isSenso && phase === "flashback";
      const bars = isSenso ? SENSO_BARS : DESK_BARS;
      const stepInLoop = engine.step % (bars.length * 8);
      const barIdx = Math.floor(stepInLoop / 8);
      const beatStep = stepInLoop % 8;
      const bar = bars[barIdx];
      const now = ctx.currentTime + 0.03;

      // Downbeat warm bass + soft pad chord
      if (beatStep === 0) {
        playFeltNote(
          engine,
          mtof(bar.bass),
          2.8,
          isBattle ? 0.14 : isSenso ? 0.095 : 0.08,
          now,
          true
        );
        if (!isFlashback) {
          bar.chord.forEach((midi, idx) => {
            playFeltNote(
              engine,
              mtof(midi),
              2.9,
              isBattle ? 0.044 : isSenso ? 0.036 : 0.03,
              now + idx * 0.045,
              true
            );
          });
        }
      }

      // Battle octave pulse vs gentle chord arpeggio pulse
      if (isBattle) {
        playFeltNote(
          engine,
          mtof(bar.bass + (beatStep % 2 === 0 ? 0 : 12)),
          0.35,
          0.075,
          now
        );
      } else if (
        !isFlashback &&
        (beatStep === 2 || beatStep === 4 || beatStep === 6)
      ) {
        const arpMidi = bar.chord[(beatStep / 2) % bar.chord.length];
        playFeltNote(
          engine,
          mtof(arpMidi + (isSenso ? 12 : 0)),
          1.1,
          isSenso ? 0.04 : 0.028,
          now
        );
      }

      // Expressive felt piano melody line
      const melMidi = bar.melody[beatStep];
      if (melMidi !== null) {
        playFeltNote(
          engine,
          mtof(melMidi),
          isSenso ? 1.55 : 1.25,
          isFlashback ? 0.055 : isBattle ? 0.08 : isSenso ? 0.068 : 0.048,
          now
        );
      }

      engine.step += 1;
    },
    [playFeltNote]
  );

  const initEngine = useCallback((): AudioEngine => {
    if (engineRef.current) return engineRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // Warm room echo / reverb-like tail
    const busGain = ctx.createGain();
    busGain.gain.setValueAtTime(1, ctx.currentTime);

    const dryFilter = ctx.createBiquadFilter();
    dryFilter.type = "lowpass";
    dryFilter.frequency.setValueAtTime(2200, ctx.currentTime);
    busGain.connect(dryFilter);
    dryFilter.connect(masterGain);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.32, ctx.currentTime);
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.setValueAtTime(950, ctx.currentTime);

    busGain.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(masterGain);

    // Soft late-night vinyl / rain floor ambiance
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.setValueAtTime(520, ctx.currentTime);
    noiseFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.012, ctx.currentTime);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    whiteNoise.start();

    const engine: AudioEngine = {
      ctx,
      masterGain,
      busGain,
      noiseGain,
      intervalId: null,
      step: 0,
    };

    engine.intervalId = window.setInterval(() => {
      scheduleStep(engine);
    }, 390);

    engineRef.current = engine;
    return engine;
  }, [scheduleStep]);

  const startOrResume = useCallback(async () => {
    if (mutedRef.current) return;
    const engine = initEngine();
    if (engine.ctx.state === "suspended") {
      await engine.ctx.resume();
    }
    const now = engine.ctx.currentTime;
    engine.masterGain.gain.cancelScheduledValues(now);
    engine.masterGain.gain.setValueAtTime(
      Math.max(0.0001, engine.masterGain.gain.value),
      now
    );
    engine.masterGain.gain.linearRampToValueAtTime(0.85, now + 1.1);
    setIsPlaying(true);
  }, [initEngine]);

  // Auto-unlock on first user gesture (respects browser autoplay policy)
  useEffect(() => {
    const unlock = () => {
      if (!mutedRef.current) {
        void startOrResume();
      }
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [startOrResume]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      const engine = engineRef.current;
      if (engine) {
        if (engine.intervalId !== null) window.clearInterval(engine.intervalId);
        void engine.ctx.close();
        engineRef.current = null;
      }
    };
  }, []);

  const toggleBgm = async () => {
    if (isMuted || !isPlaying) {
      mutedRef.current = false;
      setAudioMuted(false);
      setIsMuted(false);
      await startOrResume();
      return;
    }

    mutedRef.current = true;
    setAudioMuted(true);
    setIsMuted(true);
    setIsPlaying(false);
    const engine = engineRef.current;
    if (engine) {
      const now = engine.ctx.currentTime;
      engine.masterGain.gain.cancelScheduledValues(now);
      engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
      engine.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  };

  const isSensoPage = track === "senso";

  return (
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => void toggleBgm()}
      aria-label={isPlaying && !isMuted ? "Mute background music" : "Play background music"}
      className={`fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-mono shadow-lg backdrop-blur-md border transition-all cursor-pointer ${
        isSensoPage
          ? "bg-[#1a1412]/85 text-[#f7eedc] border-washi-coral/50 hover:border-washi-butter"
          : "bg-paper-card/90 text-ink-primary border-paper-line hover:bg-paper-card"
      }`}
    >
      {isPlaying && !isMuted ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-stamp-guilty animate-pulse" />
          <span>
            {isSensoPage
              ? sensoPhase === "battle"
                ? "Audio · Boss Fight!"
                : "Audio · Senso OST"
              : "Audio · Cozy Desk"}
          </span>
        </>
      ) : isMuted ? (
        <>
          <VolumeX className="h-3.5 w-3.5 text-ink-muted" />
          <span>Audio Off</span>
        </>
      ) : (
        <>
          <Music2 className="h-3.5 w-3.5 text-stamp-guilty" />
          <span>Tap for Audio</span>
        </>
      )}
    </button>
  );
}

export function BgmPlayer() {
  return (
    <Suspense fallback={null}>
      <BgmPlayerInner />
    </Suspense>
  );
}
