import { defineArrayMember, defineField, defineType } from "sanity";
import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { simpleTextBlock } from "../objects/richText";

export const FAQ_CONTEXT_OPTIONS = [
  { title: "Startseite", value: "home" },
  { title: "Brokervergleich", value: "depot" },
  { title: "Sparen", value: "sparen" },
  { title: "Rechner", value: "rechner" },
];

export const faqItem = defineType({
  name: "faqItem",
  title: "FAQ",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: "question", title: "Frage", type: "string", validation: (rule) => rule.required().max(140) }),
    defineField({
      name: "answer",
      title: "Antwort",
      type: "array",
      of: [simpleTextBlock],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "cta", title: "Button (optional)", type: "callToAction" }),
    defineField({
      name: "contexts",
      title: "Anzeigen auf",
      description: "Wo diese Frage erscheint. Für Artikel wählst du die Fragen direkt im Artikel aus.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: FAQ_CONTEXT_OPTIONS, layout: "grid" },
    }),
    defineField({
      name: "sortOrder",
      title: "Reihenfolge",
      description: "Kleinere Zahlen erscheinen weiter oben.",
      type: "number",
      initialValue: 100,
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [{ title: "Reihenfolge", name: "sortOrderAsc", by: [{ field: "sortOrder", direction: "asc" }] }],
  preview: {
    select: { title: "question", contexts: "contexts" },
    prepare: ({ title, contexts }: { title?: string; contexts?: string[] }) => ({
      title: title ?? "Neue Frage",
      subtitle: (contexts ?? [])
        .map((value) => FAQ_CONTEXT_OPTIONS.find((option) => option.value === value)?.title ?? value)
        .join(", "),
    }),
  },
});
