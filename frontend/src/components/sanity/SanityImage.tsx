"use client";

import Image from "next/image";
import type { ImageLoaderProps } from "next/image";
import { buildCroppedImageUrl } from "@/sanity/lib/image";
import type { SanityImageData } from "@/sanity/lib/image";

interface SanityImageProps {
  image: SanityImageData;
  alt: string;
  aspectRatio: number;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function SanityImage({ image, alt, aspectRatio, sizes, className = "", eager = false }: SanityImageProps) {
  function loader({ width, quality }: ImageLoaderProps): string {
    return buildCroppedImageUrl(image, {
      width,
      height: Math.round(width / aspectRatio),
      ...(quality ? { quality } : {}),
    });
  }

  return (
    <Image
      loader={loader}
      src={image.assetRef}
      alt={alt}
      width={image.width}
      height={Math.round(image.width / aspectRatio)}
      sizes={sizes}
      {...(image.lqip ? { placeholder: "blur" as const, blurDataURL: image.lqip } : {})}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      className={className}
    />
  );
}
