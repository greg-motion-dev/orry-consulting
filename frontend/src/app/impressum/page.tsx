import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { getLegalPage } from "@/lib/legal/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage("impressum");
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: "/impressum" },
  };
}

export default async function ImprintPage() {
  return <LegalPageLayout page={await getLegalPage("impressum")} />;
}
