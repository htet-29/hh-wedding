"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/data/wedding";
import { EASE_SILK } from "@/lib/motion";
import type { CountdownUnit, Locale } from "@/types/wedding";

interface CountdownSectionProps {
  readonly locale: Locale;
}

interface TimeParts {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

type CountdownState =
  | { readonly phase: "hydrating" }
  | { readonly phase: "counting"; readonly parts: TimeParts }
  | { readonly phase: "complete" };

const UNITS: readonly CountdownUnit[] = ["days", "hours", "minutes", "seconds"];
const TARGET_MS = Date.parse(wedding.countdownTarget);

function computeState(): CountdownState {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { phase: "complete" };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { phase: "counting", parts: { days, hours, minutes, seconds } };
}

function formatUnit(unit: CountdownUnit, value: number): string {
  if (unit === "days") return String(value);
  return String(value).padStart(2, "0");
}

export function CountdownSection({ locale }: CountdownSectionProps) {
  const [state, setState] = useState<CountdownState>({ phase: "hydrating" });
  const { ui, events } = wedding;
  const primaryEvent = events[0];
  const unitLabels = ui.countdownUnits[locale];

  useEffect(() => {
    const tick = () => {
      const next = computeState();
      setState(next);
      return next.phase === "complete";
    };

    if (tick()) return;

    const timer = window.setInterval(() => {
      if (tick()) window.clearInterval(timer);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="surface-dark section-pad relative isolate overflow-hidden border-y border-gold/30 bg-espresso text-ivory"
    >
      {/* Subtle candlelit warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(197,160,89,0.12)_0%,rgba(122,32,41,0.08)_42%,transparent_75%)]"
      />

      <div className="mx-auto max-w-4xl">
        <SectionHeading
          id="countdown-heading"
          eyebrow={ui.countdownEyebrow[locale]}
          title={ui.countdownTitle[locale]}
          tone="dark"
        />

        <Reveal className="mt-12 sm:mt-14">
          <AnimatePresence mode="wait">
            {state.phase === "complete" ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.75, ease: EASE_SILK }}
                className="mx-auto max-w-xl border border-gold/45 bg-crimson/25 px-6 py-10 text-center sm:px-10 sm:py-12"
              >
                <p className="font-display text-3xl text-ivory italic sm:text-4xl">
                  {ui.countdownCompleteTitle[locale]}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ivory/85 sm:text-base">
                  {ui.countdownCompleteBody[locale]}
                </p>
              </motion.div>
            ) : (
              <motion.dl
                key="counting"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease: EASE_SILK }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
              >
                {UNITS.map((unit) => {
                  const display =
                    state.phase === "counting" ? formatUnit(unit, state.parts[unit]) : "—";
                  return (
                    <div
                      key={unit}
                      className="flex flex-col items-center justify-center border border-gold/30 bg-ivory/[0.03] px-3 py-6 sm:px-5 sm:py-8"
                    >
                      <dd className="font-display text-5xl leading-none font-normal tracking-tight text-ivory tabular-nums sm:text-6xl md:text-7xl">
                        {display}
                      </dd>
                      <span aria-hidden="true" className="my-4 block h-px w-8 bg-gold/45" />
                      <dt className="eyebrow text-gold">{unitLabels[unit]}</dt>
                    </div>
                  );
                })}
              </motion.dl>
            )}
          </AnimatePresence>

          {primaryEvent && (
            <p className="mt-10 text-center text-sm tracking-wide text-ivory/80 sm:text-base">
              <time dateTime={primaryEvent.start}>{primaryEvent.date[locale]}</time>
              <span aria-hidden="true" className="mx-2.5 text-gold">
                ·
              </span>
              <span>{primaryEvent.time[locale]}</span>
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
