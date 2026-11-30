import {
  CONSENT_MAX_AGE_DAYS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
} from "@/config/consent";
import type { ConsentChoices, ConsentSnapshot, StoredConsent } from "@/lib/consent/types";

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
const PENDING_SNAPSHOT: ConsentSnapshot = { status: "pending" };
const UNDECIDED_SNAPSHOT: ConsentSnapshot = { status: "undecided" };

const listeners = new Set<() => void>();
let memoryFallback: string | null = null;
let cachedRaw: string | null | undefined;
let cachedSnapshot: ConsentSnapshot = UNDECIDED_SNAPSHOT;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStoredConsent(value: unknown): value is StoredConsent {
  if (!isRecord(value) || !isRecord(value["choices"])) {
    return false;
  }
  const choices = value["choices"];
  return (
    typeof value["version"] === "number" &&
    typeof value["decidedAt"] === "string" &&
    typeof choices["statistics"] === "boolean" &&
    typeof choices["externalMedia"] === "boolean"
  );
}

export function parseStoredConsent(raw: string | null, now: number): StoredConsent | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredConsent(parsed) || parsed.version !== CONSENT_VERSION) {
      return null;
    }
    const decidedAt = Date.parse(parsed.decidedAt);
    const isExpired =
      Number.isNaN(decidedAt) || now - decidedAt > CONSENT_MAX_AGE_DAYS * MILLISECONDS_PER_DAY;
    return isExpired ? null : parsed;
  } catch {
    return null;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? memoryFallback;
  } catch {
    return memoryFallback;
  }
}

function writeRaw(value: string): void {
  memoryFallback = value;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    return;
  }
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export function getConsentSnapshot(): ConsentSnapshot {
  const raw = readRaw();
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  const stored = parseStoredConsent(raw, Date.now());
  cachedSnapshot = stored ? { status: "decided", consent: stored } : UNDECIDED_SNAPSHOT;
  return cachedSnapshot;
}

export function getServerConsentSnapshot(): ConsentSnapshot {
  return PENDING_SNAPSHOT;
}

export function subscribeToConsent(listener: () => void): () => void {
  listeners.add(listener);
  function handleStorage(event: StorageEvent) {
    if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
      listener();
    }
  }
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function saveConsent(choices: ConsentChoices): StoredConsent {
  const stored: StoredConsent = {
    version: CONSENT_VERSION,
    decidedAt: new Date().toISOString(),
    choices: { ...choices },
  };
  writeRaw(JSON.stringify(stored));
  notifyListeners();
  return stored;
}
