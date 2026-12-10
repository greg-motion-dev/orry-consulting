import { defineArrayMember, defineField } from "sanity";
import { LinkIcon } from "@sanity/icons/Link";
import { validateHref } from "../../lib/validation";

export const linkAnnotation = defineArrayMember({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "href",
      title: "Ziel",
      description: "Interne Seite wie /wissen oder externe Adresse mit https://",
      type: "string",
      validation: (rule) => rule.required().custom(validateHref),
    }),
  ],
});
