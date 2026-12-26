"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SILK, drawLine, fadeUp, staggerContainer } from "@/lib/motion";
import { buildSrcSet, fallbackSrc, getPhotoAsset } from "@/lib/photos";
import type { Locale } from "@/types/wedding";

interface HeroProps {
  readonly locale: Locale;
}

/** Wide/landscape viewports get the landscape frame; phones get the portrait. */
const WIDE_MEDIA = "(min-aspect-ratio: 1/1)";

export function Hero({ locale }: HeroProps) {
  const { couple, hero, heroDate, ui } = wedding;
  const altLocale: Locale = locale === "en" ? "my" : "en";
  const portrait = getPhotoAsset(hero.portrait.id);
  const landscape = getPhotoAsset(hero.landscape.id);

  const focusVars = {
    "--focus-portrait": hero.portrait.focus ?? "50% 30%",
    "--focus-landscape": hero.landscape.focus ?? "50% 30%",
  } as CSSProperties;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="surface-dark relative isolate flex min-h-svh items-end overflow-hidden bg-espresso text-ivory"
    >
      {/* Photograph — subtle settle-in (transform only, so LCP is never delayed). */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: EASE_SILK }}
      >
        <picture>
          <source
            media={WIDE_MEDIA}
            type="image/avif"
            srcSet={buildSrcSet(hero.landscape.id, "avif")}
            sizes="100vw"
            width={landscape.width}
            height={landscape.height}
          />
          <source
            media={WIDE_MEDIA}
            type="image/webp"
            srcSet={buildSrcSet(hero.landscape.id, "webp")}
            sizes="100vw"
            width={landscape.width}
            height={landscape.height}
          />
          <source type="image/avif" srcSet={buildSrcSet(hero.portrait.id, "avif")} sizes="100vw" />
          <source type="image/webp" srcSet={buildSrcSet(hero.portrait.id, "webp")} sizes="100vw" />
          <img
            src={fallbackSrc(hero.portrait.id)}
            alt={hero.portrait.alt[locale]}
            width={portrait.width}
            height={portrait.height}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            draggable={false}
            style={{ ...focusVars, backgroundColor: portrait.color }}
            className="h-full w-full object-cover object-(--focus-portrait) [@media(min-aspect-ratio:1/1)]:object-(--focus-landscape)"
          />
        </picture>
      </motion.div>

      {/* Scrims keep ivory/gold text above WCAG AA while leaving faces bright and clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-espresso/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-espresso from-12% via-espresso/82 via-36% to-transparent to-62%"
      />

      <motion.div
        className="relative mx-auto w-full max-w-4xl px-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-center sm:pb-12"
        initial="hidden"
        animate="visible"
        variants={staggerContainer(0.14, 0.3)}
      >
        <motion.p variants={fadeUp} className="eyebrow text-gold drop-shadow-[0_1px_8px_rgba(31,23,21,0.85)]">
          {ui.heroEyebrow[locale]}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          id="hero-title"
          className={`mt-2.5 font-display font-medium text-balance drop-shadow-[0_2px_14px_rgba(31,23,21,0.55)] sm:mt-3 ${
            locale === "my"
              ? "text-[1.75rem] leading-[1.45] tracking-normal sm:text-5xl lg:text-[3.5rem]"
              : "text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[4rem]"
          }`}
        >
          <span className="block sm:inline">{couple.groom[locale]}</span>
          <br className="hidden md:block"/>
          <span
            className="my-0.5 block font-display text-2xl font-normal text-gold italic sm:mx-3.5 sm:my-0 sm:inline sm:text-4xl lg:text-5xl"
            aria-hidden="true"
          >
            &amp;
          </span>
          <br className="hidden md:block"/>
          <span className="sr-only">{locale === "en" ? " and " : " နှင့် "}</span>
          <span className="block sm:inline">{couple.bride[locale]}</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          lang={altLocale}
          className={`mt-2.5 font-display text-base text-ivory/90 sm:mt-3 sm:text-lg ${
            altLocale === "en" ? "italic" : "not-italic"
          }`}
        >
           {couple.groom[altLocale]} · {couple.bride[altLocale]}
        </motion.p>

        <motion.span
          variants={drawLine}
          aria-hidden="true"
          className="mx-auto mt-4 block h-px w-24 origin-center bg-gold sm:mt-5 sm:w-36"
        />

        <motion.p variants={fadeUp} className="mt-3.5 font-display text-xl tracking-[0.18em] tabular-nums sm:mt-4 sm:text-2xl">
          <time dateTime={wedding.countdownTarget}>{heroDate[locale]}</time>
        </motion.p>

        <motion.a
          variants={fadeUp}
          href="#invitation"
          className="group mt-5 inline-flex flex-col items-center gap-2 text-ivory/80 transition-colors hover:text-gold sm:mt-6"
        >
          <span className="eyebrow">{ui.scrollCue[locale]}</span>
          <span aria-hidden="true" className="relative block h-7 w-px overflow-hidden bg-ivory/25">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gold" />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
