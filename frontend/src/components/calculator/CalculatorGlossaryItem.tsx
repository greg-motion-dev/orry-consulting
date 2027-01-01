"use client";

import { useId, useState } from "react";
import { ExpandPanel } from "@/components/motion/ExpandPanel";

interface CalculatorGlossaryItemProps {
  term: string;
  definition: string;
}

export function CalculatorGlossaryItem({ term, definition }: CalculatorGlossaryItemProps) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-surface ring-1 ring-ink/5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-medium text-ink focus-visible:outline-2 focus-visible:outline-brand-cyan"
      >
        {term}
        <span
          aria-hidden="true"
          className={`text-xl leading-none text-brand-cyan transition-transform duration-300 ease-out motion-reduce:transition-none ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      <ExpandPanel id={panelId} isOpen={isOpen}>
        <p className="px-5 pb-4 text-sm leading-relaxed text-ink-muted">{definition}</p>
      </ExpandPanel>
    </div>
  );
}
