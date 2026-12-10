import { defineField, defineType } from "sanity";
import { TargetIcon } from "@sanity/icons/Target";

export const challengeCard = defineType({
  name: "challengeCard",
  title: "Challenge-Karte",
  type: "object",
  icon: TargetIcon,
  fields: [
    defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "description",
      title: "Beschreibung",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "highlight",
      title: "Hervorgehobenes Ergebnis",
      description: "Zum Beispiel „1.378 € nach einem Jahr“",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "Button-Beschriftung",
      type: "string",
      initialValue: "Im Rechner ansehen",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "calculator",
      title: "Rechner-Voreinstellung",
      description: "Mit diesen Werten öffnet sich der Rechner beim Klick auf den Button.",
      type: "calculatorPreset",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }: { title?: string }) => ({ title: title ?? "Challenge", subtitle: "Challenge-Karte" }),
  },
});
