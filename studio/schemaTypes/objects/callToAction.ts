import { defineField, defineType } from "sanity";
import { validateHref } from "../../lib/validation";

export const callToAction = defineType({
  name: "callToAction",
  title: "Button",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Beschriftung",
      type: "string",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "href",
      title: "Ziel",
      description: "Interne Seite wie /rechner oder externe Adresse mit https://",
      type: "string",
      validation: (rule) => rule.required().custom(validateHref),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});
