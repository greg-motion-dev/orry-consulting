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
