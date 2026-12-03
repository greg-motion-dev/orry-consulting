import type { PortableTextBlock } from "@portabletext/react";
import etfTilesImage from "@/assets/images/articles/etf-tiles.jpg";
import tradingAppChartImage from "@/assets/images/articles/trading-app-chart.jpg";
import tradingAppFtseImage from "@/assets/images/articles/trading-app-ftse.jpg";
import { CALCULATOR_MODES } from "@/config/calculator";
import type {
  Article,
  ArticleBodyNode,
  Category,
  StarterGuideContent,
  WissenPageContent,
} from "@/lib/wissen/types";

export type ArticleSource = Omit<Article, "readingTimeMinutes">;

type SpanInput = string | { text: string; strong?: boolean; href?: string };

function textBlock(key: string, style: "normal" | "h2" | "h3", spans: readonly SpanInput[]): PortableTextBlock {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children = spans.map((span, index) => {
    if (typeof span === "string") {
      return { _type: "span", _key: `${key}-s${index}`, text: span, marks: [] };
    }
    const marks: string[] = [];
    if (span.strong) {
      marks.push("strong");
    }
    if (span.href) {
      const linkKey = `${key}-l${index}`;
      markDefs.push({ _key: linkKey, _type: "link", href: span.href });
      marks.push(linkKey);
    }
    return { _type: "span", _key: `${key}-s${index}`, text: span.text, marks };
  });
  return { _type: "block", _key: key, style, markDefs, children };
}

const DUMMY_PARAGRAPHS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.",
] as const;

function dummyParagraph(key: string, index: number): PortableTextBlock {
  return textBlock(key, "normal", [DUMMY_PARAGRAPHS[index % DUMMY_PARAGRAPHS.length] ?? ""]);
}

function dummySections(prefix: string, headings: readonly string[]): ArticleBodyNode[] {
  return headings.flatMap((heading, index) => [
    textBlock(`${prefix}-h${index}`, "h2", [heading]),
    dummyParagraph(`${prefix}-p${index}a`, index),
    dummyParagraph(`${prefix}-p${index}b`, index + 1),
  ]);
}

function dummySummary(key: string): PortableTextBlock[] {
  return [
    textBlock(key, "normal", [
      { text: "Platzhalter:", strong: true },
      " Lorem ipsum dolor sit amet, consectetur adipiscing elit – kurz und verständlich zusammengefasst.",
    ]),
  ];
}

export const WISSEN_CATEGORIES: readonly Category[] = [
  { id: "etf", slug: "etf", title: "ETF", description: "Alles rund um börsengehandelte Indexfonds." },
  { id: "aktien", slug: "aktien", title: "Aktien", description: "Einzelaktien, Unternehmen und die Börse verstehen." },
  { id: "rente", slug: "rente", title: "Rente", description: "Altersvorsorge und finanzielle Unabhängigkeit." },
  { id: "basiswissen", slug: "basiswissen", title: "Basiswissen", description: "Die wichtigsten Grundlagen für deinen Start." },
  { id: "broker", slug: "broker", title: "Broker", description: "Depots und Online-Broker im Überblick." },
  { id: "sparen", slug: "sparen", title: "Sparen", description: "Sparstrategien und Alltagshacks für mehr Spielraum." },
];

