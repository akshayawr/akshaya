"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

// Fetched after the page is interactive, so animation never delays the content.
const loadFeatures = () =>
  import("framer-motion").then((mod) => mod.domAnimation);

/** Loads only the light animation bundle and honours prefers-reduced-motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
