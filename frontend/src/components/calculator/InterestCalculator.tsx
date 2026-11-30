"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import * as m from "motion/react-m";
import { useState } from "react";
import { GrowthTable } from "@/components/calculator/GrowthTable";
import { LazyGrowthChart } from "@/components/calculator/LazyGrowthChart";
import { NumberSliderField } from "@/components/calculator/NumberSliderField";
import { ShareLinkButton } from "@/components/calculator/ShareLinkButton";
import {
  CALCULATOR_ASSUMPTIONS,
  CALCULATOR_DISCLAIMER,
  CALCULATOR_MODES,
  MODE_FIELDS,
} from "@/config/calculator";
import type { CalculatorField, CalculatorMode, CalculatorValues } from "@/config/calculator";
import { calculateCompoundInterest, calculateSavingsPlan } from "@/lib/calculations";
import type { CompoundCalculationResult, SavingsPlanCalculationResult } from "@/lib/calculations";
import {
  buildCalculatorHref,
  buildModeSwitchHref,
  readValuesFromSearchParams,
} from "@/lib/calculator/values";
import { formatEuro, formatPercent } from "@/lib/format";

interface InterestCalculatorProps {
  mode: CalculatorMode;
}

interface ResultMetric {
  id: string;
  label: string;
  value: string;
  tone: "primary" | "default" | "gain" | "muted";
}

const METRIC_TONE_CLASS: Record<ResultMetric["tone"], string> = {
  primary: "text-brand-cyan",
  default: "text-ink",
  gain: "text-brand-cyan-dark",
  muted: "text-ink-muted",
};

function formatYearsDuration(years: number): string {
  return years === 1 ? "1 Jahr" : `${years} Jahre`;
}

function formatYearsDative(years: number): string {
  return years === 1 ? "1 Jahr" : `${years} Jahren`;
}

function buildCompoundMetrics(result: CompoundCalculationResult): ResultMetric[] {
  return [
    { id: "final", label: "Endkapital", value: formatEuro(result.finalBalance), tone: "primary" },
    { id: "deposits", label: "Eingezahlt", value: formatEuro(result.totalDeposits), tone: "default" },
    { id: "interest", label: "Zinserträge", value: `+ ${formatEuro(result.totalInterest)}`, tone: "gain" },
    { id: "real", label: "Kaufkraft heute", value: formatEuro(result.realFinalBalance), tone: "muted" },
  ];
}

function buildSavingsMetrics(result: SavingsPlanCalculationResult): ResultMetric[] {
  return [
    {
      id: "rate",
      label: "Benötigte Sparrate / Monat",
      value: formatEuro(result.requiredMonthlyContribution),
      tone: "primary",
    },
    { id: "deposits", label: "Eingezahlt", value: formatEuro(result.totalDeposits), tone: "default" },
    { id: "interest", label: "Zinserträge", value: `+ ${formatEuro(result.totalInterest)}`, tone: "gain" },
    { id: "real", label: "Kaufkraft heute", value: formatEuro(result.realFinalBalance), tone: "muted" },
  ];
}

function buildCompoundSummary(values: CalculatorValues, result: CompoundCalculationResult): string {
  const dynamicPart =
    values.annualContributionIncrease > 0
      ? ` und deine Sparrate jedes Jahr um ${formatPercent(values.annualContributionIncrease)} erhöhst`
      : "";
  return `Wenn du mit ${formatEuro(values.startCapital)} Startkapital beginnst, ${formatYearsDuration(values.years)} lang monatlich ${formatEuro(values.monthlyContribution)} sparst${dynamicPart}, hast du bei ${formatPercent(values.annualInterestRate)} Rendite pro Jahr am Ende ${formatEuro(result.finalBalance)}. Davon hast du ${formatEuro(result.totalDeposits)} selbst eingezahlt, ${formatEuro(result.totalInterest)} sind Zinserträge. Bei ${formatPercent(values.annualInflationRate)} Inflation entspricht das einer heutigen Kaufkraft von ${formatEuro(result.realFinalBalance)}.`;
}

function buildSavingsSummary(values: CalculatorValues, result: SavingsPlanCalculationResult): string {
  if (result.isReachedByStartCapital) {
    return `Dein Startkapital reicht bereits: Bei ${formatPercent(values.annualInterestRate)} Rendite pro Jahr wächst es in ${formatYearsDative(values.years)} auf ${formatEuro(result.finalBalance)} – das erreicht dein Ziel von ${formatEuro(values.targetAmount)} ohne zusätzliche Sparrate.`;
  }
  const dynamicPart =
    values.annualContributionIncrease > 0
      ? ` Weil deine Rate jedes Jahr um ${formatPercent(values.annualContributionIncrease)} steigt, sparst du im letzten Jahr ${formatEuro(result.finalMonthlyContribution)} pro Monat.`
      : "";
  return `Um in ${formatYearsDative(values.years)} ${formatEuro(values.targetAmount)} zu erreichen, brauchst du bei ${formatPercent(values.annualInterestRate)} Rendite pro Jahr und ${formatEuro(values.startCapital)} Startkapital eine monatliche Sparrate von ${formatEuro(result.requiredMonthlyContribution)}.${dynamicPart} Bei ${formatPercent(values.annualInflationRate)} Inflation entspricht dein Ziel einer heutigen Kaufkraft von ${formatEuro(result.realFinalBalance)}.`;
}

