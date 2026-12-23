"use client";

import { useEffect, useState } from "react";
import { RevealItem, Stagger } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/data/wedding";
import { googleCalendarUrl, icsDataUri } from "@/lib/calendar";
import type { Locale, WeddingEvent } from "@/types/wedding";

interface CeremonySectionProps {
  readonly locale: Locale;
}

/** Myanmar Standard Time is always UTC+06:30 (-390 min from Date.getTimezoneOffset). */
const MMT_OFFSET_MINUTES = -390;

/** Shows equivalent local time only for guests viewing from outside Myanmar Time. */
function LocalTimeHint({ event, locale }: { readonly event: WeddingEvent; readonly locale: Locale }) {
  const [localRange, setLocalRange] = useState<string | null>(null);

  useEffect(() => {
    const startDate = new Date(event.start);
    if (startDate.getTimezoneOffset() === MMT_OFFSET_MINUTES) return;

    const endDate = new Date(event.end);
    const fmtLocale = locale === "my" ? "my-MM" : "en-GB";
    try {
      const dateFmt = new Intl.DateTimeFormat(fmtLocale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const timeFmt = new Intl.DateTimeFormat(fmtLocale, {
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      });
      const timeStartFmt = new Intl.DateTimeFormat(fmtLocale, {
        hour: "numeric",
        minute: "2-digit",
      });
      setLocalRange(`${dateFmt.format(startDate)}, ${timeStartFmt.format(startDate)} – ${timeFmt.format(endDate)}`);
    } catch {
      // Ignore if browser Intl implementation lacks locale data.
    }
  }, [event.start, event.end, locale]);

  if (!localRange) return null;

  return (
    <span className="mt-1.5 block text-xs text-taupe">
      {wedding.ui.timeZoneNote[locale]} {localRange}
    </span>
  );
}

export function CeremonySection({ locale }: CeremonySectionProps) {
  const { couple, events, ui } = wedding;
  const coupleLine = `${couple.bride[locale]} & ${couple.groom[locale]}`;

  return (
    <section
      id="ceremony"
      aria-labelledby="ceremony-heading"
      className="section-pad bg-parchment text-teak"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          id="ceremony-heading"
          eyebrow={ui.ceremonyEyebrow[locale]}
          title={ui.ceremonyTitle[locale]}
        />

        <Stagger className="mt-12 space-y-8 sm:mt-14">
          {events.map((event) => {
            const gcalHref = googleCalendarUrl(event, locale, coupleLine);
            const icsHref = icsDataUri(event, locale, coupleLine);

            return (
              <RevealItem
                key={event.id}
                className="relative mx-auto max-w-2xl border border-gold/55 bg-ivory p-6 sm:p-11"
              >
                {/* Delicate inner double-line frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-stone sm:inset-3"
                />

                <div className="relative text-center">
                  <h3 className="font-display text-3xl leading-snug font-medium text-crimson sm:text-4xl">
                    {event.title[locale]}
                  </h3>

                  <span aria-hidden="true" className="mx-auto my-6 block h-px w-16 bg-gold/70" />

                  <dl className="mx-auto max-w-lg divide-y divide-stone text-left">
                    {/* Date */}
                    <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4">
                      <dt className="eyebrow flex items-center gap-2 text-gold-ink">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 text-gold">
                          <rect x="3" y="4.5" width="18" height="16.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M8 2.5v4M16 2.5v4M3 9.5h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        {ui.dateLabel[locale]}
                      </dt>
                      <dd className="text-base font-medium text-teak sm:text-lg">
                        <time dateTime={event.start}>{event.date[locale]}</time>
                      </dd>
                    </div>

                    {/* Time */}
                    <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4">
                      <dt className="eyebrow flex items-center gap-2 text-gold-ink">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 text-gold">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {ui.timeLabel[locale]}
                      </dt>
                      <dd className="text-base font-medium text-teak sm:text-lg">
                        <span>{event.time[locale]}</span>
                        <LocalTimeHint event={event} locale={locale} />
                      </dd>
                    </div>

                    {/* Venue */}
                    <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4">
                      <dt className="eyebrow flex items-center gap-2 text-gold-ink">
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 text-gold">
                          <path
                            d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                          <circle cx="12" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                        {ui.venueLabel[locale]}
                      </dt>
                      <dd className="space-y-1">
                        <p className="text-base font-medium text-teak sm:text-lg">
                          {event.venue.name[locale]}
                        </p>
                        <p className="text-sm text-taupe sm:text-[0.9375rem]">
                          {event.venue.address[locale]}
                        </p>
                        {locale === "en" && (
                          <p lang="my" className="pt-1 text-sm text-taupe">
                            {event.venue.name.my} · {event.venue.address.my}
                          </p>
                        )}
                      </dd>
                    </div>
                  </dl>

                  {/* Actions */}
                  <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={event.venue.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 bg-crimson px-6 py-3 text-sm font-medium tracking-wide text-ivory transition-colors duration-400 hover:bg-crimson-deep"
                    >
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <circle cx="12" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                      {ui.viewMap[locale]}
                    </a>

                    <a
                      href={gcalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center border border-gold/75 px-5 py-3 text-sm font-medium text-teak transition-colors duration-400 hover:bg-parchment"
                    >
                      {ui.addToCalendar[locale]}
                    </a>

                    <a
                      href={icsHref}
                      download="haymar-htet-hlaing-win-wedding.ics"
                      className="inline-flex min-h-11 items-center justify-center border border-stone px-5 py-3 text-sm font-medium text-taupe transition-colors duration-400 hover:border-gold hover:text-teak"
                    >
                      {ui.downloadIcs[locale]}
                    </a>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
