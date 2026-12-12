import { defineQuery } from "groq";

const IMAGE_PROJECTION = `{
  asset,
  crop,
  hotspot,
  alt,
  credit,
  "lqip": asset->metadata.lqip,
  "dimensions": asset->metadata.dimensions{ width, height }
}`;

const ARTICLE_SUMMARY_PROJECTION = `
  "slug": slug.current,
  title,
  titleHighlight,
  "categoryId": category._ref,
  publishedAt,
  excerpt,
  "mainImage": mainImage${IMAGE_PROJECTION},
  "wordCount": length(string::split(pt::text(summaryBox) + " " + pt::text(body), " "))
`;

const PUBLISHED_ARTICLE_FILTER = `_type == "post" && defined(slug.current) && defined(category)`;

export const CATEGORIES_QUERY = defineQuery(`*[_type == "category" && defined(slug.current)] | order(coalesce(sortOrder, 9999) asc, title asc) {
  "id": _id,
  "slug": slug.current,
  title,
  description
}`);

export const ARTICLE_SUMMARIES_QUERY = defineQuery(`*[${PUBLISHED_ARTICLE_FILTER} && (!defined($categoryId) || category._ref == $categoryId)] | order(publishedAt desc) {
  ${ARTICLE_SUMMARY_PROJECTION}
}`);

export const ARTICLE_SLUGS_QUERY = defineQuery(`*[${PUBLISHED_ARTICLE_FILTER}].slug.current`);

export const ARTICLE_BY_SLUG_QUERY = defineQuery(`*[${PUBLISHED_ARTICLE_FILTER} && slug.current == $slug][0] {
  ${ARTICLE_SUMMARY_PROJECTION},
  summaryBox,
  body,
  faqTopic,
  "relatedFaqs": relatedFaqs[]->{ "id": _id, question, answer, cta },
  seo
}`);

export const WISSEN_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0] {
  wissenPage,
  starterGuide
}`);
