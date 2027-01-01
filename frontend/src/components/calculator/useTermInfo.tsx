"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { InfoCircleIcon } from "@/components/icons/Icons";
import { ExpandPanel } from "@/components/motion/ExpandPanel";
import { CALCULATOR_GLOSSARY } from "@/config/calculator-glossary";
import type { GlossaryTermId } from "@/config/calculator-glossary";

interface TermInfo {
  button: ReactNode;
  definition: ReactNode;
}

export function useTermInfo(termId: GlossaryTermId, definitionClassName = ""): TermInfo {
  const definitionId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const { term, definition } = CALCULATOR_GLOSSARY[termId];

  return {
    button: (
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={definitionId}
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex size-6 shrink-0 items-center align-middle justify-center rounded-full text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-cyan"
      >
        <InfoCircleIcon className="size-4" />
        <span className="sr-only">Was heißt {term}?</span>
      </button>
    ),
    definition: (
      <ExpandPanel id={definitionId} isOpen={isOpen}>
        <span className={`block text-xs leading-relaxed font-normal text-ink-muted ${definitionClassName}`}>
          {definition}
        </span>
      </ExpandPanel>
    ),
  };
}
