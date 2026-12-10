import { defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons/Tag";
import { slugifyGerman } from "../../lib/slugify";

export const category = defineType({
  name: "category",
  title: "Kategorie",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required().max(30) }),
    defineField({
      name: "slug",
      title: "URL",
      description: "Wird zu orryana.com/wissen/kategorie/…",
      type: "slug",
      options: { source: "title", slugify: slugifyGerman },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Beschreibung", type: "text", rows: 2 }),
    defineField({
      name: "sortOrder",
      title: "Reihenfolge",
      description: "Kleinere Zahlen erscheinen in den Filtern weiter vorne.",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [{ title: "Reihenfolge", name: "sortOrderAsc", by: [{ field: "sortOrder", direction: "asc" }] }],
  preview: {
    select: { title: "title", subtitle: "slug.current" },
  },
});
