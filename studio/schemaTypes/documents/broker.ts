import { defineArrayMember, defineField, defineType } from "sanity";
import type { PreviewValue } from "sanity";
import { CreditCardIcon } from "@sanity/icons/CreditCard";
import { SANITY_API_VERSION } from "../../lib/env";
import { slugifyGerman } from "../../lib/slugify";

const PENDING_HINT = "Leer lassen, solange die Angabe nicht geprüft ist. Die Website zeigt dann „Daten folgen“.";

export const BROKER_FILTER_TAG_OPTIONS = [
  { title: "Anfängerfreundlich", value: "beginnerFriendly" },
  { title: "ETF-Sparplan", value: "etfSavingsPlan" },
  { title: "Kostenlos", value: "free" },
];

export const broker = defineType({
  name: "broker",
  title: "Broker",
  type: "document",
  icon: CreditCardIcon,
  groups: [
    { name: "profile", title: "Profil", default: true },
    { name: "conditions", title: "Konditionen" },
    { name: "source", title: "Quelle" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "profile",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Kennung",
      type: "slug",
      group: "profile",
      options: { source: "name", slugify: slugifyGerman },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "depotName",
      title: "Name des Depots",
      description: "Zum Beispiel „Trade Republic Depot“",
      type: "string",
      group: "profile",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "logo", title: "Logo", type: "accessibleImage", group: "profile" }),
    defineField({
      name: "initials",
      title: "Kürzel",
      description: "Wird angezeigt, solange kein Logo hinterlegt ist.",
      type: "string",
      group: "profile",
      validation: (rule) => rule.required().max(4),
    }),
    defineField({
      name: "badge",
      title: "Badge",
      type: "object",
      group: "profile",
      options: { columns: 2 },
      fields: [
        defineField({
          name: "label",
          title: "Text",
          description: "Zum Beispiel „Sieger“ oder „Stark für ETF-Sparpläne“",
          type: "string",
          validation: (rule) => rule.required().max(30),
        }),
        defineField({
          name: "tone",
          title: "Farbe",
          type: "string",
          options: {
            list: [
              { title: "Zitronengelb", value: "lemon" },
              { title: "Koralle", value: "coral" },
              { title: "Cyan", value: "cyan" },
            ],
            layout: "radio",
          },
          initialValue: "cyan",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "isWinner",
      title: "Vergleichssieger",
      description: "Es kann nur einen Sieger geben.",
      type: "boolean",
      group: "profile",
      initialValue: false,
      validation: (rule) =>
        rule.custom(async (value, context) => {
          if (!value || !context.document) {
            return true;
          }
          const publishedId = context.document._id.replace(/^drafts\./, "");
          const otherWinners = await context
            .getClient({ apiVersion: SANITY_API_VERSION })
            .fetch<number>(
              'count(*[_type == "broker" && isWinner == true && !(_id in [$publishedId, $draftId])])',
              { publishedId, draftId: `drafts.${publishedId}` },
            );
          return otherWinners === 0 ? true : "Ein anderer Broker ist bereits als Sieger markiert.";
        }),
    }),
    defineField({
      name: "sortOrder",
      title: "Reihenfolge",
      description: "Kleinere Zahlen erscheinen in der Tabelle weiter links.",
      type: "number",
      group: "profile",
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: "rating",
      title: "Testnote",
      description: `Von 1 bis 5, zum Beispiel 4,7. ${PENDING_HINT}`,
      type: "number",
      group: "conditions",
      validation: (rule) => rule.min(1).max(5).precision(1),
    }),
    defineField({
      name: "depotFee",
      title: "Depotgebühr pro Jahr",
      description: PENDING_HINT,
      type: "brokerFee",
      group: "conditions",
    }),
    defineField({
      name: "orderFee",
      title: "Kosten pro Order",
      description: PENDING_HINT,
      type: "brokerFee",
      group: "conditions",
    }),
    defineField({
      name: "etfSavingsPlanFee",
      title: "Ausführungskosten ETF-Sparplan",
      description: PENDING_HINT,
      type: "brokerFee",
      group: "conditions",
    }),
    defineField({
      name: "goodFor",
      title: "Gut für",
      description: PENDING_HINT,
      type: "string",
      group: "conditions",
    }),
    defineField({
      name: "filterTags",
      title: "Filter",
      description: PENDING_HINT,
      type: "array",
      group: "conditions",
      of: [defineArrayMember({ type: "string" })],
      options: { list: BROKER_FILTER_TAG_OPTIONS, layout: "grid" },
    }),
    defineField({
      name: "affiliateUrl",
      title: "Affiliate-Link",
      description: "Leer lassen, solange kein Partnerlink vorliegt.",
      type: "url",
      group: "conditions",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "conditionsSource",
      title: "Quelle der Konditionen",
      description: "Nur intern: Link zum Preis- und Leistungsverzeichnis des Brokers.",
      type: "url",
      group: "source",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "conditionsCheckedAt",
      title: "Konditionen geprüft am",
      description: "Nur intern.",
      type: "date",
      group: "source",
    }),
  ],
  orderings: [{ title: "Reihenfolge", name: "sortOrderAsc", by: [{ field: "sortOrder", direction: "asc" }] }],
  preview: {
    select: { title: "name", isWinner: "isWinner", rating: "rating", media: "logo" },
    prepare: ({ title, isWinner, rating, media }: { title?: string; isWinner?: boolean; rating?: number; media?: PreviewValue["media"] }) => ({
      title: title ?? "Neuer Broker",
      subtitle: [isWinner ? "Sieger" : null, rating ? `Testnote ${rating}` : "Testnote folgt"].filter(Boolean).join(" · "),
      media,
    }),
  },
});
