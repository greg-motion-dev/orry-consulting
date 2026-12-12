"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useId, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRightIcon, ChevronDownIcon, InfoCircleIcon, QuestionCircleIcon } from "@/components/icons/Icons";

export interface FaqCallToAction {
  label: string;
  href: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: ReactNode;
  cta?: FaqCallToAction;
}

interface FaqAccordionProps {
  items: readonly FaqEntry[];
  defaultOpenId?: string;
}

export function FaqAccordion({ items, defaultOpenId }: FaqAccordionProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(defaultOpenId ?? null);

  function handleToggle(itemId: string) {
    setOpenItemId((currentId) => (currentId === itemId ? null : itemId));
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {items.map((item) => (
        <FaqAccordionItem key={item.id} item={item} isOpen={item.id === openItemId} onToggle={handleToggle} />
      ))}
    </div>
  );
}

interface FaqAccordionItemProps {
  item: FaqEntry;
  isOpen: boolean;
  onToggle: (itemId: string) => void;
}

function FaqAccordionItem({ item, isOpen, onToggle }: FaqAccordionItemProps) {
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;
  const Icon = isOpen ? InfoCircleIcon : QuestionCircleIcon;

  return (
    <div className="rounded-2xl bg-surface/85 shadow-[0_12px_30px_-18px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 backdrop-blur-sm">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(item.id)}
          className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan sm:gap-x-5 sm:p-5"
        >
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full bg-brand-cyan text-white sm:size-12"
          >
            <Icon className="size-6 sm:size-7" />
          </span>
          <span className="font-heading font-semibold text-ink sm:text-lg">{item.question}</span>
          <ChevronDownIcon
            className={`size-5 text-ink transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId}>
        <AnimatePresence initial={false}>
          {isOpen ? (
            <m.div
              key="faq-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="flex flex-col items-start gap-5 px-4 pb-5 pl-[4.75rem] sm:px-5 sm:pb-6 sm:pl-[5.5rem]">
                <div className="flex flex-col gap-3 leading-relaxed text-ink-muted">
                  {typeof item.answer === "string" ? <p>{item.answer}</p> : item.answer}
                </div>
                {item.cta ? (
                  <Link
                    href={item.cta.href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-coral px-6 py-2 text-[1.1875rem] font-bold text-white transition-colors hover:bg-brand-coral/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
                  >
                    {item.cta.label}
                    <ArrowRightIcon className="size-4" />
                  </Link>
                ) : null}
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
