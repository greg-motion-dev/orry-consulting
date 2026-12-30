import type { ComponentType } from "react";
import { PercentIcon, PiggyBankIcon, WalletIcon } from "@/components/icons/Icons";
import type { CalculatorKind } from "@/config/calculator";

export const CALCULATOR_ICONS: Record<CalculatorKind, ComponentType<{ className?: string }>> = {
  compound: PercentIcon,
  savingsGoal: PiggyBankIcon,
  budget: WalletIcon,
};
