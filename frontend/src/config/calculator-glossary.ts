import type { CalculatorField, CalculatorKind } from "@/config/calculator";

export type GlossaryTermId =
  | CalculatorField
  | "finalBalance"
  | "totalDeposits"
  | "totalInterest"
  | "realBalance"
  | "requiredContribution"
  | "compoundInterest"
  | "budgetRule"
  | "budgetNeeds"
  | "budgetWants"
  | "budgetSavings";

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const CALCULATOR_GLOSSARY: Record<GlossaryTermId, GlossaryTerm> = {
  startCapital: {
    term: "Startkapital",
    definition: "Der Betrag, den du zu Beginn einmalig anlegst. Er kann auch 0 € sein.",
  },
  monthlyContribution: {
    term: "Monatliche Sparrate",
    definition: "Der Betrag, den du jeden Monat zusätzlich einzahlst, zum Beispiel über einen ETF-Sparplan.",
  },
  targetAmount: {
    term: "Zielbetrag",
    definition: "Die Summe, die du am Ende der Laufzeit erreichen möchtest.",
  },
  years: {
    term: "Laufzeit",
    definition: "Wie viele Jahre du sparst und dein Geld angelegt bleibt.",
  },
  annualInterestRate: {
    term: "Zinssatz p. a.",
    definition:
      "Die angenommene durchschnittliche Rendite pro Jahr, „p. a.“ heißt „pro Jahr“. Sie ist eine Annahme, keine Garantie: Echte Renditen schwanken und können auch negativ sein.",
  },
  annualContributionIncrease: {
    term: "Dynamik p. a.",
    definition:
      "Um wie viel Prozent du deine Sparrate jedes Jahr erhöhst, zum Beispiel wenn dein Gehalt steigt. Bei 0 % bleibt sie gleich.",
  },
  annualInflationRate: {
    term: "Inflation p. a.",
    definition:
      "Wie stark die Preise pro Jahr steigen. Je höher die Inflation, desto weniger kannst du dir später für denselben Betrag kaufen.",
  },
  finalBalance: {
    term: "Endkapital",
    definition:
      "So viel Geld hast du am Ende der Laufzeit: deine Einzahlungen plus die Zinserträge, vor Steuern und Kosten.",
  },
  totalDeposits: {
    term: "Eingezahlt",
    definition: "Alles, was du selbst eingezahlt hast: dein Startkapital plus alle Sparraten.",
  },
  totalInterest: {
    term: "Zinserträge",
    definition:
      "Der Teil des Endkapitals, den du nicht selbst eingezahlt hast. Er entsteht durch Zinsen und Zinseszins.",
  },
  realBalance: {
    term: "Kaufkraft heute",
    definition:
      "Was dein Endkapital nach Abzug der Inflation in heutigem Geld wert ist. So siehst du, was du dir später wirklich dafür leisten kannst.",
  },
  requiredContribution: {
    term: "Benötigte Sparrate",
    definition: "So viel müsstest du jeden Monat einzahlen, um deinen Zielbetrag in der gewählten Laufzeit zu erreichen.",
  },
  compoundInterest: {
    term: "Zinseszins",
    definition:
      "Zinsen, die du auf bereits erhaltene Zinsen bekommst. Dadurch wächst dein Geld mit der Zeit immer schneller.",
  },
  budgetRule: {
    term: "50/30/20-Regel",
    definition:
      "Eine einfache Faustregel für dein Nettoeinkommen: 50 % für Fixkosten, 30 % für Wünsche und 20 % zum Sparen und Investieren. Sie ist ein Startpunkt, kein Muss.",
  },
  budgetNeeds: {
    term: "Fixkosten",
    definition:
      "Ausgaben, die jeden Monat anfallen und sich kaum ändern lassen, zum Beispiel Miete, Versicherungen und Lebensmittel.",
  },
  budgetWants: {
    term: "Wünsche",
    definition: "Alles, was dein Leben schöner macht, aber nicht nötig ist, zum Beispiel Restaurantbesuche, Hobbys oder Urlaub.",
  },
  budgetSavings: {
    term: "Ersparnisse",
    definition: "Geld, das du zurücklegst: für deinen Notgroschen, für Sparziele oder zum Investieren.",
  },
};

export const CALCULATOR_GLOSSARY_TERMS: Record<CalculatorKind, readonly GlossaryTermId[]> = {
  compound: [
    "startCapital",
    "monthlyContribution",
    "years",
    "annualInterestRate",
    "annualContributionIncrease",
    "annualInflationRate",
    "finalBalance",
    "totalDeposits",
    "totalInterest",
    "realBalance",
    "compoundInterest",
  ],
  savingsGoal: [
    "targetAmount",
    "startCapital",
    "years",
    "annualInterestRate",
    "annualContributionIncrease",
    "annualInflationRate",
    "requiredContribution",
    "totalDeposits",
    "totalInterest",
    "realBalance",
    "compoundInterest",
  ],
  budget: ["budgetRule", "budgetNeeds", "budgetWants", "budgetSavings"],
};
