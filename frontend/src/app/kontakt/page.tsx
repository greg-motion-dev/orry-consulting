import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/ComingSoonPage";
import { CONTACT_PAGE_CONTENT } from "@/content/coming-soon";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "So erreichst du Orryana – die Kontaktseite ist bald verfügbar.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return <ComingSoonPage content={CONTACT_PAGE_CONTENT} />;
}
