import type { CSSProperties } from "react";
import type { PhotoId } from "@/data/photos.generated";
import { buildSrcSet, fallbackSrc, getPhotoAsset } from "@/lib/photos";

export interface PictureProps {
  readonly id: PhotoId;
  readonly alt: string;
  /** `sizes` attribute — describe the rendered width so the browser picks the right variant. */
  readonly sizes: string;
  /** Only the above-the-fold hero should be `true`. */
  readonly priority?: boolean;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly imgStyle?: CSSProperties;
  readonly draggable?: boolean;
}

/**
 * Responsive `<picture>` serving AVIF → WebP with intrinsic width/height
 * (reserves space, preventing layout shift) and lazy loading by default.
 */
export function Picture({
  id,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
  imgStyle,
  draggable = false,
}: PictureProps) {
  const asset = getPhotoAsset(id);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={buildSrcSet(id, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet(id, "webp")} sizes={sizes} />
      <img
        src={fallbackSrc(id)}
        alt={alt}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        draggable={draggable}
        className={imgClassName}
        style={{ backgroundColor: asset.color, ...imgStyle }}
      />
    </picture>
  );
}
