"use client";

import type { PropsWithChildren } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () =>
  import("framer-motion").then((mod) => mod.domAnimation);

export const MotionProvider = ({ children }: PropsWithChildren) => {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
};
