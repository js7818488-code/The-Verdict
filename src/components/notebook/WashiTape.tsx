"use client";

import React from "react";

type TapeColor = "coral" | "sage" | "butter" | "sky";

const COLOR_CLASSES: Record<TapeColor, string> = {
    coral: "bg-[#efb4a4]/75 border-[#e29f8d]/40",
  sage: "bg-[#bfd3b5]/75 border-[#a5be98]/40",
  butter: "bg-[#f4d98c]/75 border-[#dfc06c]/40",
  sky: "bg-[#b9cfdc]/75 border-[#9db8c8]/40",
};

export function WashiTape({
    color = "coral",
    className = "",
    rotate = -3,
}: {
    color?: TapeColor;
    className?: string;
    rotate?: number;
}) {
    return (
        <div
        aria-hidden="true"
        style={{ transform: `rotate(${rotate}deg)` }}
        className={`pointer-events-none h-5 w-20 border-x border-dashed backdrop-blur-[1px] shadow-[0_1px_2px_rgba(45,38,34,0.08)] ${COLOR_CLASSES[color]} ${className}`}
        />
    );
}