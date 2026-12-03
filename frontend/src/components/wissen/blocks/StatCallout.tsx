import type { StatCalloutBlock } from "@/lib/wissen/types";

interface StatCalloutProps {
  block: StatCalloutBlock;
}

export function StatCallout({ block }: StatCalloutProps) {
  return (
    <figure className="my-6 flex flex-col gap-3 rounded-2xl bg-surface-subtle p-6 md:float-right md:mt-1 md:mb-4 md:ml-8 md:w-72">
      <blockquote className="font-heading text-2xl leading-snug font-bold text-brand-cyan-dark italic">
        {block.prefix} <span className="text-brand-coral">{block.highlight}</span> {block.suffix}
      </blockquote>
      <figcaption className="text-xs text-ink-muted">
        {block.source ? `Quelle: ${block.source}` : "Quelle folgt"}
      </figcaption>
    </figure>
  );
}
