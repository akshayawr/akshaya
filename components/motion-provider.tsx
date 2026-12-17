"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";

/** Loads only the light animation bundle and honours prefers-reduced-motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
