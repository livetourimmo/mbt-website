"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { GA_ID, readConsent, subscribeConsent, consentOnServer } from "@/lib/consent";

/**
 * Google Tag Manager bzw. Google Analytics 4, geladen erst nach ausdrücklicher
 * Zustimmung. Vorher wird kein Skript von Google geladen und kein Cookie gesetzt.
 * Werbe-Speicher bleibt per Consent Mode immer verweigert, nur die Statistik ist erlaubt.
 * Seitenwechsel innerhalb der Website erfasst GA4 selbst (erweiterte Messung).
 */
export default function Analytics() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, consentOnServer);

  if (!GA_ID || consent !== "granted") return null;

  const consentDefaults = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });`;

  // Google Tag Manager: Container lädt die darin hinterlegten Tags (Google Analytics)
  if (GA_ID.startsWith("GTM-")) {
    return (
      <Script id="gtm-init" strategy="afterInteractive">
        {`${consentDefaults}
dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
var s = document.createElement('script');
s.async = true;
s.src = 'https://www.googletagmanager.com/gtm.js?id=${GA_ID}';
document.head.appendChild(s);`}
      </Script>
    );
  }

  // Direkt Google Analytics 4
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`${consentDefaults}
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
      </Script>
    </>
  );
}
