import Link from "next/link";
import { ArrowRightIcon, PiggyBankIcon } from "@/components/icons/Icons";
import { buildBlockCalculatorHref } from "@/components/wissen/blocks/calculator-link";
import type { ChallengeCardBlock } from "@/lib/wissen/types";

interface ChallengeCardProps {
  block: ChallengeCardBlock;
}

export function ChallengeCard({ block }: ChallengeCardProps) {
  return (
    <aside className="my-6 flex gap-4 rounded-2xl bg-surface p-5 shadow-[0_18px_40px_-24px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:gap-6 sm:p-7">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-coral/15 text-brand-coral sm:size-12"
      >
        <PiggyBankIcon className="size-6" />
      </span>
      <div className="flex flex-col items-start gap-3">
        <h3 className="font-heading text-lg font-bold text-brand-cyan-dark">{block.title}</h3>
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
          {block.description} <strong className="font-semibold text-ink">{block.highlight}</strong>
        </p>
        <Link
          href={buildBlockCalculatorHref(block.calculator.mode, block.calculator.values)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-cyan px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
        >
          {block.ctaLabel}
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </aside>
  );
}
