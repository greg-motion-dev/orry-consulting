"use client";

import { useId, useState } from "react";
import type {
  ChangeEvent,
  CSSProperties,
  FocusEvent,
  KeyboardEvent,
} from "react";
import { useTermInfo } from "@/components/calculator/useTermInfo";
import { CALCULATOR_FIELDS } from "@/config/calculator";
import type { CalculatorField } from "@/config/calculator";
import { clampFieldValue } from "@/lib/calculator/values";
import { formatNumber, parseGermanNumber } from "@/lib/format";

interface NumberSliderFieldProps {
  field: CalculatorField;
  value: number;
  onChange: (field: CalculatorField, value: number) => void;
}

function formatValueText(
  value: number,
  unit: string,
  fractionDigits: number,
): string {
  return `${formatNumber(value, fractionDigits)} ${unit}`;
}

export function NumberSliderField({
  field,
  value,
  onChange,
}: NumberSliderFieldProps) {
  const config = CALCULATOR_FIELDS[field];
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const hintId = `${baseId}-hint`;
  const [draft, setDraft] = useState<string | null>(null);
  const termInfo = useTermInfo(field, "pt-2");

  const displayValue = draft ?? formatNumber(value, config.fractionDigits);
  const sliderValue = Math.min(value, config.sliderMax);
  const fillPercent =
    ((sliderValue - config.min) / (config.sliderMax - config.min)) * 100;

  function commit(rawText: string) {
    const parsed = parseGermanNumber(rawText);
    onChange(field, clampFieldValue(field, parsed ?? config.min));
    setDraft(null);
  }

  function handleTextChange(event: ChangeEvent<HTMLInputElement>) {
    const nextText = event.target.value;
    setDraft(nextText);
    const parsed = parseGermanNumber(nextText);
    if (parsed !== null && parsed >= config.min && parsed <= config.max) {
      onChange(field, parsed);
    }
  }

  function handleTextFocus(event: FocusEvent<HTMLInputElement>) {
    setDraft(formatNumber(value, config.fractionDigits));
    event.target.select();
  }

  function handleTextBlur(event: FocusEvent<HTMLInputElement>) {
    commit(event.target.value);
  }

  function handleTextKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      commit(event.currentTarget.value);
      event.currentTarget.blur();
    }
  }

  function handleSliderChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(field, clampFieldValue(field, Number(event.target.value)));
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-balance">
              <label htmlFor={inputId} className="mr-1 font-medium text-ink">
                {config.label}
              </label>
              {termInfo.button}
            </span>
            {config.hint ? (
              <span id={hintId} className="text-xs text-ink-muted">
                {config.hint}
              </span>
            ) : null}
          </div>
          <div className="relative flex shrink-0 items-center">
            <input
              id={inputId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={displayValue}
              onChange={handleTextChange}
              onFocus={handleTextFocus}
              onBlur={handleTextBlur}
              onKeyDown={handleTextKeyDown}
              {...(config.hint ? { "aria-describedby": hintId } : {})}
              className={`w-32 rounded-xl border-2 border-ink-muted/70 bg-surface py-2 pl-3 text-right font-medium tabular-nums text-ink transition-colors hover:border-brand-cyan focus:border-brand-cyan focus:outline-none focus-visible:ring-3 focus-visible:ring-brand-cyan/25 ${
                config.unit === "Jahre" ? "pr-14" : "pr-8"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 text-sm text-ink-muted"
            >
              {config.unit}
            </span>
          </div>
        </div>
        {termInfo.definition}
      </div>
      <input
        type="range"
        min={config.min}
        max={config.sliderMax}
        step={config.step}
        value={sliderValue}
        onChange={handleSliderChange}
        aria-label={config.label}
        aria-valuetext={formatValueText(
          value,
          config.unit,
          config.fractionDigits,
        )}
        style={{ "--fill": `${fillPercent}%` } as CSSProperties}
        className="calculator-range"
      />
    </div>
  );
}
