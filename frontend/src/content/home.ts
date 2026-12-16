import type { StaticImageData } from "next/image";
import newsletterIllustration from "@/assets/images/newsletter/newsletter.jpeg";
import aboutPortrait from "@/assets/images/portraits/about.jpeg";
import faqBackground from "@/assets/images/portraits/faq-background.jpg";
import faqCutout from "@/assets/images/portraits/orryana_faq.png";
import heroPortrait from "@/assets/images/portraits/hero.jpeg";
import { CALCULATOR_MODES } from "@/config/calculator";
import type { SanityImageData } from "@/sanity/lib/image";

export type HomeImageSource = StaticImageData | SanityImageData;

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
  secondaryCta: HeroCallToAction | null;
  portrait: HomeImageSource;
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
      description: "Depots im Überblick",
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

export interface RatgeberContent {
  heading: SectionHeadingContent;
  intro: string;
  allArticlesCta: HeroCallToAction;
}

export const RATGEBER_CONTENT: RatgeberContent = {
  heading: { prefix: "Ratgeber", highlight: "Finanzthemen", tone: "cyan" },
  intro: "Aktuelle Themen, praktische Alltagshacks und tiefgehendes Expertenwissen.",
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
  portrait: HomeImageSource;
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

export interface NewsletterContent {
  badge: string;
  headline: string;
  headlineHighlight: string;
  lead: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  reassurance: string;
  doubleOptInNotice: string;
  comingSoonNotice: string;
  illustration: HomeImageSource;
}

export const NEWSLETTER_CONTENT: NewsletterContent = {
  badge: "Kostenloser Newsletter",
  headline: "Geldwissen, das in dein Leben passt.",
  headlineHighlight: "leicht.",
  lead: "1 × im Monat: klare Impulse zu ETFs, Sparen und finanziellem Selbstvertrauen.",
  emailLabel: "Deine E-Mail-Adresse",
  emailPlaceholder: "deine@email.de",
  submitLabel: "Jetzt anmelden",
  reassurance: "Kein Spam. Jederzeit abmeldbar.",
  doubleOptInNotice:
    "Nach der Anmeldung bekommst du eine E-Mail, mit der du dein Abo bestätigst. Details findest du in der",
  comingSoonNotice: "Der Newsletter startet in Kürze – die Anmeldung ist bald möglich.",
  illustration: newsletterIllustration,
};

export interface FaqSectionContent {
  headlineFirstLine: string;
  headlineSecondLinePrefix: string;
  headlineHighlight: string;
  lead: string;
  body: string;
  background: HomeImageSource;
  cutout: HomeImageSource;
  cutoutAlt: string;
}

export const HOME_FAQ_CONTENT: FaqSectionContent = {
  headlineFirstLine: "Deine Fragen.",
  headlineSecondLinePrefix: "Meine",
  headlineHighlight: "Antworten.",
  lead: "Finanzwissen darf unkompliziert sein.",
  body: "Hier bekommst du klare Antworten zu den häufigsten und wichtigsten Fragen rund um deinen Start mit Geld und Investieren.",
  background: faqBackground,
  cutout: faqCutout,
  cutoutAlt: "Orryana im korallroten Blazer, nachdenklich lächelnd mit der Hand am Kinn",
};
