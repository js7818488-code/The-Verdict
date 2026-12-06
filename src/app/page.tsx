"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { CASES } from "@/data/cases";
import { useVerdict } from "@/context/VerdictContext";
import { CaseSceneCanvas } from "@/components/CaseSceneCanvas";
import { CaseFile } from "@/types/verdict";
import { useSlowScroll } from "@/lib/useSlowScroll";

const BEAT_WORDS =
  "Every suspect looks innocent in soft morning light - until you start noticing what goes unsaid.".split(
    " "
  );

const CHAPTER_TARGETS = [
  { pct: 0.0, label: "01 · Kinetic Title" },
  { pct: 0.15, label: "02 · Ink Stroke" },
  { pct: 0.28, label: "03 · Suspect Deck" },
  { pct: 0.42, label: "04 · Suspects Wall" },
  { pct: 0.54, label: "05 · Midnight Desk" },
  { pct: 0.63, label: "06 · Floating Clues" },
  { pct: 0.73, label: "07 · The Twist" },
  { pct: 0.83, label: "08 · Your Lens" },
  { pct: 0.99, label: "09 · Casebook" },
];

const SHOWCASE_CARDS = [
  {
    id: "sp-1",
    title: "Clara Vance · 01",
    whisper: "“Calm smile · 05:18 AM”",
    pos: "left-[6%] w-36 sm:w-44",
    range: [95, -45] as [number, number],
    rot: -2,
    dof: true,
    tone: "bg-[#f3e2c7]",
  },
  {
    id: "sp-2",
    title: "Julian Mercer · 02",
    whisper: "“Ink-stained thumb”",
    pos: "right-[10%] sm:right-[16%] w-44 sm:w-56",
    range: [110, -55] as [number, number],
    rot: 2,
    dof: false,
    tone: "bg-[#cfe0c8]",
  },
  {
    id: "sp-3",
    title: "Maren Lindqvist · 03",
    whisper: "“Quietly certain”",
    pos: "left-[14%] sm:left-[20%] w-40 sm:w-52",
    range: [135, -50] as [number, number],
    rot: -2,
    dof: false,
    tone: "bg-[#d8e0e7]",
  },
  {
    id: "sp-4",
    title: "04:39 AM Latch",
    whisper: "“Opened from inside.”",
    pos: "right-[6%] sm:right-[10%] w-36 sm:w-44",
    range: [155, -40] as [number, number],
    rot: 2,
    dof: true,
    tone: "bg-[#efe3ce]",
  },
  {
    id: "sp-5",
    title: "Hidden Orchid Roots",
    whisper: "“Sketched before theft.”",
    pos: "left-[8%] sm:left-[12%] w-40 sm:w-48",
    range: [175, -35] as [number, number],
    rot: -2,
    dof: false,
    tone: "bg-[#fff5cf]",
  },
  {
    id: "sp-6",
    title: "Crooked Typewriter 'e'",
    whisper: "“Locked upper stacks.”",
    pos: "right-[18%] sm:right-[24%] w-40 sm:w-48",
    range: [190, -30] as [number, number],
    rot: 2,
    dof: true,
    tone: "bg-[#fdf2ef]",
  },
];

