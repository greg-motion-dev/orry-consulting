import { defineField, defineType } from "sanity";
import { SparkleIcon } from "@sanity/icons/Sparkle";

export const microSavings = defineType({
  name: "microSavings",
  title: "Kleine-Beträge-Karte",
  type: "object",
  icon: SparkleIcon,
  fields: [
    defineField({
      name: "amount",
      title: "Betrag (€)",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "period",
      title: "Rhythmus",
      type: "string",
      options: {
        list: [
          { title: "pro Woche", value: "week" },
          { title: "pro Monat", value: "month" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "week",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3, validation: (rule) => rule.required() }),
  ],
  preview: {
    select: { amount: "amount", period: "period" },
    prepare: ({ amount, period }: { amount?: number; period?: string }) => ({
      title: `${amount ?? "?"} € ${period === "month" ? "pro Monat" : "pro Woche"}`,
      subtitle: "Kleine-Beträge-Karte",
    }),
  },
});
