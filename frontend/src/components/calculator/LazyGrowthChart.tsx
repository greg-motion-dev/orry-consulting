"use client";

import dynamic from "next/dynamic";
import type { GrowthChartProps } from "@/components/calculator/GrowthChart";

function ChartPlaceholder() {
  return <div aria-hidden="true" className="size-full animate-pulse rounded-2xl bg-surface-subtle/60" />;
}

const GrowthChart = dynamic(() => import("@/components/calculator/GrowthChart"), {
  ssr: false,
  loading: ChartPlaceholder,
});

interface LazyGrowthChartProps extends GrowthChartProps {
  summary: string;
}

export function LazyGrowthChart({ summary, ...chartProps }: LazyGrowthChartProps) {
  return (
    <figure className="flex flex-col gap-4">
      <figcaption className="sr-only">{summary}</figcaption>
      <ChartLegend showRealBalance={chartProps.showRealBalance} />
      <div aria-hidden="true" className="h-72 w-full sm:h-80">
        <GrowthChart {...chartProps} />
      </div>
    </figure>
  );
}

function ChartLegend({ showRealBalance }: { showRealBalance: boolean }) {
  return (
    <ul aria-hidden="true" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted">
      <li className="flex items-center gap-2">
        <span className="h-2.5 w-5 rounded-full bg-brand-cyan" />
        Eingezahltes Kapital
      </li>
      <li className="flex items-center gap-2">
        <span className="h-2.5 w-5 rounded-full bg-linear-to-r from-brand-cyan-light to-brand-cyan-dark" />
        Zinserträge
      </li>
      {showRealBalance ? (
        <li className="flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-brand-coral" />
          Kaufkraft heute
        </li>
      ) : null}
    </ul>
  );
}
