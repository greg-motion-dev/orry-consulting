import { getSiteSettings } from "@/lib/site/data";

export async function CalculatorNotes() {
  const { nonAdviceDisclaimer, calculatorAssumptions } = await getSiteSettings();

  return (
    <div className="flex flex-col gap-1 text-xs leading-relaxed text-ink-muted">
      <p className="font-semibold text-ink">{nonAdviceDisclaimer}</p>
      <p>{calculatorAssumptions}</p>
    </div>
  );
}
