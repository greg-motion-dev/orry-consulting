import { Suspense } from "react";
import type { ReactNode } from "react";
import { InterestCalculator, InterestCalculatorSkeleton } from "@/components/calculator/InterestCalculator";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { CALCULATOR_MODES } from "@/config/calculator";
import type { CalculatorMode } from "@/config/calculator";

interface CalculatorPageProps {
  mode: CalculatorMode;
  heading: ReactNode;
  intro: string;
}

export function CalculatorPage({ mode, heading, intro }: CalculatorPageProps) {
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
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{heading}</h1>
        <p className="text-lg leading-relaxed text-ink-muted">{intro}</p>
      </header>
      <Suspense fallback={<InterestCalculatorSkeleton />}>
        <InterestCalculator mode={mode} />
      </Suspense>
    </div>
  );
}
