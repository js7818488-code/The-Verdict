"use client";

import React from "react";
import { motion } from "framer-motion";
import { PolaroidTheme } from "@/types/verdict";
import { WashiTape } from "./WashiTape";

function SuspectIllustration({ theme }: { theme: PolaroidTheme }) {
    if (theme === "bakery") {
        return (
            <svg viewBox="0 0 220 200" className="w-full h-full" role="img" aria-label="Clara Vance">
                <defs>
                    <linearGradient id="bg-bakery" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f6ead7" />
                        <stop offset="100%" stopColor="#ead5b8" />
                    </linearGradient>
                </defs>
                <rect width="220" height="200" fill="url(#bg-bakery)" />
                <rect x="18" y="20" width="64" height="84" rx="4" fill="#fffaf0" opacity="0.65" />
                <line x1="18" y1="62" x2="82" y2="62" stroke="#dcc6a6" strokeWidth="2" />
                <line x1="50" y1="20" x2="50" y2="104"  stroke="#dcc6a6" strokeWidth="2" />
                <path d="M74 80 C72 48, 148 48, 146 80 L150 132 L70 132 Z" fill="#634535" />
                <ellipse cx="145" cy="126" rx="8" ry="12" fill="#563b2d" />
                <ellipse cx="146" cy="144" rx="6" ry="9" fill="#634535" />
                <path d="M52 200 C56 146, 164 146, 168 200 Z" fill="#d98d7a" />
                <path d="M78 156 L142 156 L148 200 L72 200 Z" fill="#faf4ea" />
                <line x1="88" y1="156" x2="88" y2="146" stroke="#faf4ea" strokeWidth="5" />
                <line x1="132" y1="156" x2="132" y2="146" stroke="#faf4ea" strokeWidth="5" />
                <rect x="98" y="122" width="24" height="26" rx="10" fill="#f3cbb3"/>
                <ellipse cx="110" cy="94" rx="34" ry="38" fill="#f6d4be" />
                <path d="M76 88 C80 54, 140 54, 144 88 C132 72, 114 70, 110 80 C100 68, 84 74, 76 88 Z" fill="#634535" />
                <circle cx="96" cy="95" r="3" fill="#2d2622" />
                <circle cx="124" cy="95" r="3" fill="#2d2622" />
                <ellipse cx="89" cy="103" rx="5.5" ry="3" fill="#eb9f90" opacity="0.55" />
                <ellipse cx="131" cy="103" rx="5.5" ry="3" fill="#eb9f90" opacity="0.55" />
                <path d="M102 110 Q110 116 118 110" fill="none" stroke="#7e4f42" strokeWidth="2.3" strokeLinecap="round" />
                <rect x="94" y="166" width="32" height="24" rx="6" fill="#fffdf8" stroke="#cbbba3" strokeWidth="2" />
                <path d="M126 172 C135 172, 135 184, 126 184" fill="none" stroke="#cbbba3" strokeWidth="2.5" />
            </svg>
        );
    }

    if (theme === "greenhouse") {
        return (
            <svg viewBox="0 0 220 200" className="w-full h-full" role="img" aria-label="Julian Mercer">
                <defs>
                    <linearGradient id="bg-green" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#dce7d6" />
                        <stop offset="100%" stopColor="#c5d6be" /> 
                    </linearGradient>
                </defs>
                <rect width="220" height="200" fill="url(#bg-green)" />
                <path d="M20 150 Q40 80 70 110 Q55 150 20 150 Z" fill="#8dab84" opacity="0.65" />
                <path d="M198 145 Q176 70 150 106 Q165 148 198 145 Z" fill="#7c9c74" opacity="0.65" />
                <circle cx="174" cy="40" r="14" fill="#f7e2a4" opacity="0.75" />
                <path d="M48 200 C54 146, 166 146, 172 200 Z" fill="#7b614b" />
        <path d="M88 150 L110 185 L132 150 Z" fill="#efe6d6" />
        <rect x="98" y="122" width="24" height="26" rx="10" fill="#ecc2a7" />
        <ellipse cx="110" cy="92" rx="33" ry="37" fill="#f1cbb2" />
        <path d="M75 88 C74 48, 146 46, 145 86 C134 68, 120 66, 108 75 C94 64, 82 72, 75 88 Z" fill="#3b312c" />
        <circle cx="95" cy="94" r="10" fill="none" stroke="#5b4d3f" strokeWidth="2" />
        <circle cx="125" cy="94" r="10" fill="none" stroke="#5b4d3f" strokeWidth="2" />
        <line x1="105" y1="94" x2="115" y2="94" stroke="#5b4d3f" strokeWidth="2" />
        <circle cx="95" cy="94" r="2.7" fill="#2d2622" />
        <circle cx="125" cy="94" r="2.7" fill="#2d2622" />
        <path d="M101 111 Q112 116 121 108" fill="none" stroke="#754b3e" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="64" y="172" width="46" height="28" rx="3" fill="#faf5eb" stroke="#cbbba3" strokeWidth="2" />
        <line x1="138" y1="162" x2="152" y2="194" stroke="#36454f" strokeWidth="4" strokeLinecap="round" />
      </svg>
        );
    }

    return (
        <svg viewBox="0 0 220 200" className="w-full h-full" role="img" aria-label="Maren Lindqvist">
            <defs>
        <linearGradient id="bg-type" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e9ee" />
          <stop offset="100%" stopColor="#cfd8e0" />
        </linearGradient>
      </defs>
      <rect width="220" height="200" fill="url(#bg-type)" />
      <rect x="18" y="34" width="12" height="70" rx="2" fill="#b4bec8" />
      <rect x="33" y="42" width="10" height="62" rx="2" fill="#c7b59e" />
      <rect x="176" y="38" width="14" height="66" rx="2" fill="#aebcc7" />
      <rect x="193" y="48" width="10" height="56" rx="2" fill="#d1b5a7" />
      <circle cx="110" cy="48" r="16" fill="#4e4039" />
      <path d="M50 200 C56 146, 164 146, 170 200 Z" fill="#cabba6" />
      <path d="M90 150 L110 200 L130 150 Z" fill="#fffaf0" />
      <rect x="98" y="122" width="24" height="26" rx="10" fill="#f4d2be" />
      <ellipse cx="110" cy="93" rx="33" ry="37" fill="#f7dac8" />
      <path d="M76 92 C76 54, 144 54, 144 92 C132 76, 114 72, 110 80 C102 72, 86 76, 76 92 Z" fill="#4e4039" />
      <circle cx="95" cy="95" r="11" fill="none" stroke="#785038" strokeWidth="2.5" />
      <circle cx="125" cy="95" r="11" fill="none" stroke="#785038" strokeWidth="2.5" />
      <line x1="106" y1="95" x2="114" y2="95" stroke="#785038" strokeWidth="2.5" />
      <circle cx="95" cy="95" r="2.7" fill="#2d2622" />
      <circle cx="125" cy="95" r="2.7" fill="#2d2622" />
      <path d="M104 112 Q110 113.5 116 111.5" fill="none" stroke="#825b50" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="66" y="176" width="88" height="24" rx="4" fill="#5e696d" />
      <rect x="82" y="164" width="56" height="16" rx="2" fill="#fffdf8" />
    </svg>
    );
}

export function SuspectPolaroid({
    theme,
    caption,
    name,
}: {
    theme: PolaroidTheme;
    caption: string;
    name: string;
}) {
    return (
        <motion.div
        initial={{rotate: -2.2, y: 8, opacity: 0 }}
        animate={{ rotate: -1.6, y: 0, opacity: 1 }}
        whileHover={{ rotate: 0, scale: 1.015 }}
        transition={{ duration: 0.35 }}
        className="relative mx-auto w-full max-w-[260px] bg-white p-3 pb-4 rounded-sm border border-paper-line shadow-[0_8px_22px_-8px_rgba(45,38,34,0.22)]"
        >
            <WashiTape
            color="coral"
            rotate={-5}
            className="absolute -top-3 left-1/2 -translate-x-1/2"
            />
            <div className="aspect-[11/10] w-full overflow-hidden rounded-[2px] border border-paper-line/80 bg-paper-kraft">
            <SuspectIllustration theme={theme} />
            </div>
            <div className="mt-3 text-center">
                <p className="font-hand text-xl text-ink-primary leading-tight">{name}</p>
                <p className="font-hand text-base text-ink-muted leading-snug mt-0.5">
                    {caption}
                </p>
            </div>
        </motion.div>
    );
}