function runCalculation(mode: CalculatorMode, values: CalculatorValues) {
  if (mode === "compound") {
    const result = calculateCompoundInterest(values);
    return { result, metrics: buildCompoundMetrics(result), summary: buildCompoundSummary(values, result) };
  }
  const result = calculateSavingsPlan(values);
  return { result, metrics: buildSavingsMetrics(result), summary: buildSavingsSummary(values, result) };
}

export function InterestCalculator({ mode }: InterestCalculatorProps) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const [values, setValues] = useState<CalculatorValues>(() => readValuesFromSearchParams(searchParams));
  const [appliedSearchKey, setAppliedSearchKey] = useState(searchKey);

  if (searchKey !== appliedSearchKey) {
    setAppliedSearchKey(searchKey);
    setValues(readValuesFromSearchParams(searchParams));
  }

  const { result, metrics, summary } = runCalculation(mode, values);

  function handleFieldChange(field: CalculatorField, value: number) {
    setValues((current) => (current[field] === value ? current : { ...current, [field]: value }));
  }

  return (
    <div className="rounded-3xl bg-surface p-4 shadow-[0_24px_60px_-30px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:p-6 lg:p-8">
      <CalculatorModeTabs activeMode={mode} values={values} />

      <m.div
        key={mode}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-8"
      >
        <form
          aria-label={`Eingaben ${CALCULATOR_MODES[mode].title}`}
          onSubmit={(event) => event.preventDefault()}
          className="flex flex-col gap-7 rounded-2xl bg-canvas p-5 sm:p-6"
        >
          {MODE_FIELDS[mode].map((field) => (
            <NumberSliderField key={field} field={field} value={values[field]} onChange={handleFieldChange} />
          ))}
          <ShareLinkButton path={buildCalculatorHref(mode, values)} />
        </form>

        <div className="flex min-w-0 flex-col gap-5">
          <dl aria-live="polite" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.id} className="flex flex-col justify-between gap-2 rounded-2xl border border-surface-subtle p-4">
                <dt className="text-xs font-medium text-ink-muted">{metric.label}</dt>
                <dd className={`text-lg font-bold tracking-tight tabular-nums sm:text-xl ${METRIC_TONE_CLASS[metric.tone]}`}>
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="rounded-2xl border border-surface-subtle p-4 text-sm leading-relaxed text-ink-muted">
            {summary}
          </p>

          <div className="rounded-2xl border border-surface-subtle p-4 sm:p-5">
            <LazyGrowthChart data={result.yearlyData} showRealBalance={values.annualInflationRate > 0} summary={summary} />
          </div>

          <GrowthTable data={result.yearlyData} showContribution={values.annualContributionIncrease > 0 || mode === "savingsGoal"} />

          <div className="flex flex-col gap-1 text-xs leading-relaxed text-ink-muted">
            <p className="font-semibold text-ink">{CALCULATOR_DISCLAIMER}</p>
            <p>{CALCULATOR_ASSUMPTIONS}</p>
          </div>
        </div>
      </m.div>
    </div>
  );
}

interface CalculatorModeTabsProps {
  activeMode: CalculatorMode;
  values: CalculatorValues;
}

const MODE_ORDER: readonly CalculatorMode[] = ["compound", "savingsGoal"];

function CalculatorModeTabs({ activeMode, values }: CalculatorModeTabsProps) {
  return (
    <nav aria-label="Rechner wählen" className="flex justify-center">
      <ul className="flex gap-1 rounded-full bg-surface-subtle p-1">
        {MODE_ORDER.map((mode) => {
          const isActive = mode === activeMode;
          return (
            <li key={mode}>
              <Link
                href={buildModeSwitchHref(mode, values)}
                scroll={false}
                {...(isActive ? { "aria-current": "page" as const } : {})}
                className={`inline-flex min-h-10 items-center rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                  isActive ? "bg-brand-cyan text-white shadow-sm" : "text-ink-muted hover:bg-surface hover:text-brand-cyan"
                }`}
              >
                {CALCULATOR_MODES[mode].tabLabel}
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
    <div aria-hidden="true" className="h-[52rem] animate-pulse rounded-3xl bg-surface shadow-sm ring-1 ring-ink/5 lg:h-[46rem]" />
  );
}
