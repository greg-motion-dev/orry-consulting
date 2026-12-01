import { BudgetCalculator } from "@/components/budget-calculator/BudgetCalculator";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { HeroSection } from "@/components/home/HeroSection";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { PLACEHOLDER_FAQS } from "@/content/faq-placeholder";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-16 py-12`}>
        <section aria-labelledby="budget-calculator-heading" className="flex flex-col gap-6">
          <h2 id="budget-calculator-heading" className="text-2xl font-bold">
            50/30/20-Rechner
          </h2>
          <BudgetCalculator />
        </section>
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
