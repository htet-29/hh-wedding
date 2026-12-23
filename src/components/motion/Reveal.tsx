"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { VIEWPORT_ONCE, fadeUp, staggerContainer } from "@/lib/motion";

type RevealTag = "div" | "section" | "li" | "ul" | "ol" | "p" | "header" | "figure" | "dl";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  readonly as?: RevealTag;
  readonly children: ReactNode;
}

/** Scroll-triggered fade-up reveal (runs once at 20% visibility). */
export function Reveal({ as = "div", children, variants = fadeUp, ...rest }: RevealProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} variants={variants} {...rest}>
      {children}
    </Tag>
  );
}

interface StaggerProps extends RevealProps {
  readonly stagger?: number;
  readonly delay?: number;
}

/** Parent that staggers its `<RevealItem>` children into view. */
export function Stagger({ as = "div", children, stagger = 0.12, delay = 0, ...rest }: StaggerProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={staggerContainer(stagger, delay)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Child of `<Stagger>`; inherits the parent's animation state. */
export function RevealItem({ as = "div", children, variants = fadeUp, ...rest }: RevealProps) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag variants={variants} {...rest}>
      {children}
    </Tag>
  );
}
