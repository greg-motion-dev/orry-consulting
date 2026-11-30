"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useConsent, useHasConsent } from "@/components/consent/ConsentProvider";
import {
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  TEXT_LINK_CLASS,
} from "@/components/consent/consent-styles";
import { CONSENT_COPY } from "@/config/consent";
import type { OptionalConsentCategory } from "@/lib/consent/types";

interface ConsentGateProps {
  category: OptionalConsentCategory;
  serviceName: string;
  children: ReactNode;
  preview?: ReactNode;
  className?: string;
}

export function ConsentGate({
  category,
  serviceName,
  children,
  preview,
  className = "",
}: ConsentGateProps) {
  const hasConsent = useHasConsent(category);
  const { grant, openSettings } = useConsent();

  if (hasConsent) {
    return children;
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-3xl bg-surface-subtle p-6 text-center ${className}`}
    >
      {preview}
      <p className="font-semibold">{CONSENT_COPY.externalContentTitle}</p>
      <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
        Hier wird ein Inhalt von {serviceName} angezeigt. Beim Laden werden Daten wie deine
        IP-Adresse an {serviceName} übertragen. Mehr dazu in der{" "}
        <Link href="/datenschutz" className={TEXT_LINK_CLASS}>
          {CONSENT_COPY.privacyLinkLabel}
        </Link>
        .
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => grant(category)} className={PRIMARY_BUTTON_CLASS}>
          {CONSENT_COPY.loadExternalContent}
        </button>
        <button type="button" onClick={openSettings} className={SECONDARY_BUTTON_CLASS}>
          {CONSENT_COPY.openSettings}
        </button>
      </div>
    </div>
  );
}
