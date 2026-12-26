import { Reveal } from "@/components/motion/Reveal";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { wedding } from "@/data/wedding";
import { withBase } from "@/lib/paths";
import type { Locale } from "@/types/wedding";

interface FooterProps {
  readonly locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const { couple, heroDate, events, ui } = wedding;
  const altLocale: Locale = locale === "en" ? "my" : "en";
  const altHref = withBase(altLocale === "my" ? "/my/" : "/");
  const primaryVenue = events[0]?.venue;

  return (
    <footer className="surface-dark border-t border-gold/30 bg-espresso px-5 py-16 text-center text-ivory sm:px-8 sm:py-20">
      <Reveal className="mx-auto max-w-2xl">
        <p className="eyebrow text-gold">{ui.footerThanks[locale]}</p>

        <p className="mt-5 font-display text-3xl font-medium text-ivory sm:text-5xl">
          {couple.groom[locale]}
          <br />
          <span className="mx-2.5 text-gold italic">&amp;</span>
          <br />
          {couple.bride[locale]}
        </p>

        <p
          lang={altLocale}
          className={`mt-2 font-display text-base text-ivory/75 sm:text-lg ${
            altLocale === "en" ? "italic" : "not-italic"
          }`}
        >
           {couple.groom[altLocale]} · {couple.bride[altLocale]}
        </p>

        <OrnamentDivider className="mt-7" lineClassName="w-12 sm:w-20" />

        <p className="mt-6 font-display text-xl tracking-[0.18em] text-ivory/90 tabular-nums">
          <time dateTime={wedding.countdownTarget}>{heroDate[locale]}</time>
        </p>

        {primaryVenue && (
          <p className="mt-2 text-sm text-ivory/75">
            {primaryVenue.name[locale]} · {primaryVenue.address[locale]}
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-ivory/80">
          <a
            href={altHref}
            hrefLang={altLocale}
            lang={altLocale}
            aria-label={ui.languageSwitchLabel[locale]}
            className="underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
          >
            {ui.languageSwitch[locale]}
          </a>

          <span aria-hidden="true" className="text-gold/50">
            ◆
          </span>

          <a
            href="#top"
            className="underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
          >
            {ui.backToTop[locale]}
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
