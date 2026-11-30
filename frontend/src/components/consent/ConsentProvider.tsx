"use client";

import { createContext, use, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { ALL_OPTIONAL_CONSENT, NO_OPTIONAL_CONSENT } from "@/config/consent";
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  saveConsent,
  subscribeToConsent,
} from "@/lib/consent/store";
import type {
  ConsentChoices,
  ConsentStatus,
  OptionalConsentCategory,
} from "@/lib/consent/types";

interface ConsentContextValue {
  status: ConsentStatus;
  choices: ConsentChoices;
  isSettingsOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  saveChoices: (choices: ConsentChoices) => void;
  grant: (category: OptionalConsentCategory) => void;
  openSettings: () => void;
  closeSettings: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

interface ConsentProviderProps {
  children: ReactNode;
}

export function ConsentProvider({ children }: ConsentProviderProps) {
  const snapshot = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const choices = snapshot.status === "decided" ? snapshot.consent.choices : NO_OPTIONAL_CONSENT;

  function saveChoices(nextChoices: ConsentChoices) {
    saveConsent(nextChoices);
    setIsSettingsOpen(false);
  }

  const value: ConsentContextValue = {
    status: snapshot.status,
    choices,
    isSettingsOpen,
    acceptAll: () => saveChoices(ALL_OPTIONAL_CONSENT),
    rejectAll: () => saveChoices(NO_OPTIONAL_CONSENT),
    saveChoices,
    grant: (category) => saveChoices({ ...choices, [category]: true }),
    openSettings: () => setIsSettingsOpen(true),
    closeSettings: () => setIsSettingsOpen(false),
  };

  return <ConsentContext value={value}>{children}</ConsentContext>;
}

export function useConsent(): ConsentContextValue {
  const context = use(ConsentContext);
  if (!context) {
    throw new Error("useConsent must be used inside ConsentProvider");
  }
  return context;
}

export function useHasConsent(category: OptionalConsentCategory): boolean {
  const { status, choices } = useConsent();
  return status === "decided" && choices[category];
}
