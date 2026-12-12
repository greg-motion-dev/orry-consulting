import { createClient } from "@sanity/client";
import type { QueryParams } from "@sanity/client";
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from "@/sanity/env";
import type { ContentTag } from "@/sanity/lib/tags";

const FALLBACK_REVALIDATE_SECONDS = 3600;

const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: false,
  perspective: "published",
});

interface SanityFetchOptions {
  query: string;
  params?: QueryParams;
  tags: readonly ContentTag[];
}

export async function sanityFetch<Result>({ query, params = {}, tags }: SanityFetchOptions): Promise<Result> {
  return sanityClient.fetch<Result>(query, params, {
    cache: "force-cache",
    next: { revalidate: FALLBACK_REVALIDATE_SECONDS, tags: [...tags] },
  });
}
