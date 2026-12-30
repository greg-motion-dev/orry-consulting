export type CalculatorMode = "compound" | "savingsGoal";

export type CalculatorField =
  | "startCapital"
  | "monthlyContribution"
  | "targetAmount"
  | "years"
  | "annualInterestRate"
  | "annualContributionIncrease"
  | "annualInflationRate";

export type CalculatorValues = Record<CalculatorField, number>;

export type FieldUnit = "€" | "%" | "Jahre";

export interface CalculatorFieldConfig {
  label: string;
  hint?: string;
  unit: FieldUnit;
  min: number;
  max: number;
  sliderMax: number;
  step: number;
  fractionDigits: number;
  urlKey: string;
}

export const CALCULATOR_FIELDS: Record<CalculatorField, CalculatorFieldConfig> = {
  startCapital: {
    label: "Startkapital",
    unit: "€",
    min: 0,
    max: 1_000_000,
    sliderMax: 100_000,
    step: 500,
    fractionDigits: 0,
    urlKey: "start",
  },
  monthlyContribution: {
    label: "Monatliche Sparrate",
    unit: "€",
    min: 0,
    max: 10_000,
    sliderMax: 2_000,
    step: 25,
    fractionDigits: 0,
    urlKey: "rate",
  },
  targetAmount: {
    label: "Zielbetrag",
    unit: "€",
    min: 1_000,
    max: 5_000_000,
    sliderMax: 500_000,
    step: 1_000,
    fractionDigits: 0,
    urlKey: "ziel",
  },
  years: {
    label: "Laufzeit",
    unit: "Jahre",
    min: 1,
    max: 50,
    sliderMax: 50,
    step: 1,
    fractionDigits: 0,
    urlKey: "jahre",
  },
  annualInterestRate: {
    label: "Zinssatz p. a.",
    hint: "Erwartete durchschnittliche Rendite pro Jahr",
    unit: "%",
    min: 0,
    max: 15,
    sliderMax: 15,
    step: 0.1,
    fractionDigits: 1,
    urlKey: "zins",
  },
  annualContributionIncrease: {
    label: "Dynamik p. a.",
    hint: "Jährliche Erhöhung deiner Sparrate",
    unit: "%",
    min: 0,
    max: 10,
    sliderMax: 10,
    step: 0.5,
    fractionDigits: 1,
    urlKey: "dynamik",
  },
  annualInflationRate: {
    label: "Inflation p. a.",
    hint: "Für die Kaufkraft in heutigen Euro",
    unit: "%",
    min: 0,
    max: 10,
    sliderMax: 10,
    step: 0.1,
    fractionDigits: 1,
    urlKey: "inflation",
  },
};

export const CALCULATOR_DEFAULTS: CalculatorValues = {
  startCapital: 1_000,
  monthlyContribution: 100,
  targetAmount: 50_000,
  years: 20,
  annualInterestRate: 7,
  annualContributionIncrease: 0,
  annualInflationRate: 2,
};

export const MODE_FIELDS: Record<CalculatorMode, readonly CalculatorField[]> = {
  compound: [
    "startCapital",
    "monthlyContribution",
    "years",
    "annualInterestRate",
    "annualContributionIncrease",
    "annualInflationRate",
  ],
  savingsGoal: [
    "targetAmount",
    "startCapital",
    "years",
    "annualInterestRate",
    "annualContributionIncrease",
    "annualInflationRate",
  ],
};

export interface CalculatorModeInfo {
  tabLabel: string;
  title: string;
  path: string;
}

export const CALCULATOR_MODES: Record<CalculatorMode, CalculatorModeInfo> = {
  compound: {
    tabLabel: "Zinseszins",
    title: "Zinseszinsrechner",
    path: "/rechner/zinseszinsrechner",
  },
  savingsGoal: {
    tabLabel: "Sparziel",
    title: "Sparrechner",
    path: "/rechner/sparrechner",
  },
};

export type CalculatorKind = CalculatorMode | "budget";

export const CALCULATOR_INFO: Record<CalculatorKind, CalculatorModeInfo> = {
  ...CALCULATOR_MODES,
  budget: {
    tabLabel: "Budget",
    title: "Budgetrechner",
    path: "/rechner/budgetrechner",
  },
};

export const CALCULATOR_DISCLAIMER =
  "Keine Anlageberatung — alle Berechnungen dienen ausschließlich zu Informations- und Bildungszwecken.";

export const CALCULATOR_ASSUMPTIONS =
  "Annahmen: gleichbleibende Rendite, monatliche Einzahlung jeweils zu Monatsbeginn (vorschüssig), unterjährige Verzinsung mit konformem Zins. Steuern, Ordergebühren und Fondskosten (TER) sind nicht berücksichtigt. Tatsächliche Renditen schwanken und können auch negativ sein.";
