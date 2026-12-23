import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";

interface SectionHeadingProps {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly tone?: "light" | "dark";
  readonly children?: ReactNode;
}

/** Eyebrow + h2 + ornamental divider, shared by every section. */
export function SectionHeading({ id, eyebrow, title, tone = "light", children }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal as="header" className="mx-auto max-w-2xl text-center">
      <p className={`eyebrow ${dark ? "text-gold" : "text-crimson"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-3 font-display text-[2.125rem] leading-[1.15] font-medium tracking-[0.01em] text-balance sm:text-5xl [&:lang(my)]:text-[1.75rem] [&:lang(my)]:leading-[1.6] [&:lang(my)]:tracking-normal sm:[&:lang(my)]:text-4xl ${
          dark ? "text-ivory" : "text-teak"
        }`}
      >
        {title}
      </h2>
      <OrnamentDivider className="mt-6" />
      {children}
    </Reveal>
  );
}
