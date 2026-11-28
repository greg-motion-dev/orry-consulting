import { BudgetCalculator } from "@/components/budget-calculator/BudgetCalculator";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { PLACEHOLDER_FAQS } from "@/content/faq-placeholder";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-4 py-12 sm:px-6">
      <section>
        <h1 className="text-4xl font-bold">Hero Section</h1>
      </section>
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
    </main>
  );
}
