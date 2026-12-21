import { CALCULATOR_DEFAULTS, CALCULATOR_FIELDS, CALCULATOR_MODES } from "@/config/calculator";
import type { CalculatorField, CalculatorMode, CalculatorValues } from "@/config/calculator";
import { clampFieldValue } from "@/lib/calculator/values";

export const SCENARIO_STORAGE_KEY = "orryana.calculator-scenarios";
export const MAX_SCENARIOS = 20;
export const SCENARIO_NAME_MAX_LENGTH = 60;

export interface SavedScenario {
  id: string;
  name: string;
  mode: CalculatorMode;
  values: CalculatorValues;
  savedAt: string;
}

export type ScenarioSnapshot =
  | { status: "pending" }
  | { status: "unavailable" }
  | { status: "ready"; scenarios: readonly SavedScenario[] };

const PENDING_SNAPSHOT: ScenarioSnapshot = { status: "pending" };
const UNAVAILABLE_SNAPSHOT: ScenarioSnapshot = { status: "unavailable" };
const CALCULATOR_FIELD_KEYS = Object.keys(CALCULATOR_FIELDS) as CalculatorField[];

const listeners = new Set<() => void>();
let isStorageAvailable: boolean | undefined;
let cachedRaw: string | null | undefined;
let cachedSnapshot: ScenarioSnapshot = UNAVAILABLE_SNAPSHOT;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCalculatorMode(value: unknown): value is CalculatorMode {
  return typeof value === "string" && Object.hasOwn(CALCULATOR_MODES, value);
}

function toValues(raw: Record<string, unknown>): CalculatorValues {
  const values: CalculatorValues = { ...CALCULATOR_DEFAULTS };
  for (const field of CALCULATOR_FIELD_KEYS) {
    const value = raw[field];
    if (typeof value === "number") {
      values[field] = clampFieldValue(field, value);
    }
  }
  return values;
}

function toScenario(entry: unknown): SavedScenario | null {
  if (!isRecord(entry) || !isRecord(entry["values"])) {
    return null;
  }
  const { id, name, mode, savedAt } = entry;
  if (
    typeof id !== "string" ||
    typeof name !== "string" ||
    typeof savedAt !== "string" ||
    Number.isNaN(Date.parse(savedAt)) ||
    !isCalculatorMode(mode)
  ) {
    return null;
  }
  return {
    id,
    name: name.trim().slice(0, SCENARIO_NAME_MAX_LENGTH),
    mode,
    values: toValues(entry["values"]),
    savedAt,
  };
}

export function parseScenarios(raw: string | null): SavedScenario[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map(toScenario)
      .filter((scenario): scenario is SavedScenario => scenario !== null)
      .slice(0, MAX_SCENARIOS);
  } catch {
    return [];
  }
}

function checkStorage(): boolean {
  if (isStorageAvailable === undefined) {
    try {
      const probeKey = `${SCENARIO_STORAGE_KEY}.probe`;
      window.localStorage.setItem(probeKey, "1");
      window.localStorage.removeItem(probeKey);
      isStorageAvailable = true;
    } catch {
      isStorageAvailable = false;
    }
  }
  return isStorageAvailable;
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(SCENARIO_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeScenarios(scenarios: readonly SavedScenario[]): boolean {
  try {
    if (scenarios.length === 0) {
      window.localStorage.removeItem(SCENARIO_STORAGE_KEY);
    } else {
      window.localStorage.setItem(SCENARIO_STORAGE_KEY, JSON.stringify(scenarios));
    }
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

export function getScenarioSnapshot(): ScenarioSnapshot {
  if (!checkStorage()) {
    return UNAVAILABLE_SNAPSHOT;
  }
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = { status: "ready", scenarios: parseScenarios(raw) };
  }
  return cachedSnapshot;
}

export function getServerScenarioSnapshot(): ScenarioSnapshot {
  return PENDING_SNAPSHOT;
}

export function subscribeToScenarios(listener: () => void): () => void {
  listeners.add(listener);
  function handleStorage(event: StorageEvent) {
    if (event.key === SCENARIO_STORAGE_KEY || event.key === null) {
      listener();
    }
  }
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function currentScenarios(): SavedScenario[] {
  return parseScenarios(readRaw());
}

export function saveScenario(name: string, mode: CalculatorMode, values: CalculatorValues): boolean {
  const scenarios = currentScenarios();
  if (scenarios.length >= MAX_SCENARIOS) {
    return false;
  }
  const trimmedName = name.trim().slice(0, SCENARIO_NAME_MAX_LENGTH);
  const scenario: SavedScenario = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    name: trimmedName || `Szenario ${scenarios.length + 1}`,
    mode,
    values: { ...values },
    savedAt: new Date().toISOString(),
  };
  return writeScenarios([scenario, ...scenarios]);
}

export function deleteScenario(id: string): boolean {
  return writeScenarios(currentScenarios().filter((scenario) => scenario.id !== id));
}
