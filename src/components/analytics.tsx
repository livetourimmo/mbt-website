"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GA_ID, readConsent, subscribeConsent, consentOnServer } from "@/lib/consent";

/**
 * Google Analytics 4, geladen erst nach ausdrücklicher Zustimmung.
 * Vorher wird kein Skript von Google geladen und kein Cookie gesetzt.
 * Seitenwechsel innerhalb der Website erfasst GA4 selbst (erweiterte Messung).
 */
export default function Analytics() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, consentOnServer);

  if (!GA_ID || consent !== "granted") return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
      </Script>
    </>
  );
}
