import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator/CalculatorPage";

export const metadata: Metadata = {
  title: "Zinseszinsrechner",
  description:
    "Berechne mit dem Zinseszinsrechner, wie dein Vermögen mit Startkapital, monatlicher Sparrate, Dynamik und Inflation über die Jahre wächst.",
  alternates: { canonical: "/rechner/zinseszinsrechner" },
};

export default function CompoundInterestCalculatorPage() {
  return (
    <CalculatorPage
      mode="compound"
      heading={
        <>
          Zinseszinsrechner: <span className="text-brand-cyan">Vermögen</span>
        </>
      }
      intro="Finde heraus, wie dein Geld mit Zinseszins wächst. Verändere Startkapital, Sparrate, Laufzeit und Rendite und sieh sofort, wie viel davon Zinserträge sind – und was dein Vermögen nach Inflation heute wert wäre."
    />
  );
}
