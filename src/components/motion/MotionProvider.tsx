"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_SILK, DURATION } from "@/lib/motion";

/** Honors the OS "reduce motion" setting for every framer-motion animation. */
export function MotionProvider({ children }: { readonly children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: DURATION.reveal, ease: EASE_SILK }}>
      {children}
    </MotionConfig>
  );
}
