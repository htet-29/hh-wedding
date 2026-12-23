"use client";

import { motion } from "framer-motion";
import { VIEWPORT_ONCE, drawLine, fadeIn, staggerContainer } from "@/lib/motion";

interface OrnamentDividerProps {
  readonly className?: string;
  /** Width of each side hairline. */
  readonly lineClassName?: string;
}

/**
 * Restrained heritage divider: two antique-gold hairlines that draw outward
 * from a small lotus-and-diamond motif. Purely decorative.
 */
export function OrnamentDivider({ className = "", lineClassName = "w-16 sm:w-24" }: OrnamentDividerProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-gold ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainer(0.1)}
    >
      <motion.span variants={drawLine} className={`block h-px origin-right bg-current ${lineClassName}`} />
      <motion.svg variants={fadeIn} width="34" height="16" viewBox="0 0 34 16" fill="none" className="shrink-0">
        <path d="M17 1.5 22.5 8 17 14.5 11.5 8Z" stroke="currentColor" strokeWidth="1" />
        <path d="M17 5 19.5 8 17 11 14.5 8Z" fill="currentColor" />
        <path d="M2 8h7M25 8h7" stroke="currentColor" strokeWidth="1" />
        <circle cx="1.5" cy="8" r="1" fill="currentColor" />
        <circle cx="32.5" cy="8" r="1" fill="currentColor" />
      </motion.svg>
      <motion.span variants={drawLine} className={`block h-px origin-left bg-current ${lineClassName}`} />
    </motion.div>
  );
}
