"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { BudgetCalculator } from "@/components/budget-calculator/BudgetCalculator";
import { CalculatorModeTabLabel, calculatorModeTabClass } from "@/components/calculator/CalculatorWorkspace";
import { EmbeddedInterestCalculator } from "@/components/calculator/EmbeddedInterestCalculator";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CALCULATOR_INFO } from "@/config/calculator";
import type { CalculatorKind } from "@/config/calculator";

const HOME_CALCULATOR_ORDER: readonly CalculatorKind[] = ["compound", "savingsGoal", "budget"];

interface HomeCalculatorPanelProps {
  headingId: string;
  headingPrefix: string;
  intro: ReactNode;
  notes: ReactNode;
  budgetNotes: ReactNode;
}

export function HomeCalculatorPanel({ headingId, headingPrefix, intro, notes, budgetNotes }: HomeCalculatorPanelProps) {
  const [calculator, setCalculator] = useState<CalculatorKind>("compound");

  const calculatorSwitch = (
    <div role="group" aria-label="Rechner wählen" className="flex justify-center">
      <div className="flex gap-1 rounded-full bg-surface-subtle p-1">
        {HOME_CALCULATOR_ORDER.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === calculator}
            onClick={() => setCalculator(option)}
            className={calculatorModeTabClass(option === calculator)}
          >
            <CalculatorModeTabLabel mode={option} />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <SectionHeading
        id={headingId}
        heading={{ prefix: headingPrefix, highlight: CALCULATOR_INFO[calculator].tabLabel, tone: "cyan" }}
      >
        {intro}
      </SectionHeading>
      {calculator === "budget" ? (
        <div className="flex flex-col gap-6 rounded-3xl bg-surface p-4 shadow-[0_24px_60px_-30px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:p-6 lg:p-8">
          {calculatorSwitch}
          <BudgetCalculator />
          <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
            <Link
              href={CALCULATOR_INFO.budget.path}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border-2 border-brand-cyan px-5 py-2 text-sm font-semibold text-brand-cyan transition-colors hover:bg-brand-cyan hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
            >
              Im Rechner öffnen
              <ArrowRightIcon className="size-4" />
            </Link>
            {budgetNotes}
          </div>
        </div>
      ) : (
        <EmbeddedInterestCalculator mode={calculator} modeSwitch={calculatorSwitch} notes={notes} />
      )}
    </>
  );
}
