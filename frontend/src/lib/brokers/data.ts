import type { FaqEntry } from "@/components/faq/FaqAccordion";
import { BROKERS, BROKER_COMPARISON_CONTENT, BROKER_FAQ_ITEMS } from "@/content/broker-comparison";
import type { Broker, BrokerComparisonContent } from "@/lib/brokers/types";

export async function getBrokers(): Promise<readonly Broker[]> {
  return [...BROKERS].sort((first, second) => first.sortOrder - second.sortOrder);
}

export async function getBrokerComparisonContent(): Promise<BrokerComparisonContent> {
  return BROKER_COMPARISON_CONTENT;
}

export async function getBrokerFaqItems(): Promise<readonly FaqEntry[]> {
  return BROKER_FAQ_ITEMS;
}
