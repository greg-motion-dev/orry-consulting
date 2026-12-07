import { LEGAL_PAGES } from "@/content/legal";
import type { LegalPage, LegalPageSlug } from "@/lib/legal/types";

export async function getLegalPage(slug: LegalPageSlug): Promise<LegalPage> {
  return LEGAL_PAGES[slug];
}
