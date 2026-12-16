import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ArticleCard } from "@/components/wissen/ArticleCard";
import type { RatgeberContent } from "@/content/home";
import { getCategories, getLatestArticleSummaries } from "@/lib/wissen/data";

const RATGEBER_ARTICLE_COUNT = 3;

interface RatgeberSectionProps {
  content: RatgeberContent;
}

export async function RatgeberSection({ content }: RatgeberSectionProps) {
  const [articles, categories] = await Promise.all([
    getLatestArticleSummaries(RATGEBER_ARTICLE_COUNT),
    getCategories(),
  ]);
  if (articles.length === 0) {
    return null;
  }
  const categoryTitles = new Map(categories.map((category) => [category.id, category.title]));

  return (
    <section
      aria-labelledby="ratgeber-heading"
      className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-10 py-16 lg:gap-12 lg:py-24`}
    >
      <SectionHeading id="ratgeber-heading" heading={content.heading}>
        {content.intro ? <p className="leading-relaxed text-ink-muted 3xl:text-lg">{content.intro}</p> : null}
      </SectionHeading>

      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-12">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} categoryTitle={categoryTitles.get(article.categoryId) ?? ""} />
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
