"use client";

import { useReducedMotion } from "motion/react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TooltipContentProps, TooltipValueType } from "recharts";
import type { YearlyDataPoint } from "@/lib/calculations";
import { formatCompactEuro, formatEuro } from "@/lib/format";

export interface GrowthChartProps {
  data: readonly YearlyDataPoint[];
  showRealBalance: boolean;
}

const COLORS = {
  deposits: "var(--color-brand-cyan)",
  interestTop: "var(--color-brand-cyan-light)",
  interestBottom: "var(--color-brand-cyan-dark)",
  realBalance: "var(--color-brand-coral)",
  grid: "var(--color-surface-subtle)",
  axis: "var(--color-ink-muted)",
} as const;

function GrowthTooltip({ active, payload }: TooltipContentProps<TooltipValueType, number | string>) {
  const point: YearlyDataPoint | undefined = payload?.[0]?.payload;
  if (!active || !point) {
    return null;
  }
  return (
    <div className="min-w-56 rounded-2xl bg-surface p-4 text-sm shadow-xl ring-1 ring-ink/5">
      <p className="mb-2 font-semibold text-ink">Jahr {point.year}</p>
      <dl className="flex flex-col gap-1.5 tabular-nums">
        <TooltipRow color="bg-brand-cyan" label="Eingezahlt" value={formatEuro(point.totalDeposits)} />
        <TooltipRow color="bg-brand-cyan-light" label="Zinserträge" value={formatEuro(point.totalInterest)} />
        <TooltipRow color="bg-ink" label="Gesamt" value={formatEuro(point.balance)} isStrong />
        <TooltipRow color="bg-brand-coral" label="Kaufkraft heute" value={formatEuro(point.realBalance)} />
      </dl>
    </div>
  );
}

interface TooltipRowProps {
  color: string;
  label: string;
  value: string;
  isStrong?: boolean;
}

function TooltipRow({ color, label, value, isStrong = false }: TooltipRowProps) {
  return (
    <div className="flex items-center justify-between gap-6">
      <dt className="flex items-center gap-2 text-ink-muted">
        <span aria-hidden="true" className={`size-2.5 rounded-full ${color}`} />
        {label}
      </dt>
      <dd className={isStrong ? "font-bold text-ink" : "font-medium text-ink"}>{value}</dd>
    </div>
  );
}

export default function GrowthChart({ data, showRealBalance }: GrowthChartProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={[...data]} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="growth-deposits" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.deposits} stopOpacity={0.85} />
            <stop offset="100%" stopColor={COLORS.deposits} stopOpacity={0.35} />
          </linearGradient>
          <linearGradient id="growth-interest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.interestTop} stopOpacity={0.75} />
            <stop offset="100%" stopColor={COLORS.interestBottom} stopOpacity={0.35} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={COLORS.grid} strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="year"
          type="number"
          domain={[0, "dataMax"]}
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          stroke={COLORS.axis}
          fontSize={12}
        />
        <YAxis
          tickFormatter={formatCompactEuro}
          tickLine={false}
          axisLine={false}
          width={76}
          stroke={COLORS.axis}
          fontSize={12}
        />
        <Tooltip content={GrowthTooltip} cursor={{ stroke: COLORS.axis, strokeDasharray: "4 4" }} />
        <Area
          type="monotone"
          dataKey="totalDeposits"
          name="Eingezahlt"
          stackId="growth"
          stroke={COLORS.deposits}
          strokeWidth={2}
          fill="url(#growth-deposits)"
          isAnimationActive={!prefersReducedMotion}
        />
        <Area
          type="monotone"
          dataKey="totalInterest"
          name="Zinserträge"
          stackId="growth"
          stroke={COLORS.interestBottom}
          strokeWidth={2}
          fill="url(#growth-interest)"
          isAnimationActive={!prefersReducedMotion}
        />
        {showRealBalance ? (
          <Line
            type="monotone"
            dataKey="realBalance"
            name="Kaufkraft heute"
            stroke={COLORS.realBalance}
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={false}
            isAnimationActive={!prefersReducedMotion}
          />
        ) : null}
      </ComposedChart>
    </ResponsiveContainer>
  );
}
