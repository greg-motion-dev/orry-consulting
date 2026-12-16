export const CONTENT_TAGS = [
  "post",
  "category",
  "faqItem",
  "broker",
  "brokerComparisonPage",
  "homePage",
  "legalPage",
  "siteSettings",
] as const;

export type ContentTag = (typeof CONTENT_TAGS)[number];

const CONTENT_TAG_SET: ReadonlySet<string> = new Set(CONTENT_TAGS);

export function isContentTag(value: string): value is ContentTag {
  return CONTENT_TAG_SET.has(value);
}