const SPAR_CHALLENGE_BODY: ArticleBodyNode[] = [
  textBlock("sc-h1", "h2", ["Spar-Challenges im Klartext"]),
  dummyParagraph("sc-p1", 0),
  textBlock("sc-p2", "normal", [
    "Ut enim ad minim veniam, quis nostrud exercitation. Mehr dazu findest du in meinen ",
    { text: "Spartipps", href: "/wissen/kategorie/sparen" },
    ". Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  ]),
  {
    _type: "videoEmbed",
    _key: "sc-video",
    platform: "tiktok",
    videoUrl: null,
    caption: "Orryana erklärt die Spar-Challenge auf TikTok",
  },
  textBlock("sc-h2", "h2", ["Wie funktioniert das?"]),
  dummyParagraph("sc-p3", 1),
  dummyParagraph("sc-p4", 2),
  textBlock("sc-h3", "h2", ["Sparen ist Selbstfürsorge – besonders für Frauen"]),
  {
    _type: "statCallout",
    _key: "sc-stat",
    prefix: "Nur",
    highlight: "XX %",
    suffix: "aller Frauen zwischen 25 und 35 Jahren sparen regelmäßig.",
    source: null,
  },
  dummyParagraph("sc-p5", 0),
  dummyParagraph("sc-p6", 1),
  textBlock("sc-h4", "h2", ["Kleine Beträge heute. Mehr Freiheit morgen."]),
  {
    _type: "microSavings",
    _key: "sc-micro",
    amount: 5,
    period: "week",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua – ganz ohne Verzicht auf das, was dir wichtig ist.",
  },
  textBlock("sc-h5", "h2", ["Welche Arten von Spar-Challenges gibt es?"]),
  dummyParagraph("sc-p7", 2),
  {
    _type: "challengeCard",
    _key: "sc-challenge-52",
    title: "Challenge: 52 Wochen",
    description:
      "Spare jede Woche den Betrag der jeweiligen Kalenderwoche: 1 € in Woche 1, 2 € in Woche 2 und so weiter.",
    highlight: "Nach 52 Wochen hast du 1.378 € gespart.",
    ctaLabel: "Sparplan sehen",
    calculator: {
      mode: "savingsGoal",
      values: { targetAmount: 1378, years: 1, startCapital: 0, annualInterestRate: 0, annualContributionIncrease: 0 },
    },
  },
  {
    _type: "challengeCard",
    _key: "sc-challenge-25",
    title: "Challenge: 25 Euro",
    description: "Lege jeden Monat 25 € zurück – unkompliziert und perfekt für den Einstieg.",
    highlight: "Nach einem Jahr hast du 300 € gespart.",
    ctaLabel: "Sparplan sehen",
    calculator: {
      mode: "compound",
      values: { startCapital: 0, monthlyContribution: 25, years: 1, annualInterestRate: 0, annualContributionIncrease: 0 },
    },
  },
  textBlock("sc-h6", "h2", ["Erstelle und errechne deine eigene Challenge"]),
  dummyParagraph("sc-p8", 0),
  {
    _type: "calculatorTeaser",
    _key: "sc-teaser",
    mode: "savingsGoal",
    values: { targetAmount: 5000, years: 3, startCapital: 0, annualInterestRate: 2 },
    ctaLabel: "Jetzt Sparziel festlegen",
  },
];

export const WISSEN_ARTICLES: readonly ArticleSource[] = [
  {
    slug: "was-ist-eine-spar-challenge",
    title: { before: "Was ist eine ", highlight: "Spar-Challenge", after: "?" },
    categoryId: "sparen",
    publishedAt: "2026-11-28",
    excerpt: "Platzhalter: Wie du mit spielerischen Spar-Challenges kleine Beträge zur Gewohnheit machst.",
    image: { kind: "placeholder", alt: "" },
    summaryBox: [
      textBlock("sc-summary", "normal", [
        "Eine ",
        { text: "Spar-Challenge", strong: true },
        " hilft dir, spielerisch Geld zurückzulegen: Du sparst über einen festgelegten Zeitraum regelmäßig kleine Beträge – passend zu deinem Budget.",
      ]),
    ],
    body: SPAR_CHALLENGE_BODY,
    faqTopic: "Sparen",
    relatedFaqs: [
      {
        id: "sparplan-automatisieren",
        question: "Kann ich meinen Sparplan irgendwie automatisieren?",
        answer:
          "Ja, viele Online-Broker und Banken bieten automatische Sparpläne an, mit denen du regelmäßig einen festen Betrag sparst.",
        cta: { label: "Erfahre mehr", href: CALCULATOR_MODES.savingsGoal.path },
      },
      {
        id: "wie-viel-sparen",
        question: "Wie viel von meinem Gehalt sollte ich sparen?",
        answer: "Platzhalter: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      },
      {
        id: "digital-oder-bargeld",
        question: "Sollte ich digital sparen oder lieber mit Bargeld?",
        answer: "Platzhalter: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      },
      {
        id: "ab-wann-lohnt-es-sich",
        question: "Ab wann „lohnt“ es sich zu sparen?",
        answer: "Platzhalter: Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      },
      {
        id: "erspartes-ausgeben",
        question: "Ich gebe mein Erspartes zu oft aus – was kann ich dagegen tun?",
        answer: "Platzhalter: Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      },
    ],
  },
  {
    slug: "investieren-als-elternteil",
    title: { before: "Investieren, wenn man ", highlight: "Elternteil", after: " ist" },
    categoryId: "basiswissen",
    publishedAt: "2026-11-24",
    excerpt: "Platzhalter: Wie Eltern trotz knappem Budget für sich und ihre Kinder vorsorgen können.",
    image: { kind: "placeholder", alt: "" },
    summaryBox: dummySummary("el-summary"),
    body: dummySections("el", ["Warum früh anfangen?", "Kinderdepot oder eigenes Depot?", "Kleine Schritte im Familienalltag"]),
    faqTopic: "Basiswissen",
    relatedFaqs: [],
  },
  {
    slug: "deutsche-unternehmen-an-der-boerse",
    title: { before: "10 deutsche Unternehmen, die man nicht an der ", highlight: "Börse", after: " erwarten würde" },
    categoryId: "aktien",
    publishedAt: "2026-11-20",
    excerpt: "Platzhalter: Überraschende Unternehmen, deren Aktien du an der Börse kaufen kannst.",
    image: { kind: "placeholder", alt: "" },
    summaryBox: dummySummary("de-summary"),
    body: dummySections("de", ["Was bedeutet börsennotiert?", "Die Unternehmen im Überblick", "Worauf du achten solltest"]),
    faqTopic: "Aktien",
    relatedFaqs: [],
  },
  {
    slug: "welcher-broker-passt-zu-dir",
    title: { before: "Broker: Welcher ist der ", highlight: "passende", after: " für dich?" },
    categoryId: "broker",
    publishedAt: "2026-11-16",
    excerpt: "Platzhalter: Worauf du bei der Wahl deines ersten Depots achten solltest.",
    image: { kind: "photo", src: tradingAppChartImage, alt: "Smartphone mit geöffneter Trading-App und Kursverlauf" },
    summaryBox: dummySummary("br-summary"),
    body: [
      ...dummySections("br", ["Was ein Broker eigentlich macht", "Die wichtigsten Kosten"]),
      textBlock("br-link", "normal", [
        "Alle Broker im direkten Vergleich findest du in meinem ",
        { text: "Brokervergleich", href: "/vergleich/depot" },
        ".",
      ]),
    ],
    faqTopic: "Broker",
    relatedFaqs: [],
  },
  {
    slug: "aktien-vs-etfs",
    title: { before: "Aktien vs. ETFs – die wichtigsten ", highlight: "Unterschiede", after: " einfach erklärt" },
    categoryId: "basiswissen",
    publishedAt: "2026-11-12",
    excerpt: "Platzhalter: Einzelaktie oder breit gestreuter ETF? Die Unterschiede auf einen Blick.",
    image: { kind: "photo", src: tradingAppFtseImage, alt: "Smartphone mit Börsen-App und FTSE-100-Kurs" },
    summaryBox: dummySummary("av-summary"),
    body: dummySections("av", ["Was ist eine Aktie?", "Was ist ein ETF?", "Was passt besser zu dir?"]),
    faqTopic: "Basiswissen",
    relatedFaqs: [],
  },
  {
    slug: "die-10-bekanntesten-etfs",
    title: { before: "Die 10 bekanntesten ", highlight: "ETFs", after: ", die jeder kennen sollte" },
    categoryId: "etf",
    publishedAt: "2026-11-08",
    excerpt: "Platzhalter: Ein Überblick über bekannte ETFs und was sie unterscheidet.",
    image: { kind: "photo", src: etfTilesImage, alt: "Holzbuchstaben, die das Wort ETF bilden" },
    summaryBox: dummySummary("etf-summary"),
    body: dummySections("etf", ["Was macht einen ETF bekannt?", "Die Liste", "So wählst du aus"]),
    faqTopic: "ETF",
    relatedFaqs: [],
  },
];

export const WISSEN_PAGE_CONTENT: WissenPageContent = {
  headingPrefix: "Ratgeber",
  headingHighlight: "Finanzthemen",
  intro: "Aktuelle Themen, praktische Alltagshacks und tiefgehendes Expertenwissen.",
  allCategoriesLabel: "Alle",
  emptyCategoryNotice: "In dieser Kategorie erscheinen bald die ersten Artikel.",
};

export const STARTER_GUIDE_CONTENT: StarterGuideContent = {
  headline: "Hol dir meinen gratis",
  headlineHighlight: "Starter-Guide",
  lead: "5 einfache Schritte zu mehr finanzieller Klarheit und Sicherheit.",
  emailLabel: "Deine E-Mail-Adresse",
  emailPlaceholder: "deine@email.de",
  submitLabel: "Jetzt herunterladen",
  reassurance: "Kein Spam. Jederzeit abmeldbar.",
  comingSoonNotice: "Der Starter-Guide entsteht gerade – bald kannst du ihn hier herunterladen.",
};
