import { defineArrayMember, defineField, defineType } from "sanity";
import { ThListIcon } from "@sanity/icons/ThList";

export const LEGAL_DETAIL_OPTIONS = [
  { title: "Name", value: "name" },
  { title: "Anschrift", value: "address" },
  { title: "E-Mail", value: "email" },
  { title: "Telefon", value: "phone" },
  { title: "USt-IdNr.", value: "vatId" },
  { title: "Hosting-Anbieter", value: "hostingProvider" },
  { title: "Serverstandort", value: "serverLocation" },
  { title: "Speicherdauer der Logfiles", value: "logRetention" },
  { title: "Speicherdauer in Google Analytics", value: "analyticsRetention" },
] as const;

export const legalDetails = defineType({
  name: "legalDetails",
  title: "Angaben aus den Einstellungen",
  type: "object",
  icon: ThListIcon,
  description: "Zeigt die gewählten Angaben aus „Einstellungen → Rechtliche Angaben“. Leere Angaben erscheinen als „Angabe folgt“.",
  fields: [
    defineField({
      name: "details",
      title: "Angaben",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: [...LEGAL_DETAIL_OPTIONS] },
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: { details: "details" },
    prepare: ({ details }: { details?: string[] }) => ({
      title: (details ?? [])
        .map((value) => LEGAL_DETAIL_OPTIONS.find((option) => option.value === value)?.title ?? value)
        .join(", "),
      subtitle: "Angaben aus den Einstellungen",
    }),
  },
});
