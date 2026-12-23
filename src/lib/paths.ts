/**
 * Sub-path helpers for static hosting (e.g. GitHub Pages project sites, which
 * are served from `https://<user>.github.io/<repo>/`).
 *
 * Next.js applies `basePath` automatically only to `next/link` and its own
 * `/_next/*` assets. Hand-built URLs — `<picture>` sources, plain `<a>`
 * language links, metadata — must be prefixed with `withBase()`.
 *
 * Both values are inlined at build time and set by the deploy workflow:
 *   NEXT_PUBLIC_BASE_PATH  e.g. "/wedding-website" (empty for user sites / custom domains)
 *   NEXT_PUBLIC_SITE_URL   e.g. "https://htethlaingwin.github.io/wedding-website"
 */

function normaliseBasePath(raw: string | undefined): string {
  if (!raw || raw === "/") return "";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, "");
}

export const BASE_PATH: string = normaliseBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

/** Prefix an absolute, root-relative path (e.g. "/photos/a.webp") with the base path. */
export function withBase(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

/** Public origin + base path, without trailing slash. Empty if unknown. */
export function resolveSiteUrl(fallback: string): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || fallback;
  return raw.replace(/\/+$/, "");
}
