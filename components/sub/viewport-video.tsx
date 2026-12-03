"use client";

import { useEffect, useRef, useState } from "react";

interface ViewportVideoProps {
  src: string;
  className?: string;
  deferLoad?: boolean;
}

export const ViewportVideo = ({
  src,
  className = "",
  deferLoad = false,
}: ViewportVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sourceActive, setSourceActive] = useState(!deferLoad);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(nav.connection?.saveData);

    let inView = false;

    const syncPlayback = () => {
      if (!video) return;
      const locked = document.documentElement.dataset.scrollLocked === "true";
      const shouldPlay =
        sourceActive &&
        inView &&
        !document.hidden &&
        !motionQuery.matches &&
        !saveData &&
        !locked;

      if (shouldPlay) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    const loadObserver =
      deferLoad && !sourceActive && !saveData && !motionQuery.matches
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                setSourceActive(true);
                loadObserver?.disconnect();
              }
            },
            { rootMargin: "250px 0px", threshold: 0.01 }
          )
        : null;

    if (loadObserver) {
      loadObserver.observe(video);
    }

    const playObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.02 }
    );
    playObserver.observe(video);

    const lockObserver = new MutationObserver(syncPlayback);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    document.addEventListener("visibilitychange", syncPlayback);
    motionQuery.addEventListener("change", syncPlayback);

    return () => {
      loadObserver?.disconnect();
      playObserver.disconnect();
      lockObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motionQuery.removeEventListener("change", syncPlayback);
      if (!video.paused) {
        video.pause();
      }
    };
  }, [deferLoad, sourceActive]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload={deferLoad ? "none" : "metadata"}
      className={className}
      aria-hidden="true"
    >
      {sourceActive && <source src={src} type="video/webm" />}
    </video>
  );
};
