import { defineField, defineType } from "sanity";
import { ControlsIcon } from "@sanity/icons/Controls";

export const calculatorTeaser = defineType({
  name: "calculatorTeaser",
  title: "Rechner-Vorschau",
  type: "object",
  icon: ControlsIcon,
  fields: [
    defineField({
      name: "calculator",
      title: "Rechner-Voreinstellung",
      description: "Diese Werte zeigt die Vorschau im Artikel.",
      type: "calculatorPreset",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "Button-Beschriftung",
      type: "string",
      initialValue: "Selbst ausprobieren",
      validation: (rule) => rule.required().max(40),
    }),
  ],
  preview: {
    select: { mode: "calculator.mode" },
    prepare: ({ mode }: { mode?: string }) => ({
      title: mode === "savingsGoal" ? "Sparrechner" : "Zinseszinsrechner",
      subtitle: "Rechner-Vorschau",
    }),
  },
});
