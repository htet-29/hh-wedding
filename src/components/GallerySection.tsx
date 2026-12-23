"use client";

import { useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { Reveal } from "@/components/motion/Reveal";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wedding } from "@/data/wedding";
import type { GalleryPhoto, Locale } from "@/types/wedding";

interface GallerySectionProps {
  readonly locale: Locale;
}

interface IndexedChapter {
  readonly id: string;
  readonly title: string;
  readonly lead: { readonly photo: GalleryPhoto; readonly index: number } | null;
  readonly rest: readonly { readonly photo: GalleryPhoto; readonly index: number }[];
}

export function GallerySection({ locale }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { gallery, ui } = wedding;

  const { flatItems, chapters } = useMemo(() => {
    const items: LightboxItem[] = [];
    const indexedChapters: IndexedChapter[] = [];

    for (const chapter of gallery) {
      const chapterTitle = chapter.title[locale];
      const entries = chapter.photos.map((photo) => {
        const index = items.length;
        items.push({ photo, chapterTitle });
        return { photo, index };
      });
      const [lead, ...rest] = entries;
      indexedChapters.push({
        id: chapter.id,
        title: chapterTitle,
        lead: lead ?? null,
        rest,
      });
    }

    return { flatItems: items, chapters: indexedChapters };
  }, [gallery, locale]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section-pad bg-ivory text-teak"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="gallery-heading"
          eyebrow={ui.galleryEyebrow[locale]}
          title={ui.galleryTitle[locale]}
        >
          {/* Quick chapter jump links */}
          <nav
            aria-label={locale === "en" ? "Gallery chapters" : "ဓာတ်ပုံ အခန်းကဏ္ဍများ"}
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {chapters.map((chapter) => (
              <a
                key={chapter.id}
                href={`#gallery-${chapter.id}`}
                className="eyebrow rounded-full border border-stone bg-parchment/70 px-4 py-2 text-teak transition-colors duration-400 hover:border-gold hover:bg-parchment"
              >
                {chapter.title}
              </a>
            ))}
          </nav>
        </SectionHeading>

        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
          {chapters.map((chapter, chapterIdx) => (
            <div key={chapter.id} id={`gallery-${chapter.id}`} className="scroll-mt-20">
              {/* Chapter header */}
              <Reveal className="mb-8 flex items-center gap-4 sm:mb-10">
                <span className="font-display text-lg text-gold-ink tabular-nums">
                  {String(chapterIdx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-medium text-teak sm:text-3xl">
                  {chapter.title}
                </h3>
                <span aria-hidden="true" className="h-px flex-1 bg-stone" />
              </Reveal>

              {/* Signature landscape centerpiece (uncropped natural aspect ratio) */}
              {chapter.lead && (
                <Reveal className="mb-4 sm:mb-6">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(chapter.lead!.index)}
                    aria-label={`${ui.openPhoto[locale]} ${chapter.lead.index + 1}: ${chapter.lead.photo.alt[locale]}`}
                    className="group block w-full overflow-hidden border border-stone bg-parchment/85 p-2 text-left transition-colors duration-400 hover:border-gold sm:p-3"
                  >
                    <span className="block overflow-hidden">
                      <Picture
                        id={chapter.lead.photo.id}
                        alt={chapter.lead.photo.alt[locale]}
                        sizes="(max-width: 640px) 92vw, (max-width: 1200px) 90vw, 1120px"
                        imgClassName="block h-auto w-full transition-transform duration-700 ease-silk group-hover:scale-[1.015]"
                      />
                    </span>
                  </button>
                </Reveal>
              )}

              {/* Mixed-orientation editorial masonry — every frame keeps its natural aspect ratio */}
              <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
                {chapter.rest.map(({ photo, index }) => (
                  <Reveal key={photo.id} className="mb-3 break-inside-avoid sm:mb-5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`${ui.openPhoto[locale]} ${index + 1}: ${photo.alt[locale]}`}
                      className="group block w-full overflow-hidden border border-stone bg-parchment/85 p-1.5 text-left transition-colors duration-400 hover:border-gold sm:p-2.5"
                    >
                      <span className="block overflow-hidden">
                        <Picture
                          id={photo.id}
                          alt={photo.alt[locale]}
                          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 360px"
                          imgClassName="block h-auto w-full transition-transform duration-700 ease-silk group-hover:scale-[1.02]"
                        />
                      </span>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        items={flatItems}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        locale={locale}
      />
    </section>
  );
}
