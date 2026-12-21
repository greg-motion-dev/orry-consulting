import { getSiteSettings } from "@/lib/site/data";

interface CalculatorNotesProps {
  showAssumptions?: boolean;
}

export async function CalculatorNotes({ showAssumptions = true }: CalculatorNotesProps) {
  const { nonAdviceDisclaimer, calculatorAssumptions } = await getSiteSettings();

  return (
    <div className="flex flex-col gap-1 text-xs leading-relaxed text-ink-muted">
      <p className="font-semibold text-ink">{nonAdviceDisclaimer}</p>
      {showAssumptions ? <p>{calculatorAssumptions}</p> : null}
    </div>
  );
}
