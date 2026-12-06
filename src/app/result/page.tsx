"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, RotateCcw, Sparkles } from "lucide-react";
import { useVerdict } from "@/context/VerdictContext";
import { analyzePsychology } from "@/lib/psychology";
import { NotebookShell } from "@/components/notebook/NotebookShell";
import { PsychMeter } from "@/components/notebook/PsychMeter";
import { WashiTape } from "@/components/notebook/WashiTape";

export default function ResultPage() {
    const { decisions, signals, hydrated, resetNotebook } = useVerdict();

    if (!hydrated) {
        return (
            <NotebookShell showProgress={false}>
                <div className="p-12 text-center font-hand text-2xl text-ink-muted">
                    Reading your margin notes...
                </div>
            </NotebookShell>
        );
    }

    if (decisions.length === 0) {
        return (
            <NotebookShell showProgress={false}>
                <div className="p-8 sm:p-12 text-center space-y-5">
                    <Sparkles className="h-8 w-8 text-stamp-guilty mx-auto" />
                  <h1 className="font-serif text-3xl font-semibold text-ink-primary">
                    Your Notebook Is Still Blank
                    </h1>
                    <p className="text-sm sm:text-base text-ink-muted max-w-md mx-auto">
                        Stamp a verdict in at least one case first so the quiet profile engine can see how you judge people.
                    </p>
                    <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-5 py-2.5 text-sm font-semibold"
                    >
                        <BookOpen className="h-4 w-4" />
                        Open the Casebook
                    </Link>
                </div>
            </NotebookShell>
        );
    }

    const profile = analyzePsychology(decisions, signals);

    return (
        <NotebookShell showProgress={false}>
            <div className="p-6 sm:p-10 space-y-10">
                {/* Header card */}
                <motion.div 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative rounded-2xl border border-paper-line bg-paper-bg/90 p-6 sm:p-8 text-center space-y-3"
                >
                    <WashiTape
                    color="coral"
                    rotate={-3}
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5"
                    />

                    <span className="inline-block rounded-full bg-paper-kraft border border-paper-line px-3.5 py-1 font-mono text-xs text-ink-muted uppercase tracking-wider">
                        Psychological Profile · {profile.deliberationStyle}
                    </span>

                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink-primary">
                        {profile.archetypeTitle}
                    </h1>

                    <p className="font-hand text-2xl text-stamp-guilty">
                        {profile.headlineInsight}
                    </p>

                    <p className="text-sm sm:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed pt-1">
                        {profile.summaryParagraph}
                    </p>
                </motion.div>

                {/* Trait Meters */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-ink-primary">
              What Guided Your Pen
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              {decisions.length} / 3 cases stamped
            </span>
          </div>
          <PsychMeter scores={profile.scores} />
        </section>

        {/* Quiet Observations */}
        <section className="rounded-2xl border border-paper-line bg-washi-butter/20 p-5 sm:p-6 space-y-3">
          <h2 className="font-serif text-lg font-semibold text-ink-primary">
            Quiet Observations From Your Desk
          </h2>
          <ul className="space-y-2 text-sm text-ink-primary">
            {profile.quietObservations.map((obs, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-stamp-guilty mt-0.5">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{obs}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Case Reflections */}
        <section className="space-y-4">
          <h2 className="font-serif text-xl font-semibold text-ink-primary">
            Your Stamped Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profile.caseReflections.map((item) => (
              <div
                key={item.caseId}
                className="rounded-xl border border-paper-line bg-paper-bg/80 p-4 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {item.suspectName}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase border ${
                        item.verdict === "guilty"
                          ? "border-stamp-guilty text-stamp-guilty bg-washi-coral/20"
                          : "border-stamp-innocent text-stamp-innocent bg-washi-sage/20"
                      }`}
                    >
                      {item.verdict === "guilty" ? "Guilty" : "Not Guilty"}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-ink-primary">
                    {item.caseTitle}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {item.reflection}
                  </p>
                </div>
                <p className="pt-2 border-t border-dashed border-paper-line font-hand text-base text-ink-primary">
                  “{item.reasonLabel}”
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer actions */}
        <div className="pt-4 border-t border-dashed border-paper-line flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-paper-line bg-paper-bg px-4 py-2.5 text-sm font-medium text-ink-primary hover:bg-paper-kraft/50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Casebook
          </Link>

          <Link
            href="/"
            onClick={resetNotebook}
            className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Notebook &amp; Replay
          </Link>
        </div>
      </div>
    </NotebookShell>
  );
}