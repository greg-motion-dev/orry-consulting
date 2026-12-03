import Image from "next/image";
import { PiggyBankIcon } from "@/components/icons/Icons";
import type { ArticleImage } from "@/lib/wissen/types";

interface ArticleImageFrameProps {
  image: ArticleImage;
  sizes: string;
  className?: string;
  eager?: boolean;
}

export function ArticleImageFrame({ image, sizes, className = "", eager = false }: ArticleImageFrameProps) {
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
    <Image
      src={image.src}
      alt={image.alt}
      placeholder="blur"
      sizes={sizes}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      className={`object-cover ${className}`}
    />
  );
}
