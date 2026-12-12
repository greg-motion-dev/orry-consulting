import { PiggyBankIcon } from "@/components/icons/Icons";
import { SanityImage } from "@/components/sanity/SanityImage";
import type { ArticleImage } from "@/lib/wissen/types";

interface ArticleImageFrameProps {
  image: ArticleImage;
  aspectRatio: number;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function ArticleImageFrame({ image, aspectRatio, sizes, className = "", eager = false }: ArticleImageFrameProps) {
  if (image.kind === "placeholder") {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center bg-linear-to-br from-surface-subtle to-brand-cyan/15 ${className}`}
      >
        <PiggyBankIcon className="size-1/4 max-h-28 max-w-28 text-brand-cyan/50" />
      </div>
    );
  }

  return (
    <SanityImage
      image={image.image}
      alt={image.alt}
      aspectRatio={aspectRatio}
      sizes={sizes}
      eager={eager}
      className={`object-cover ${className}`}
    />
  );
}
