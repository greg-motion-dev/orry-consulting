"use client";

import { useId, useState } from "react";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqEntry[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(null);

  function handleToggle(itemId: string) {
    setOpenItemId((currentId) => (currentId === itemId ? null : itemId));
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
      {items.map((item, index) => (
        <FaqAccordionItem
          key={item.id}
          item={item}
          position={index + 1}
          isOpen={item.id === openItemId}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}

interface FaqAccordionItemProps {
  item: FaqEntry;
  position: number;
  isOpen: boolean;
  onToggle: (itemId: string) => void;
}

function FaqAccordionItem({ item, position, isOpen, onToggle }: FaqAccordionItemProps) {
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <div
      className={`rounded-2xl bg-surface shadow-sm transition-colors ${
        isOpen ? "border-t-4 border-brand-coral" : "border-t-4 border-transparent"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
          className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-6 px-6 py-5 text-left text-lg font-medium focus-visible:outline-2 focus-visible:outline-brand-cyan"
        >
          <span aria-hidden="true" className="tabular-nums text-brand-cyan">
            {String(position).padStart(2, "0")}
          </span>
          <span>{item.question}</span>
          <span aria-hidden="true" className="text-2xl leading-none text-brand-cyan">
            {isOpen ? "−" : "+"}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!isOpen}
        className="px-6 pb-5 pl-16 leading-relaxed text-ink-muted"
      >
        {item.answer}
      </div>
    </div>
  );
}
