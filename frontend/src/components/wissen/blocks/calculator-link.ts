import { CALCULATOR_DEFAULTS } from "@/config/calculator";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import { buildCalculatorHref } from "@/lib/calculator/values";

export function resolveCalculatorValues(values: Partial<CalculatorValues>): CalculatorValues {
  return { ...CALCULATOR_DEFAULTS, ...values };
}

export function buildBlockCalculatorHref(mode: CalculatorMode, values: Partial<CalculatorValues>): string {
  return buildCalculatorHref(mode, resolveCalculatorValues(values));
}
