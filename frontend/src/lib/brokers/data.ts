import { DEFAULT_BROKER_COMPARISON_CONTENT } from "@/content/broker-comparison";
import { toBroker, toBrokerComparisonContent } from "@/lib/brokers/mappers";
import type { BrokerComparison } from "@/lib/brokers/types";
import { sanityFetch } from "@/sanity/lib/client";
import { BROKER_COMPARISON_PAGE_QUERY, BROKERS_QUERY } from "@/sanity/lib/queries";
import type { BROKER_COMPARISON_PAGE_QUERY_RESULT, BROKERS_QUERY_RESULT } from "@/sanity/types";

export async function getBrokerComparison(): Promise<BrokerComparison> {
  const [brokerRows, pageRow] = await Promise.all([
    sanityFetch<BROKERS_QUERY_RESULT>({ query: BROKERS_QUERY, tags: ["broker"] }),
    sanityFetch<BROKER_COMPARISON_PAGE_QUERY_RESULT>({
      query: BROKER_COMPARISON_PAGE_QUERY,
      tags: ["brokerComparisonPage"],
    }),
  ]);
  const content = pageRow ? toBrokerComparisonContent(pageRow) : DEFAULT_BROKER_COMPARISON_CONTENT;
  const publishable = {
    ratings: content.ratingCriteria.status === "verified",
    fees: content.lastUpdated.status === "verified",
  };
  return { content, brokers: brokerRows.map((row) => toBroker(row, publishable)) };
}
