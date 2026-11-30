"use client";

import type { ReactNode } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";

interface CookieSettingsButtonProps {
  className: string;
  children: ReactNode;
}

export function CookieSettingsButton({ className, children }: CookieSettingsButtonProps) {
  const { openSettings, isSettingsOpen } = useConsent();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={isSettingsOpen}
      onClick={openSettings}
      className={className}
    >
      {children}
    </button>
  );
}
