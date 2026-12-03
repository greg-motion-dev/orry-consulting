import Link from "next/link";
import { LazyGrowthChart } from "@/components/calculator/LazyGrowthChart";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { buildBlockCalculatorHref, resolveCalculatorValues } from "@/components/wissen/blocks/calculator-link";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import { calculateCompoundInterest, calculateSavingsPlan } from "@/lib/calculations";
import { formatEuro } from "@/lib/format";
import type { CalculatorTeaserBlock } from "@/lib/wissen/types";

function buildTeaser(mode: CalculatorMode, values: CalculatorValues) {
  if (mode === "savingsGoal") {
    const plan = calculateSavingsPlan(values);
    return {
      yearlyData: plan.yearlyData,
      summary: `Beispiel: Für ${formatEuro(values.targetAmount)} in ${values.years} Jahren brauchst du rund ${formatEuro(plan.requiredMonthlyContribution)} pro Monat.`,
    };
  }
  const growth = calculateCompoundInterest(values);
  return {
    yearlyData: growth.yearlyData,
    summary: `Beispiel: Mit ${formatEuro(values.monthlyContribution)} pro Monat hast du nach ${values.years} Jahren ${formatEuro(growth.finalBalance)}.`,
  };
}

interface CalculatorTeaserProps {
  block: CalculatorTeaserBlock;
}

export function CalculatorTeaser({ block }: CalculatorTeaserProps) {
  const values = resolveCalculatorValues(block.values);
  const { yearlyData, summary } = buildTeaser(block.mode, values);

  return (
    <div className="my-8 flex flex-col items-center gap-6">
      <div className="w-full rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:p-6">
        <p className="mb-4 text-sm font-medium text-ink">{summary}</p>
        <LazyGrowthChart data={yearlyData} showRealBalance={false} summary={summary} />
      </div>
      <Link
        href={buildBlockCalculatorHref(block.mode, block.values)}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-cyan px-8 font-semibold text-white transition-colors hover:bg-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
      >
        {block.ctaLabel}
        <ArrowRightIcon className="size-5" />
      </Link>
    </div>
  );
}
