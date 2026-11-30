"use client";

import Script from "next/script";
import { useEffect } from "react";
import { useHasConsent } from "@/components/consent/ConsentProvider";
import { removeGoogleAnalyticsCookies } from "@/lib/consent/analytics-cookies";

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

function getMeasurementId(): string | null {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return id && MEASUREMENT_ID_PATTERN.test(id) ? id : null;
}

function buildInitScript(measurementId: string): string {
  return [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){window.dataLayer.push(arguments);}",
    "window.gtag = gtag;",
    "gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });",
    "gtag('js', new Date());",
    `gtag('config', '${measurementId}', { allow_google_signals: false, allow_ad_personalization_signals: false });`,
  ].join("\n");
}

export function GoogleAnalytics() {
  const hasConsent = useHasConsent("statistics");
  const measurementId = getMeasurementId();

  useEffect(() => {
    if (!measurementId) {
      return;
    }
    Reflect.set(window, `ga-disable-${measurementId}`, !hasConsent);
    if (!hasConsent) {
      removeGoogleAnalyticsCookies();
    }
  }, [hasConsent, measurementId]);

  if (!measurementId || !hasConsent) {
    return null;
  }

  return (
    <>
      <Script
        id="google-analytics-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {buildInitScript(measurementId)}
      </Script>
    </>
  );
}
