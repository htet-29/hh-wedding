import type { Locale, WeddingEvent } from "@/types/wedding";

/** 2026-12-30T08:00:00+06:30 -> 20261230T013000Z */
function toUtcStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function eventText(event: WeddingEvent, locale: Locale, coupleLine: string) {
  return {
    title: `${coupleLine} — ${event.title[locale]}`,
    location: `${event.venue.name[locale]}, ${event.venue.address[locale]}`,
  };
}

export function googleCalendarUrl(event: WeddingEvent, locale: Locale, coupleLine: string): string {
  const { title, location } = eventText(event, locale, coupleLine);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtcStamp(event.start)}/${toUtcStamp(event.end)}`,
    location,
    details: event.venue.mapUrl,
    ctz: "Asia/Yangon",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** RFC 5545 text escaping. */
const escapeIcs = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

/** Builds a static `data:` URI so the .ics download needs no server. */
export function icsDataUri(event: WeddingEvent, locale: Locale, coupleLine: string): string {
  const { title, location } = eventText(event, locale, coupleLine);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Haymar & Htet Hlaing Win//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${toUtcStamp(event.start)}@wedding-invitation`,
    `DTSTAMP:${toUtcStamp(event.start)}`,
    `DTSTART:${toUtcStamp(event.start)}`,
    `DTEND:${toUtcStamp(event.end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `LOCATION:${escapeIcs(location)}`,
    `URL:${event.venue.mapUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}
