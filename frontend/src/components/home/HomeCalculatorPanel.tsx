"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { EmbeddedInterestCalculator } from "@/components/calculator/EmbeddedInterestCalculator";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CALCULATOR_MODES } from "@/config/calculator";
import type { CalculatorMode } from "@/config/calculator";

interface HomeCalculatorPanelProps {
  headingId: string;
  headingPrefix: string;
  intro: ReactNode;
  notes: ReactNode;
}

export function HomeCalculatorPanel({ headingId, headingPrefix, intro, notes }: HomeCalculatorPanelProps) {
  const [mode, setMode] = useState<CalculatorMode>("compound");

  return (
    <>
      <SectionHeading
        id={headingId}
        heading={{ prefix: headingPrefix, highlight: CALCULATOR_MODES[mode].tabLabel, tone: "cyan" }}
      >
        {intro}
      </SectionHeading>
      <EmbeddedInterestCalculator mode={mode} onModeChange={setMode} notes={notes} />
    </>
  );
}
