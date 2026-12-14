import type { PortableTextBlock } from "@portabletext/react";
import type { FaqCallToAction } from "@/components/faq/FaqAccordion";

export type FaqContext = "home" | "depot";

export interface Faq {
  id: string;
  question: string;
  answer: readonly PortableTextBlock[];
  cta?: FaqCallToAction;
}
