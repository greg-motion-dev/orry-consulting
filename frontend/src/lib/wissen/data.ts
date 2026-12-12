import { DEFAULT_STARTER_GUIDE_CONTENT, DEFAULT_WISSEN_PAGE_CONTENT } from "@/content/wissen";
import { toArticle, toArticleSummary } from "@/lib/wissen/mappers";
import type { Article, ArticleSummary, Category, StarterGuideContent, WissenPageContent } from "@/lib/wissen/types";
import { sanityFetch } from "@/sanity/lib/client";
import {
  ARTICLE_BY_SLUG_QUERY,
  ARTICLE_SLUGS_QUERY,
  ARTICLE_SUMMARIES_QUERY,
  CATEGORIES_QUERY,
  WISSEN_SETTINGS_QUERY,
} from "@/sanity/lib/queries";
import type {
  ARTICLE_BY_SLUG_QUERY_RESULT,
  ARTICLE_SLUGS_QUERY_RESULT,
  ARTICLE_SUMMARIES_QUERY_RESULT,
  CATEGORIES_QUERY_RESULT,
  WISSEN_SETTINGS_QUERY_RESULT,
} from "@/sanity/types";

export function articleTitleText(article: Pick<ArticleSummary, "title">): string {
  return `${article.title.before}${article.title.highlight ?? ""}${article.title.after ?? ""}`;
}

export function articleHref(slug: string): string {
  return `/wissen/${slug}`;
}

export function categoryHref(slug: string): string {
  return `/wissen/kategorie/${slug}`;
}

export async function getCategories(): Promise<readonly Category[]> {
  const rows = await sanityFetch<CATEGORIES_QUERY_RESULT>({ query: CATEGORIES_QUERY, tags: ["category"] });
  return rows.map((row) => ({ id: row.id, slug: row.slug, title: row.title, description: row.description ?? "" }));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}

export async function getArticleSummaries(categoryId?: string): Promise<readonly ArticleSummary[]> {
  const rows = await sanityFetch<ARTICLE_SUMMARIES_QUERY_RESULT>({
    query: ARTICLE_SUMMARIES_QUERY,
    params: { categoryId: categoryId ?? null },
    tags: ["post"],
  });
  return rows.map(toArticleSummary);
}

export async function getLatestArticleSummaries(limit: number): Promise<readonly ArticleSummary[]> {
  return (await getArticleSummaries()).slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const row = await sanityFetch<ARTICLE_BY_SLUG_QUERY_RESULT>({
    query: ARTICLE_BY_SLUG_QUERY,
    params: { slug },
    tags: ["post", "faqItem"],
  });
  return row ? toArticle(row) : null;
}

export async function getArticleSlugs(): Promise<readonly string[]> {
  return sanityFetch<ARTICLE_SLUGS_QUERY_RESULT>({ query: ARTICLE_SLUGS_QUERY, tags: ["post"] });
}

async function getWissenSettings(): Promise<WISSEN_SETTINGS_QUERY_RESULT> {
  return sanityFetch<WISSEN_SETTINGS_QUERY_RESULT>({ query: WISSEN_SETTINGS_QUERY, tags: ["siteSettings"] });
}

export async function getWissenPageContent(): Promise<WissenPageContent> {
  const wissenPage = (await getWissenSettings())?.wissenPage;
  const defaults = DEFAULT_WISSEN_PAGE_CONTENT;
  if (!wissenPage) {
    return defaults;
  }
  return {
    headingPrefix: wissenPage.heading.prefix,
    headingHighlight: wissenPage.heading.highlight,
    intro: wissenPage.intro ?? defaults.intro,
    allCategoriesLabel: wissenPage.allCategoriesLabel,
    emptyCategoryNotice: wissenPage.emptyCategoryNotice,
  };
}

export async function getStarterGuideContent(): Promise<StarterGuideContent> {
  const starterGuide = (await getWissenSettings())?.starterGuide;
  const defaults = DEFAULT_STARTER_GUIDE_CONTENT;
  if (!starterGuide) {
    return defaults;
  }
  return {
    headline: starterGuide.headline,
    headlineHighlight: starterGuide.headlineHighlight ?? "",
    lead: starterGuide.lead ?? defaults.lead,
    emailLabel: starterGuide.emailLabel,
    emailPlaceholder: starterGuide.emailPlaceholder ?? defaults.emailPlaceholder,
    submitLabel: starterGuide.submitLabel,
    reassurance: starterGuide.reassurance ?? defaults.reassurance,
    comingSoonNotice: starterGuide.comingSoonNotice ?? defaults.comingSoonNotice,
  };
}
