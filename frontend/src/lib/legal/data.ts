import { LEGAL_PAGES } from "@/content/legal";
import { toLegalPageContent } from "@/lib/legal/mappers";
import type { LegalPage, LegalPageSlug } from "@/lib/legal/types";
import { sanityFetch } from "@/sanity/lib/client";
import { LEGAL_PAGE_QUERY } from "@/sanity/lib/queries";
import type { LEGAL_PAGE_QUERY_RESULT } from "@/sanity/types";

export async function getLegalPage(slug: LegalPageSlug): Promise<LegalPage> {
  const { page, legalEntity } = await sanityFetch<LEGAL_PAGE_QUERY_RESULT>({
    query: LEGAL_PAGE_QUERY,
    params: { id: slug },
    tags: ["legalPage", "siteSettings"],
  });
  return { ...(page ? toLegalPageContent(page) : LEGAL_PAGES[slug]), legalEntity: legalEntity ?? {} };
}
