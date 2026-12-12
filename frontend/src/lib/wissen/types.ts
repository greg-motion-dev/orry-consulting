import type { PortableTextBlock } from "@portabletext/react";
import type { FaqCallToAction } from "@/components/faq/FaqAccordion";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import type { SanityImageData } from "@/sanity/lib/image";

export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
}

export type ArticleImage =
  | { kind: "sanity"; image: SanityImageData; alt: string; credit?: string }
  | { kind: "placeholder"; alt: string };

export interface ArticleTitle {
  before: string;
  highlight?: string;
  after?: string;
}

export interface StatCalloutBlock {
  _type: "statCallout";
  _key: string;
  prefix: string;
  highlight: string;
  suffix: string;
  source: string | null;
  sourceUrl: string | null;
}

export interface MicroSavingsBlock {
  _type: "microSavings";
  _key: string;
  amount: number;
  period: "week" | "month";
  text: string;
}

export interface ChallengeCardBlock {
  _type: "challengeCard";
  _key: string;
  title: string;
  description: string;
  highlight: string;
  ctaLabel: string;
  calculator: {
    mode: CalculatorMode;
    values: Partial<CalculatorValues>;
  };
}

export interface CalculatorTeaserBlock {
  _type: "calculatorTeaser";
  _key: string;
  mode: CalculatorMode;
  values: Partial<CalculatorValues>;
  ctaLabel: string;
}

export interface VideoEmbedBlock {
  _type: "videoEmbed";
  _key: string;
  platform: "tiktok";
  videoUrl: string | null;
  caption: string;
}

export type ArticleCustomBlock =
  | StatCalloutBlock
  | MicroSavingsBlock
  | ChallengeCardBlock
  | CalculatorTeaserBlock
  | VideoEmbedBlock;

export type ArticleBodyNode = PortableTextBlock | ArticleCustomBlock;

export interface ArticleSummary {
  slug: string;
  title: ArticleTitle;
  categoryId: string;
  publishedAt: string;
  excerpt: string;
  image: ArticleImage;
  readingTimeMinutes: number;
}

export interface ArticleFaq {
  id: string;
  question: string;
  answer: PortableTextBlock[];
  cta?: FaqCallToAction;
}

export interface Article extends ArticleSummary {
  summaryBox: PortableTextBlock[];
  body: ArticleBodyNode[];
  faqTopic: string;
  relatedFaqs: readonly ArticleFaq[];
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface WissenPageContent {
  headingPrefix: string;
  headingHighlight: string;
  intro: string;
  allCategoriesLabel: string;
  emptyCategoryNotice: string;
}

export interface StarterGuideContent {
  headline: string;
  headlineHighlight: string;
  lead: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  reassurance: string;
  comingSoonNotice: string;
}
