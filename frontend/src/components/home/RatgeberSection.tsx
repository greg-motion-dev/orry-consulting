import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { RATGEBER_CONTENT } from "@/content/home";
import type { ArticlePreview } from "@/content/home";

export function RatgeberSection() {
  const content = RATGEBER_CONTENT;

  return (
    <section
      aria-labelledby="ratgeber-heading"
      className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-10 py-16 lg:gap-12 lg:py-24`}
    >
      <SectionHeading id="ratgeber-heading" heading={content.heading}>
        <p className="leading-relaxed text-ink-muted 3xl:text-lg">{content.intro}</p>
      </SectionHeading>

      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-12">
        {content.articles.map((article) => (
          <li key={article.slug}>
            <ArticlePreviewCard article={article} />
          </li>
        ))}
      </ul>

      <Link
        href={content.allArticlesCta.href}
        className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-brand-cyan px-10 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:text-lg"
      >
        {content.allArticlesCta.label}
        <ArrowRightIcon className="size-5" />
      </Link>
    </section>
  );
}

interface ArticlePreviewCardProps {
  article: ArticlePreview;
}

function ArticlePreviewCard({ article }: ArticlePreviewCardProps) {
  return (
    <Link
      href={`/wissen/${article.slug}`}
      className="group flex flex-col gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-brand-cyan px-4 py-1 text-xs font-medium tracking-wide text-brand-cyan uppercase">
          {article.category}
        </span>
        <span className="text-xs text-brand-cyan tabular-nums">{article.readingTimeMinutes} Min. Lesezeit</span>
      </div>
      <div className="overflow-hidden rounded-2xl bg-surface-subtle">
        <Image
          src={article.image}
          alt=""
          placeholder="blur"
          sizes="(min-width: 1536px) 30rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <h3 className="text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-brand-cyan sm:text-xl">
        {article.title}
      </h3>
    </Link>
  );
}
