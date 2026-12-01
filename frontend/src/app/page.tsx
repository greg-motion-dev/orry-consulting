import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { AboutSection } from "@/components/home/AboutSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeCalculatorSection } from "@/components/home/HomeCalculatorSection";
import { RatgeberSection } from "@/components/home/RatgeberSection";
import { TikTokSection } from "@/components/home/TikTokSection";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { PLACEHOLDER_FAQS } from "@/content/faq-placeholder";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RatgeberSection />
      <HomeCalculatorSection />
      <AboutSection />
      <TikTokSection />
      <div className={`${PAGE_CONTAINER_CLASS} py-12`}>
        <section aria-labelledby="faq-heading" className="flex flex-col gap-6">
          <h2 id="faq-heading" className="text-2xl font-bold">
            FAQ
          </h2>
          <FaqAccordion items={PLACEHOLDER_FAQS} />
        </section>
      </div>
    </>
  );
}
