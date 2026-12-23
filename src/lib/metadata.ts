import type { Metadata, Viewport } from "next";
import { wedding } from "@/data/wedding";
import { resolveSiteUrl, withBase } from "@/lib/paths";
import { photoUrl } from "@/lib/photos";
import type { Locale } from "@/types/wedding";

export const sharedViewport: Viewport = {
  themeColor: "#1F1715",
  width: "device-width",
  initialScale: 1,
};

/**
 * Public site URL including any GitHub Pages sub-path, e.g.
 * "https://htethlaingwin.github.io/wedding-website". Provided by the deploy
 * workflow via NEXT_PUBLIC_SITE_URL, falling back to `wedding.site.url`.
 */
const SITE_URL = resolveSiteUrl(wedding.site.url);

/**
 * Builds an absolute URL when the public origin is known (needed for
 * Open Graph previews in messaging apps), otherwise a base-path-relative one.
 * `photoUrl()` already includes the base path, so pass `prefixed: true`.
 */
function toUrl(path: string, prefixed = false): string {
  const local = prefixed ? path : withBase(path);
  if (!SITE_URL) return local;
  const origin = new URL(SITE_URL).origin;
  return `${origin}${local}`;
}

export function createMetadata(locale: Locale): Metadata {
  const title = wedding.site.title[locale];
  const description = wedding.site.description[locale];
  const ogImage = toUrl(photoUrl(wedding.hero.landscape.id, 1440, "webp"), true);

  return {
    ...(SITE_URL ? { metadataBase: new URL(`${SITE_URL}/`) } : {}),
    title,
    description,
    alternates: {
      canonical: toUrl(locale === "my" ? "/my/" : "/"),
      languages: {
        en: toUrl("/"),
        my: toUrl("/my/"),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "my" ? "my_MM" : "en_US",
      url: toUrl(locale === "my" ? "/my/" : "/"),
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1440,
          height: 960,
          alt: wedding.hero.landscape.alt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
