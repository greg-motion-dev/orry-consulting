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
