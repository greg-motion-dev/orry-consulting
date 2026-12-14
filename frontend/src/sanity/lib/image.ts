import { createImageUrlBuilder } from "@sanity/image-url";
import { SANITY_DATASET, SANITY_PROJECT_ID } from "@/sanity/env";

export const imageUrlBuilder = createImageUrlBuilder({ projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET });

export interface SanityImageCropData {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface SanityImageHotspotData {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SanityImageData {
  assetRef: string;
  crop: SanityImageCropData | null;
  hotspot: SanityImageHotspotData | null;
  lqip: string | null;
  width: number;
  height: number;
}

interface SanityImageRow {
  asset: { _ref: string } | null;
  crop: SanityImageCropData | null;
  hotspot: SanityImageHotspotData | null;
  lqip: string | null;
  dimensions: { width: number; height: number } | null;
}

export function toSanityImageData(row: SanityImageRow | null): SanityImageData | null {
  if (!row?.asset || !row.dimensions) {
    return null;
  }
  return {
    assetRef: row.asset._ref,
    crop: row.crop,
    hotspot: row.hotspot,
    lqip: row.lqip,
    width: row.dimensions.width,
    height: row.dimensions.height,
  };
}

export function getCroppedAspectRatio({ width, height, crop }: SanityImageData): number {
  const visibleWidth = width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0));
  const visibleHeight = height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0));
  return visibleWidth / visibleHeight;
}

interface CroppedImageUrlOptions {
  width: number;
  height: number;
  quality?: number;
}

export function buildCroppedImageUrl(image: SanityImageData, { width, height, quality = 75 }: CroppedImageUrlOptions): string {
  return imageUrlBuilder
    .image({
      asset: { _ref: image.assetRef },
      ...(image.crop ? { crop: image.crop } : {}),
      ...(image.hotspot ? { hotspot: image.hotspot } : {}),
    })
    .width(width)
    .height(height)
    .fit("crop")
    .auto("format")
    .quality(quality)
    .url();
}
