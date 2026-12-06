"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { playSfx, SfxName } from "@/lib/soundFx";
import { useSlowScroll } from "@/lib/useSlowScroll";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function drawSenso(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  handcuffed: boolean,
  blush: boolean,
  shocked: boolean,
  cryingHappy: boolean,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#2b1c17";
  ctx.beginPath();
  ctx.arc(0, -36, 26, Math.PI, 0);
  ctx.quadraticCurveTo(30, 0, 24, 16);
  ctx.lineTo(-24, 16);
  ctx.quadraticCurveTo(-30, 0, -26, -36);
  ctx.fill();

  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(-22, 34);
  ctx.lineTo(22, 34);
  ctx.lineTo(27, 52);
  ctx.lineTo(-27, 52);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f7d6c1";
  ctx.fillRect(-13, 52, 8, 16);
  ctx.fillRect(5, 52, 8, 16);
  ctx.fillStyle = "#fffdf8";
  ctx.beginPath();
  ctx.roundRect(-16, 66, 14, 7, 3);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(4, 66, 14, 7, 3);
  ctx.fill();

  ctx.fillStyle = "#f3a898";
  ctx.beginPath();
  ctx.roundRect(-25, -12, 50, 48, 13);
  ctx.fill();
  ctx.fillStyle = "#fffdf8";
  ctx.beginPath();
  ctx.arc(0, -10, 10, 0, Math.PI);
  ctx.fill();

  ctx.fillStyle = "#2d2622";
  ctx.font = "bold 9.5px monospace";
  ctx.textAlign = "center";
  ctx.fillText("SENSO", 0, 14);

  ctx.fillStyle = "#f9dac6";
  ctx.beginPath();
  ctx.arc(0, -34, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b1c17";
  ctx.beginPath();
  ctx.arc(0, -39, 21, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#f4d98c";
  ctx.fillRect(-17, -42, 7, 3);
  ctx.fillStyle = "#efb4a4";
  ctx.fillRect(11, -42, 7, 3);

  ctx.fillStyle = "#1e1612";
  const eyeR = shocked ? 4 : 3.2;
  ctx.beginPath();
  ctx.arc(-7.5, -32, eyeR, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(7.5, -32, eyeR, 0, Math.PI * 2);
  ctx.fill();

  if (cryingHappy) {
    ctx.fillStyle = "#7dd3fc";
    const drop = (t * 25) % 10;
    ctx.beginPath();
    ctx.ellipse(-8.5, -24 + drop * 0.4, 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8.5, -24 + drop * 0.4, 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = blush ? "rgba(235, 95, 105, 0.7)" : "rgba(235, 130, 125, 0.45)";
  ctx.beginPath();
  ctx.ellipse(-12, -26, 5, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12, -26, 5, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#7e4f42";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (shocked) ctx.arc(0, -21, 3.8, 0, Math.PI * 2);
  else if (handcuffed) {
    ctx.moveTo(-5, -21);
    ctx.quadraticCurveTo(0, -24, 5, -21);
  } else {
    ctx.moveTo(-6, -22);
    ctx.quadraticCurveTo(0, -16, 6, -22);
  }
  ctx.stroke();

  if (handcuffed) {
    ctx.fillStyle = "#f9dac6";
    ctx.beginPath();
    ctx.arc(-9, 24, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(9, 24, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-9, 24, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(9, 24, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, 24);
    ctx.lineTo(3, 24);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHBMan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  angle: number,
  kicking: boolean,
  bruised: boolean,
  rageMode: boolean,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  if (rageMode) {
    const pulse = 58 + Math.sin(t * 20) * 10;
    const aura = ctx.createRadialGradient(0, 10, 12, 0, 10, pulse);
    aura.addColorStop(0, "rgba(250, 204, 21, 0.78)");
    aura.addColorStop(0.55, "rgba(239, 68, 68, 0.45)");
    aura.addColorStop(1, "rgba(239, 68, 68, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 10, pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  const w1 = Math.sin(t * 8) * 14;
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.moveTo(-16, -12);
  ctx.quadraticCurveTo(-52, 8 + w1, -76, 40 + w1);
  ctx.lineTo(-14, 34);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#1e3a8a";
  if (kicking) {
    ctx.fillRect(-14, 38, 11, 24);
    ctx.save();
    ctx.translate(8, 38);
    ctx.rotate(-1.15);
    ctx.fillStyle = "#1d4ed8";
    ctx.fillRect(0, 0, 11, 28);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(-1, 20, 14, 14);
    ctx.restore();
  } else {
    ctx.fillRect(-14, 38, 11, 24);
    ctx.fillRect(4, 38, 11, 24);
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(-16, 56, 15, 14, 3);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(3, 56, 15, 14, 3);
    ctx.fill();
  }

  ctx.fillStyle = "#1d4ed8";
  ctx.beginPath();
  ctx.roundRect(-25, -13, 50, 46, 11);
  ctx.fill();
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(-24, 28, 48, 12);
  ctx.fillStyle = "#f4d98c";
  ctx.fillRect(-25, 25, 50, 6);

  ctx.fillStyle = "#f4d98c";
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(20, 4);
  ctx.lineTo(0, 19);
  ctx.lineTo(-20, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = "#b91c1c";
  ctx.font = "bold 7.5px monospace";
  ctx.textAlign = "center";
  ctx.fillText("HB-MAN", 0, 7.5);

  ctx.fillStyle = "#f3cbb3";
  ctx.beginPath();
  ctx.arc(0, -35, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1c1512";
  ctx.beginPath();
  ctx.arc(0, -40, 20, Math.PI, 0);
  ctx.fill();

  if (bruised) {
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -31);
    ctx.lineTo(-5, -27);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, 2);
    ctx.lineTo(15, 12);
    ctx.stroke();
  }

  ctx.fillStyle = rageMode ? "#facc15" : "#1c1512";
  ctx.beginPath();
  ctx.arc(-6, -34, rageMode ? 3.8 : 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(6, -34, rageMode ? 3.8 : 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGiantBoss(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flash: boolean,
  tilt: number,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.moveTo(-48, -26);
  ctx.lineTo(-82, 74);
  ctx.lineTo(0, 62);
  ctx.lineTo(82, 74);
  ctx.lineTo(48, -26);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = flash ? "#fca5a5" : "#27272a";
  ctx.beginPath();
  ctx.roundRect(-48, -28, 96, 86, 16);
  ctx.fill();
  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(0, 12, 13 + Math.sin(t * 8) * 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#18181b";
  ctx.beginPath();
  ctx.arc(0, -48, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.moveTo(-22, -62);
  ctx.lineTo(-34, -84);
  ctx.lineTo(-10, -70);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(22, -62);
  ctx.lineTo(34, -84);
  ctx.lineTo(10, -70);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ef4444";
  ctx.fillRect(-14, -52, 9, 4);
  ctx.fillRect(5, -52, 9, 4);
  ctx.restore();
}

function drawHarshu(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  fallen: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  if (fallen) ctx.rotate(Math.PI / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#4b7c68";
  ctx.beginPath();
  ctx.roundRect(-20, -10, 40, 46, 10);
  ctx.fill();
  ctx.fillStyle = "#fffdf8";
  ctx.font = "bold 7.5px monospace";
  ctx.textAlign = "center";
  ctx.fillText("HARSHU", 0, 14);
  ctx.fillStyle = "#f3cbb3";
  ctx.beginPath();
  ctx.arc(0, -30, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b1c17";
  ctx.beginPath();
  ctx.arc(0, -35, 19, Math.PI, 0);
  ctx.fill();
  ctx.restore();
}

function drawCop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ko: boolean,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  if (ko) ctx.rotate(Math.PI / 2);
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.roundRect(-16, -8, 32, 40, 8);
  ctx.fill();
  ctx.fillStyle = "#f3cbb3";
  ctx.beginPath();
  ctx.arc(0, -24, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#142740";
  ctx.fillRect(-15, -40, 30, 10);
  if (ko) {
    ctx.strokeStyle = "#f4d98c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(Math.sin(t * 5) * 6, -48, 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHelicopter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  spin: number,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  if (Math.abs(spin) < 0.25) {
    ctx.fillStyle = "rgba(254, 240, 138, 0.14)";
    ctx.beginPath();
    ctx.moveTo(-10, 16);
    ctx.lineTo(-95, 160);
    ctx.lineTo(35, 160);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(22, -4, 48, 8);
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.ellipse(0, 0, 36, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.ellipse(-12, -2, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  const bladeW = 14 + Math.abs(Math.sin(t * 36)) * 52;
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(-bladeW, -24, bladeW * 2, 3.5);
  ctx.restore();
}

function drawMissile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  t: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(251, 146, 60, 0.85)";
  ctx.beginPath();
  ctx.moveTo(14, -4);
  ctx.lineTo(34 + Math.sin(t * 40) * 6, 0);
  ctx.lineTo(14, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(-14, -4, 28, 8);
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(-24, 0);
  ctx.lineTo(-14, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function SensoStoryExperience() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);
  const firedCuesRef = useRef<Set<string>>(new Set());
  const lastPhaseRef = useRef<"calm" | "battle" | "flashback">("calm");

  const [pState, setPState] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [verdictNote, setVerdictNote] = useState(
    "Pick either (or keep scrolling)—wait, hear those sirens?!"
  );

  useSlowScroll({ speedMultiplier: 0.62, maxStep: 95, ease: 0.07 });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 34,
    damping: 28,
    restDelta: 0.0003,
  });

  useEffect(() => {
    if (!autoPlay) return;

    window.dispatchEvent(new Event("verdict-stop-slow-scroll"));
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll <= 0 || window.scrollY >= maxScroll - 2) {
        setAutoPlay(false);
        return;
      }
      // Pause briefly if user reached verdict trap and hasn't clicked yet? Keep cruising gently!
      const speedPxPerSec = maxScroll / 105; // ~105s full cinematic scroll
      window.scrollTo(0, Math.min(maxScroll, window.scrollY + speedPxPerSec * dt));
      rafId = requestAnimationFrame(tick);
    };

    const stopOnManual = () => setAutoPlay(false);
    window.addEventListener("wheel", stopOnManual, { passive: true });
    window.addEventListener("touchstart", stopOnManual, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopOnManual);
      window.removeEventListener("touchstart", stopOnManual);
    };
  }, [autoPlay]);

  useEffect(() => {
    return () => {
      window.dispatchEvent(
        new CustomEvent("verdict-bgm-phase", { detail: "calm" })
      );
    };
  }, []);

  useMotionValueEvent(smooth, "change", (v) => {
    progressRef.current = v;
    setPState(v);

    if (v < 0.05 && firedCuesRef.current.size > 0) {
      firedCuesRef.current.clear();
    }

    const nextPhase: "calm" | "battle" | "flashback" =
      v >= 0.57 && v < 0.66
        ? "flashback"
        : (v >= 0.33 && v < 0.57) || (v >= 0.66 && v < 0.755)
          ? "battle"
          : "calm";

    if (nextPhase !== lastPhaseRef.current) {
      lastPhaseRef.current = nextPhase;
      window.dispatchEvent(
        new CustomEvent("verdict-bgm-phase", { detail: nextPhase })
      );
    }

    const fireOnce = (key: string, min: number, max: number, sfx: SfxName) => {
      if (v >= min && v < max && !firedCuesRef.current.has(key)) {
        firedCuesRef.current.add(key);
        playSfx(sfx);
      }
    };

    fireOnce("siren", 0.22, 0.255, "siren");
    fireOnce("smoke", 0.26, 0.29, "smoke");
    fireOnce("clink", 0.295, 0.305, "clink");
    fireOnce("whoosh", 0.305, 0.33, "whoosh");
    fireOnce("missile1", 0.336, 0.355, "missile");
    fireOnce("missile2", 0.355, 0.376, "missile");
    fireOnce("kick1", 0.378, 0.396, "kickExplosion");
    fireOnce("kick2", 0.396, 0.42, "kickExplosion");
    fireOnce("bossClash1", 0.435, 0.46, "bossClash");
    fireOnce("bossClash2", 0.46, 0.485, "bossClash");
    fireOnce("laserHit", 0.486, 0.52, "laserHit");
    fireOnce("flashback", 0.57, 0.61, "flashback");
    fireOnce("rageAura", 0.66, 0.69, "rageAura");
    fireOnce("megaFinish", 0.708, 0.75, "megaFinish");
    fireOnce("chat1", 0.78, 0.805, "chatPop");
    fireOnce("chat2", 0.808, 0.833, "chatPop");
    fireOnce("chat3", 0.836, 0.86, "chatPop");
    fireOnce("chat4", 0.864, 0.89, "chatPop");
    fireOnce("happyTears", 0.9, 0.935, "happyChime");
    fireOnce("happyEnd", 0.978, 1.01, "happyChime");
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const smokePuffs = Array.from({ length: 34 }, (_, i) => ({
      ang: (i / 34) * Math.PI * 2,
      dist: 0.2 + ((i * 19) % 100) / 110,
      rad: 38 + (i % 5) * 20,
    }));
    const stars = Array.from({ length: 75 }, (_, i) => ({
      x: (i * 97) % 1000,
      y: (i * 53) % 420,
      r: 0.8 + (i % 3) * 0.7,
      phase: i * 0.7,
    }));
    const embers = Array.from({ length: 40 }, (_, i) => ({
      x: (i * 73) % 1000,
      y: (i * 89) % 600,
      spd: 0.3 + (i % 4) * 0.2,
      r: 2 + (i % 3) * 1.4,
    }));

    let rafId = 0;
    const render = (ts: number) => {
      const p = clamp(progressRef.current, 0, 1);
      const W = canvas.width;
      const H = canvas.height;
      const t = ts * 0.001;
      ctx.clearRect(0, 0, W, H);

      if (p < 0.32) {
        let sx = 0,
          sy = 0;
        if (p >= 0.22 && p < 0.29) {
          sx = Math.sin(t * 48) * 6;
          sy = Math.cos(t * 42) * 5;
        }
        ctx.save();
        ctx.translate(sx, sy);
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, "#241d19");
        bg.addColorStop(1, "#3b2c23");
        ctx.fillStyle = bg;
        ctx.fillRect(-20, -20, W + 40, H + 40);
        ctx.fillStyle = "#563b2a";
        ctx.fillRect(0, H * 0.72, W, H * 0.28);
        if (p >= 0.22 && p < 0.29) {
          ctx.fillStyle =
            Math.sin(t * 14) > 0
              ? "rgba(225, 45, 45, 0.22)"
              : "rgba(45, 110, 245, 0.22)";
          ctx.fillRect(0, 0, W, H);
        }
        const snapped = p >= 0.295;
        const lift = p >= 0.305 ? ((p - 0.305) / 0.015) * H * 0.75 : 0;
        drawSenso(
          ctx,
          W * 0.5,
          H * 0.62 - lift,
          1.32,
          !snapped,
          snapped,
          p >= 0.22 && p < 0.29,
          false,
          t
        );
        if (p >= 0.22 && p < 0.275) {
          const rush = clamp((p - 0.22) / 0.04, 0, 1);
          drawCop(ctx, W * 0.1 + rush * W * 0.22, H * 0.68, false, t);
          drawCop(ctx, W * 0.9 - rush * W * 0.22, H * 0.68, false, t);
        } else if (p >= 0.275) {
          drawCop(ctx, W * 0.24, H * 0.75, true, t);
          drawCop(ctx, W * 0.76, H * 0.75, true, t);
        }
        if (p >= 0.27) {
          drawHBMan(
            ctx,
            W * 0.4,
            H * 0.61 - lift,
            1.32,
            p >= 0.305 ? -0.32 : 0,
            false,
            false,
            false,
            t
          );
        }
        if (p >= 0.255 && p <= 0.295) {
          const peak = 1 - Math.abs((p - 0.275) / 0.02);
          const alpha = clamp(peak * 1.15, 0, 0.96);
          smokePuffs.forEach((pf) => {
            ctx.fillStyle = `rgba(228, 224, 218, ${alpha})`;
            ctx.beginPath();
            ctx.arc(
              W * 0.5 + Math.cos(pf.ang + t * 0.8) * pf.dist * W * 0.38,
              H * 0.55 + Math.sin(pf.ang + t * 0.8) * pf.dist * H * 0.32,
              pf.rad * (0.8 + peak * 0.9),
              0,
              Math.PI * 2
            );
            ctx.fill();
          });
        }
        ctx.restore();
      } else if (p >= 0.32 && p < 0.425) {
        let sx = 0,
          sy = 0;
        if (p >= 0.34) {
          sx = Math.sin(t * 52) * 7;
          sy = Math.cos(t * 45) * 6;
        }
        ctx.save();
        ctx.translate(sx, sy);
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, "#0b132b");
        sky.addColorStop(0.55, "#1f2041");
        sky.addColorStop(1, "#4b344d");
        ctx.fillStyle = sky;
        ctx.fillRect(-20, -20, W + 40, H + 40);
        const fp = clamp((p - 0.32) / 0.105, 0, 1);
        const k1 = fp > 0.55,
          k2 = fp > 0.72;
        drawHelicopter(
          ctx,
          k1 ? W * 0.75 + (fp - 0.55) * W : W * 0.76,
          k1 ? H * 0.36 + (fp - 0.55) * H * 1.2 : H * 0.36,
          k1 ? (fp - 0.55) * 9 : -0.1,
          t
        );
        drawHelicopter(
          ctx,
          k2 ? W * 0.84 + (fp - 0.72) * W : W * 0.84,
          k2 ? H * 0.62 + (fp - 0.72) * H * 1.1 : H * 0.62,
          k2 ? (fp - 0.72) * -10 : -0.08,
          t
        );
        if (fp > 0.15 && fp < 0.78) {
          drawMissile(ctx, W * 0.76 - ((fp - 0.15) / 0.45) * W * 0.95, H * 0.54, t);
          if (fp > 0.32) {
            drawMissile(ctx, W * 0.84 - ((fp - 0.32) / 0.45) * W * 0.95, H * 0.72, t);
          }
        }
        let sensoX = W * 0.38,
          sensoY = H * 0.62,
          hbX = W * 0.32,
          hbY = H * 0.61,
          tilt = -0.32,
          kick = false;
        if (fp < 0.25) {
          hbX = W * 0.32;
          hbY = H * 0.62 + Math.sin(t * 3) * 8;
          sensoX = hbX + 54;
          sensoY = hbY + 12;
        } else if (fp < 0.86) {
          sensoX = W * 0.38;
          sensoY = H * 0.58 - Math.sin(((fp - 0.25) / 0.61) * Math.PI) * (H * 0.34);
          if (fp < 0.45) {
            hbX = W * 0.34;
            hbY = H * 0.62 + Math.sin(((fp - 0.25) / 0.2) * Math.PI) * (H * 0.16);
            tilt = 0.25;
          } else if (fp < 0.78) {
            const kp = (fp - 0.45) / 0.33;
            hbX = W * 0.34 + Math.sin(kp * Math.PI) * (W * 0.38);
            hbY = H * 0.48;
            tilt = kp < 0.5 ? 0.35 : -0.45;
            kick = true;
          } else {
            hbX = W * 0.34;
            hbY = H * 0.54;
          }
        } else {
          hbX = W * 0.4;
          hbY = H * 0.68;
          sensoX = hbX + 56;
          sensoY = hbY + 14;
        }
        drawHBMan(ctx, hbX, hbY, 1.12, tilt, kick, false, false, t);
        drawSenso(ctx, sensoX, sensoY, 1.1, false, true, fp >= 0.25 && fp < 0.85, false, t);
        ctx.restore();
      } else if (p >= 0.425 && p < 0.57) {
        const bp = clamp((p - 0.425) / 0.145, 0, 1);
        const sx = bp > 0.1 && bp < 0.75 ? Math.sin(t * 58) * 8 : 0;
        const sy = bp > 0.1 && bp < 0.75 ? Math.cos(t * 50) * 7 : 0;
        ctx.save();
        ctx.translate(sx, sy);
        const storm = ctx.createLinearGradient(0, 0, 0, H);
        storm.addColorStop(0, "#12090d");
        storm.addColorStop(1, "#2d121a");
        ctx.fillStyle = storm;
        ctx.fillRect(-20, -20, W + 40, H + 40);
        if (bp < 0.55) {
          const cc = Math.sin(bp * 22);
          const hbX = W * 0.34 + cc * (W * 0.14);
          const hbY = H * 0.58 + Math.cos(bp * 18) * 28;
          const bossX = W * 0.72 - cc * (W * 0.08);
          if (bp > 0.42) {
            ctx.fillStyle = "rgba(239,68,68,0.75)";
            ctx.fillRect(hbX, hbY - 12, bossX - hbX, 24);
          }
          drawSenso(ctx, W * 0.12, H * 0.54, 0.95, false, false, true, false, t);
          drawHBMan(ctx, hbX, hbY, 1.15, cc * 0.3, cc > 0.3, bp > 0.38, false, t);
          drawGiantBoss(ctx, bossX, H * 0.52, 1.32, cc > 0.55, 0, t);
        } else {
          ctx.fillStyle = "#1c1417";
          ctx.fillRect(0, H * 0.74, W, H * 0.26);
          const bossX = W * 0.72 + ((bp - 0.55) / 0.45) * 30;
          drawGiantBoss(ctx, bossX, H * 0.48, 1.35, false, 0, t);
          drawSenso(ctx, bossX - 58, H * 0.56, 1.0, true, false, true, false, t);
          drawHBMan(
            ctx,
            W * 0.22 + Math.sin(t * 14) * 2,
            H * 0.68,
            1.1,
            0.42,
            false,
            true,
            false,
            t
          );
        }
        ctx.restore();
      } else if (p >= 0.57 && p < 0.66) {
        const fp = (p - 0.57) / 0.09;
        const sep = ctx.createLinearGradient(0, 0, 0, H);
        sep.addColorStop(0, "#2b2118");
        sep.addColorStop(1, "#4a3728");
        ctx.fillStyle = sep;
        ctx.fillRect(0, 0, W, H);
        if (fp < 0.45) {
          drawHarshu(ctx, W * 0.44, H * 0.56, 1.3, false);
          drawSenso(ctx, W * 0.58, H * 0.58, 1.15, false, true, false, false, t);
        } else {
          drawGiantBoss(ctx, W * 0.68, H * 0.44, 1.25, false, 0, t);
          drawHarshu(ctx, W * 0.35, H * 0.68, 1.25, true);
          drawSenso(ctx, W * 0.22, H * 0.6, 1.05, false, false, true, true, t);
        }
      } else if (p >= 0.66 && p < 0.76) {
        const rp = (p - 0.66) / 0.1;
        const fadeOut = clamp((rp - 0.72) / 0.28, 0, 1);
        const sx = Math.sin(t * 68) * (1 - fadeOut) * 11;
        const sy = Math.cos(t * 60) * (1 - fadeOut) * 9;
        ctx.save();
        ctx.translate(sx, sy);
        const rageSky = ctx.createLinearGradient(0, 0, 0, H);
        rageSky.addColorStop(0, "#1f0d14");
        rageSky.addColorStop(1, "#4d1a16");
        ctx.fillStyle = rageSky;
        ctx.fillRect(-20, -20, W + 40, H + 40);
        const hbX =
          rp < 0.28 ? W * 0.28 : W * 0.28 + clamp((rp - 0.28) / 0.44, 0, 1) * W * 0.34;
        const hbY = H * 0.56 - Math.sin(clamp(rp / 0.75, 0, 1) * Math.PI) * 45;
        const bossFly = rp > 0.5 ? (rp - 0.5) / 0.5 : 0;
        drawGiantBoss(
          ctx,
          W * 0.72 + bossFly * W * 0.55,
          H * 0.48 - bossFly * H * 0.65,
          1.35,
          rp > 0.44 && rp < 0.7,
          bossFly * 6,
          t
        );
        drawHBMan(
          ctx,
          hbX,
          hbY,
          1.25,
          0.32 * (1 - fadeOut),
          rp > 0.4 && rp < 0.72,
          false,
          rp < 0.82,
          t
        );
        drawSenso(ctx, W * 0.18 + bossFly * 95, H * 0.56, 1.05, false, true, false, false, t);
        ctx.restore();
        if (fadeOut > 0) {
          ctx.fillStyle = `rgba(254, 243, 199, ${(fadeOut * 0.88).toFixed(2)})`;
          ctx.fillRect(0, 0, W, H);
        }
      } else if (p >= 0.76 && p < 0.94) {
        const sky = ctx.createLinearGradient(0, 0, 0, H);
        sky.addColorStop(0, "#0b132b");
        sky.addColorStop(0.55, "#1f2041");
        sky.addColorStop(1, "#4b344d");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        stars.forEach((s) => {
          ctx.fillStyle = `rgba(255,248,220,${0.35 + 0.65 * Math.abs(Math.sin(t * 2 + s.phase))})`;
          ctx.beginPath();
          ctx.arc((s.x / 1000) * W, (s.y / 420) * (H * 0.78), s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        const landP = clamp((p - 0.87) / 0.06, 0, 1);
        if (landP > 0) {
          const bTop = H - landP * (H * 0.44);
          const bx = W * 0.5 - 140;
          ctx.fillStyle = "#efe3ce";
          ctx.fillRect(bx, bTop + 34, 280, H);
          ctx.fillStyle = "#2b2b33";
          ctx.fillRect(bx + 70, bTop - 16, 140, 50);
          ctx.fillStyle = "#1f1916";
          ctx.fillRect(bx + 36, bTop + 50, 208, 40);
          ctx.strokeStyle = "#f4d98c";
          ctx.lineWidth = 2.5;
          ctx.strokeRect(bx + 36, bTop + 50, 208, 40);
          ctx.fillStyle = "#f4d98c";
          ctx.font = "bold 22px Georgia, serif";
          ctx.textAlign = "center";
          ctx.fillText("KALI TANKI", W * 0.5, bTop + 78);
        }
        const gatherP = clamp((p - 0.76) / 0.025, 0, 1);
        const heroX = p < 0.87 ? W * (0.36 + gatherP * 0.08) : W * 0.42 + landP * 20;
        const heroY =
          p < 0.87
            ? H * (0.64 + gatherP * 0.08) + Math.sin(t * 2.5) * 7
            : H * 0.72 - landP * (H * 0.14);
        drawHBMan(
          ctx,
          heroX,
          heroY,
          1.15,
          -0.28 * (p < 0.87 ? gatherP : 1 - landP),
          false,
          false,
          false,
          t
        );
        drawSenso(
          ctx,
          heroX + (110 - gatherP * 52),
          heroY + 14,
          1.12,
          false,
          true,
          p >= 0.836 && p < 0.87,
          p >= 0.9,
          t
        );
        const flashIn = clamp(1 - (p - 0.76) / 0.022, 0, 1);
        if (flashIn > 0) {
          ctx.fillStyle = `rgba(254, 243, 199, ${(flashIn * 0.88).toFixed(2)})`;
          ctx.fillRect(0, 0, W, H);
        }
      } else {
        const fin = ctx.createLinearGradient(0, 0, 0, H);
        fin.addColorStop(0, "#1a111a");
        fin.addColorStop(0.55, "#3d2233");
        fin.addColorStop(1, "#633648");
        ctx.fillStyle = fin;
        ctx.fillRect(0, 0, W, H);
        embers.forEach((em, idx) => {
          const ex = (em.x / 1000) * W + Math.sin(t + idx) * 26;
          const ey = ((em.y / 600) * H - t * em.spd * 26 + H * 2) % H;
          ctx.fillStyle =
            idx % 3 === 0 ? "rgba(244,217,140,0.8)" : "rgba(239,180,164,0.82)";
          ctx.beginPath();
          ctx.arc(ex, ey, em.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const pickVerdict = (choice: string) => {
    playSfx("stamp");
    setAutoPlay(false);
    window.dispatchEvent(new Event("verdict-stop-slow-scroll"));
    setVerdictNote(`Stamped ${choice} — POLICE JUST BROKE IN!! Keep scrolling ↓`);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: 0.21 * maxScroll, behavior: "smooth" });
  };

  let hbHp = 100,
    bossHp = 100;
  if (pState >= 0.43 && pState < 0.51) {
    const bp = (pState - 0.43) / 0.08;
    hbHp = Math.round(100 - bp * 60);
    bossHp = Math.round(100 - bp * 32);
  } else if (pState >= 0.51 && pState < 0.66) {
    hbHp = 3;
    bossHp = 68;
  } else if (pState >= 0.66 && pState < 0.74) {
    const rp = clamp((pState - 0.66) / 0.06, 0, 1);
    bossHp = Math.round(68 * (1 - rp));
  }

  return (
    <div
      ref={trackRef}
      style={{ minHeight: "22000vh" }}
      className="relative w-full min-h-[22000vh] bg-[#14100d]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />

        <div className="fixed top-4 left-4 z-50 flex items-center gap-2">
          <Link
            href="/"
            className="rounded-lg bg-[#161311]/85 border border-[#4a3e35] text-washi-coral px-3 py-1.5 font-mono text-xs hover:bg-[#2a221d]"
          >
            ← Back to Cases
          </Link>
          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className="rounded-lg bg-[#161311]/85 border border-[#4a3e35] text-washi-butter px-3 py-1.5 font-mono text-xs hover:bg-[#2a221d] cursor-pointer"
          >
            {autoPlay ? "⏸ Pause Scroll" : "▶ Slow Auto-Scroll"}
          </button>
        </div>

        <div
          className={`pointer-events-none fixed top-0 inset-x-0 bg-black transition-all duration-700 z-20 ${
            pState >= 0.938 ? "h-12" : "h-0"
          }`}
        />
        <div
          className={`pointer-events-none fixed bottom-0 inset-x-0 bg-black transition-all duration-700 z-20 ${
            pState >= 0.938 ? "h-12" : "h-0"
          }`}
        />

        {pState < 0.05 && (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center desk-grid bg-paper-bg text-ink-primary">
            <div className="max-w-lg w-full rounded-3xl bg-paper-card border-2 border-paper-line p-8 shadow-2xl space-y-4">
              <p className="font-mono text-xs tracking-[0.28em] uppercase text-stamp-guilty font-bold">
                IT IS FOR SENSO
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold">
                Secret Case 04
              </h1>
              <p className="font-hand text-2xl text-ink-muted">
                “A false charge, a sky battle, an old promise, and one last rescue…”
              </p>
              <div className="pt-2">
                <span className="inline-block rounded-xl bg-ink-primary text-washi-butter px-5 py-3 font-mono text-xs font-bold animate-bounce">
                  ↓ SCROLL DOWN TO PLAY THE STORY ↓
                </span>
              </div>
            </div>
          </div>
        )}

        {pState >= 0.09 && pState < 0.17 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-8 px-4 z-20 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-paper-card p-3 shadow-xl border border-paper-line text-ink-primary">
              <span className="font-mono text-[9px] text-stamp-guilty font-bold">
                EX-04A · RECEIPT
              </span>
              <p className="font-serif text-sm font-semibold">Momos Bill · 09:12 PM</p>
            </div>
            <div className="rounded-xl bg-[#fff5cf] p-3 shadow-xl border border-[#ebd796] text-ink-primary">
              <span className="font-mono text-[9px] text-[#9b7a24] font-bold">
                EX-04B · CALL LOG
              </span>
              <p className="font-serif text-sm font-semibold">3-Hour Call With HB</p>
            </div>
            <div className="rounded-xl bg-[#eff6f2] p-3 shadow-xl border border-washi-sage text-ink-primary">
              <span className="font-mono text-[9px] text-stamp-innocent font-bold">
                EX-04C · POLAROID
              </span>
              <p className="font-serif text-sm font-semibold">Zero Criminal Energy</p>
            </div>
          </div>
        )}

        {pState >= 0.165 && pState < 0.225 && (
          <div className="absolute inset-0 flex items-end justify-center pb-10 px-4 z-30">
            <div className="max-w-lg w-full rounded-2xl bg-paper-card text-ink-primary border-2 border-paper-line p-5 shadow-2xl text-center space-y-3">
              <h3 className="font-serif text-xl font-bold">
                Is Senso Guilty or Not Guilty?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => pickVerdict("GUILTY")}
                  className="rounded-xl border-2 border-stamp-guilty bg-[#fdf2ef] py-2.5 font-serif font-bold text-stamp-guilty cursor-pointer"
                >
                  GUILTY
                </button>
                <button
                  type="button"
                  onClick={() => pickVerdict("NOT GUILTY")}
                  className="rounded-xl border-2 border-stamp-innocent bg-[#eff6f2] py-2.5 font-serif font-bold text-stamp-innocent cursor-pointer"
                >
                  NOT GUILTY
                </button>
              </div>
              <p className="text-sm font-hand text-ink-muted">{verdictNote}</p>
            </div>
          </div>
        )}

        {pState >= 0.42 && pState < 0.74 && (
          <div className="pointer-events-none absolute top-14 inset-x-0 px-4 z-30 max-w-4xl mx-auto grid grid-cols-2 gap-4 rounded-xl bg-[#14100d]/85 border border-[#4a3e35] p-2.5">
            <div>
              <div className="flex justify-between font-mono text-[10px] text-washi-butter mb-1">
                <span>HB-MAN</span>
                <span>{pState >= 0.66 ? "OVERDRIVE!" : `${hbHp}%`}</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#2a221d] overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${hbHp}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-mono text-[10px] text-washi-coral mb-1">
                <span>THE TITAN WARDEN</span>
                <span>{bossHp}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#2a221d] overflow-hidden">
                <div className="h-full bg-red-600" style={{ width: `${bossHp}%` }} />
              </div>
            </div>
          </div>
        )}

        {pState >= 0.57 && pState < 0.66 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-8 px-6 z-30 text-center">
            <div className="max-w-xl mx-auto rounded-2xl bg-[#1b1510]/90 border border-paper-line/50 px-5 py-4 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-washi-butter">
                MEMORY FLASHBACK · BEFORE YOU
              </p>
              <p className="font-serif text-xl text-paper-card">
                Harshu… Senso&apos;s best friend who protected her before you.
              </p>
              {pState >= 0.61 && (
                <p className="font-hand text-xl text-washi-coral">
                  This same monster took Harshu away. “Don&apos;t let him take Senso too…”
                </p>
              )}
            </div>
          </div>
        )}

        {pState >= 0.775 && pState < 0.89 && (
          <div className="pointer-events-none absolute top-14 inset-x-0 z-30 max-w-lg mx-auto px-4 space-y-2.5">
            {pState >= 0.78 && (
              <div className="mr-auto max-w-[78%] rounded-2xl bg-paper-card text-ink-primary px-4 py-2.5 shadow-xl border-2 border-washi-coral">
                <p className="font-mono text-[9px] text-stamp-guilty font-bold">SENSO</p>
                <p className="font-semibold">U kon ho?</p>
              </div>
            )}
            {pState >= 0.808 && (
              <div className="ml-auto max-w-[78%] rounded-2xl bg-blue-700 text-white px-4 py-2.5 shadow-xl border-2 border-washi-butter">
                <p className="font-mono text-[9px] text-washi-butter font-bold">HB-MAN</p>
                <p className="font-semibold">Am your hb duhh</p>
              </div>
            )}
            {pState >= 0.836 && (
              <div className="mr-auto max-w-[82%] rounded-2xl bg-paper-card text-ink-primary px-4 py-2.5 shadow-xl border-2 border-washi-coral">
                <p className="font-mono text-[9px] text-stamp-guilty font-bold">SENSO</p>
                <p className="font-semibold">Heinnnnnnnn!? U yaha kya kr rhe ho</p>
              </div>
            )}
            {pState >= 0.864 && (
              <div className="ml-auto max-w-[92%] rounded-2xl bg-blue-700 text-white px-4 py-2.5 shadow-xl border-2 border-washi-butter">
                <p className="font-mono text-[9px] text-washi-butter font-bold">HB-MAN</p>
                <p className="font-semibold">
                  Shut uppp!!!! poopy head senso am droping you your home and u should hide there
                </p>
              </div>
            )}
          </div>
        )}

        {pState >= 0.9 && pState < 0.945 && (
          <div className="pointer-events-none absolute top-16 inset-x-0 px-4 z-30 flex justify-center">
            <div className="rounded-2xl bg-paper-card text-ink-primary border-2 border-washi-coral px-5 py-3 shadow-2xl text-center">
              <p className="font-mono text-[10px] text-stamp-guilty font-bold">
                SENSO (TEARS OF JOY)
              </p>
              <p className="text-lg sm:text-xl font-bold">
                😭😭😭😭😭😭 thannnkkkuuuu yawrrrrrrrr
              </p>
            </div>
          </div>
        )}

        {pState >= 0.948 && (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 space-y-4">
            <p className="font-mono text-xs tracking-[0.35em] uppercase text-washi-coral">
              SAFE AT KALI TANKI
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-paper-card">
              You Are Saved, Sensoo !
            </h2>
            <p className="font-hand text-2xl sm:text-3xl text-washi-butter">
              Thank me later in Dms ♥
            </p>
            {pState >= 0.978 && (
              <div className="pointer-events-auto max-w-sm w-full rounded-3xl bg-paper-card text-ink-primary border-4 border-washi-butter p-6 shadow-2xl space-y-3">
                <div className="text-2xl">✨ 💖 ✨</div>
                <h3 className="font-serif text-3xl font-black text-stamp-guilty">
                  HAPPY ENDING
                </h3>
                <p className="font-hand text-lg text-ink-muted">
                  For Harshu&apos;s promise. Always saving you, Senso.
                </p>
                <div className="pt-2 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      window.dispatchEvent(new Event("verdict-stop-slow-scroll"));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-xl bg-ink-primary text-paper-card px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    ↺ Replay
                  </button>
                  <Link
                    href="/"
                    className="rounded-xl border border-paper-line bg-paper-bg px-4 py-2 text-xs font-semibold"
                  >
                    Back to Cases
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function SensoPasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass.trim() === "Senso da hg") {
      playSfx("unlock");
      setError("");
      onUnlock();
    } else {
      setError("Wrong secret code! Only Senso & her HB know this one 👀");
    }
  };

  return (
    <div className="min-h-screen desk-grid bg-paper-bg text-ink-primary flex items-center justify-center px-4">
      <div className="relative max-w-md w-full rounded-3xl bg-paper-card border-2 border-paper-line p-7 sm:p-9 shadow-2xl space-y-5 text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-[#241d19] text-washi-butter flex items-center justify-center text-xl shadow-md">
          🔒
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-stamp-guilty font-bold">
            IT IS FOR SENSO
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">
            Sealed Secret Case 04
          </h1>
          <p className="font-hand text-xl text-ink-muted">
            Enter the secret passphrase to break the seal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-left">
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter secret password..."
              className="w-full rounded-xl border border-paper-line bg-paper-bg px-4 py-3 pr-16 text-sm text-ink-primary outline-none focus:border-ink-primary"
            />
            <button
              type="button"
              onClick={() => setShowPass((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] text-ink-muted hover:text-ink-primary cursor-pointer"
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <p className="text-xs font-medium text-stamp-guilty text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#241d19] text-washi-butter py-3 text-sm font-semibold shadow hover:opacity-90 transition-opacity cursor-pointer"
          >
            Unseal Case 04 →
          </button>
        </form>

        <div className="pt-1">
          <Link
            href="/"
            className="font-mono text-xs text-ink-muted hover:text-ink-primary"
          >
            ← Back to Cases
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SensoSecretPage() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <SensoPasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  return <SensoStoryExperience />;
}
