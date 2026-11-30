import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator/CalculatorPage";

export const metadata: Metadata = {
  title: "Sparrechner",
  description:
    "Berechne mit dem Sparrechner, wie viel du monatlich sparen musst, um dein Sparziel zu erreichen – inklusive Startkapital, Rendite, Dynamik und Inflation.",
  alternates: { canonical: "/rechner/sparrechner" },
};

export default function SavingsGoalCalculatorPage() {
  return (
    <CalculatorPage
      mode="savingsGoal"
      heading={
        <>
          Sparrechner: <span className="text-brand-cyan">Sparziel</span>
        </>
      }
      intro="Du hast ein Ziel vor Augen? Gib deinen Zielbetrag und deine Laufzeit ein und erfahre, welche monatliche Sparrate du dafür brauchst."
    />
  );
}
