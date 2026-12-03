"use client";

import { useEffect, useRef } from "react";

export const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const reduceMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateProgress = () => {
      rafId = null;
      if (document.documentElement.dataset.scrollLocked === "true") {
        return;
      }

      const bar = barRef.current;
      if (!bar) return;

      const doc = document.scrollingElement ?? document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const scrollTop = Math.max(
        0,
        window.scrollY || doc.scrollTop || document.body.scrollTop || 0
      );

      let progress = 0;
      if (maxScroll > 0) {
        progress =
          maxScroll - scrollTop <= 1
            ? 1
            : Math.min(1, Math.max(0, scrollTop / maxScroll));
      }

      bar.style.transform = `scaleX(${progress})`;
      bar.style.boxShadow = reduceMotionQuery.matches
        ? "none"
        : "0 0 10px rgba(34, 211, 238, 0.45)";
      bar.setAttribute("data-progress", String(Math.round(progress * 100)));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reduceMotionQuery.addEventListener("change", scheduleUpdate);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
      if (document.body) {
        resizeObserver.observe(document.body);
      }
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reduceMotionQuery.removeEventListener("change", scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        data-testid="scroll-progress-bar"
        data-progress="0"
        className="h-full w-full origin-left bg-gradient-to-r from-purple-500 via-violet-400 to-cyan-400"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};
