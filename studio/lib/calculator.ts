export type CalculatorMode = "compound" | "savingsGoal";

export interface CalculatorFieldDefinition {
  name: string;
  title: string;
  unit: "€" | "%" | "Jahre";
  min: number;
  max: number;
  modes: readonly CalculatorMode[];
}

export const CALCULATOR_MODE_OPTIONS: readonly { title: string; value: CalculatorMode }[] = [
  { title: "Zinseszinsrechner", value: "compound" },
  { title: "Sparrechner", value: "savingsGoal" },
];

export const CALCULATOR_FIELD_DEFINITIONS: readonly CalculatorFieldDefinition[] = [
  { name: "targetAmount", title: "Zielbetrag", unit: "€", min: 1_000, max: 5_000_000, modes: ["savingsGoal"] },
  { name: "startCapital", title: "Startkapital", unit: "€", min: 0, max: 1_000_000, modes: ["compound", "savingsGoal"] },
  { name: "monthlyContribution", title: "Monatliche Sparrate", unit: "€", min: 0, max: 10_000, modes: ["compound"] },
  { name: "years", title: "Laufzeit", unit: "Jahre", min: 1, max: 50, modes: ["compound", "savingsGoal"] },
  { name: "annualInterestRate", title: "Zinssatz p. a.", unit: "%", min: 0, max: 15, modes: ["compound", "savingsGoal"] },
  {
    name: "annualContributionIncrease",
    title: "Dynamik p. a.",
    unit: "%",
    min: 0,
    max: 10,
    modes: ["compound", "savingsGoal"],
  },
  { name: "annualInflationRate", title: "Inflation p. a.", unit: "%", min: 0, max: 10, modes: ["compound", "savingsGoal"] },
];
