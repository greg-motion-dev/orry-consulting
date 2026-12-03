import type { Metadata } from "next";
import { WissenIndex } from "@/components/wissen/WissenIndex";
import { getArticleSummaries, getCategories, getWissenPageContent } from "@/lib/wissen/data";

export const metadata: Metadata = {
  title: "Ratgeber: Finanzthemen",
  description: "Aktuelle Finanzthemen, praktische Alltagshacks und verständlich erklärtes Wissen rund um ETFs, Aktien, Sparen und Broker.",
  alternates: { canonical: "/wissen" },
};

export default async function WissenPage() {
  const [content, categories, articles] = await Promise.all([
    getWissenPageContent(),
    getCategories(),
    getArticleSummaries(),
  ]);

  return <WissenIndex content={content} categories={categories} articles={articles} activeCategory={null} />;
}
