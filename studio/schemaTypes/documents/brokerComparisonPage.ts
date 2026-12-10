import { defineArrayMember, defineField, defineType } from "sanity";
import { BarChartIcon } from "@sanity/icons/BarChart";

const ROW_FIELDS = [
  { name: "rating", title: "Testnote" },
  { name: "depot", title: "Depot" },
  { name: "depotFee", title: "Depotgebühr" },
  { name: "orderFee", title: "Kosten pro Order" },
  { name: "etfSavingsPlanFee", title: "Ausführungskosten ETF-Sparplan" },
  { name: "beginnerAnnualCost", title: "Kosten pro Jahr" },
  { name: "goodFor", title: "Gut für" },
] as const;

function comparisonRowField(row: (typeof ROW_FIELDS)[number]) {
  return defineField({
    name: row.name,
    title: row.title,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [
      defineField({ name: "label", title: "Bezeichnung", type: "string", validation: (rule) => rule.required() }),
      defineField({
        name: "explanation",
        title: "Erklärung",
        description: "Erscheint, wenn Besucher:innen auf das Info-Symbol tippen.",
        type: "text",
        rows: 3,
        validation: (rule) => rule.required(),
      }),
    ],
  });
}

export const brokerComparisonPage = defineType({
  name: "brokerComparisonPage",
  title: "Brokervergleich-Seite",
  type: "document",
  icon: BarChartIcon,
  groups: [
    { name: "header", title: "Kopfbereich", default: true },
    { name: "table", title: "Tabelle" },
    { name: "methodology", title: "Bewertung" },
    { name: "legal", title: "Hinweise" },
  ],
  fields: [
    defineField({ name: "title", title: "Titel", type: "string", group: "header", validation: (rule) => rule.required() }),
    defineField({
      name: "titleHighlight",
      title: "Hervorgehobener Titelteil",
      type: "string",
      group: "header",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "subtitle", title: "Untertitel", type: "string", group: "header" }),
    defineField({ name: "intro", title: "Einleitung", type: "text", rows: 4, group: "header" }),
    defineField({
      name: "editorialCard",
      title: "Transparenz-Karte",
      type: "object",
      group: "header",
      fields: [
        defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required() }),
        defineField({
          name: "points",
          title: "Punkte",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
          validation: (rule) => rule.required().min(1).max(4),
        }),
      ],
    }),
    defineField({
      name: "lastUpdated",
      title: "Daten aktualisiert am",
      description: "Erst eintragen, wenn alle Konditionen geprüft sind. Leer bedeutet „Daten folgen“.",
      type: "date",
      group: "header",
    }),
    defineField({
      name: "filterLabels",
      title: "Filter-Beschriftungen",
      type: "object",
      group: "table",
      options: { columns: 2 },
      fields: [
        defineField({ name: "all", title: "Alle", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "beginnerFriendly", title: "Anfängerfreundlich", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "etfSavingsPlan", title: "ETF-Sparplan", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "free", title: "Kostenlos", type: "string", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "rows",
      title: "Tabellenzeilen",
      type: "object",
      group: "table",
      fields: ROW_FIELDS.map(comparisonRowField),
    }),
    defineField({
      name: "beginnerMonthlyContribution",
      title: "Monatliche Sparrate für „Kosten pro Jahr“ (€)",
      type: "number",
      group: "table",
      initialValue: 100,
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "pendingLabel",
      title: "Text für fehlende Daten",
      type: "string",
      group: "table",
      initialValue: "Daten folgen",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pendingLinkLabel",
      title: "Text für fehlenden Link",
      type: "string",
      group: "table",
      initialValue: "Link folgt",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "methodology",
      title: "So bewerte ich",
      type: "object",
      group: "methodology",
      fields: [
        defineField({ name: "title", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Einleitung", type: "text", rows: 3 }),
        defineField({
          name: "pendingNotice",
          title: "Hinweis, solange keine Kriterien eingetragen sind",
          type: "text",
          rows: 2,
        }),
      ],
    }),
    defineField({
      name: "ratingCriteria",
      title: "Bewertungskriterien",
      description: "Die Gewichtungen müssen zusammen 100 % ergeben. Leer lassen, solange sie nicht feststehen.",
      type: "array",
      group: "methodology",
      of: [
        defineArrayMember({
          type: "object",
          name: "ratingCriterion",
          fields: [
            defineField({ name: "title", title: "Kriterium", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", title: "Beschreibung", type: "text", rows: 2 }),
            defineField({
              name: "weightPercent",
              title: "Gewichtung (%)",
              type: "number",
              validation: (rule) => rule.required().min(1).max(100),
            }),
          ],
          preview: {
            select: { title: "title", weight: "weightPercent" },
            prepare: ({ title, weight }: { title?: string; weight?: number }) => ({
              title: title ?? "Neues Kriterium",
              subtitle: weight ? `${weight} %` : "",
            }),
          },
        }),
      ],
      validation: (rule) =>
        rule.custom((criteria) => {
          if (!criteria || criteria.length === 0) {
            return true;
          }
          const total = criteria.reduce<number>((sum, criterion) => {
            const weight: unknown =
              typeof criterion === "object" && criterion !== null ? Reflect.get(criterion, "weightPercent") : 0;
            return sum + (typeof weight === "number" ? weight : 0);
          }, 0);
          return total === 100 ? true : `Die Gewichtungen ergeben ${total} % statt 100 %.`;
        }),
    }),
    defineField({
      name: "affiliateDisclosure",
      title: "Werbehinweis",
      type: "text",
      rows: 3,
      group: "legal",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "nonAdviceDisclaimer",
      title: "Hinweis „Keine Anlageberatung“",
      type: "text",
      rows: 2,
      group: "legal",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Brokervergleich-Seite" }),
  },
});
