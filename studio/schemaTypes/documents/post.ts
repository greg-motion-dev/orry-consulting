import { defineArrayMember, defineField, defineType } from "sanity";
import type { PreviewValue } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { slugifyGerman } from "../../lib/slugify";
import { readStringField } from "../../lib/validation";
import { articleTextBlock, simpleTextBlock } from "../objects/richText";

export const post = defineType({
  name: "post",
  title: "Artikel",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Inhalt", default: true },
    { name: "faq", title: "FAQ" },
    { name: "seo", title: "Suchmaschinen" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titel",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "titleHighlight",
      title: "Hervorgehobener Teil des Titels",
      description: "Optional. Muss genau so im Titel vorkommen und wird farbig hervorgehoben.",
      type: "string",
      group: "content",
      validation: (rule) =>
        rule.custom((value, context) => {
          if (!value) {
            return true;
          }
          const title = readStringField(context.document, "title") ?? "";
          return title.includes(value) ? true : "Dieser Text kommt im Titel nicht genau so vor.";
        }),
    }),
    defineField({
      name: "slug",
      title: "URL",
      description: "Wird zu orryana.com/wissen/… Nach der Veröffentlichung nicht mehr ändern, sonst funktionieren geteilte Links nicht mehr.",
      type: "slug",
      group: "content",
      options: { source: "title", slugify: slugifyGerman },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategorie",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Veröffentlicht am",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Teaser",
      description: "Ein bis zwei Sätze für die Artikelkarten.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: "mainImage",
      title: "Titelbild",
      type: "accessibleImage",
      group: "content",
      validation: (rule) =>
        rule.custom((value) => (value ? true : "Ohne Titelbild zeigt die Website eine neutrale Fläche.")).warning(),
    }),
    defineField({
      name: "summaryBox",
      title: "Kurz erklärt",
      description: "Die wichtigste Aussage des Artikels in zwei bis drei Sätzen.",
      type: "array",
      of: [simpleTextBlock],
      group: "content",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "array",
      group: "content",
      of: [
        articleTextBlock,
        defineArrayMember({ type: "statCallout" }),
        defineArrayMember({ type: "microSavings" }),
        defineArrayMember({ type: "challengeCard" }),
        defineArrayMember({ type: "calculatorTeaser" }),
        defineArrayMember({ type: "videoEmbed" }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "faqTopic",
      title: "Thema in der FAQ-Überschrift",
      description: "Erscheint als „Thema: die am häufigsten gestellten Fragen“, zum Beispiel „Sparen“.",
      type: "string",
      group: "faq",
      validation: (rule) =>
        rule.custom((value, context) => {
          const relatedFaqs = context.document?.["relatedFaqs"];
          const hasFaqs = Array.isArray(relatedFaqs) && relatedFaqs.length > 0;
          return !hasFaqs || value ? true : "Bitte gib ein Thema an, wenn du FAQs auswählst.";
        }),
    }),
    defineField({
      name: "relatedFaqs",
      title: "Passende FAQs",
      type: "array",
      group: "faq",
      of: [defineArrayMember({ type: "reference", to: [{ type: "faqItem" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: "seo", title: "Suchmaschinen", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Neueste zuerst", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", category: "category.title", media: "mainImage" },
    prepare: ({ title, category, media }: { title?: string; category?: string; media?: PreviewValue["media"] }) => ({
      title: title ?? "Neuer Artikel",
      subtitle: category ?? "Ohne Kategorie",
      media,
    }),
  },
});
