import { FaqAccordion } from "@/components/faq/FaqAccordion";
import type { FaqEntry } from "@/components/faq/FaqAccordion";
import { FaqAnswerText } from "@/components/faq/FaqAnswerText";
import type { Faq } from "@/lib/faq/types";

interface FaqListProps {
  faqs: readonly Faq[];
}

function toFaqEntry({ id, question, answer, cta }: Faq): FaqEntry {
  return { id, question, answer: <FaqAnswerText value={answer} />, ...(cta ? { cta } : {}) };
}

export function FaqList({ faqs }: FaqListProps) {
  const [firstFaq] = faqs;
  if (!firstFaq) {
    return null;
  }
  return <FaqAccordion items={faqs.map(toFaqEntry)} defaultOpenId={firstFaq.id} />;
}
