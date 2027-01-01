"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { CalculatorTabNav } from "@/components/calculator/CalculatorTabNav";
import { CalculatorWorkspace, createFieldChangeHandler } from "@/components/calculator/CalculatorWorkspace";
import { ScenarioPanel } from "@/components/calculator/ScenarioPanel";
import { ShareLinkButton } from "@/components/calculator/ShareLinkButton";
import { CALCULATOR_INFO } from "@/config/calculator";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import {
  buildCalculatorHref,
  buildModeSwitchHref,
  readValuesFromSearchParams,
} from "@/lib/calculator/values";

interface InterestCalculatorProps {
  mode: CalculatorMode;
  notes: ReactNode;
}

export function InterestCalculator({ mode, notes }: InterestCalculatorProps) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [values, setValues] = useState<CalculatorValues>(() => readValuesFromSearchParams(searchParams));
  const [appliedSearchKey, setAppliedSearchKey] = useState(searchKey);
  const handleFieldChange = createFieldChangeHandler(setValues);

  if (searchKey !== appliedSearchKey) {
    setAppliedSearchKey(searchKey);
    setValues(readValuesFromSearchParams(searchParams));
  }

  return (
    <>
      <CalculatorWorkspace
        mode={mode}
        values={values}
        onFieldChange={handleFieldChange}
        modeSwitch={
          <CalculatorTabNav
            active={mode}
            hrefs={{
              compound: buildModeSwitchHref("compound", values),
              savingsGoal: buildModeSwitchHref("savingsGoal", values),
              budget: CALCULATOR_INFO.budget.path,
            }}
          />
        }
        formAction={<ShareLinkButton path={buildCalculatorHref(mode, values)} />}
        notes={notes}
        showTable
      />
      <ScenarioPanel mode={mode} values={values} onLoad={setValues} />
    </>
  );
}

export function InterestCalculatorSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-[52rem] animate-pulse rounded-3xl bg-surface shadow-sm ring-1 ring-ink/5 lg:h-[46rem]"
    />
  );
}
