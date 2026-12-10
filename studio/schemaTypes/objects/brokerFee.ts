import { defineField, defineType } from "sanity";

export const brokerFee = defineType({
  name: "brokerFee",
  title: "Gebühr",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({
      name: "fixed",
      title: "Fester Betrag (€)",
      type: "number",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "percent",
      title: "Prozentual (%)",
      description: "Nur ausfüllen, wenn ein Anteil vom Ordervolumen anfällt.",
      type: "number",
      validation: (rule) => rule.min(0).max(100),
    }),
    defineField({ name: "min", title: "Mindestens (€)", type: "number", validation: (rule) => rule.min(0) }),
    defineField({ name: "max", title: "Höchstens (€)", type: "number", validation: (rule) => rule.min(0) }),
  ],
});
