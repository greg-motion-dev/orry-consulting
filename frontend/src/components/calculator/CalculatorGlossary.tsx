import { CalculatorGlossaryItem } from "@/components/calculator/CalculatorGlossaryItem";
import { CALCULATOR_GLOSSARY, CALCULATOR_GLOSSARY_TERMS } from "@/config/calculator-glossary";
import type { CalculatorKind } from "@/config/calculator";

interface CalculatorGlossaryProps {
  kind: CalculatorKind;
}

export function CalculatorGlossary({ kind }: CalculatorGlossaryProps) {
  const headingId = `glossary-${kind}`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id={headingId} className="text-2xl font-bold tracking-tight text-ink">
          Begriffe in diesem Rechner
        </h2>
        <p className="text-ink-muted">Tippe auf einen Begriff, um zu sehen, was er bedeutet.</p>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {CALCULATOR_GLOSSARY_TERMS[kind].map((termId) => {
          const { term, definition } = CALCULATOR_GLOSSARY[termId];
          return (
            <li key={termId}>
              <CalculatorGlossaryItem term={term} definition={definition} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
