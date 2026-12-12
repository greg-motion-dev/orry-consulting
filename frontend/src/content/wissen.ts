import type { StarterGuideContent, WissenPageContent } from "@/lib/wissen/types";

export const DEFAULT_WISSEN_PAGE_CONTENT: WissenPageContent = {
  headingPrefix: "Ratgeber",
  headingHighlight: "Finanzthemen",
  intro: "Aktuelle Themen, praktische Alltagshacks und tiefgehendes Expertenwissen.",
  allCategoriesLabel: "Alle",
  emptyCategoryNotice: "In dieser Kategorie erscheinen bald die ersten Artikel.",
};

export const DEFAULT_STARTER_GUIDE_CONTENT: StarterGuideContent = {
  headline: "Hol dir meinen gratis",
  headlineHighlight: "Starter-Guide",
  lead: "5 einfache Schritte zu mehr finanzieller Klarheit und Sicherheit.",
  emailLabel: "Deine E-Mail-Adresse",
  emailPlaceholder: "deine@email.de",
  submitLabel: "Jetzt herunterladen",
  reassurance: "Kein Spam. Jederzeit abmeldbar.",
  comingSoonNotice: "Der Starter-Guide entsteht gerade – bald kannst du ihn hier herunterladen.",
};
