import type { StaticImageData } from "next/image";
import etfTilesImage from "@/assets/images/articles/etf-tiles.jpg";
import tradingAppChartImage from "@/assets/images/articles/trading-app-chart.jpg";
import tradingAppFtseImage from "@/assets/images/articles/trading-app-ftse.jpg";
import aboutPortrait from "@/assets/images/portraits/about.jpeg";
import heroPortrait from "@/assets/images/portraits/hero.jpeg";
import { CALCULATOR_MODES } from "@/config/calculator";

export type HeroBadgeIcon = "piggyBank" | "euro" | "growthChart";

export type HeroBadgeTone = "coral" | "cyan";

export type HeroBadgePosition = "topRight" | "middleLeft" | "bottomRight";

export interface HeroBadge {
  label: string;
  description: string;
  href: string;
  icon: HeroBadgeIcon;
  tone: HeroBadgeTone;
  position: HeroBadgePosition;
}

export interface HeroCallToAction {
  label: string;
  href: string;
}

export interface HeroContent {
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd: string;
  lead: string;
  body: string;
  primaryCta: HeroCallToAction;
  secondaryCta: HeroCallToAction;
  portrait: StaticImageData;
  portraitAlt: string;
  badges: readonly HeroBadge[];
}

export const HERO_CONTENT: HeroContent = {
  headlineStart: "Vom Nullpunkt zum",
  headlineHighlight: "sechsstelligen",
  headlineEnd: "Aktiendepot",
  lead: "Ihr wollt investieren, aber fangt bei null an?",
  body: "Genau da war ich 2017 auch: kein Finanzhintergrund, keine reichen Eltern, keine Ahnung von Aktien. Hier zeige ich euch alles, was ich mir damals selbst beibringen musste – verständlich, ehrlich und ohne Umwege.",
  primaryCta: { label: "Jetzt loslegen", href: "/rechner" },
  secondaryCta: { label: "Wie alles begann", href: "/#ueber-mich" },
  portrait: heroPortrait,
  portraitAlt: "Orryana im korallroten Blazer vor einem türkisfarbenen Hintergrund",
  badges: [
    {
      label: "Sparplan-Rechner",
      description: "Lege Sparziele fest",
      href: CALCULATOR_MODES.savingsGoal.path,
      icon: "piggyBank",
      tone: "coral",
      position: "topRight",
    },
    {
      label: "Broker-Vergleich",
      description: "Broker persönlich getestet",
      href: "/vergleich/depot",
      icon: "euro",
      tone: "cyan",
      position: "middleLeft",
    },
    {
      label: "Zinseszins-Rechner",
      description: "Berechne dein Wachstum",
      href: CALCULATOR_MODES.compound.path,
      icon: "growthChart",
      tone: "cyan",
      position: "bottomRight",
    },
  ],
};

export type SectionHighlightTone = "cyan" | "coral";

export interface SectionHeadingContent {
  prefix: string;
  highlight: string;
  tone: SectionHighlightTone;
}

export interface HomeCalculatorContent {
  headingPrefix: string;
  intro: readonly string[];
}

export const HOME_CALCULATOR_CONTENT: HomeCalculatorContent = {
  headingPrefix: "Rechner",
  intro: [
    "Mit einem breit gestreuten World-ETF sind historisch ca. 7–8 % Rendite pro Jahr möglich. Bei Einzelaktien sind die Chancen höher – allerdings auch mit mehr Risiko verbunden.",
    "Nutzt die Schieberegler und seht, welches Wachstumspotenzial in eurem Geld steckt.",
  ],
};

export interface ArticlePreview {
  slug: string;
  title: string;
  category: string;
  readingTimeMinutes: number;
  image: StaticImageData;
}

export interface RatgeberContent {
  heading: SectionHeadingContent;
  intro: string;
  articles: readonly ArticlePreview[];
  allArticlesCta: HeroCallToAction;
}

export const RATGEBER_CONTENT: RatgeberContent = {
  heading: { prefix: "Ratgeber", highlight: "Finanzthemen", tone: "cyan" },
  intro: "Aktuelle Themen, praktische Alltagshacks und tiefgehendes Expertenwissen.",
  articles: [
    {
      slug: "die-10-bekanntesten-etfs",
      title: "Die 10 bekanntesten ETFs, die jeder kennen sollte",
      category: "ETF",
      readingTimeMinutes: 6,
      image: etfTilesImage,
    },
    {
      slug: "aktien-vs-etfs",
      title: "Aktien vs. ETFs – die wichtigsten Unterschiede einfach erklärt",
      category: "Basiswissen",
      readingTimeMinutes: 6,
      image: tradingAppFtseImage,
    },
    {
      slug: "welcher-broker-passt-zu-dir",
      title: "Broker: Welcher ist der passende für dich?",
      category: "Broker",
      readingTimeMinutes: 6,
      image: tradingAppChartImage,
    },
  ],
  allArticlesCta: { label: "Alle Artikel", href: "/wissen" },
};

export type AboutPillarIcon = "heart" | "clock" | "star";

export interface AboutPillar {
  icon: AboutPillarIcon;
  title: string;
  text: string;
}

export interface AboutContent {
  heading: SectionHeadingContent;
  intro: string;
  pillars: readonly AboutPillar[];
  portrait: StaticImageData;
  portraitAlt: string;
}

export const ABOUT_CONTENT: AboutContent = {
  heading: { prefix: "Über mich", highlight: "Orryana", tone: "coral" },
  intro:
    "Ich bin Investorin, Content Creatorin und ehemalige Anfängerin. Mein Ziel: Finanzwissen einfach, ehrlich und ohne Druck zugänglich machen.",
  pillars: [
    {
      icon: "heart",
      title: "Ehrlich statt kompliziert",
      text: "Ich erkläre Finanzthemen verständlich, ohne unbekannte Akronyme und ohne leere Versprechen.",
    },
    {
      icon: "clock",
      title: "Dein Tempo zählt",
      text: "Dein finanzieller Weg ist einzigartig. Ich begleite dich Schritt für Schritt – nach deinem Tempo.",
    },
    {
      icon: "star",
      title: "Praxis vor Theorie",
      text: "Erprobte Strategien und Beispiele aus dem echten Leben – für Ergebnisse, die du wirklich umsetzen kannst.",
    },
  ],
  portrait: aboutPortrait,
  portraitAlt: "Porträt von Orryana im Profil mit großen kupferfarbenen Creolen",
};

export interface TikTokContent {
  title: string;
  intro: string;
  username: string;
  profileUrl: string;
  moreVideosLabel: string;
}

export const TIKTOK_CONTENT: TikTokContent = {
  title: "Orryana auf TikTok",
  intro: "Kurze Videos rund um ETFs, Aktien und deinen Weg zum eigenen Depot – ehrlich erklärt und direkt aus meinem Alltag.",
  username: "orryana",
  profileUrl: "https://www.tiktok.com/@orryana",
  moreVideosLabel: "Mehr Videos",
};
