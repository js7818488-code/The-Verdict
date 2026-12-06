"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, RotateCcw } from "lucide-react";
import { CASES } from "@/data/cases";
import { useVerdict } from "@/context/VerdictContext";

interface NotebookShellProps {
    children: React.ReactNode;
    activeCaseId?: string;
    stepLabel?: string;
    showProgress?: boolean;
}

export function NotebookShell({
    children,
    activeCaseId,
    stepLabel,
    showProgress = true,
}: NotebookShellProps) {
    const { decisions, resetNotebook } = useVerdict();

    return (
        <div className="min-h-screen w-full py-5 px-4 sm:py-8 sm:px-6 lg:px-10 flex flex-col items-center">
            <header className="w-full max-w-5xl mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <Link
                href="/"
                className="group inline-flex items-center gap-2.5 text-ink-primary hover:opacity-80 transition-opacity"
                >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-paper-card border border-paper-line shadow-xs">
                        <BookOpen className="h-4 w-4 text-stamp-guilty" />
                    </span>
                    <span className="font-serif text-lg font-semibold tracking-tight">
                        The Verdict 
                        </span>
                        <span className="hidden sm:inline font-hand text-lg text-ink-muted">
                            · casebook no. 04
                    </span>
                </Link>

                {showProgress && (
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 rounded-full bg-paper-card/90 border border-paper-line px-3 py-1.5 shadow-xs">
                        {CASES.map((c, idx) => {
                            const decided = decisions.some((d) => d.caseId === c.id);
                            const isCurrent = c.id === activeCaseId;
                            return (
                                <React.Fragment key={c.id}>
                                    <span
                                    title={`${c.numberLabel}:${c.title}`}
                                    className={`inline-flex items-center gap-1 text-xs font-mono transition-colors ${isCurrent
                                        ? "text-ink-primary font-semibold"
                                        : decided
                                            ? "text-stamp-innocent"
                                            : "text-ink-faint"
                                    }`}
                                    >
                                        <span 
                                        className={`h-2 w-2 rounded-full ${
                                            isCurrent
                                            ? "bg-stamp-guilty ring-2 ring-washi-coral/60"
                                            : decided
                                            ? "bg-stamp-innocent"
                                            : "bg-paper-line"
                                        }`}
                                        />
                                        0{idx + 1}
                                    </span>
                                    {idx < CASES.length - 1 && (
                                        <span className="text-paper-line text-xs">/</span>
                                    )}
                                </React.Fragment>
                            );
                        })}
                        </div>

                        {stepLabel && (
                            <span className="hidden md:inline-block font-mono text-xs text-ink-muted bg-paper-kraft/60 px-2.5 py-1 rounded-md border border-paper-line">
                                {stepLabel}
                            </span>
                        )}

                        {decisions.length > 0 && (
                            <Link
                            href="/"
                            onClick={resetNotebook}
                            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink-primary transition-colors px-2 py-1 rounded-md hover:bg-paper-card/60"
                            title="Start a fresh notebook"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span className="hidden
                                sm:inline">Reset</span>
                            </Link>
                        )}
                    </div>
                )}
            </header>

            <motion.main
            initial={{ opacity: 0, y: 14, scale: 0.992}}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl rounded-2xl bg-paper-card border border-paper-line stamp-border paper-grain overflow-hidden"
            >
                <div
                aria-hidden="true"
                className="hidden sm:flex flex-col justify-between py-10 px-2.5 absolute left-0 top-0 bottom-0 border-r border-paper-line/70 bg-paper-bg/50"
                >
                    {Array.from({ length: 10 }).map((_, i) => (
                        <span
                        key={i}
                        className="h-2.5 w-2.5 rounded-full bg-paper-kraft border border-paper-line shadow-inner"
                        />
                    ))}
                </div>
                <div className="sm:pl-10">{children}</div>
            </motion.main>

            <footer className="mt-5 text-center text-ink-faint font-hand text-base">
                No answers are graded here. Only the quiet trail of how you read people.
            </footer>
        </div>
    );
}