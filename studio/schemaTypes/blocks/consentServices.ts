import { defineField, defineType } from "sanity";
import { LockIcon } from "@sanity/icons/Lock";

export const consentServices = defineType({
  name: "consentServices",
  title: "Liste der Cookie-Dienste",
  type: "object",
  icon: LockIcon,
  description: "Zeigt automatisch alle Dienste aus dem Cookie-Banner und einen Button zu den Cookie-Einstellungen.",
  fields: [
    defineField({
      name: "buttonLabel",
      title: "Button-Beschriftung",
      type: "string",
      initialValue: "Cookie-Einstellungen öffnen",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Liste der Cookie-Dienste" }),
  },
});
