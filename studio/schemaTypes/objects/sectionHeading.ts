import { defineField, defineType } from "sanity";

export const sectionHeading = defineType({
  name: "sectionHeading",
  title: "Abschnittsüberschrift",
  type: "object",
  options: { columns: 3 },
  fields: [
    defineField({ name: "prefix", title: "Anfang", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "highlight", title: "Hervorgehoben", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "tone",
      title: "Farbe der Hervorhebung",
      type: "string",
      options: {
        list: [
          { title: "Cyan", value: "cyan" },
          { title: "Koralle", value: "coral" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "cyan",
      validation: (rule) => rule.required(),
    }),
  ],
});
