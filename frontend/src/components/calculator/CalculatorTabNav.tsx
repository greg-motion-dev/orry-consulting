"use client";

import Link from "next/link";
import { CalculatorModeTabLabel, calculatorModeTabClass } from "@/components/calculator/CalculatorWorkspace";
import type { CalculatorKind } from "@/config/calculator";

const CALCULATOR_TAB_ORDER: readonly CalculatorKind[] = ["compound", "savingsGoal", "budget"];

interface CalculatorTabNavProps {
  active: CalculatorKind;
  hrefs: Record<CalculatorKind, string>;
}

export function CalculatorTabNav({ active, hrefs }: CalculatorTabNavProps) {
  return (
    <nav aria-label="Rechner wählen" className="flex justify-center">
      <ul className="flex gap-1 rounded-full bg-surface-subtle p-1">
        {CALCULATOR_TAB_ORDER.map((kind) => {
          const isActive = kind === active;
          return (
            <li key={kind}>
              <Link
                href={hrefs[kind]}
                scroll={kind === "budget" || active === "budget"}
                {...(isActive ? { "aria-current": "page" as const } : {})}
                className={calculatorModeTabClass(isActive)}
              >
                <CalculatorModeTabLabel mode={kind} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
