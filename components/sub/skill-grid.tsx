"use client";

import { useEffect, useRef, useState } from "react";

import { SKILL_ROWS } from "@/constants";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";

export const SkillGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center gap-5 px-3 pt-5 sm:gap-7"
    >
      {SKILL_ROWS.map((row) => (
        <ul
          key={row[0].name}
          className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-5 sm:gap-x-5 lg:gap-x-7"
        >
          {row.map((skill, index) => (
            <SkillDataProvider
              key={skill.name}
              name={skill.name}
              src={skill.image}
              index={index}
              revealed={revealed}
            />
          ))}
        </ul>
      ))}
    </div>
  );
};
