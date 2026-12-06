"use client";
import React from "react";
import { motion } from "framer-motion";
import { PsychScoreBreakdown } from "@/types/verdict";

export function PsychMeter({ scores }: { scores: PsychScoreBreakdown[] }) {
    return (
        <div className="space-y-4">
            {scores.map((item, index) => (
                <div
                key={item.key}
                className="rounded-xl border border-paper-line bg-paper-bg/75 p-4"
                >
                    <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-paper-kraft border border-paper-line font-mono text-[10px] font-bold text-ink-muted">
                                {index + 1}
                            </span>
                            <span className="font-serif text-base font-semibold text-ink-primary">
                                {item.label}
                                </span>
                        </div>
                        <span className={`font-mono text-sm font-bold ${item.colorClass}`}>
                            {item.score}%
                        </span>
                    </div>

                    <div className="h-2.5 w-full rounded-full bg-paper-kraft overflow-hidden border border-paper-line/60">
                    <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{
                        duration: 0.75,
                        delay: 0.1 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ backgroundColor: item.barHex }}
                    className="h-full rounded-full"
                    />
                    </div>

                    <p className="mt-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {item.description}
                    </p>
                    </div>
            ))}
        </div>
    )
}