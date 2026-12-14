import type { CalculatorField, CalculatorMode, CalculatorValues } from "@/config/calculator";
import { toFaq } from "@/lib/faq/mappers";
import { toTextBlock } from "@/lib/portable-text";
import { toSanityImageData } from "@/sanity/lib/image";
import type {
  ARTICLE_BY_SLUG_QUERY_RESULT,
  ARTICLE_SUMMARIES_QUERY_RESULT,
  CalculatorPreset,
} from "@/sanity/types";
import type {
  Article,
  ArticleBodyNode,
  ArticleImage,
  ArticleSummary,
  ArticleTitle,
} from "@/lib/wissen/types";

type ArticleSummaryRow = ARTICLE_SUMMARIES_QUERY_RESULT[number];
type ArticleRow = NonNullable<ARTICLE_BY_SLUG_QUERY_RESULT>;
type ArticleBodyRow = ArticleRow["body"][number];
type ArticleImageRow = ArticleSummaryRow["mainImage"];

const WORDS_PER_MINUTE = 200;

const CALCULATOR_FIELD_NAMES: readonly CalculatorField[] = [
  "startCapital",
  "monthlyContribution",
  "targetAmount",
  "years",
  "annualInterestRate",
  "annualContributionIncrease",
  "annualInflationRate",
];

function toReadingTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

function toArticleTitle(title: string, highlight: string | null): ArticleTitle {
  const index = highlight ? title.indexOf(highlight) : -1;
  if (!highlight || index === -1) {
    return { before: title };
  }
  return {
    before: title.slice(0, index),
    highlight,
    after: title.slice(index + highlight.length),
  };
}

function toArticleImage(row: ArticleImageRow): ArticleImage {
  const image = toSanityImageData(row);
  if (!image) {
    return { kind: "placeholder", alt: "" };
  }
  return { kind: "sanity", image, alt: row?.alt ?? "", ...(row?.credit ? { credit: row.credit } : {}) };
}

function toCalculatorPreset(preset: CalculatorPreset): { mode: CalculatorMode; values: Partial<CalculatorValues> } {
  const values: Partial<CalculatorValues> = {};
  for (const field of CALCULATOR_FIELD_NAMES) {
    const value = preset[field];
    if (typeof value === "number") {
      values[field] = value;
    }
  }
  return { mode: preset.mode, values };
}

function toBodyNode(row: ArticleBodyRow): ArticleBodyNode {
  switch (row._type) {
    case "block":
      return toTextBlock(row);
    case "statCallout":
      return {
        _type: "statCallout",
        _key: row._key,
        prefix: row.prefix ?? "",
        highlight: row.highlight,
        suffix: row.suffix,
        source: row.source,
        sourceUrl: row.sourceUrl ?? null,
      };
    case "microSavings":
      return { _type: "microSavings", _key: row._key, amount: row.amount, period: row.period, text: row.text };
    case "challengeCard":
      return {
        _type: "challengeCard",
        _key: row._key,
        title: row.title,
        description: row.description,
        highlight: row.highlight,
        ctaLabel: row.ctaLabel,
        calculator: toCalculatorPreset(row.calculator),
      };
    case "calculatorTeaser": {
      const { mode, values } = toCalculatorPreset(row.calculator);
      return { _type: "calculatorTeaser", _key: row._key, mode, values, ctaLabel: row.ctaLabel };
    }
    case "videoEmbed":
      return { _type: "videoEmbed", _key: row._key, platform: "tiktok", videoUrl: row.videoUrl, caption: row.caption };
  }
}

export function toArticleSummary(row: ArticleSummaryRow): ArticleSummary {
  return {
    slug: row.slug,
    title: toArticleTitle(row.title, row.titleHighlight),
    categoryId: row.categoryId,
    publishedAt: row.publishedAt,
    excerpt: row.excerpt,
    image: toArticleImage(row.mainImage),
    readingTimeMinutes: toReadingTime(row.wordCount),
  };
}

export function toArticle(row: ArticleRow): Article {
  return {
    ...toArticleSummary(row),
    summaryBox: row.summaryBox.map(toTextBlock),
    body: row.body.map(toBodyNode),
    faqTopic: row.faqTopic ?? "",
    relatedFaqs: (row.relatedFaqs ?? []).map(toFaq),
    metaTitle: row.seo?.metaTitle ?? null,
    metaDescription: row.seo?.metaDescription ?? null,
  };
}
