import { photoManifest, type PhotoId } from "@/data/photos.generated";
import { withBase } from "@/lib/paths";
import type { PhotoAsset, PhotoOrientation } from "@/types/wedding";

export type ImageFormat = "avif" | "webp";

const BASE_PATH = withBase("/photos");

export function getPhotoAsset(id: PhotoId): PhotoAsset {
  return photoManifest[id];
}

export function getOrientation(id: PhotoId): PhotoOrientation {
  const { width, height } = photoManifest[id];
  return width >= height ? "landscape" : "portrait";
}

/** Width ÷ height. */
export function getAspectRatio(id: PhotoId): number {
  const { width, height } = photoManifest[id];
  return width / height;
}

export function photoUrl(id: PhotoId, width: number, format: ImageFormat): string {
  return `${BASE_PATH}/${id}-${width}.${format}`;
}

export function buildSrcSet(id: PhotoId, format: ImageFormat): string {
  return photoManifest[id].widths.map((w) => `${photoUrl(id, w, format)} ${w}w`).join(", ");
}

/** A mid-sized WebP used as the universal `<img src>` fallback. */
export function fallbackSrc(id: PhotoId): string {
  const widths = photoManifest[id].widths;
  const preferred = widths.find((w) => w >= 960) ?? widths[widths.length - 1] ?? 960;
  return photoUrl(id, preferred, "webp");
}
