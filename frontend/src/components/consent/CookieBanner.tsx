"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useId } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import {
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  TEXT_LINK_CLASS,
} from "@/components/consent/consent-styles";
import { CONSENT_COPY } from "@/config/consent";

export function CookieBanner() {
  const titleId = useId();
  const { status, isSettingsOpen, acceptAll, rejectAll, openSettings } = useConsent();
  const isVisible = status === "undecided" && !isSettingsOpen;

  return (
    <AnimatePresence>
      {isVisible && (
        <m.section
          key="cookie-banner"
          aria-labelledby={titleId}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-4xl rounded-3xl bg-surface p-5 text-ink shadow-[0_20px_60px_-20px_rgb(17_24_28/0.45)] ring-1 ring-ink/5 sm:inset-x-6 sm:bottom-6 sm:p-7"
        >
          <h2 id={titleId} className="text-lg font-bold">
            {CONSENT_COPY.bannerTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {CONSENT_COPY.bannerText}
          </p>
          <p className="mt-3 flex gap-4 text-sm">
            <Link href="/datenschutz" className={TEXT_LINK_CLASS}>
              {CONSENT_COPY.privacyLinkLabel}
            </Link>
            <Link href="/impressum" className={TEXT_LINK_CLASS}>
              {CONSENT_COPY.imprintLinkLabel}
            </Link>
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <button type="button" onClick={acceptAll} className={`${PRIMARY_BUTTON_CLASS} px-3`}>
              {CONSENT_COPY.acceptAll}
            </button>
            <button type="button" onClick={rejectAll} className={`${PRIMARY_BUTTON_CLASS} px-3`}>
              {CONSENT_COPY.rejectAll}
            </button>
            <button
              type="button"
              onClick={openSettings}
              className={`${SECONDARY_BUTTON_CLASS} col-span-2 sm:col-span-1`}
            >
              {CONSENT_COPY.openSettings}
            </button>
          </div>
        </m.section>
      )}
    </AnimatePresence>
  );
}
