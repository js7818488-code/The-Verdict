"use client";

import React, { useEffect, useRef } from "react";
import { PolaroidTheme } from "@/types/verdict";

export function CaseSceneCanvas({ theme }: { theme: PolaroidTheme }) {
    const canvasRef = useRef<HTMLCanvasElement | null> (null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const raindrops = Array.from({ length: 28 }, (_, i) => ({
            x: (i * 37) % 320,
            y: (i * 53) % 240,
            len: 10 + (i % 8),
            spd: 2.4 + (i % 4) * 0.6,
        }));

        const fireflies = Array.from({ length: 18 }, (_, i) => ({
            bx: 30 + ((i * 47) % 260),
            by: 30 + ((i * 61) % 180),
            phase: i * 0.9,
            r: 1.5 + (i % 3) * 0.8,
        }));

        let rafId = 0;

        const draw = (ts: number) => {
            const t = ts * 0.001;

            if (theme === "bakery") {
                const g1 = ctx.createLinearGradient(0, 0, 0, 240);
                g1.addColorStop(0, "#29333c");
                g1.addColorStop(0.6, "#5b4536");
                g1.addColorStop(1, "#3b2a20");
                ctx.fillStyle = g1;
                ctx.fillRect(0, 0, 320, 240);

                const glow = 0.25 + Math.sin(t * 2.4) * 0.06;
                const rad = ctx.createRadialGradient(240, 175, 10, 240, 175, 130);
                rad.addColorStop(0, `rgba(244, 185, 110, ${glow + 0.25})`);
                rad.addColorStop(1, "rgba(244, 185, 110, 0)");
                ctx.fillStyle = rad;
                ctx.fillRect(0, 0, 320, 240);

                ctx.fillStyle = "rgba(255, 245, 224, 0.14)";
                ctx.fillRect(24, 22, 110, 118);
                ctx.strokeStyle = "rgba(220, 232, 244, 0.45)";
                ctx.lineWidth = 1.2;
                raindrops.forEach((r) => {
                    const rx = ((r.x + t * 22) % 110) + 24;
                    const ry = ((r.y + t * r.spd * 38) % 118) + 22;
                    ctx.beginPath();
                    ctx.moveTo(rx, ry);
                    ctx.lineTo(rx - 3, ry + r.len);
                    ctx.stroke();
                });

                ctx.fillStyle = "#5c3f2e";
                ctx.fillRect(0, 185, 320, 55);
                ctx.fillStyle = "#d9b066";
                ctx.fillRect(195, 152, 46, 33);
                ctx.fillStyle = "#fffdf8";
                ctx.fillRect(122, 158, 30, 27);
                ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
                ctx.lineWidth = 2;
                for (let s = 0; s < 3; s++) {
                    ctx.beginPath();
                    for (let y = 0; y < 34; y += 4) {
                        const sx = 131 + s * 6 + Math.sin(t * 3 + y * 0.25 + s) * 3.5;
                        const sy = 152 - y;
                        if (y === 0) ctx.moveTo(sx, sy);
                        else ctx.lineTo(sx, sy);
                    }
                    ctx.stroke();
                }    
            } else if (theme === "greenhouse") {
                const g2 = ctx.createLinearGradient(0, 0, 0, 240);
                g2.addColorStop(0, "#101e1c");
                g2.addColorStop(1, "#1e3229");
                ctx.fillStyle = g2;
                ctx.fillRect(0, 0, 320, 240);

                ctx.fillStyle = "rgba(218, 240, 224, 0.08)";
                ctx.beginPath();
                ctx.moveTo(190, 0);
                ctx.lineTo(295, 0);
                ctx.lineTo(210, 240);
                ctx.lineTo(70, 240);
                ctx.closePath();
                ctx.fill();

                for (let l = 0; l < 5; l++) {
                    const sway = Math.sin(t * 1.4 + l) * 6;
                    ctx.fillStyle = l % 2 === 0 ? "#2d4c3e" : "#3a5f4d";
                    ctx.beginPath();
                    ctx.moveTo(30 + l * 65, 240);
                    ctx.quadraticCurveTo(
                        45 + l * 65 + sway,
                        145,
                        70 + l * 65 + sway * 1.3,
                        125 + (l % 2) * 20
                    );
                    ctx.quadraticCurveTo(55 + l * 65, 195, 50 + l * 65, 240);
                    ctx.fill();
                }

                ctx.fillStyle = "#4d463e";
                ctx.fillRect(138, 178, 44, 62);
                fireflies.forEach((f) => {
                    const fx = f.bx + Math.sin(t * 1.1 + f.phase) * 14;
                    const fy = f.by + Math.cos(t * 0.9 + f.phase) * 10;
                    const alpha = 0.35 + 0.55 * Math.abs(Math.sin(t * 1.8 + f.phase));
                    ctx.fillStyle = `rgba(244, 226, 140, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
                    ctx.fill();
                });
            } else {
                const g3 = ctx.createLinearGradient(0, 0, 0, 240);
                g3.addColorStop(0, "#171d24");
                g3.addColorStop(1, "#2a231e");
                ctx.fillStyle = g3;
                ctx.fillRect(0, 0, 320, 240);

                ctx.fillStyle = "#222933";
                for (let b = 0; b < 11; b++) {
                    ctx.fillRect(12 + b * 28, 22 + (b % 3) * 8, 20, 88 - (b % 3) * 8);
                }

                const flicker = 0.28 + Math.sin(t * 5.2) * 0.025;
                const rad3 = ctx.createRadialGradient(160, 125, 12, 160, 145, 140);
                rad3.addColorStop(0, `rgba(248, 212, 138, ${flicker})`);
                rad3.addColorStop(1, "rgba(248, 212, 138, 0)");
                ctx.fillStyle = rad3;
                ctx.fillRect(0, 0, 320, 240);

                const carriageX = 112 + Math.sin(t * 2.2) * 12;
                ctx.fillStyle = "#fffdf8";
                ctx.fillRect(carriageX + 18, 98, 60, 48);
                ctx.fillStyle = "#2d2622";
                const typedChars = Math.floor((t * 4) % 9);
                for (let ch = 0; ch < typedChars; ch++) {
                    ctx.fillRect(carriageX + 25 + ch * 5, 114, 3.5, 2.5);
                }
                ctx.fillStyle = "#4c565c";
                ctx.fillRect(102, 140, 116, 48);
                ctx.fillStyle = "#3a4247";
                ctx.fillRect(94, 182, 132, 18);
                }

                rafId = requestAnimationFrame(draw);
            };

            rafId = requestAnimationFrame(draw);
            return () => cancelAnimationFrame(rafId);
        }, [theme]);

        return (
            <canvas
            ref={canvasRef}
            width={320}
            height={240}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
    );
}