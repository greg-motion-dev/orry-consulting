"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { PRIMARY_BUTTON_CLASS, TEXT_LINK_CLASS } from "@/components/consent/consent-styles";
import { CALCULATOR_MODES } from "@/config/calculator";
import type { CalculatorMode, CalculatorValues } from "@/config/calculator";
import {
  MAX_SCENARIOS,
  SCENARIO_NAME_MAX_LENGTH,
  deleteScenario,
  getScenarioSnapshot,
  getServerScenarioSnapshot,
  saveScenario,
  subscribeToScenarios,
} from "@/lib/calculator/scenarios";
import type { SavedScenario } from "@/lib/calculator/scenarios";
import { buildCalculatorHref } from "@/lib/calculator/values";
import { formatEuro } from "@/lib/format";

interface ScenarioPanelProps {
  mode: CalculatorMode;
  values: CalculatorValues;
  onLoad: (values: CalculatorValues) => void;
}

type SaveStatus = "idle" | "saved" | "failed";

const SAVED_AT_FORMAT = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium" });

function describeScenario({ mode, values }: SavedScenario): string {
  const years = values.years === 1 ? "1 Jahr" : `${values.years} Jahre`;
  const amount =
    mode === "compound" ? `${formatEuro(values.monthlyContribution)} / Monat` : `Ziel ${formatEuro(values.targetAmount)}`;
  return `${CALCULATOR_MODES[mode].title} · ${amount} · ${years}`;
}

export function ScenarioPanel({ mode, values, onLoad }: ScenarioPanelProps) {
  const router = useRouter();
  const headingId = useId();
  const nameInputId = useId();
  const snapshot = useSyncExternalStore(subscribeToScenarios, getScenarioSnapshot, getServerScenarioSnapshot);
  const [name, setName] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  if (snapshot.status === "pending") {
    return null;
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
    setSaveStatus("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const isSaved = saveScenario(name, mode, values);
    setSaveStatus(isSaved ? "saved" : "failed");
    if (isSaved) {
      setName("");
    }
  }

  function handleLoad(scenario: SavedScenario) {
    if (scenario.mode === mode) {
      onLoad(scenario.values);
      window.scrollTo({ top: 0 });
    } else {
      router.push(buildCalculatorHref(scenario.mode, scenario.values));
    }
  }

  const scenarios = snapshot.status === "ready" ? snapshot.scenarios : [];
  const isFull = scenarios.length >= MAX_SCENARIOS;

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-6 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-ink/5 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 id={headingId} className="text-2xl font-bold tracking-tight">
          Deine <span className="text-brand-cyan">Szenarien</span>
        </h2>
        <p className="text-sm leading-relaxed text-ink-muted">
          Speichere deine aktuelle Berechnung, um sie später wieder aufzurufen. Deine Szenarien bleiben nur in diesem
          Browser und werden nicht an uns übertragen.
        </p>
      </div>

      {snapshot.status === "unavailable" ? (
        <p className="rounded-2xl bg-canvas p-4 text-sm text-ink-muted">
          Dein Browser erlaubt gerade keine lokale Speicherung, zum Beispiel im privaten Modus. Nutze stattdessen „Link
          kopieren“, um deine Berechnung zu sichern.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label htmlFor={nameInputId} className="text-sm font-medium text-ink">
            Name des Szenarios <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id={nameInputId}
              type="text"
              value={name}
              onChange={handleNameChange}
              maxLength={SCENARIO_NAME_MAX_LENGTH}
              placeholder="z. B. Notgroschen"
              disabled={isFull}
              className="min-h-11 w-full rounded-full border border-surface-subtle bg-canvas px-5 text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-brand-cyan disabled:cursor-not-allowed sm:max-w-sm"
            />
            <button
              type="submit"
              disabled={isFull}
              className={`${PRIMARY_BUTTON_CLASS} shrink-0 disabled:cursor-not-allowed disabled:bg-brand-cyan/50`}
            >
              Szenario speichern
            </button>
          </div>
          <p aria-live="polite" className="text-sm text-ink-muted">
            {isFull
              ? `Du hast ${MAX_SCENARIOS} Szenarien gespeichert. Lösche eins, um ein neues zu speichern.`
              : null}
            {!isFull && saveStatus === "saved" ? "Szenario gespeichert." : null}
            {!isFull && saveStatus === "failed" ? "Speichern hat nicht geklappt. Bitte versuche es noch einmal." : null}
          </p>
        </form>
      )}

      {scenarios.length > 0 ? (
        <ul className="flex flex-col divide-y divide-surface-subtle border-t border-surface-subtle">
          {scenarios.map((scenario) => (
            <li
              key={scenario.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="truncate font-semibold text-ink">{scenario.name}</p>
                <p className="text-sm text-ink-muted tabular-nums">
                  {describeScenario(scenario)} · gespeichert am {SAVED_AT_FORMAT.format(new Date(scenario.savedAt))}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-5 text-sm">
                <button
                  type="button"
                  onClick={() => handleLoad(scenario)}
                  aria-label={`Szenario „${scenario.name}“ laden`}
                  className={`${TEXT_LINK_CLASS} cursor-pointer`}
                >
                  Laden
                </button>
                <button
                  type="button"
                  onClick={() => deleteScenario(scenario.id)}
                  aria-label={`Szenario „${scenario.name}“ löschen`}
                  className={`${TEXT_LINK_CLASS} cursor-pointer text-ink-muted`}
                >
                  Löschen
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
