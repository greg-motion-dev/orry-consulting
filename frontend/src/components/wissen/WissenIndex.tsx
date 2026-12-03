import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { ArticleCard } from "@/components/wissen/ArticleCard";
import { CategoryPills } from "@/components/wissen/CategoryPills";
import type { ArticleSummary, Category, WissenPageContent } from "@/lib/wissen/types";

interface WissenIndexProps {
  content: WissenPageContent;
  categories: readonly Category[];
  articles: readonly ArticleSummary[];
  activeCategory: Category | null;
}

export function WissenIndex({ content, categories, articles, activeCategory }: WissenIndexProps) {
  const categoryTitles = new Map(categories.map((category) => [category.id, category.title]));
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Orryana", href: "/" },
    { label: `${content.headingPrefix}: ${content.headingHighlight}`, href: "/wissen" },
    ...(activeCategory ? [{ label: activeCategory.title }] : []),
  ];

  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-10 py-10 lg:gap-14 lg:py-14`}>
      <div className="flex flex-col gap-8">
        <Breadcrumbs items={breadcrumbs} />
        <header className="flex max-w-3xl flex-col gap-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {content.headingPrefix}:{" "}
            <span className="text-brand-cyan">{activeCategory ? activeCategory.title : content.headingHighlight}</span>
          </h1>
          <p className="leading-relaxed text-ink-muted">
            {activeCategory ? activeCategory.description : content.intro}
          </p>
        </header>
        <CategoryPills
          categories={categories}
          activeSlug={activeCategory?.slug ?? null}
          allLabel={content.allCategoriesLabel}
        />
      </div>

      {articles.length === 0 ? (
        <p className="rounded-3xl bg-surface p-8 text-center text-ink-muted shadow-sm ring-1 ring-ink/5">
          {content.emptyCategoryNotice}
        </p>
      ) : (
        <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14 xl:gap-x-12">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard
                article={article}
                categoryTitle={categoryTitles.get(article.categoryId) ?? ""}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
