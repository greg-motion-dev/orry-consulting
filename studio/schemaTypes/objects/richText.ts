import { defineArrayMember } from "sanity";
import { linkAnnotation } from "./linkAnnotation";

const BASIC_DECORATORS = [
  { title: "Fett", value: "strong" },
  { title: "Kursiv", value: "em" },
];

export const simpleTextBlock = defineArrayMember({
  type: "block",
  styles: [{ title: "Absatz", value: "normal" }],
  lists: [{ title: "Aufzählung", value: "bullet" }],
  marks: { decorators: BASIC_DECORATORS, annotations: [linkAnnotation] },
});

export const articleTextBlock = defineArrayMember({
  type: "block",
  styles: [
    { title: "Absatz", value: "normal" },
    { title: "Überschrift", value: "h2" },
    { title: "Zwischenüberschrift", value: "h3" },
  ],
  lists: [
    { title: "Aufzählung", value: "bullet" },
    { title: "Nummerierung", value: "number" },
  ],
  marks: { decorators: BASIC_DECORATORS, annotations: [linkAnnotation] },
});
