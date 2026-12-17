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

const FAQ_PROJECTION = `{ "id": _id, question, answer, cta }`;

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
  "relatedFaqs": relatedFaqs[]->${FAQ_PROJECTION},
  seo
}`);

export const WISSEN_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0] {
  wissenPage,
  starterGuide
}`);

export const FAQS_BY_CONTEXT_QUERY = defineQuery(`*[_type == "faqItem" && $context in contexts] | order(sortOrder asc, question asc) ${FAQ_PROJECTION}`);

export const BROKERS_QUERY = defineQuery(`*[_type == "broker" && defined(slug.current)] | order(sortOrder asc, name asc) {
  "id": _id,
  "slug": slug.current,
  name,
  depotName,
  initials,
  "logo": logo${IMAGE_PROJECTION},
  badge,
  isWinner,
  rating,
  depotFee,
  orderFee,
  etfSavingsPlanFee,
  goodFor,
  filterTags,
  affiliateUrl,
  sortOrder
}`);

export const BROKER_COMPARISON_PAGE_QUERY = defineQuery(`*[_type == "brokerComparisonPage" && _id == "brokerComparisonPage"][0] {
  title,
  titleHighlight,
  subtitle,
  intro,
  editorialCard,
  lastUpdated,
  filterLabels,
  rows,
  beginnerMonthlyContribution,
  pendingLabel,
  pendingLinkLabel,
  methodology,
  ratingCriteria,
  affiliateDisclosure,
  nonAdviceDisclaimer
}`);

export const HOME_PAGE_QUERY = defineQuery(`{
  "page": *[_type == "homePage" && _id == "homePage"][0] {
    hero { ..., "portrait": portrait${IMAGE_PROJECTION} },
    calculator,
    ratgeber,
    about { ..., "portrait": portrait${IMAGE_PROJECTION} },
    tiktok,
    newsletter { ..., "illustration": illustration${IMAGE_PROJECTION} },
    faq { ..., "background": background${IMAGE_PROJECTION}, "cutout": cutout${IMAGE_PROJECTION} }
  },
  "tiktokProfileUrl": *[_type == "siteSettings" && _id == "siteSettings"][0].socialLinks.tiktok
}`);

export const LEGAL_PAGE_QUERY = defineQuery(`{
  "page": *[_type == "legalPage" && _id == $id][0] {
    title,
    subtitle,
    metaDescription,
    lastUpdated,
    isDraft,
    hasNumberedSections,
    sections[] { title, "anchor": anchor.current, body }
  },
  "legalEntity": *[_type == "siteSettings" && _id == "siteSettings"][0].legalEntity
}`);

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0] {
  socialLinks,
  tagline,
  nonAdviceDisclaimer,
  calculatorAssumptions
}`);
