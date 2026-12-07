import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/ComingSoonPage";
import { StarterGuideBanner } from "@/components/wissen/StarterGuideBanner";
import { STARTER_GUIDE_PAGE_CONTENT } from "@/content/coming-soon";
import { getStarterGuideContent } from "@/lib/wissen/data";

export const metadata: Metadata = {
  title: "Starter Guide",
  description: "Der kostenlose Starter Guide von Orryana für deinen Einstieg in die Geldanlage – bald verfügbar.",
  alternates: { canonical: "/starter-guide" },
};

export default async function StarterGuidePage() {
  const starterGuide = await getStarterGuideContent();

  return (
    <ComingSoonPage content={STARTER_GUIDE_PAGE_CONTENT}>
      <StarterGuideBanner content={starterGuide} />
    </ComingSoonPage>
  );
}
