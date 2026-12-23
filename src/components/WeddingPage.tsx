import { CeremonySection } from "@/components/CeremonySection";
import { CountdownSection } from "@/components/CountdownSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InvitationSection } from "@/components/InvitationSection";
import { wedding } from "@/data/wedding";
import type { Locale } from "@/types/wedding";

interface WeddingPageProps {
  readonly locale: Locale;
}

export function WeddingPage({ locale }: WeddingPageProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-crimson focus:shadow-md"
      >
        {wedding.ui.skipToContent[locale]}
      </a>

      <Header locale={locale} />

      <main id="main-content">
        <Hero locale={locale} />
        <InvitationSection locale={locale} />
        <CountdownSection locale={locale} />
        <CeremonySection locale={locale} />
        <GallerySection locale={locale} />
      </main>

      <Footer locale={locale} />
    </>
  );
}
