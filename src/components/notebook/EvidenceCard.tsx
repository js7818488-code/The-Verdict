"use client"; 

import React, {useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Camera,
    CheckCircle2,
    ChevronDown,
    FileText,
    Mic,
    Sparkles,
} from "lucide-react";
import { EvidenceItem, PsychTraitKey } from "@/types/verdict";
import { WashiTape } from "./WashiTape";

const FORMAT_ICON: Record<EvidenceItem["format"], React.ReactNode> = {
    "photo-note": <Camera className="h-4 w-4" />,
    transcript: <Mic className="h-4 w-4" />,
    receipt: <FileText className="h-4 w-4" />,
    whisper: <Sparkles className="h-4 w-4" />,
};

interface EvidenceCardProps {
    item: EvidenceItem;
    isExpanded: boolean;
    isInspected: boolean;
    onToggle: () => void;
    onDwellTick: (category: PsychTraitKey, ms: number) => void;
}

export function EvidenceCard({
    item,
    isExpanded,
    isInspected,
    onToggle,
    onDwellTick,
}: EvidenceCardProps) {
    const expandedAtRef = useRef<number | null>(null);

    useEffect(() => {
        if (isExpanded) {
            expandedAtRef.current = Date.now();
        } else if (expandedAtRef.current !== null) {
            const elapsed = Date.now() - expandedAtRef.current;
            expandedAtRef.current = null;
            if (elapsed > 250) onDwellTick(item.category, elapsed);
        }

        return () => {
            if (expandedAtRef.current !== null) {
                const elapsed = Date.now() - expandedAtRef.current;
                expandedAtRef.current = null;
                if (elapsed > 250) onDwellTick(item.category, elapsed);
            }
        };
    }, [isExpanded, item.category, onDwellTick]);

    return (
        <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.25}}
        className={ `relative rounded-xl border transition-colors ${
            isExpanded
            ? "bg-paper-card border-ink-muted/40 shadow-[0_12px_24px_-12px_rgba(45,38,34,0.2)]"
            : isInspected 
            ? "bg-[#fcf8ef] border-paper-line shadow-xs"
            : "bg-paper-bg/85 border-paper-line hover:bg-paper-card shadow-xs"
        }`}
    >
        <WashiTape
        color={item.tapeColor}
        rotate={item.format === "receipt" ? 4 : -4}
        className="absolute -top-2.5 right-5 w-14 h-4 opacity-90" />

        <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer"
        >
            <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-paper-kraft/75 px-2 py-0.5 font-mono text-[11px] text-ink-muted border border-paper-line">
                {FORMAT_ICON[item.format]}
                {item.code}
                </span> 
                <span className="text-xs font-medium text-ink-muted">
                    {item.categoryLabel}
                </span>
                {isInspected && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stamp-innocent">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Checked 
                    </span>
                )}
                </div>

                <h3 className="font-serif text-lg font-semibold text-ink-primary">
                    {item.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.summary}</p>
            </div>

            <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1 shrink-0 rounded-full p-1.5 text-ink-muted bg-paper-kraft/50"
            >
                <ChevronDown className="h-4 w-4" />
            </motion.span>
        </button>

        <AnimatePresence initial={false}>
            {isExpanded && (
                <motion.div
                key="detail"
                initial={{ opacity: 0, height: 0 }}
                animate={{opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.26, ease: "easeOut" }}
                className="overflow-hidden"
                >
                    <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-dashed border-paper-line/90 space-y-3">
                    <p className="text-sm sm:text-[15px] text-ink-primary leading-relaxed pt-2">
                        {item.detail}
                            </p>

                            <div className="rounded-lg bg-washi-butter/25 border border-washi-butter/60 px-3.5 py-2.5">
                            <p className="font-hand text-lg text-ink-primary leading-snug">
                                “{item.marginWhisper}”
                                </p> 
                            </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </motion.div>
    );
}