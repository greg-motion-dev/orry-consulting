import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";
import { LEGAL_DETAIL_OPTIONS } from "../blocks/legalDetails";

const LEGAL_DETAIL_DESCRIPTIONS: Record<(typeof LEGAL_DETAIL_OPTIONS)[number]["value"], string> = {
  name: "Vollständiger Name bzw. Firmenname",
  address: "Ladungsfähige Anschrift, mehrzeilig. Kein Postfach.",
  email: "E-Mail-Adresse, unter der du schnell erreichbar bist",
  phone: "Optional, wenn eine schnelle Kontaktaufnahme anders möglich ist",
  vatId: "Nur eintragen, wenn vorhanden",
  hostingProvider: "Name und Sitz des Hosting-Anbieters",
  serverLocation: "Zum Beispiel „Frankfurt am Main, Deutschland“",
  logRetention: "Zum Beispiel „7 Tage“",
  analyticsRetention: "Wie in Google Analytics eingestellt, zum Beispiel „2 Monate“",
};

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Einstellungen",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "legal", title: "Rechtliche Angaben", default: true },
    { name: "social", title: "Social Media" },
    { name: "texts", title: "Texte" },
  ],
  fields: [
    defineField({
      name: "legalEntity",
      title: "Rechtliche Angaben",
      description: "Werden in Impressum und Datenschutzerklärung verwendet. Leere Felder erscheinen als „Angabe folgt“.",
      type: "object",
      group: "legal",
      fields: LEGAL_DETAIL_OPTIONS.map((option) => {
        const base = { name: option.value, title: option.title, description: LEGAL_DETAIL_DESCRIPTIONS[option.value] };
        if (option.value === "address") {
          return defineField({ ...base, type: "text", rows: 3 });
        }
        if (option.value === "email") {
          return defineField({ ...base, type: "string", validation: (rule) => rule.email() });
        }
        return defineField({ ...base, type: "string" });
      }),
    }),
    defineField({
      name: "socialLinks",
      title: "Social-Media-Profile",
      description: "Nur ausgefüllte Profile erscheinen im Footer.",
      type: "object",
      group: "social",
      fields: [
        defineField({ name: "tiktok", title: "TikTok", type: "url", validation: (rule) => rule.uri({ scheme: ["https"] }) }),
        defineField({ name: "instagram", title: "Instagram", type: "url", validation: (rule) => rule.uri({ scheme: ["https"] }) }),
        defineField({ name: "youtube", title: "YouTube", type: "url", validation: (rule) => rule.uri({ scheme: ["https"] }) }),
      ],
    }),
    defineField({
      name: "tagline",
      title: "Slogan im Footer",
      type: "string",
      group: "texts",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nonAdviceDisclaimer",
      title: "Hinweis „Keine Anlageberatung“",
      description: "Erscheint unter Rechnern und Artikeln.",
      type: "text",
      rows: 2,
      group: "texts",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "calculatorAssumptions",
      title: "Annahmen der Rechner",
      type: "text",
      rows: 4,
      group: "texts",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "wissenPage",
      title: "Wissen-Übersicht",
      type: "object",
      group: "texts",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "heading", title: "Überschrift", type: "sectionHeading", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Einleitung", type: "text", rows: 2 }),
        defineField({ name: "allCategoriesLabel", title: "Filter „Alle“", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "emptyCategoryNotice", title: "Hinweis bei leerer Kategorie", type: "string", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "starterGuide",
      title: "Starter Guide",
      type: "object",
      group: "texts",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "headline", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineHighlight", title: "Hervorgehobener Teil", type: "string" }),
        defineField({ name: "lead", title: "Einleitung", type: "text", rows: 2 }),
        defineField({ name: "emailLabel", title: "Beschriftung E-Mail-Feld", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "emailPlaceholder", title: "Platzhalter E-Mail-Feld", type: "string" }),
        defineField({ name: "submitLabel", title: "Button-Beschriftung", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "reassurance", title: "Hinweis unter dem Formular", type: "string" }),
        defineField({ name: "comingSoonNotice", title: "Hinweis, solange der Guide nicht verfügbar ist", type: "string" }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Einstellungen" }),
  },
});