function WordToken({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = 0.59 + (index / total) * 0.07;
  const end = start + 0.025;
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  const y = useTransform(progress, [start, end], [4, 0]);
  const filter = useTransform(progress, [start, end], ["blur(2.5px)", "blur(0px)"]);

  return (
    <motion.span style={{ opacity, y, filter }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

function ShowcaseItem({
  item,
  progress,
}: {
  item: (typeof SHOWCASE_CARDS)[number];
  progress: MotionValue<number>;
}) {
  const topPct = useTransform(progress, [0.34, 0.5], item.range);
  const top = useTransform(topPct, (v) => `${v}%`);

  return (
    <motion.div
      style={{ top, rotate: item.rot }}
      whileHover={{ scale: 1.06, filter: "blur(0px)", opacity: 1, zIndex: 40 }}
      className={`group absolute ${item.pos} rounded-lg bg-paper-card text-ink-primary p-2.5 pb-3 shadow-2xl border border-paper-line cursor-pointer transition-all ${
        item.dof ? "blur-[1px] opacity-80" : "opacity-100"
      }`}
    >
      <div
        className={`h-24 sm:h-32 rounded-xs ${item.tone} flex items-center justify-center p-2 text-center`}
      >
        <span className="font-hand text-lg text-ink-primary">{item.title}</span>
      </div>
      <p className="mt-1.5 text-[10px] text-center font-mono text-stamp-guilty opacity-0 group-hover:opacity-100 transition-opacity">
        {item.whisper}
      </p>
    </motion.div>
  );
}

function CaseScrollCard({
  caseItem,
  index,
  progress,
  isCompleted,
}: {
  caseItem: CaseFile;
  index: number;
  progress: MotionValue<number>;
  isCompleted: boolean;
}) {
  const start = 0.89 + index * 0.035;
  const end = start + 0.035;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [44, 0]);
  const scale = useTransform(progress, [start, end], [0.92, 1]);

  const accentBadge =
    index === 0
      ? "text-stamp-guilty"
      : index === 1
        ? "text-stamp-innocent"
        : "text-[#5d7b8c]";
  const tapeStyle =
    index === 0
      ? "bg-washi-coral/85 -rotate-3 left-5"
      : index === 1
        ? "bg-washi-sage/85 rotate-2 right-5"
        : "bg-washi-sky/85 -rotate-2 left-1/2 -translate-x-1/2";

  return (
    <motion.div style={{ opacity, y, scale }}>
      <Link
        href={`/case/${caseItem.id}`}
        className="group block text-left rounded-2xl bg-paper-card border border-paper-line p-4 shadow-md hover:-translate-y-1.5 hover:shadow-xl transition-all relative"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none h-4 w-14 absolute -top-2 z-10 ${tapeStyle}`}
        />

        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-paper-line bg-[#221c18] mb-3">
          <CaseSceneCanvas theme={caseItem.suspect.polaroidTheme} />
          <span className="absolute top-2 right-2 rounded-full bg-[#1b1613]/80 text-washi-butter px-2 py-0.5 font-mono text-[9px] tracking-wider flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-washi-coral animate-pulse" />
            LIVE SCENE
          </span>
          {isCompleted && (
            <span className="absolute bottom-2 left-2 rounded-md bg-stamp-innocent text-paper-card px-2 py-0.5 font-mono text-[10px] font-semibold">
              STAMPED
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted mb-1">
          <span className={`font-semibold uppercase ${accentBadge}`}>
            {caseItem.numberLabel}
          </span>
          <span>{caseItem.suspect.name}</span>
        </div>

        <h3 className="font-serif text-lg font-semibold text-ink-primary">
          {caseItem.title}
        </h3>
        <p className="text-xs text-ink-muted mt-1 leading-relaxed line-clamp-2">
          {caseItem.setting}
        </p>

        <div className="mt-3 pt-2.5 border-t border-dashed border-paper-line flex items-center justify-between text-xs font-semibold text-ink-primary">
          <span>{isCompleted ? "Review Dossier" : "Play Case"}</span>
          <ArrowRight
            className={`h-3.5 w-3.5 group-hover:translate-x-1 transition-transform ${accentBadge}`}
          />
        </div>
      </Link>
    </motion.div>
  );
}

export default function LandingPage() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { decisions, resetNotebook } = useVerdict();
  const [activeDot, setActiveDot] = useState(0);

  useSlowScroll({ speedMultiplier: 0.6, maxStep: 90, ease: 0.075 });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Liquid inertia smoothing (lerp feel!)
  const smooth = useSpring(scrollYProgress, {
    stiffness: 36,
    damping: 28,
    restDelta: 0.0004,
  });

  useMotionValueEvent(smooth, "change", (p) => {
    const idx =
      p < 0.1
        ? 0
        : p < 0.21
          ? 1
          : p < 0.35
            ? 2
            : p < 0.5
              ? 3
              : p < 0.59
                ? 4
                : p < 0.7
                  ? 5
                  : p < 0.79
                    ? 6
                    : p < 0.88
                      ? 7
                      : 8;
    setActiveDot((prev) => (prev === idx ? prev : idx));
  });

  const jumpTo = (pct: number) => {
    window.dispatchEvent(new Event("verdict-stop-slow-scroll"));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: pct * maxScroll, behavior: "smooth" });
  };

  // Seamless Cream -> Midnight -> Morning Cream background morph
  const bgColor = useTransform(
    smooth,
    [0, 0.31, 0.38, 0.85, 0.91],
    ["#f8f3e8", "#f8f3e8", "#161311", "#161311", "#f3ecdd"]
  );
  const topBarWidth = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const skipOpacity = useTransform(smooth, [0.85, 0.89], [1, 0]);
  const skipPointer = useTransform(
    smooth,
    (v): "auto" | "none" => (v > 0.88 ? "none" : "auto")
  );

  // Beat 01: Kinetic Title + Rotating Pill
  const b1Opacity = useTransform(smooth, [0.08, 0.11], [1, 0]);
  const echoL1X = useTransform(smooth, [0, 0.09], [0, -18]);
  const echoL2X = useTransform(smooth, [0, 0.09], [0, -36]);
  const echoR1X = useTransform(smooth, [0, 0.09], [0, 18]);
  const echoR2X = useTransform(smooth, [0, 0.09], [0, 36]);
  const kineticScale = useTransform(smooth, [0, 0.09], [1, 1.12]);
  const pillRotate = useTransform(smooth, [0, 0.09], [-26, 0]);

  // Beat 02: Scroll-Drawn Ink Stroke
  const b2Opacity = useTransform(smooth, [0.08, 0.11, 0.19, 0.22], [0, 1, 1, 0]);
  const pathLength = useTransform(smooth, [0.1, 0.2], [0, 1]);

  // Beat 03: Stacked Card Deck
  const b3Opacity = useTransform(smooth, [0.19, 0.22, 0.33, 0.36], [0, 1, 1, 0]);
  const stack1Scale = useTransform(smooth, [0.23, 0.275], [1, 0.93]);
  const stack1Rot = useTransform(smooth, [0.23, 0.275], [0, -2.5]);
  const stack2Y = useTransform(
    smooth,
    [0.23, 0.275, 0.285, 0.33],
    ["115%", "0%", "0%", "-10%"]
  );
  const stack2Scale = useTransform(smooth, [0.285, 0.33], [1, 0.94]);
  const stack3Y = useTransform(smooth, [0.285, 0.33], ["115%", "0%"]);

  // Beat 04: Suspects Wall
  const b4Opacity = useTransform(smooth, [0.34, 0.37, 0.48, 0.51], [0, 1, 1, 0]);
  const b4Pointer = useTransform(
    smooth,
    (v): "auto" | "none" => (v >= 0.35 && v <= 0.5 ? "auto" : "none")
  );

  // Beats 05–08: Lamp-lit Desk World
  const deskOpacity = useTransform(smooth, [0.48, 0.51, 0.86, 0.89], [0, 1, 1, 0]);
  const artScale = useTransform(smooth, [0.49, 0.87], [1, 1.24]);
  const b5TitleOpacity = useTransform(smooth, [0.49, 0.52, 0.57, 0.6], [0, 1, 1, 0]);
  const b6CluesOpacity = useTransform(smooth, [0.58, 0.61, 0.68, 0.71], [0, 1, 1, 0]);
  const b6SubOpacity = useTransform(smooth, [0.64, 0.67], [0, 1]);
  const clue1X = useTransform(smooth, [0.58, 0.64], [-90, 0]);
  const clue2X = useTransform(smooth, [0.58, 0.64], [90, 0]);
  const b7ClashOpacity = useTransform(smooth, [0.69, 0.72, 0.77, 0.8], [0, 1, 1, 0]);
  const guiltyX = useTransform(smooth, [0.69, 0.74], [-80, 0]);
  const innocentX = useTransform(smooth, [0.69, 0.74], [80, 0]);
  const b8MetersOpacity = useTransform(smooth, [0.78, 0.81, 0.86, 0.89], [0, 1, 1, 0]);
  const bar1W = useTransform(smooth, [0.8, 0.82], ["0%", "86%"]);
  const bar2W = useTransform(smooth, [0.813, 0.833], ["0%", "68%"]);
  const bar3W = useTransform(smooth, [0.826, 0.846], ["0%", "54%"]);
  const bar4W = useTransform(smooth, [0.839, 0.859], ["0%", "42%"]);

  // Beat 09: 3 Clickable Case Cards
  const casesOpacity = useTransform(smooth, [0.87, 0.9], [0, 1]);
  const casesPointer = useTransform(
    smooth,
    (v): "auto" | "none" => (v > 0.88 ? "auto" : "none")
  );

  const allCompleted = decisions.length >= CASES.length;

  return (
    <div
      ref={trackRef}
      style={{ minHeight: "10000vh" }}
      className="relative w-full min-h-[10000vh]"
    >
      <motion.div
        style={{ backgroundColor: bgColor }}
        className="sticky top-0 h-screen w-full overflow-hidden"
      >
        {/* Top scroll hairline */}
        <motion.div
          style={{ width: topBarWidth }}
          className="fixed top-0 left-0 h-1 bg-stamp-guilty z-50"
        />

        {/* Clickable Side Chapter Dots (01 -> 09) */}
        <nav
          aria-label="Scroll Chapters"
          className="hidden sm:flex flex-col gap-2 fixed right-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-paper-card/85 backdrop-blur border border-paper-line px-1.5 py-2.5 shadow-md"
        >
          {CHAPTER_TARGETS.map((c, idx) => (
            <button
              key={c.label}
              type="button"
              title={c.label}
              onClick={() => jumpTo(c.pct)}
              className={`rounded-full transition-all cursor-pointer ${
                activeDot === idx
                  ? "h-4 w-2.5 bg-stamp-guilty"
                  : "h-2 w-2 bg-paper-line hover:bg-ink-muted"
              }`}
            />
          ))}
        </nav>

        {/* Skip to Cases Pill */}
        <motion.button
          type="button"
          style={{ opacity: skipOpacity, pointerEvents: skipPointer }}
          onClick={() => jumpTo(0.995)}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-ink-primary/90 text-paper-card border border-ink-muted/30 px-4 py-2 font-mono text-[11px] shadow-lg hover:bg-stamp-guilty transition-colors cursor-pointer"
        >
          Skip to Cases ↓
        </motion.button>

        {/* BEAT 01: KINETIC TITLE */}
        <motion.section
          style={{ opacity: b1Opacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4"
        >
          <motion.div
            style={{ scale: kineticScale }}
            className="flex items-center justify-center font-serif font-black tracking-tight text-ink-primary leading-none text-5xl sm:text-8xl"
          >
            <motion.span style={{ x: echoL2X }} className="opacity-15 text-stamp-guilty">
              V
            </motion.span>
            <motion.span style={{ x: echoL1X }} className="opacity-35 text-ink-muted">
              V
            </motion.span>
            <span className="px-1">VERDICT</span>
            <motion.span style={{ x: echoR1X }} className="opacity-35 text-ink-muted">
              T
            </motion.span>
            <motion.span style={{ x: echoR2X }} className="opacity-15 text-stamp-innocent">
              T
            </motion.span>
          </motion.div>

          <motion.div
            style={{ rotate: pillRotate }}
            className="mt-8 rounded-md bg-ink-primary text-paper-card px-5 py-2.5 font-mono text-xs tracking-widest uppercase shadow-lg"
          >
            SCROLL TO OPEN DOSSIER
          </motion.div>

          <p className="mt-6 font-hand text-2xl text-ink-muted">
            Keep scrolling down - 9 discoveries ahead ↓
          </p>
        </motion.section>

        {/* BEAT 02: SCROLL-DRAWN SVG INK STROKE */}
        <motion.section
          style={{ opacity: b2Opacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <svg
            viewBox="0 0 1000 620"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <motion.path
              d="M -40 120 C 180 40, 290 290, 480 210 C 660 135, 580 -10, 440 80 C 310 165, 520 420, 740 310 C 920 220, 810 80, 690 190 C 570 300, 760 540, 1040 430"
              fill="none"
              stroke="#bfd3b5"
              strokeWidth="26"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>
          <div className="relative z-10 text-center max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-paper-kraft border border-paper-line px-3 py-1 font-mono text-[11px] text-ink-muted">
              02/09 · THE INK TRAIL
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold text-ink-primary leading-[1.06]">
              The Line That Follows Your First Instinct
            </h2>
            <p className="font-hand text-2xl text-stamp-guilty">
              Every time you hesitate, reach for a receipt, or linger on a face-you leave a trail.
            </p>
          </div>
        </motion.section>

        {/* BEAT 03: STACKED SUSPECT CARD DECK */}
        <motion.section
          style={{ opacity: b3Opacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 sm:p-8"
        >
          <div className="relative w-full max-w-3xl h-[76vh] max-h-[480px]">
            <motion.div
              style={{ scale: stack1Scale, rotate: stack1Rot }}
              className="absolute inset-0 rounded-3xl bg-[#29221d] text-paper-card border border-[#4a3e35] shadow-2xl p-8 flex flex-col justify-between"
            >
              <span className="font-mono text-xs text-washi-coral">CARD 01 · APPEARANCE</span>
              <div className="space-y-2 max-w-md">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                  Calm Looks Innocent
                </h3>
                <p className="text-sm text-paper-line">
                  A tidy braid, a chamomile mug, and zero mud on the boots.
                </p>
              </div>
              <span className="font-hand text-xl text-washi-butter">
                Keep scrolling to stack the next card...
              </span>
            </motion.div>

            <motion.div
              style={{ y: stack2Y, scale: stack2Scale }}
              className="absolute inset-0 rounded-3xl bg-[#344940] text-paper-card border border-[#527364] shadow-2xl p-8 flex flex-col justify-between"
            >
              <span className="font-mono text-xs text-washi-sage">CARD 02 · CONFIDENCE</span>
              <div className="space-y-2 max-w-md">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                  Wit Sounds Honest
                </h3>
                <p className="text-sm text-[#dce7d6]">
                  Polished charm often outruns messy facts.
                </p>
              </div>
              <span className="font-hand text-xl text-washi-butter">
                One more card underneath...
              </span>
            </motion.div>

            <motion.div
              style={{ y: stack3Y }}
              className="absolute inset-0 rounded-3xl bg-paper-card text-ink-primary border border-paper-line shadow-2xl p-8 flex flex-col justify-between"
            >
              <span className="font-mono text-xs text-[#5d7b8c]">CARD 03 · PAPER TRAILS</span>
              <div className="space-y-2 max-w-md">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                  Receipts Don&apos;t Blink
                </h3>
                <p className="text-sm text-ink-muted">Do cold timestamps overrule your gut?</p>
              </div>
              <span className="font-hand text-xl text-stamp-guilty">
                Next: meet the suspects...
              </span>
            </motion.div>
          </div>
        </motion.section>

        {/* BEAT 04: SUSPECTS SHOWCASE PARALLAX WALL */}
        <motion.section
          style={{ opacity: b4Opacity, pointerEvents: b4Pointer }}
          className="text-paper-card absolute inset-0 overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-washi-butter mb-2">
              04/09 · HOVER A PORTRAIT
            </span>
            <h2 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight drop-shadow-lg">
              Suspects
            </h2>
          </div>

          <div className="relative w-full h-full z-10">
            {SHOWCASE_CARDS.map((item) => (
              <ShowcaseItem key={item.id} item={item} progress={smooth} />
            ))}
          </div>
        </motion.section>

        {/* BEATS 05–08: LAMP-LIT DESK WORLD */}
        <motion.div
          style={{ opacity: deskOpacity }}
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <motion.div style={{ scale: artScale }} className="w-full h-full">
            <svg
              viewBox="0 0 1200 760"
              className="w-full h-full object-cover"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id="lampGlow" cx="50%" cy="38%" r="58%">
                  <stop offset="0%" stopColor="#f6cf7d" stopOpacity="0.45" />
                  <stop offset="45%" stopColor="#7c5234" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#14100d" stopOpacity="0.96" />
                </radialGradient>
              </defs>
              <rect width="1200" height="760" fill="#182028" />
              <polygon points="0,410 1200,410 1200,760 0,760" fill="#2b1e16" />
              <rect width="1200" height="760" fill="url(#lampGlow)" />
            </svg>
          </motion.div>

          <motion.div
            style={{ opacity: b5TitleOpacity }}
            className="absolute left-6 sm:left-12 bottom-12 z-20 max-w-xl"
          >
            <span className="inline-block rounded-full bg-washi-butter/20 border border-washi-butter/45 px-3 py-1 font-mono text-[11px] text-washi-butter mb-3">
              05/09 · CASEBOOK NO. 04
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl font-bold text-paper-card">
              The Verdict
            </h2>
            <p className="mt-2 font-hand text-2xl text-washi-coral">
              Step inside the midnight desk.
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: b6CluesOpacity }}
            className="absolute inset-0 z-30 flex items-center justify-center px-6"
          >
            <motion.div
              style={{ x: clue1X, rotate: -6 }}
              className="hidden sm:block absolute left-8 top-14 w-48 rounded-sm bg-white text-ink-primary p-3 shadow-2xl"
            >
              <p className="font-hand text-base text-center">Dawn Polaroid · “Too calm?”</p>
            </motion.div>
            <motion.div
              style={{ x: clue2X, rotate: 4 }}
              className="hidden sm:block absolute right-10 top-16 w-52 rounded-xl bg-[#fff5cf] text-ink-primary p-3 shadow-2xl"
            >
              <p className="font-mono text-[10px] text-ink-muted">EX-01C · RECEIPT</p>
              <p className="text-xs font-semibold mt-1">Latch: 04:39 · Bus: 04:25</p>
            </motion.div>

            <div className="max-w-2xl text-center space-y-4">
              <p className="font-serif text-2xl sm:text-4xl text-paper-card leading-snug">
                {BEAT_WORDS.map((word, idx) => (
                  <WordToken
                    key={idx}
                    word={word}
                    index={idx}
                    total={BEAT_WORDS.length}
                    progress={smooth}
                  />
                ))}
              </p>
              <motion.p style={{ opacity: b6SubOpacity }} className="font-hand text-2xl text-washi-butter">
                A calm smile can hide panic. A receipt can blame the wrong clock.
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: b7ClashOpacity }}
            className="absolute inset-0 z-30 flex items-center justify-center px-6 text-center"
          >
            <div className="max-w-3xl space-y-6">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <motion.div
                  style={{ x: guiltyX, rotate: -5 }}
                  className="rounded-xl border-4 border-stamp-guilty bg-[#2a1815]/90 px-6 py-3 font-serif text-3xl font-bold text-washi-coral tracking-widest"
                >
                  GUILTY
                </motion.div>
                <span className="font-hand text-3xl text-washi-butter">vs</span>
                <motion.div
                  style={{ x: innocentX, rotate: 5 }}
                  className="rounded-xl border-4 border-stamp-innocent bg-[#15241d]/90 px-6 py-3 font-serif text-3xl font-bold text-washi-sage tracking-widest"
                >
                  NOT GUILTY
                </motion.div>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-paper-card font-semibold">
                Here&apos;s the twist: there is no answer key.
              </h2>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: b8MetersOpacity }}
            className="absolute inset-0 z-30 flex items-center justify-center px-6"
          >
            <div className="max-w-xl w-full rounded-2xl bg-paper-card/95 text-ink-primary border border-paper-line p-6 shadow-2xl space-y-3.5">
              <p className="font-mono text-[11px] text-stamp-guilty font-semibold">
                08/09 · AT THE END, IT REVEALS YOUR LENS
              </p>
              {[
                { label: "Appearance & Poise", w: bar1W, color: "bg-[#e69480]" },
                { label: "Voice & Confidence", w: bar2W, color: "bg-[#e3bd5c]" },
                { label: "Logic & Paper Trails", w: bar3W, color: "bg-[#7fa8bf]" },
                { label: "Intuition & Subtext", w: bar4W, color: "bg-[#87ad7d]" },
              ].map((m) => (
                <div key={m.label}>
                  <div className="text-xs font-semibold mb-1">{m.label}</div>
                  <div className="h-2.5 rounded-full bg-paper-kraft overflow-hidden">
                    <motion.div style={{ width: m.w }} className={`h-full rounded-full ${m.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* BEAT 09: 3 CLICKABLE LIVE-SCENE CASE CARDS */}
        <motion.div
          style={{ opacity: casesOpacity, pointerEvents: casesPointer }}
          className="desk-grid text-ink-primary absolute inset-0 w-full h-full overflow-y-auto px-4 py-8 sm:px-8"
        >
          <div className="max-w-5xl mx-auto min-h-full flex flex-col justify-start sm:justify-center space-y-6">
            <div className="text-center space-y-2">
              <span className="inline-block rounded-full bg-paper-kraft border border-paper-line px-3.5 py-1 font-mono text-xs text-ink-muted">
                09/09 · SELECT A DOSSIER TO PLAY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-primary">
                Three Unsolved Notebooks
              </h2>
              <p className="font-hand text-2xl text-stamp-guilty">
                Click any case picture below to begin your judgment.
              </p>

              {allCompleted && (
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/result"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-5 py-2.5 text-sm font-semibold shadow-sm"
                  >
                    <Sparkles className="h-4 w-4 text-washi-butter" />
                    View Your Psychological Profile
                  </Link>
                  <button
                    type="button"
                    onClick={resetNotebook}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-paper-card border border-paper-line px-4 py-2.5 text-sm text-ink-muted hover:text-ink-primary cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Casebook
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-4">
              {CASES.map((caseItem, idx) => (
                <CaseScrollCard
                  key={caseItem.id}
                  caseItem={caseItem}
                  index={idx}
                  progress={smooth}
                  isCompleted={decisions.some((d) => d.caseId === caseItem.id)}
                />
              ))}
            </div>

            <div className="pt-4 border-t border-dashed border-paper-line text-center pb-6">
              <p className="font-mono text-xs text-ink-muted">
                <span className="font-semibold text-ink-primary">4th secret case:</span>{" "}
                <Link
                  href="/senso"
                  className="underline decoration-dotted underline-offset-4 text-stamp-guilty hover:text-ink-primary transition-colors"
                >
                  lowkey only for senso (locked fr) →
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
