import { defineField, defineType } from "sanity";
import { ChartUpwardIcon } from "@sanity/icons/ChartUpward";

export const statCallout = defineType({
  name: "statCallout",
  title: "Statistik-Karte",
  type: "object",
  icon: ChartUpwardIcon,
  fields: [
    defineField({ name: "prefix", title: "Text davor", description: "Zum Beispiel „Nur“", type: "string" }),
    defineField({
      name: "highlight",
      title: "Hervorgehobene Zahl",
      description: "Zum Beispiel „25 %“",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "suffix",
      title: "Text danach",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      title: "Quelle",
      description: "Pflichtfeld: Woher stammt die Zahl? Zum Beispiel „Statistisches Bundesamt, 2025“.",
      type: "string",
      validation: (rule) => rule.required().error("Statistiken brauchen immer eine Quelle."),
    }),
    defineField({ name: "sourceUrl", title: "Link zur Quelle", type: "url" }),
  ],
  preview: {
    select: { highlight: "highlight", suffix: "suffix" },
    prepare: ({ highlight, suffix }: { highlight?: string; suffix?: string }) => ({
      title: [highlight, suffix].filter(Boolean).join(" "),
      subtitle: "Statistik-Karte",
    }),
  },
});
