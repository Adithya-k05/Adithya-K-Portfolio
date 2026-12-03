"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyStarsCanvas = dynamic(
  () =>
    import("@/components/main/star-background").then(
      (mod) => mod.StarsCanvas
    ),
  { ssr: false }
);

export const StarsLoader = () => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setShouldRender(true);
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(activate, { timeout: 250 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = globalThis.setTimeout(activate, 180);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timerId);
    };
  }, []);

  if (!shouldRender) return null;
  return <LazyStarsCanvas />;
};
