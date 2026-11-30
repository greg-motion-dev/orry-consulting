"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent, SyntheticEvent } from "react";
import { CloseIcon } from "@/components/icons/Icons";
import { useConsent } from "@/components/consent/ConsentProvider";
import {
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  TEXT_LINK_CLASS,
} from "@/components/consent/consent-styles";
import { CONSENT_CATEGORIES, CONSENT_COPY } from "@/config/consent";
import type {
  ConsentCategoryInfo,
  ConsentChoices,
  OptionalConsentCategory,
} from "@/lib/consent/types";

const SCROLL_LOCK_CLASS = "overflow-hidden";

export function CookieSettingsDialog() {
  const { isSettingsOpen } = useConsent();
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (isSettingsOpen && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
  }, [isSettingsOpen]);

  function restoreFocus() {
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target?.isConnected) {
      target.focus();
    }
  }

  return (
    <AnimatePresence onExitComplete={restoreFocus}>
      {isSettingsOpen && <SettingsDialogPanel key="cookie-settings" />}
    </AnimatePresence>
  );
}

function SettingsDialogPanel() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { choices, saveChoices, acceptAll, rejectAll, closeSettings } = useConsent();
  const [draft, setDraft] = useState<ConsentChoices>(choices);

  useEffect(() => {
    const dialog = dialogRef.current;
    const root = document.documentElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    root.classList.add(SCROLL_LOCK_CLASS);
    return () => {
      root.classList.remove(SCROLL_LOCK_CLASS);
    };
  }, []);

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    closeSettings();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeSettings();
    }
  }

  function toggleCategory(category: OptionalConsentCategory) {
    setDraft((current) => ({ ...current, [category]: !current[category] }));
  }

  return (
    <m.dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={closeSettings}
      onClick={handleBackdropClick}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-3xl bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/50"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl font-bold">
            {CONSENT_COPY.settingsTitle}
          </h2>
          <button
            type="button"
            aria-label={CONSENT_COPY.closeSettings}
            onClick={closeSettings}
            className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-cyan"
          >
            <CloseIcon className="size-6" />
          </button>
        </div>

        <p className="leading-relaxed text-ink-muted">
          {CONSENT_COPY.settingsIntro}{" "}
          <Link href="/datenschutz" className={TEXT_LINK_CLASS}>
            {CONSENT_COPY.privacyLinkLabel}
          </Link>
        </p>

        <ul className="flex flex-col gap-4">
          {CONSENT_CATEGORIES.map((category) => (
            <li key={category.id}>
              <ConsentCategoryCard
                category={category}
                isEnabled={category.id === "necessary" ? true : draft[category.id]}
                onToggle={toggleCategory}
              />
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={acceptAll} className={`${PRIMARY_BUTTON_CLASS} sm:flex-1`}>
            {CONSENT_COPY.acceptAll}
          </button>
          <button type="button" onClick={rejectAll} className={`${PRIMARY_BUTTON_CLASS} sm:flex-1`}>
            {CONSENT_COPY.rejectAll}
          </button>
          <button
            type="button"
            onClick={() => saveChoices(draft)}
            className={`${SECONDARY_BUTTON_CLASS} sm:flex-1`}
          >
            {CONSENT_COPY.saveSelection}
          </button>
        </div>
      </div>
    </m.dialog>
  );
}

interface ConsentCategoryCardProps {
  category: ConsentCategoryInfo;
  isEnabled: boolean;
  onToggle: (category: OptionalConsentCategory) => void;
}

function ConsentCategoryCard({ category, isEnabled, onToggle }: ConsentCategoryCardProps) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const categoryId = category.id;

  return (
    <div className="rounded-2xl bg-surface-subtle p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 id={titleId} className="font-semibold">
          {category.title}
        </h3>
        {categoryId === "necessary" ? (
          <span className="text-sm font-medium text-brand-cyan">{CONSENT_COPY.alwaysActive}</span>
        ) : (
          <ConsentSwitch
            isChecked={isEnabled}
            labelledBy={titleId}
            describedBy={descriptionId}
            onToggle={() => onToggle(categoryId)}
          />
        )}
      </div>
      <p id={descriptionId} className="mt-2 text-sm leading-relaxed text-ink-muted">
        {category.description}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {category.services.map((service) => (
          <li key={service.name} className="rounded-xl bg-surface px-4 py-3 text-sm">
            <p className="font-medium">
              {service.name} <span className="font-normal text-ink-muted">· {service.provider}</span>
            </p>
            <p className="mt-1 text-ink-muted">{service.purpose}</p>
            <p className="mt-1 text-ink-muted">{service.storage}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ConsentSwitchProps {
  isChecked: boolean;
  labelledBy: string;
  describedBy: string;
  onToggle: () => void;
}

function ConsentSwitch({ isChecked, labelledBy, describedBy, onToggle }: ConsentSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClick={onToggle}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan motion-reduce:transition-none ${
        isChecked ? "bg-brand-cyan" : "bg-ink-muted/40"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${
          isChecked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}
