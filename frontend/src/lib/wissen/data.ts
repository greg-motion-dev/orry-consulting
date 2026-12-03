import { toPlainText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";
import {
  STARTER_GUIDE_CONTENT,
  WISSEN_ARTICLES,
  WISSEN_CATEGORIES,
  WISSEN_PAGE_CONTENT,
} from "@/content/wissen";
import type { ArticleSource } from "@/content/wissen";
import type {
  Article,
  ArticleBodyNode,
  ArticleCustomBlock,
  ArticleSummary,
  Category,
  StarterGuideContent,
  WissenPageContent,
} from "@/lib/wissen/types";

const WORDS_PER_MINUTE = 200;

const CUSTOM_BLOCK_TYPES: ReadonlySet<string> = new Set<ArticleCustomBlock["_type"]>([
  "statCallout",
  "microSavings",
  "challengeCard",
  "calculatorTeaser",
  "videoEmbed",
]);

export function isCustomBlock(node: ArticleBodyNode): node is ArticleCustomBlock {
  return CUSTOM_BLOCK_TYPES.has(node._type);
}

function isTextBlock(node: ArticleBodyNode): node is PortableTextBlock {
  return !isCustomBlock(node);
}

function customBlockText(node: ArticleCustomBlock): string {
  switch (node._type) {
    case "statCallout":
      return `${node.prefix} ${node.highlight} ${node.suffix}`;
    case "microSavings":
      return node.text;
    case "challengeCard":
      return `${node.title} ${node.description} ${node.highlight}`;
    default:
      return "";
  }
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function calculateReadingTime(article: ArticleSource): number {
  const blocks = [...article.summaryBox, ...article.body.filter(isTextBlock)];
  const customText = article.body.filter(isCustomBlock).map(customBlockText).join(" ");
  const words = countWords(toPlainText(blocks)) + countWords(customText);
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function toArticle(source: ArticleSource): Article {
  return { ...source, readingTimeMinutes: calculateReadingTime(source) };
}

function toSummary(article: Article): ArticleSummary {
  return {
    slug: article.slug,
    title: article.title,
    categoryId: article.categoryId,
    publishedAt: article.publishedAt,
    excerpt: article.excerpt,
    image: article.image,
    readingTimeMinutes: article.readingTimeMinutes,
  };
}

function sortByNewest(articles: readonly ArticleSource[]): ArticleSource[] {
  return [...articles].sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));
}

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
  return WISSEN_CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return WISSEN_CATEGORIES.find((category) => category.slug === slug) ?? null;
}

export async function getArticleSummaries(categoryId?: string): Promise<readonly ArticleSummary[]> {
  return sortByNewest(WISSEN_ARTICLES)
    .filter((article) => categoryId === undefined || article.categoryId === categoryId)
    .map((article) => toSummary(toArticle(article)));
}

export async function getLatestArticleSummaries(limit: number): Promise<readonly ArticleSummary[]> {
  return (await getArticleSummaries()).slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const source = WISSEN_ARTICLES.find((article) => article.slug === slug);
  return source ? toArticle(source) : null;
}

export async function getArticleSlugs(): Promise<readonly string[]> {
  return WISSEN_ARTICLES.map((article) => article.slug);
}

export async function getWissenPageContent(): Promise<WissenPageContent> {
  return WISSEN_PAGE_CONTENT;
}

export async function getStarterGuideContent(): Promise<StarterGuideContent> {
  return STARTER_GUIDE_CONTENT;
}
