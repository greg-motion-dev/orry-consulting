import type { YearlyDataPoint } from "@/lib/calculations";
import { formatEuro } from "@/lib/format";

interface GrowthTableProps {
  data: readonly YearlyDataPoint[];
  showContribution: boolean;
}

export function GrowthTable({ data, showContribution }: GrowthTableProps) {
  const rows = data.slice(1);

  return (
    <details className="group rounded-2xl bg-surface-subtle/60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-medium text-ink focus-visible:outline-2 focus-visible:outline-brand-cyan [&::-webkit-details-marker]:hidden">
        Jahresübersicht als Tabelle
        <span aria-hidden="true" className="text-xl leading-none text-brand-cyan transition-transform group-open:rotate-45 motion-reduce:transition-none">
          +
        </span>
      </summary>
      <div className="overflow-x-auto px-2 pb-4 sm:px-5">
        <table className="w-full min-w-xl text-right text-sm tabular-nums">
          <caption className="sr-only">Entwicklung deines Vermögens pro Jahr</caption>
          <thead className="text-xs text-ink-muted">
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-medium">Jahr</th>
              {showContribution ? <th scope="col" className="px-3 py-2 font-medium">Sparrate / Monat</th> : null}
              <th scope="col" className="px-3 py-2 font-medium">Eingezahlt</th>
              <th scope="col" className="px-3 py-2 font-medium">Zinserträge</th>
              <th scope="col" className="px-3 py-2 font-medium">Gesamt</th>
              <th scope="col" className="px-3 py-2 font-medium">Kaufkraft heute</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.year} className="border-t border-surface-subtle">
                <th scope="row" className="px-3 py-2 text-left font-medium">{row.year}</th>
                {showContribution ? <td className="px-3 py-2">{formatEuro(row.monthlyContribution)}</td> : null}
                <td className="px-3 py-2">{formatEuro(row.totalDeposits)}</td>
                <td className="px-3 py-2">{formatEuro(row.totalInterest)}</td>
                <td className="px-3 py-2 font-semibold">{formatEuro(row.balance)}</td>
                <td className="px-3 py-2">{formatEuro(row.realBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
