# The Verdict

> *A cozy, washi-taped indie detective notebook where there are no right or wrong answers — only a quiet mirror of how your mind judges people.*

**Live Demo:** https://the-verdict-sooty.vercel.app  
**Repository:** https://github.com/js7818488-code/The-Verdict

---

## What This Is

**The Verdict** is an interactive mystery and psychological-profiling web experience built with Next.js, TypeScript, Tailwind CSS v4, Framer Motion, HTML5 2D Canvas, and Web Audio API.

- **9-Beat Scroll Story (`/`):** Scroll-driven desk-to-midnight storytelling with live animated `<canvas>` scenes (`CaseSceneCanvas`) for each dossier.
- **3 Ambiguous Mini-Cases (`/case/[id]` & `/case/[id]/decide`):** Examine suspect Polaroids, audio transcripts, receipts, and margin clues for *Clara Vance*, *Julian Mercer*, and *Maren Lindqvist*, then stamp **Guilty** or **Not Guilty** and record what pulled your instinct.
- **Hidden Psychology Engine (`/result`):** Quietly observes which clue categories you open first, how long you dwell on each slip, and your deliberation pace to build a breakdown across four traits (*Appearance*, *Confidence*, *Logic*, and *Intuition*) and reveal your detective archetype.
- **Secret Case 04 (`/senso`):** Accessible via the low-key link below the cases grid (sealed with a passphrase) — a scroll-choreographed 2D Canvas action & story sequence with a dynamic boss battle, flashback, aerial flight, and ending.
- **Procedural Web Audio BGM & SFX:** Zero-dependency Web Audio synthesizer (`BgmPlayer.tsx` & `soundFx.ts`) with automatic mood shifts between cozy desk ambiance, emotional OST, and battle intensity, plus mute control in the bottom-right corner.

---

## Tech Stack

- **Framework:** Next.js 16 (`16.4.6`, App Router, Turbopack, Cache Components)
- **UI & Animation:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
- **Graphics & Audio:** HTML5 2D Canvas & Web Audio API

---

## How to Run Locally (Rebuild from Source)

### Prerequisites
- **Node.js** 18+ (20+ recommended) and **npm**

### Setup & Run

```bash
# 1. Clone the repository
git clone https://github.com/js7818488-code/The-Verdict.git
cd The-Verdict

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

*(Windows PowerShell note: if script execution policy blocks `npm`, use `npm.cmd install` and `npm.cmd run dev`.)*

### Production Build

```bash
npm run build
npm run start
```

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # 9-beat scroll story + cases selection
│   ├── layout.tsx                # Fonts, VerdictProvider, global BgmPlayer
│   ├── globals.css               # Paper-desk palette & custom CSS helpers
│   ├── case/[id]/page.tsx        # Case dossier & expandable evidence slips
│   ├── case/[id]/decide/page.tsx # Ink stamp verdict desk
│   ├── result/page.tsx           # Psychological profile & reflections
│   └── senso/page.tsx            # Password-gated Secret Case 04 (2D Canvas)
├── components/
│   ├── BgmPlayer.tsx             # Procedural Web Audio BGM with mood shifts
│   ├── CaseSceneCanvas.tsx       # Animated canvas previews for cases 01-03
│   └── notebook/                 # NotebookShell, Polaroid, EvidenceCard, PsychMeter, WashiTape
├── context/VerdictContext.tsx    # Behavioral signal & verdict state store
├── data/cases.ts                 # Case files, evidence items & reflections
├── lib/
│   ├── psychology.ts             # Scoring & archetype analysis engine
│   ├── soundFx.ts                # Synthesized UI & battle SFX triggers
│   └── useSlowScroll.ts          # Inertial wheel damping for smooth scrollytelling
└── types/verdict.ts              # Shared TypeScript interfaces
```
