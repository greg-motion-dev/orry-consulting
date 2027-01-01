"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { GrowthTable } from "@/components/calculator/GrowthTable";
import { LazyGrowthChart } from "@/components/calculator/LazyGrowthChart";
import { NumberSliderField } from "@/components/calculator/NumberSliderField";
import { CALCULATOR_ICONS } from "@/components/calculator/calculator-icons";
import { useTermInfo } from "@/components/calculator/useTermInfo";
import { CALCULATOR_INFO, CALCULATOR_MODES, MODE_FIELDS } from "@/config/calculator";
import type { CalculatorField, CalculatorKind, CalculatorMode, CalculatorValues } from "@/config/calculator";
import type { GlossaryTermId } from "@/config/calculator-glossary";
import { calculateCompoundInterest, calculateSavingsPlan } from "@/lib/calculations";
import type { CompoundCalculationResult, SavingsPlanCalculationResult } from "@/lib/calculations";
import { formatEuro, formatPercent } from "@/lib/format";

interface ResultMetric {
  termId: GlossaryTermId;
  label: string;
  value: string;
  tone: "primary" | "default" | "gain" | "muted";
  hint?: string;
}

const REAL_BALANCE_HINT = "Nach Inflation, in heutigen Euro";

const METRIC_TONE_CLASS: Record<ResultMetric["tone"], string> = {
  primary: "text-brand-cyan",
  default: "text-ink",
  gain: "text-brand-cyan-dark",
  muted: "text-ink-muted",
};

export function calculatorModeTabClass(isActive: boolean): string {
  return `inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold sm:gap-2 sm:px-5 sm:text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
    isActive ? "bg-brand-cyan text-white shadow-sm" : "text-ink-muted hover:bg-surface hover:text-brand-cyan"
  }`;
}

export function CalculatorModeTabLabel({ mode }: { mode: CalculatorKind }) {
  const Icon = CALCULATOR_ICONS[mode];
  return (
    <>
      <Icon className="size-4" />
      {CALCULATOR_INFO[mode].tabLabel}
    </>
  );
}

function ResultMetricCard({ metric }: { metric: ResultMetric }) {
  const isLead = metric.tone === "primary";
  const termInfo = useTermInfo(metric.termId);

  return (
    <div
      className={`flex flex-col gap-1 rounded-2xl border border-surface-subtle ${
        isLead ? "col-span-2 p-5 sm:col-span-3" : "p-4 max-sm:last:col-span-2"
      }`}
    >
      <dt className={`flex items-center gap-1 font-medium text-ink-muted ${isLead ? "text-sm" : "text-xs"}`}>
        {metric.label}
        {termInfo.button}
      </dt>
      <dd
        className={`font-semibold tabular-nums ${
          isLead ? "text-3xl tracking-tight sm:text-4xl" : "text-lg sm:text-xl"
        } ${METRIC_TONE_CLASS[metric.tone]}`}
      >
        {metric.value}
      </dd>
      {metric.hint ? <dd className="text-xs text-ink-muted">{metric.hint}</dd> : null}
      <dd>{termInfo.definition}</dd>
    </div>
  );
}

function formatYearsDuration(years: number): string {
  return years === 1 ? "1 Jahr" : `${years} Jahre`;
}

function formatYearsDative(years: number): string {
  return years === 1 ? "1 Jahr" : `${years} Jahren`;
}

function buildCompoundMetrics(result: CompoundCalculationResult): ResultMetric[] {
  return [
    { termId: "finalBalance", label: "Endkapital", value: formatEuro(result.finalBalance), tone: "primary" },
    { termId: "totalDeposits", label: "Eingezahlt", value: formatEuro(result.totalDeposits), tone: "default" },
    { termId: "totalInterest", label: "Zinserträge", value: `+ ${formatEuro(result.totalInterest)}`, tone: "gain" },
    { termId: "realBalance", label: "Kaufkraft heute", value: formatEuro(result.realFinalBalance), tone: "muted", hint: REAL_BALANCE_HINT },
  ];
}

function buildSavingsMetrics(result: SavingsPlanCalculationResult): ResultMetric[] {
  return [
    {
      termId: "requiredContribution",
      label: "Benötigte Sparrate / Monat",
      value: formatEuro(result.requiredMonthlyContribution),
      tone: "primary",
    },
    { termId: "totalDeposits", label: "Eingezahlt", value: formatEuro(result.totalDeposits), tone: "default" },
    { termId: "totalInterest", label: "Zinserträge", value: `+ ${formatEuro(result.totalInterest)}`, tone: "gain" },
    { termId: "realBalance", label: "Kaufkraft heute", value: formatEuro(result.realFinalBalance), tone: "muted", hint: REAL_BALANCE_HINT },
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

interface CalculatorWorkspaceProps {
  mode: CalculatorMode;
  values: CalculatorValues;
  onFieldChange: (field: CalculatorField, value: number) => void;
  modeSwitch: ReactNode;
  formAction: ReactNode;
  notes: ReactNode;
  showTable: boolean;
}

export function CalculatorWorkspace({
  mode,
  values,
  onFieldChange,
  modeSwitch,
  formAction,
  notes,
  showTable,
}: CalculatorWorkspaceProps) {
  const { result, metrics, summary } = runCalculation(mode, values);

  return (
    <div className="rounded-3xl bg-surface p-4 shadow-[0_24px_60px_-30px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:p-6 lg:p-8">
      {modeSwitch}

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
            <NumberSliderField key={field} field={field} value={values[field]} onChange={onFieldChange} />
          ))}
          {formAction}
        </form>

        <div className="flex min-w-0 flex-col gap-5">
          <dl aria-live="polite" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {metrics.map((metric) => (
              <ResultMetricCard key={metric.termId} metric={metric} />
            ))}
          </dl>

          <p className="rounded-2xl border border-surface-subtle p-4 text-sm leading-relaxed text-ink-muted">
            {summary}
          </p>

          <div className="rounded-2xl border border-surface-subtle p-4 sm:p-5">
            <LazyGrowthChart
              data={result.yearlyData}
              showRealBalance={values.annualInflationRate > 0}
              summary={summary}
            />
          </div>

          {showTable ? (
            <GrowthTable
              data={result.yearlyData}
              showContribution={values.annualContributionIncrease > 0 || mode === "savingsGoal"}
            />
          ) : null}

          {notes}
        </div>
      </m.div>
    </div>
  );
}

export function createFieldChangeHandler(
  setValues: (update: (current: CalculatorValues) => CalculatorValues) => void,
) {
  return function handleFieldChange(field: CalculatorField, value: number) {
    setValues((current) => (current[field] === value ? current : { ...current, [field]: value }));
  };
}
