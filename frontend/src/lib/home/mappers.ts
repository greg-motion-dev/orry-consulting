import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  HOME_CALCULATOR_CONTENT,
  HOME_FAQ_CONTENT,
  NEWSLETTER_CONTENT,
  RATGEBER_CONTENT,
  TIKTOK_CONTENT,
} from "@/content/home";
import type {
  AboutContent,
  FaqSectionContent,
  HeroContent,
  HomeCalculatorContent,
  NewsletterContent,
  RatgeberContent,
  TikTokContent,
} from "@/content/home";
import { toSanityImageData } from "@/sanity/lib/image";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity/types";

type HomePageRow = NonNullable<HOME_PAGE_QUERY_RESULT["page"]>;

export interface HomePageContent {
  hero: HeroContent;
  calculator: HomeCalculatorContent;
  ratgeber: RatgeberContent;
  about: AboutContent;
  tiktok: TikTokContent;
  newsletter: NewsletterContent;
  faq: FaqSectionContent;
}

function toHeroContent(row: NonNullable<HomePageRow["hero"]>): HeroContent {
  const portrait = toSanityImageData(row.portrait);
  return {
    headlineStart: row.headlineStart,
    headlineHighlight: row.headlineHighlight,
    headlineEnd: row.headlineEnd ?? "",
    lead: row.lead ?? "",
    body: row.body ?? "",
    primaryCta: row.primaryCta,
    secondaryCta: row.secondaryCta ?? null,
    portrait: portrait ?? HERO_CONTENT.portrait,
    portraitAlt: portrait ? (row.portrait.alt ?? "") : HERO_CONTENT.portraitAlt,
    badges: (row.badges ?? []).map((badge) => ({ ...badge, description: badge.description ?? "" })),
  };
}

function toAboutContent(row: NonNullable<HomePageRow["about"]>): AboutContent {
  const portrait = toSanityImageData(row.portrait);
  return {
    heading: row.heading,
    intro: row.intro ?? "",
    pillars: row.pillars ?? [],
    portrait: portrait ?? ABOUT_CONTENT.portrait,
    portraitAlt: portrait ? (row.portrait.alt ?? "") : ABOUT_CONTENT.portraitAlt,
  };
}

function toNewsletterContent(row: NonNullable<HomePageRow["newsletter"]>): NewsletterContent {
  return {
    badge: row.badge ?? "",
    headline: row.headline,
    headlineHighlight: row.headlineHighlight ?? "",
    lead: row.lead ?? "",
    emailLabel: row.emailLabel,
    emailPlaceholder: row.emailPlaceholder ?? "",
    submitLabel: row.submitLabel,
    reassurance: row.reassurance ?? "",
    doubleOptInNotice: row.doubleOptInNotice,
    comingSoonNotice: row.comingSoonNotice ?? NEWSLETTER_CONTENT.comingSoonNotice,
    illustration: toSanityImageData(row.illustration) ?? NEWSLETTER_CONTENT.illustration,
  };
}

function toFaqSectionContent(row: NonNullable<HomePageRow["faq"]>): FaqSectionContent {
  const cutout = toSanityImageData(row.cutout);
  return {
    headlineFirstLine: row.headlineFirstLine,
    headlineSecondLinePrefix: row.headlineSecondLinePrefix,
    headlineHighlight: row.headlineHighlight,
    lead: row.lead ?? "",
    body: row.body ?? "",
    background: toSanityImageData(row.background) ?? HOME_FAQ_CONTENT.background,
    cutout: cutout ?? HOME_FAQ_CONTENT.cutout,
    cutoutAlt: cutout ? (row.cutout?.alt ?? "") : HOME_FAQ_CONTENT.cutoutAlt,
  };
}

export function toHomePageContent({ page, tiktokProfileUrl }: HOME_PAGE_QUERY_RESULT): HomePageContent {
  const tiktok = page?.tiktok;
  return {
    hero: page?.hero ? toHeroContent(page.hero) : HERO_CONTENT,
    calculator: page?.calculator
      ? { headingPrefix: page.calculator.headingPrefix, intro: page.calculator.intro ?? [] }
      : HOME_CALCULATOR_CONTENT,
    ratgeber: page?.ratgeber ? { ...page.ratgeber, intro: page.ratgeber.intro ?? "" } : RATGEBER_CONTENT,
    about: page?.about ? toAboutContent(page.about) : ABOUT_CONTENT,
    tiktok: {
      ...(tiktok ? { ...tiktok, intro: tiktok.intro ?? "" } : TIKTOK_CONTENT),
      profileUrl: tiktokProfileUrl ?? TIKTOK_CONTENT.profileUrl,
    },
    newsletter: page?.newsletter ? toNewsletterContent(page.newsletter) : NEWSLETTER_CONTENT,
    faq: page?.faq ? toFaqSectionContent(page.faq) : HOME_FAQ_CONTENT,
  };
}
