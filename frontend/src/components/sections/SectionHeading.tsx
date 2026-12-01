import type { ReactNode } from "react";
import type { SectionHeadingContent, SectionHighlightTone } from "@/content/home";

const HIGHLIGHT_TONE_CLASS: Record<SectionHighlightTone, string> = {
  cyan: "text-brand-cyan",
  coral: "text-brand-coral",
};

interface SectionHeadingProps {
  id: string;
  heading: SectionHeadingContent;
  children?: ReactNode;
}

export function SectionHeading({ id, heading, children }: SectionHeadingProps) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <h2 id={id} className="text-3xl font-bold tracking-tight text-ink sm:text-4xl 3xl:text-5xl">
        {heading.prefix}: <span className={HIGHLIGHT_TONE_CLASS[heading.tone]}>{heading.highlight}</span>
      </h2>
      {children}
    </div>
  );
}
