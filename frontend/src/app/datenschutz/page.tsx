import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { getLegalPage } from "@/lib/legal/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage("datenschutz");
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: "/datenschutz" },
  };
}

export default async function PrivacyPage() {
  return <LegalPageLayout page={await getLegalPage("datenschutz")} />;
}
