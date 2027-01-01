import type { Metadata } from "next";
import { BudgetCalculator } from "@/components/budget-calculator/BudgetCalculator";
import { CalculatorGlossary } from "@/components/calculator/CalculatorGlossary";
import { CalculatorTabNav } from "@/components/calculator/CalculatorTabNav";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { CALCULATOR_INFO } from "@/config/calculator";
import { getSiteSettings } from "@/lib/site/data";

export const metadata: Metadata = {
  title: "Budgetrechner",
  description:
    "Teile dein monatliches Budget mit dem Budgetrechner nach der 50/30/20-Regel auf: Fixkosten, Wünsche und Ersparnisse auf einen Blick.",
  alternates: { canonical: CALCULATOR_INFO.budget.path },
};

export default async function BudgetCalculatorPage() {
  const { nonAdviceDisclaimer } = await getSiteSettings();

  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-8 py-10 lg:py-14`}>
      <Breadcrumbs
        items={[
          { label: "Orryana", href: "/" },
          { label: "Rechner", href: "/rechner" },
          { label: "Budgetrechner" },
        ]}
      />
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Rechner: <span className="text-brand-cyan">Budgetrechner</span>
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Die 50/30/20-Regel ist ein einfacher Startpunkt: 50 % deines Nettoeinkommens für Fixkosten, 30 % für Wünsche
          und 20 % zum Sparen und Investieren. Gib dein Budget ein und sieh sofort, wie viel in jeden Topf passt.
        </p>
      </header>
      <div className="flex flex-col gap-6">
        <CalculatorTabNav
          active="budget"
          hrefs={{
            compound: CALCULATOR_INFO.compound.path,
            savingsGoal: CALCULATOR_INFO.savingsGoal.path,
            budget: CALCULATOR_INFO.budget.path,
          }}
        />
        <BudgetCalculator />
      </div>
      <p className="mx-auto max-w-xl text-center text-xs leading-relaxed font-semibold text-ink">
        {nonAdviceDisclaimer}
      </p>
      <CalculatorGlossary kind="budget" />
    </div>
  );
}
