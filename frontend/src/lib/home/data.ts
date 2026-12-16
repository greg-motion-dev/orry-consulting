import { toHomePageContent } from "@/lib/home/mappers";
import type { HomePageContent } from "@/lib/home/mappers";
import { sanityFetch } from "@/sanity/lib/client";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";
import type { HOME_PAGE_QUERY_RESULT } from "@/sanity/types";

export async function getHomePageContent(): Promise<HomePageContent> {
  const row = await sanityFetch<HOME_PAGE_QUERY_RESULT>({
    query: HOME_PAGE_QUERY,
    tags: ["homePage", "siteSettings"],
  });
  return toHomePageContent(row);
}
