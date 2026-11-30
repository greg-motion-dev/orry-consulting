export interface BudgetSplit {
  needs: number;
  wants: number;
  savings: number;
}

export const BUDGET_SPLIT_RATIOS = {
  needs: 0.5,
  wants: 0.3,
  savings: 0.2,
} as const satisfies BudgetSplit;

export function calculateBudgetSplit(monthlyBudget: number): BudgetSplit {
  const budget = Number.isFinite(monthlyBudget) && monthlyBudget > 0 ? monthlyBudget : 0;

  return {
    needs: budget * BUDGET_SPLIT_RATIOS.needs,
    wants: budget * BUDGET_SPLIT_RATIOS.wants,
    savings: budget * BUDGET_SPLIT_RATIOS.savings,
  };
}

export interface GrowthAssumptions {
  startCapital: number;
  years: number;
  annualInterestRate: number;
  annualContributionIncrease: number;
  annualInflationRate: number;
}

export interface CompoundInterestInput extends GrowthAssumptions {
  monthlyContribution: number;
}

export interface SavingsPlanInput extends GrowthAssumptions {
  targetAmount: number;
}

export interface YearlyDataPoint {
  year: number;
  balance: number;
  totalDeposits: number;
  totalInterest: number;
  realBalance: number;
  monthlyContribution: number;
}

export interface CompoundCalculationResult {
  finalBalance: number;
  totalDeposits: number;
  totalInterest: number;
  realFinalBalance: number;
  finalMonthlyContribution: number;
  yearlyData: YearlyDataPoint[];
}

export interface SavingsPlanCalculationResult extends CompoundCalculationResult {
  requiredMonthlyContribution: number;
  isReachedByStartCapital: boolean;
}

const MONTHS_PER_YEAR = 12;
const MIN_RATE_PERCENT = -99;

function toNonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function toWholeYears(value: number): number {
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function toRatePercent(value: number): number {
  return Number.isFinite(value) ? Math.max(value, MIN_RATE_PERCENT) : 0;
}

export function toConformMonthlyRate(annualRatePercent: number): number {
  return Math.pow(1 + toRatePercent(annualRatePercent) / 100, 1 / MONTHS_PER_YEAR) - 1;
}

interface SimulationInput {
  startCapital: number;
  monthlyContribution: number;
  years: number;
  monthlyInterestRate: number;
  contributionGrowthFactor: number;
  inflationFactor: number;
}

function simulateGrowth({
  startCapital,
  monthlyContribution,
  years,
  monthlyInterestRate,
  contributionGrowthFactor,
  inflationFactor,
}: SimulationInput): CompoundCalculationResult {
  let balance = startCapital;
  let totalDeposits = startCapital;
  let contribution = monthlyContribution;
  const yearlyData: YearlyDataPoint[] = [
    {
      year: 0,
      balance,
      totalDeposits,
      totalInterest: 0,
      realBalance: balance,
      monthlyContribution: contribution,
    },
  ];

  for (let year = 1; year <= years; year += 1) {
    if (year > 1) {
      contribution *= contributionGrowthFactor;
    }
    for (let month = 0; month < MONTHS_PER_YEAR; month += 1) {
      balance += contribution;
      totalDeposits += contribution;
      balance *= 1 + monthlyInterestRate;
    }
    yearlyData.push({
      year,
      balance,
      totalDeposits,
      totalInterest: balance - totalDeposits,
      realBalance: balance / Math.pow(inflationFactor, year),
      monthlyContribution: contribution,
    });
  }

  return {
    finalBalance: balance,
    totalDeposits,
    totalInterest: balance - totalDeposits,
    realFinalBalance: balance / Math.pow(inflationFactor, years),
    finalMonthlyContribution: contribution,
    yearlyData,
  };
}

function toSimulationBase(input: GrowthAssumptions): Omit<SimulationInput, "monthlyContribution"> {
  return {
    startCapital: toNonNegative(input.startCapital),
    years: toWholeYears(input.years),
    monthlyInterestRate: toConformMonthlyRate(input.annualInterestRate),
    contributionGrowthFactor: 1 + toRatePercent(input.annualContributionIncrease) / 100,
    inflationFactor: 1 + toRatePercent(input.annualInflationRate) / 100,
  };
}

export function calculateCompoundInterest(input: CompoundInterestInput): CompoundCalculationResult {
  return simulateGrowth({
    ...toSimulationBase(input),
    monthlyContribution: toNonNegative(input.monthlyContribution),
  });
}

export function calculateSavingsPlan(input: SavingsPlanInput): SavingsPlanCalculationResult {
  const base = toSimulationBase(input);
  const targetAmount = toNonNegative(input.targetAmount);

  const startCapitalOnly = simulateGrowth({ ...base, monthlyContribution: 0 });
  const isReachedByStartCapital = startCapitalOnly.finalBalance >= targetAmount;

  const balancePerEuroOfContribution =
    simulateGrowth({ ...base, startCapital: 0, monthlyContribution: 1 }).finalBalance;

  const requiredMonthlyContribution =
    isReachedByStartCapital || balancePerEuroOfContribution <= 0
      ? 0
      : (targetAmount - startCapitalOnly.finalBalance) / balancePerEuroOfContribution;

  return {
    ...simulateGrowth({ ...base, monthlyContribution: requiredMonthlyContribution }),
    requiredMonthlyContribution,
    isReachedByStartCapital,
  };
}
