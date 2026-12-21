import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons/Icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { CALCULATOR_INFO } from "@/config/calculator";

export const metadata: Metadata = {
  title: "Finanzrechner",
  description: "Kostenlose Finanzrechner von Orryana: Zinseszinsrechner, Sparrechner und Budgetrechner für deinen Vermögensaufbau.",
  alternates: { canonical: "/rechner" },
};

const CALCULATOR_CARDS = [
  {
    title: CALCULATOR_INFO.compound.title,
    href: CALCULATOR_INFO.compound.path,
    description: "Wie viel wird aus deiner monatlichen Sparrate? Sieh, wie Zinseszins dein Vermögen wachsen lässt.",
  },
  {
    title: CALCULATOR_INFO.savingsGoal.title,
    href: CALCULATOR_INFO.savingsGoal.path,
    description: "Wie viel musst du monatlich sparen, um dein Ziel zu erreichen? Rechne es in Sekunden aus.",
  },
  {
    title: CALCULATOR_INFO.budget.title,
    href: CALCULATOR_INFO.budget.path,
    description: "Wie viel darf wohin? Teile dein monatliches Budget nach der 50/30/20-Regel auf.",
  },
] as const;

export default function CalculatorOverviewPage() {
  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-8 py-10 lg:py-14`}>
      <Breadcrumbs items={[{ label: "Orryana", href: "/" }, { label: "Rechner" }]} />
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Rechner: <span className="text-brand-cyan">Finanzen</span>
        </h1>
        <p className="text-lg leading-relaxed text-ink-muted">
          Unsere Rechner helfen dir, Sparpläne und Vermögensaufbau greifbar zu machen – ohne Fachchinesisch.
        </p>
      </header>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CALCULATOR_CARDS.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="group flex h-full flex-col gap-3 rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:p-8"
            >
              <h2 className="flex items-center justify-between gap-4 text-2xl font-bold">
                {card.title}
                <ChevronRightIcon className="size-6 shrink-0 text-brand-cyan transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </h2>
              <p className="leading-relaxed text-ink-muted">{card.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
