"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { CalculatorWorkspace, createFieldChangeHandler } from "@/components/calculator/CalculatorWorkspace";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { CALCULATOR_DEFAULTS } from "@/config/calculator";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import { buildCalculatorHref } from "@/lib/calculator/values";

interface EmbeddedInterestCalculatorProps {
  mode: CalculatorMode;
  modeSwitch: ReactNode;
  notes: ReactNode;
}

export function EmbeddedInterestCalculator({ mode, modeSwitch, notes }: EmbeddedInterestCalculatorProps) {
  const [values, setValues] = useState<CalculatorValues>(CALCULATOR_DEFAULTS);
  const handleFieldChange = createFieldChangeHandler(setValues);

  return (
    <CalculatorWorkspace
      mode={mode}
      values={values}
      onFieldChange={handleFieldChange}
      modeSwitch={modeSwitch}
      formAction={
        <Link
          href={buildCalculatorHref(mode, values)}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border-2 border-brand-cyan px-5 py-2 text-sm font-semibold text-brand-cyan transition-colors hover:bg-brand-cyan hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
        >
          Im Rechner öffnen
          <ArrowRightIcon className="size-4" />
        </Link>
      }
      notes={notes}
      showTable={false}
    />
  );
}
