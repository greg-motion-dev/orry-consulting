import {
  CALCULATOR_DEFAULTS,
  CALCULATOR_FIELDS,
  CALCULATOR_MODES,
  MODE_FIELDS,
} from "@/config/calculator";
import type {
  CalculatorField,
  CalculatorMode,
  CalculatorValues,
} from "@/config/calculator";

interface SearchParamsReader {
  get: (name: string) => string | null;
}

const SHARED_FIELDS: readonly CalculatorField[] = [
  "startCapital",
  "years",
  "annualInterestRate",
  "annualContributionIncrease",
  "annualInflationRate",
];

const CALCULATOR_FIELD_KEYS = Object.keys(CALCULATOR_FIELDS) as CalculatorField[];

export function clampFieldValue(field: CalculatorField, value: number): number {
  const { min, max, fractionDigits } = CALCULATOR_FIELDS[field];
  if (!Number.isFinite(value)) {
    return CALCULATOR_DEFAULTS[field];
  }
  const factor = Math.pow(10, fractionDigits);
  const rounded = Math.round(value * factor) / factor;
  return Math.min(max, Math.max(min, rounded));
}

export function readValuesFromSearchParams(params: SearchParamsReader): CalculatorValues {
  const values: CalculatorValues = { ...CALCULATOR_DEFAULTS };
  for (const field of CALCULATOR_FIELD_KEYS) {
    const raw = params.get(CALCULATOR_FIELDS[field].urlKey);
    if (raw === null || raw.trim() === "") {
      continue;
    }
    const parsed = Number(raw.replace(",", "."));
    if (Number.isFinite(parsed)) {
      values[field] = clampFieldValue(field, parsed);
    }
  }
  return values;
}

function buildQuery(fields: readonly CalculatorField[], values: CalculatorValues): string {
  const params = new URLSearchParams();
  for (const field of fields) {
    params.set(CALCULATOR_FIELDS[field].urlKey, String(values[field]));
  }
  return params.toString();
}

export function buildCalculatorHref(mode: CalculatorMode, values: CalculatorValues): string {
  return `${CALCULATOR_MODES[mode].path}?${buildQuery(MODE_FIELDS[mode], values)}`;
}

export function buildModeSwitchHref(mode: CalculatorMode, values: CalculatorValues): string {
  return `${CALCULATOR_MODES[mode].path}?${buildQuery(SHARED_FIELDS, values)}`;
}
