import { defineField, defineType } from "sanity";
import { CALCULATOR_FIELD_DEFINITIONS, CALCULATOR_MODE_OPTIONS } from "../../lib/calculator";
import type { CalculatorFieldDefinition } from "../../lib/calculator";
import { readParentString } from "../../lib/validation";

function calculatorValueField(definition: CalculatorFieldDefinition) {
  return defineField({
    name: definition.name,
    title: `${definition.title} (${definition.unit})`,
    description: "Leer lassen, um den Standardwert des Rechners zu verwenden.",
    type: "number",
    hidden: ({ parent }) => {
      const mode = readParentString(parent, "mode");
      return !definition.modes.some((allowedMode) => allowedMode === mode);
    },
    validation: (rule) => rule.min(definition.min).max(definition.max),
  });
}

export const calculatorPreset = defineType({
  name: "calculatorPreset",
  title: "Rechner-Voreinstellung",
  type: "object",
  fields: [
    defineField({
      name: "mode",
      title: "Rechner",
      type: "string",
      options: { list: [...CALCULATOR_MODE_OPTIONS], layout: "radio", direction: "horizontal" },
      initialValue: "compound",
      validation: (rule) => rule.required(),
    }),
    ...CALCULATOR_FIELD_DEFINITIONS.map(calculatorValueField),
  ],
});
