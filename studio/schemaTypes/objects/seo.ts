import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "Suchmaschinen",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "metaTitle",
      title: "Titel bei Google",
      description: "Leer lassen, um den Artikeltitel zu verwenden. Ideal sind bis zu 60 Zeichen.",
      type: "string",
      validation: (rule) => rule.max(60).warning("Längere Titel werden bei Google abgeschnitten."),
    }),
    defineField({
      name: "metaDescription",
      title: "Beschreibung bei Google",
      description: "Leer lassen, um den Teaser zu verwenden. Ideal sind 120 bis 160 Zeichen.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(160).warning("Längere Beschreibungen werden bei Google abgeschnitten."),
    }),
  ],
});
