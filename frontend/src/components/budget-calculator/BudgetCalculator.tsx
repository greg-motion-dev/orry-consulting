"use client";

import { useId, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useTermInfo } from "@/components/calculator/useTermInfo";
import type { GlossaryTermId } from "@/config/calculator-glossary";
import { calculateBudgetSplit } from "@/lib/calculations";
import type { BudgetSplit } from "@/lib/calculations";
import { formatEuro } from "@/lib/format";

interface BudgetCategory {
  key: keyof BudgetSplit;
  termId: GlossaryTermId;
  label: string;
  share: string;
}

const BUDGET_CATEGORIES: readonly BudgetCategory[] = [
  { key: "needs", termId: "budgetNeeds", label: "Fixkosten", share: "50 %" },
  { key: "wants", termId: "budgetWants", label: "Wünsche", share: "30 %" },
  { key: "savings", termId: "budgetSavings", label: "Ersparnisse", share: "20 %" },
];

function BudgetCategoryRow({ category, amount }: { category: BudgetCategory; amount: number }) {
  const termInfo = useTermInfo(category.termId, "pt-2");

  return (
    <div className="rounded-xl bg-surface-subtle px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        <dt className="flex items-center gap-1">
          {category.label}
          <span className="ml-1 text-sm text-ink-muted">{category.share}</span>
          {termInfo.button}
        </dt>
        <dd className="font-semibold tabular-nums">{formatEuro(amount)}</dd>
      </div>
      <dd>{termInfo.definition}</dd>
    </div>
  );
}

const BLOCKED_KEYS = new Set(["-", "Minus", "e", "E", "+"]);

export function BudgetCalculator() {
  const inputId = useId();
  const [budgetInput, setBudgetInput] = useState("");
  const split = calculateBudgetSplit(Number(budgetInput));

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setBudgetInput(event.target.value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (BLOCKED_KEYS.has(event.key)) {
      event.preventDefault();
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-surface p-6 shadow-sm">
      <label htmlFor={inputId} className="block text-ink">
        Schreibe hier dein monatliches Budget auf und erhalte eine Aufteilung nach der
        50/30/20-Regel:
      </label>
      <input
        id={inputId}
        type="number"
        inputMode="decimal"
        min={0}
        placeholder="Dein monatliches Budget in €"
        value={budgetInput}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="mt-5 w-full rounded-full border border-surface-subtle bg-canvas px-4 py-2 text-center tabular-nums focus-visible:outline-2 focus-visible:outline-brand-cyan"
      />
      <dl aria-live="polite" className="mt-6 grid gap-3">
        {BUDGET_CATEGORIES.map((category) => (
          <BudgetCategoryRow key={category.key} category={category} amount={split[category.key]} />
        ))}
      </dl>
    </div>
  );
}
