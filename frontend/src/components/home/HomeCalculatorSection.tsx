import { CalculatorNotes } from "@/components/calculator/CalculatorNotes";
import { HomeCalculatorPanel } from "@/components/home/HomeCalculatorPanel";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import type { HomeCalculatorContent } from "@/content/home";

interface HomeCalculatorSectionProps {
  content: HomeCalculatorContent;
}

export function HomeCalculatorSection({ content }: HomeCalculatorSectionProps) {
  return (
    <section
      id="rechner"
      aria-labelledby="home-calculator-heading"
      className={`${PAGE_CONTAINER_CLASS} flex scroll-mt-28 flex-col gap-10 py-16 lg:gap-12 lg:py-24`}
    >
      <HomeCalculatorPanel
        headingId="home-calculator-heading"
        headingPrefix={content.headingPrefix}
        intro={content.intro.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-ink-muted 3xl:text-lg">
            {paragraph}
          </p>
        ))}
        notes={<CalculatorNotes />}
        budgetNotes={<CalculatorNotes showAssumptions={false} />}
      />
    </section>
  );
}
