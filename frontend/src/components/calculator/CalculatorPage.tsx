import { Suspense } from "react";
import { CalculatorGlossary } from "@/components/calculator/CalculatorGlossary";
import { CalculatorNotes } from "@/components/calculator/CalculatorNotes";
import { InterestCalculator, InterestCalculatorSkeleton } from "@/components/calculator/InterestCalculator";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { CALCULATOR_MODES } from "@/config/calculator";
import type { CalculatorMode } from "@/config/calculator";

interface CalculatorPageProps {
  mode: CalculatorMode;
  intro: string;
}

export function CalculatorPage({ mode, intro }: CalculatorPageProps) {
  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-8 py-10 lg:py-14`}>
      <Breadcrumbs
        items={[
          { label: "Orryana", href: "/" },
          { label: "Rechner", href: "/rechner" },
          { label: CALCULATOR_MODES[mode].title },
        ]}
      />
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Rechner: <span className="text-brand-cyan">{CALCULATOR_MODES[mode].title}</span>
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">{intro}</p>
      </header>
      <Suspense fallback={<InterestCalculatorSkeleton />}>
        <InterestCalculator mode={mode} notes={<CalculatorNotes />} />
      </Suspense>
      <CalculatorGlossary kind={mode} />
    </div>
  );
}
