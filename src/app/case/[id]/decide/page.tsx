"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Gavel, ShieldCheck } from "lucide-react";
import { CASES } from "@/data/cases";
import { useVerdict } from "@/context/VerdictContext";
import { playSfx } from "@/lib/soundFx";
import { VerdictChoice } from "@/types/verdict";
import { NotebookShell } from "@/components/notebook/NotebookShell";
import { WashiTape } from "@/components/notebook/WashiTape";

function CaseDecideContent() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const caseItem = CASES.find((c) => c.id === params.id);

    const {
        decisions,
        signals,
        getCaseStartedAt,
        recordDecision,
    } = useVerdict();

    const existing = caseItem
    ? decisions.find((d) => d.caseId === caseItem.id)
    : undefined;

    const [verdict, setVerdict] = useState<VerdictChoice | null>(
        existing?.verdict ?? null
    );
    const [reasonId, setReasonId] = useState<string>(
        existing?.reasonId ?? caseItem?.reasons[0]?.id ?? ""
    );

    if (!caseItem) {
        return (
            <NotebookShell showProgress={false}>
                <div className="p-10 text-center space-y-4">
                    <p className="font-serif text-xl text-ink-primary">Case not found.</p>
                    <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-4 py-2 text-sm"
                    >
                        Return Home
                    </Link>
                </div>
            </NotebookShell>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!verdict || !reasonId) return;

        const chosenReason =
        caseItem.reasons.find((r) => r.id === reasonId) ?? caseItem.reasons[0];
        const startedAt = getCaseStartedAt(caseItem.id);
        const timeSpentMs = startedAt ? Math.max(2000, Date.now() - startedAt) : 12000;

        const inspectedCount = caseItem.evidence.filter((ev) =>
        signals.openedEvidenceIds.includes(ev.id)
        ).length;

        const updatedDecision = {
            caseId: caseItem.id,
            verdict,
            reasonId: chosenReason.id,
            reasonLabel: chosenReason.label,
            inspectedCount,
            totalEvidenceCount: caseItem.evidence.length,
            timeSpentMs,
    };

    recordDecision(updatedDecision);

    const remainingCase = CASES.find(
        (c) =>
            c.id !== caseItem.id && !decisions.some((d) => d.caseId === c.id) 
    );

    if (remainingCase) {
        router.push(`/case/${remainingCase.id}`);
    } else {
        router.push("/result");
    }
    };

    return (
        <NotebookShell
      activeCaseId={caseItem.id}
      stepLabel={`${caseItem.numberLabel} · Verdict Desk`}
    >
      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-paper-line pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Verdict Desk · {caseItem.numberLabel}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-primary mt-1">
              {caseItem.accusation}
            </h1>
          </div>

          <Link
            href={`/case/${caseItem.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-paper-line bg-paper-bg px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Re-read Clues
          </Link>
        </div>

        {/* Step 1: Stamp Choice */}
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            1. Choose Your Ink Stamp
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                playSfx("stamp");
                setVerdict("guilty");
              }}
              className={`relative rounded-2xl border-2 p-6 text-left transition-all cursor-pointer ${
                verdict === "guilty"
                  ? "border-stamp-guilty bg-washi-coral/20 shadow-md"
                  : "border-paper-line bg-paper-bg/80 hover:bg-paper-card"
              }`}
            >
              <WashiTape
                color="coral"
                rotate={-3}
                className="absolute -top-2.5 right-6 w-14 h-4"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-serif text-xl font-bold text-stamp-guilty">
                  <Gavel className="h-5 w-5" />
                  GUILTY
                </span>
                {verdict === "guilty" && (
                  <motion.span
                    initial={{ scale: 1.3, rotate: -10, opacity: 0 }}
                    animate={{ scale: 1, rotate: -4, opacity: 1 }}
                    className="rounded-md border-2 border-stamp-guilty px-2 py-0.5 font-mono text-[10px] font-bold text-stamp-guilty"
                  >
                    INKED
                  </motion.span>
                )}
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                You believe {caseItem.suspect.name} crossed the line here.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx("stamp");
                setVerdict("not_guilty");
              }}
              className={`relative rounded-2xl border-2 p-6 text-left transition-all cursor-pointer ${
                verdict === "not_guilty"
                  ? "border-stamp-innocent bg-washi-sage/25 shadow-md"
                  : "border-paper-line bg-paper-bg/80 hover:bg-paper-card"
              }`}
            >
              <WashiTape
                color="sage"
                rotate={3}
                className="absolute -top-2.5 right-6 w-14 h-4"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-serif text-xl font-bold text-stamp-innocent">
                  <ShieldCheck className="h-5 w-5" />
                  NOT GUILTY
                </span>
                {verdict === "not_guilty" && (
                  <motion.span
                    initial={{ scale: 1.3, rotate: 10, opacity: 0 }}
                    animate={{ scale: 1, rotate: 4, opacity: 1 }}
                    className="rounded-md border-2 border-stamp-innocent px-2 py-0.5 font-mono text-[10px] font-bold text-stamp-innocent"
                  >
                    INKED
                  </motion.span>
                )}
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                You aren&apos;t convinced {caseItem.suspect.name} is to blame.
              </p>
            </button>
          </div>
        </div>

        {/* Step 2: Instinct Reason */}
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            2. What Pulled Your Instinct Most?
          </p>

          <div className="space-y-2.5">
            {caseItem.reasons.map((reason) => {
              const selected = reasonId === reason.id;
              return (
                <button
                  key={reason.id}
                  type="button"
                  onClick={() => setReasonId(reason.id)}
                  className={`w-full text-left rounded-xl border px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? "bg-paper-kraft/70 border-ink-primary text-ink-primary font-medium"
                      : "bg-paper-bg/70 border-paper-line text-ink-muted hover:bg-paper-card"
                  }`}
                >
                  <span className="text-sm">{reason.label}</span>
                  <span
                    className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                      selected
                        ? "bg-ink-primary border-ink-primary text-paper-card"
                        : "border-paper-line"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-dashed border-paper-line flex items-center justify-end">
          <button
            type="submit"
            disabled={!verdict || !reasonId}
            className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-6 py-3 text-sm font-semibold shadow-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity cursor-pointer"
          >
            Seal Stamp &amp; Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </NotebookShell>
  );
}

export default function CaseDecidePage() {
  return (
    <Suspense
      fallback={
        <NotebookShell showProgress={false}>
          <div className="p-10 text-center font-hand text-2xl text-ink-muted">
            Preparing the ink stamp...
          </div>
        </NotebookShell>
      }
    >
      <CaseDecideContent />
    </Suspense>
  );
}