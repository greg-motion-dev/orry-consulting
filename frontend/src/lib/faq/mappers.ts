import type { Faq } from "@/lib/faq/types";
import { toTextBlock } from "@/lib/portable-text";
import type { FAQS_BY_CONTEXT_QUERY_RESULT } from "@/sanity/types";

type FaqRow = FAQS_BY_CONTEXT_QUERY_RESULT[number];

export function toFaq(row: FaqRow): Faq {
  return {
    id: row.id,
    question: row.question,
    answer: row.answer.map(toTextBlock),
    ...(row.cta ? { cta: { label: row.cta.label, href: row.cta.href } } : {}),
  };
}
