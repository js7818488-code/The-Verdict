"use client";

import { useEffect, useRef } from "react";

interface SlowScrollOptions {
  /** Multiplier applied to raw wheel deltaY (smaller = slower scroll). */
  speedMultiplier?: number;
  /** Maximum single wheel delta clamped before multiplying (prevents trackpad flick jumps). */
  maxStep?: number;
  /** Lerp factor per animation frame (smaller = smoother / heavier inertia). */
  ease?: number;
}

export function useSlowScroll({
  speedMultiplier = 0.25,
  maxStep = 90,
  ease = 0.075,
}: SlowScrollOptions = {}) {
  const targetYRef = useRef(0);
  const currentYRef = useRef(0);
  const lastWrittenYRef = useRef(0);
  const animatingRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    targetYRef.current = window.scrollY;
    currentYRef.current = window.scrollY;
    lastWrittenYRef.current = window.scrollY;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      animatingRef.current = false;
      currentYRef.current = window.scrollY;
      targetYRef.current = window.scrollY;
      lastWrittenYRef.current = window.scrollY;
    };

    const step = () => {
      const diff = targetYRef.current - currentYRef.current;
      if (Math.abs(diff) < 0.4) {
        currentYRef.current = targetYRef.current;
        lastWrittenYRef.current = currentYRef.current;
        window.scrollTo(0, currentYRef.current);
        animatingRef.current = false;
        rafRef.current = null;
        return;
      }
      currentYRef.current += diff * ease;
      lastWrittenYRef.current = currentYRef.current;
      window.scrollTo(0, currentYRef.current);
      rafRef.current = requestAnimationFrame(step);
    };

    const hasInnerScroll = (target: EventTarget | null, deltaY: number) => {
      let node = target instanceof HTMLElement ? target : null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const canScrollY =
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 2;
        if (canScrollY) {
          const atTop = node.scrollTop <= 0 && deltaY < 0;
          const atBottom =
            node.scrollTop + node.clientHeight >= node.scrollHeight - 1 &&
            deltaY > 0;
          if (!atTop && !atBottom) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (hasInnerScroll(e.target, e.deltaY)) return;

      e.preventDefault();

      const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 400 : 1;
      const rawDelta = e.deltaY * unitScale;
      const clamped = Math.max(-maxStep, Math.min(maxStep, rawDelta));

      if (!animatingRef.current) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
      }

      targetYRef.current = Math.max(
        0,
        Math.min(getMaxScroll(), targetYRef.current + clamped * speedMultiplier)
      );

      if (!animatingRef.current) {
        animatingRef.current = true;
        rafRef.current = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      if (!animatingRef.current) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
        lastWrittenYRef.current = window.scrollY;
      } else if (Math.abs(window.scrollY - lastWrittenYRef.current) > 35) {
        // User dragged scrollbar or programmatic scrollTo occurred
        stopAnimation();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("verdict-stop-slow-scroll", stopAnimation);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("verdict-stop-slow-scroll", stopAnimation);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [speedMultiplier, maxStep, ease]);
}
