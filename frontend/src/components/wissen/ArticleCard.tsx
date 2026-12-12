import Link from "next/link";
import { ArticleImageFrame } from "@/components/wissen/ArticleImageFrame";
import { articleHref, articleTitleText } from "@/lib/wissen/data";
import type { ArticleSummary } from "@/lib/wissen/types";

interface ArticleCardProps {
  article: ArticleSummary;
  categoryTitle: string;
  headingLevel?: "h2" | "h3";
}

export function ArticleCard({ article, categoryTitle, headingLevel = "h3" }: ArticleCardProps) {
  const Heading = headingLevel;

  return (
    <Link
      href={articleHref(article.slug)}
      className="group flex flex-col gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-brand-cyan px-4 py-1 text-xs font-medium tracking-wide text-brand-cyan uppercase">
          {categoryTitle}
        </span>
        <span className="text-xs text-brand-cyan tabular-nums">{article.readingTimeMinutes} Min. Lesezeit</span>
      </div>
      <div className="overflow-hidden rounded-2xl bg-surface-subtle">
        <ArticleImageFrame
          image={article.image}
          aspectRatio={3 / 2}
          sizes="(min-width: 1536px) 30rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[3/2] w-full transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <Heading className="text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-brand-cyan sm:text-xl">
        {articleTitleText(article)}
      </Heading>
    </Link>
  );
}
