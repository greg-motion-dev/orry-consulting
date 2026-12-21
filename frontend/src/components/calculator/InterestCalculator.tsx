"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  CALCULATOR_MODE_ORDER,
  CalculatorModeTabLabel,
  CalculatorWorkspace,
  calculatorModeTabClass,
  createFieldChangeHandler,
} from "@/components/calculator/CalculatorWorkspace";
import { ScenarioPanel } from "@/components/calculator/ScenarioPanel";
import { ShareLinkButton } from "@/components/calculator/ShareLinkButton";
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
        modeSwitch={<CalculatorModeLinks activeMode={mode} values={values} />}
        formAction={<ShareLinkButton path={buildCalculatorHref(mode, values)} />}
        notes={notes}
        showTable
      />
      <ScenarioPanel mode={mode} values={values} onLoad={setValues} />
    </>
  );
}

interface CalculatorModeLinksProps {
  activeMode: CalculatorMode;
  values: CalculatorValues;
}

function CalculatorModeLinks({ activeMode, values }: CalculatorModeLinksProps) {
  return (
    <nav aria-label="Rechner wählen" className="flex justify-center">
      <ul className="flex gap-1 rounded-full bg-surface-subtle p-1">
        {CALCULATOR_MODE_ORDER.map((mode) => {
          const isActive = mode === activeMode;
          return (
            <li key={mode}>
              <Link
                href={buildModeSwitchHref(mode, values)}
                scroll={false}
                {...(isActive ? { "aria-current": "page" as const } : {})}
                className={calculatorModeTabClass(isActive)}
              >
                <CalculatorModeTabLabel mode={mode} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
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
