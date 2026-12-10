import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentsIcon } from "@sanity/icons/Documents";
import { slugifyGerman } from "../../lib/slugify";
import { simpleTextBlock } from "../objects/richText";

export const legalPage = defineType({
  name: "legalPage",
  title: "Rechtliche Seite",
  type: "document",
  icon: DocumentsIcon,
  fields: [
    defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "subtitle",
      title: "Untertitel",
      description: "Zum Beispiel „Angaben gemäß § 5 DDG“",
      type: "string",
    }),
    defineField({
      name: "metaDescription",
      title: "Beschreibung bei Google",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "lastUpdated",
      title: "Stand",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isDraft",
      title: "Als Entwurf kennzeichnen",
      description: "Zeigt einen Entwurf-Hinweis auf der Seite. Erst ausschalten, wenn der Text rechtlich geprüft ist.",
      type: "boolean",
      initialValue: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hasNumberedSections",
      title: "Abschnitte nummerieren",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "sections",
      title: "Abschnitte",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "legalSection",
          fields: [
            defineField({ name: "title", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "anchor",
              title: "Sprungmarke",
              description: "Für Links direkt zu diesem Abschnitt, zum Beispiel /datenschutz#cookies",
              type: "slug",
              options: { source: (_document, context) => {
                const parent: unknown = context.parent;
                const title: unknown = typeof parent === "object" && parent !== null ? Reflect.get(parent, "title") : "";
                return typeof title === "string" ? title : "";
              }, slugify: slugifyGerman },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "body",
              title: "Text",
              type: "array",
              of: [
                simpleTextBlock,
                defineArrayMember({ type: "legalDetails" }),
                defineArrayMember({ type: "consentServices" }),
              ],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: { title: "title" },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: "title", isDraft: "isDraft" },
    prepare: ({ title, isDraft }: { title?: string; isDraft?: boolean }) => ({
      title: title ?? "Rechtliche Seite",
      subtitle: isDraft ? "Entwurf" : "Geprüft",
    }),
  },
});
