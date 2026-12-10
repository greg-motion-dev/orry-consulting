import { defineField, defineType } from "sanity";

export const accessibleImage = defineType({
  name: "accessibleImage",
  title: "Bild",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alternativtext",
      description: "Beschreibe kurz, was auf dem Bild zu sehen ist. Wichtig für Barrierefreiheit und Google.",
      type: "string",
      validation: (rule) =>
        rule.custom((value, context) => {
          const hasAsset = typeof context.parent === "object" && context.parent !== null && "asset" in context.parent;
          return !hasAsset || (value && value.trim().length > 0) ? true : "Bitte gib einen Alternativtext an.";
        }),
    }),
    defineField({
      name: "credit",
      title: "Bildnachweis",
      description: "Zum Beispiel „Unsplash / Name“. Nur nötig, wenn die Lizenz es verlangt.",
      type: "string",
    }),
  ],
});
