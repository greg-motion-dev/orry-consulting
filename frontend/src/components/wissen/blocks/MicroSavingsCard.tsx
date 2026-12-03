import { PiggyBankIcon } from "@/components/icons/Icons";
import { formatEuro } from "@/lib/format";
import type { MicroSavingsBlock } from "@/lib/wissen/types";

const PERIODS_PER_YEAR: Record<MicroSavingsBlock["period"], number> = {
  week: 52,
  month: 12,
};

const PERIOD_LABEL: Record<MicroSavingsBlock["period"], string> = {
  week: "pro Woche",
  month: "pro Monat",
};

interface MicroSavingsCardProps {
  block: MicroSavingsBlock;
}

export function MicroSavingsCard({ block }: MicroSavingsCardProps) {
  const yearlyTotal = block.amount * PERIODS_PER_YEAR[block.period];

  return (
    <div className="my-8 grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-8">
      <div className="flex items-center gap-5 rounded-2xl bg-surface-subtle px-6 py-5">
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-surface text-brand-cyan">
          <PiggyBankIcon className="size-8" />
        </span>
        <p className="flex flex-col font-heading leading-tight">
          <span className="text-xs font-semibold text-ink-muted">schon</span>
          <span className="text-2xl font-bold text-brand-cyan-dark tabular-nums">{formatEuro(block.amount)}</span>
          <span className="text-xs font-semibold text-ink-muted">{PERIOD_LABEL[block.period]} sind</span>
          <span className="text-2xl font-bold text-brand-coral tabular-nums">{formatEuro(yearlyTotal)}</span>
          <span className="text-xs font-semibold text-ink-muted">im Jahr</span>
        </p>
      </div>
      <p className="leading-relaxed text-ink-muted">{block.text}</p>
    </div>
  );
}
