"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Scale, Sparkles } from "lucide-react";
import { CASES } from "@/data/cases";
import { useVerdict } from "@/context/VerdictContext";
import { playSfx } from "@/lib/soundFx";
import { NotebookShell } from "@/components/notebook/NotebookShell";
import { SuspectPolaroid } from "@/components/notebook/SuspectPolaroid";
import { EvidenceCard } from "@/components/notebook/EvidenceCard";
import { WashiTape } from "@/components/notebook/WashiTape";

function CaseDossierContent() {
  const params = useParams<{ id: string }>();
  const caseItem = CASES.find((c) => c.id === params.id);

  const {
    decisions,
    signals,
    markCaseStarted,
    recordEvidenceOpened,
    addDwellTime,
  } = useVerdict();

  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (caseItem) {
      markCaseStarted(caseItem.id);
    }
  }, [caseItem, markCaseStarted]);

  if (!caseItem) {
    return (
      <NotebookShell showProgress={false}>
        <div className="p-8 sm:p-12 text-center space-y-4">
          <h1 className="font-serif text-2xl font-semibold text-ink-primary">
            Dossier Not Found
          </h1>
          <p className="text-sm text-ink-muted">
            That notebook page isn&apos;t in this casebook.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-4 py-2 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Desk
          </Link>
        </div>
      </NotebookShell>
    );
  }

  const existingDecision = decisions.find((d) => d.caseId === caseItem.id);
  const inspectedCount = caseItem.evidence.filter((ev) =>
    signals.openedEvidenceIds.includes(ev.id)
  ).length;

  const handleToggle = (evId: string, category: (typeof caseItem.evidence)[number]["category"]) => {
    const willOpen = expandedId !== evId;
    setExpandedId(willOpen ? evId : null);
    if (willOpen) {
      playSfx("paper");
      recordEvidenceOpened(caseItem.id, evId, category);
    }
  };

  return (
    <NotebookShell 
    activeCaseId={caseItem.id}
    stepLabel={`${caseItem.numberLabel} · Investigation`}
    >
        <div className="p-6 sm:p-10 space-y-8">
            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-paper-line pb-4">
                <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-stamp-guilty font-semibold">
                        {caseItem.numberLabel} · {caseItem.subtitle}
                    </p>
                    <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-primary mt-1">
                        {caseItem.title}
                    </h1>
                </div>

                <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-paper-line bg-paper-bg px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink-primary transition-colors"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    All Cases
                </Link>
            </div>

            {/* Main 2-column dossier */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left column: Suspect Polaroid & Demeanor */}
                <div className="lg:col-span-5 space-y-5">
                    <SuspectPolaroid
                    theme={caseItem.suspect.polaroidTheme}
                    caption={caseItem.suspect.polaroidCaption}
                    name={caseItem.suspect.name}
                    />

                    <div className="relative rounded-xl border border-paper-line bg-paper-bg/85 p-5 space-y-4">
                    <WashiTape
                    color="butter"
                    rotate={3}
                    className="absolute -top-2.5 left-5 w-16 h-4"
                    />

                    <div  className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                        <span>Age {caseItem.suspect.age}</span>
                        <span>{caseItem.suspect.occupation}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {caseItem.suspect.appearanceTags.map((tag) => (
                             <span
                    key={tag}
                    className="rounded-md bg-paper-kraft/80 border border-paper-line px-2.5 py-1 text-xs text-ink-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Room Observation
                </p>
                <p className="text-sm text-ink-primary leading-relaxed">
                  {caseItem.suspect.demeanorNote}
                </p>
              </div>

              <div className="rounded-lg bg-paper-card border border-paper-line/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  Opening Statement
                </p>
                <p className="font-hand text-xl text-ink-primary leading-snug">
                  “{caseItem.suspect.openingStatement}”
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Incident + Evidence Slips */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-xl border border-paper-line bg-paper-bg/70 p-5 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Setting · {caseItem.setting}
              </p>
              <p className="text-sm sm:text-[15px] text-ink-primary leading-relaxed">
                {caseItem.incidentSummary}
              </p>
              <p className="font-serif text-base font-semibold text-stamp-guilty pt-1">
                {caseItem.accusation}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-lg font-semibold text-ink-primary">
                Collected Evidence Slips
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                {inspectedCount} / {caseItem.evidence.length} checked
              </span>
            </div>

            <div className="space-y-3.5">
              {caseItem.evidence.map((ev) => (
                <EvidenceCard
                  key={ev.id}
                  item={ev}
                  isExpanded={expandedId === ev.id}
                  isInspected={signals.openedEvidenceIds.includes(ev.id)}
                  onToggle={() => handleToggle(ev.id, ev.category)}
                  onDwellTick={addDwellTime}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA to Verdict Desk */}
        <div className="pt-4 border-t border-dashed border-paper-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
            <Sparkles className="h-4 w-4 text-washi-butter shrink-0" />
            <span>
              {existingDecision
                ? `Already stamped (${existingDecision.verdict === "guilty" ? "Guilty" : "Not Guilty"}) — you may update it.`
                : "Inspect as many or as few slips as you want before stamping."}
            </span>
          </div>

          <Link
            href={`/case/${caseItem.id}/decide`}
            className="inline-flex items-center gap-2 rounded-xl bg-ink-primary text-paper-card px-5 py-3 text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity shrink-0"
          >
            <Scale className="h-4 w-4 text-washi-butter" />
            Proceed to Verdict Desk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </NotebookShell>
  );
}

export default function CaseDossierPage() {
  return (
    <Suspense
      fallback={
        <NotebookShell showProgress={false}>
          <div className="p-10 text-center font-hand text-2xl text-ink-muted">
            Opening dossier...
          </div>
        </NotebookShell>
      }
    >
      <CaseDossierContent />
    </Suspense>
  );
}