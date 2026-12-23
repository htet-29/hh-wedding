import type { Transition, Variants } from "framer-motion";

/** House easing curve — slow, silk-like settle. */
export const EASE_SILK = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  reveal: 0.85,
  revealSlow: 0.95,
  micro: 0.4,
} as const;

export const revealTransition: Transition = { duration: DURATION.reveal, ease: EASE_SILK };

/** Gentle upward drift + fade. Only transform/opacity (GPU-composited). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.revealSlow, ease: EASE_SILK } },
};

/** Gold hairline that draws outward from its centre. */
export const drawLine: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.3, ease: EASE_SILK },
  },
};

export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
