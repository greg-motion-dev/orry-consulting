import { toFaq } from "@/lib/faq/mappers";
import type { Faq, FaqContext } from "@/lib/faq/types";
import { sanityFetch } from "@/sanity/lib/client";
import { FAQS_BY_CONTEXT_QUERY } from "@/sanity/lib/queries";
import type { FAQS_BY_CONTEXT_QUERY_RESULT } from "@/sanity/types";

export async function getFaqsByContext(context: FaqContext): Promise<readonly Faq[]> {
  const rows = await sanityFetch<FAQS_BY_CONTEXT_QUERY_RESULT>({
    query: FAQS_BY_CONTEXT_QUERY,
    params: { context },
    tags: ["faqItem"],
  });
  return rows.map(toFaq);
}
