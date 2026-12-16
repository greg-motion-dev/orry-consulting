import Image from "next/image";
import { SanityImage } from "@/components/sanity/SanityImage";
import type { HomeImageSource } from "@/content/home";
import { getCroppedAspectRatio } from "@/sanity/lib/image";

interface HomeImageProps {
  source: HomeImageSource;
  alt: string;
  sizes: string;
  className: string;
  aspectRatio?: number;
  eager?: boolean;
  isTransparent?: boolean;
}

export function HomeImage({
  source,
  alt,
  sizes,
  className,
  aspectRatio,
  eager = false,
  isTransparent = false,
}: HomeImageProps) {
  if ("assetRef" in source) {
    return (
      <SanityImage
        image={isTransparent ? { ...source, lqip: null } : source}
        alt={alt}
        aspectRatio={aspectRatio ?? getCroppedAspectRatio(source)}
        sizes={sizes}
        eager={eager}
        className={className}
      />
    );
  }

  return (
    <Image
      src={source}
      alt={alt}
      sizes={sizes}
      placeholder={isTransparent ? "empty" : "blur"}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      className={className}
    />
  );
}
