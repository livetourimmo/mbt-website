"use client";

/*
 * Einwilligung für Google Analytics. Die Wahl liegt im localStorage des
 * Besuchers (technisch nötig, um sie sich zu merken; kein Tracking).
 * Ohne gesetzte Mess-ID gibt es nichts einzuwilligen: dann kein Banner.
 *
 * GA_ID ist entweder ein Google-Tag-Manager-Container (GTM-…), in dem
 * Google Analytics hinterlegt ist, oder direkt eine GA4-Mess-ID (G-…).
 * Die ID ist ohnehin öffentlich (steht im Quelltext jeder Seite) und darf
 * darum hier stehen; NEXT_PUBLIC_GA_ID in Vercel überschreibt sie.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "GTM-PJ3WJMJ9";

export type Consent = "granted" | "denied";

const KEY = "mbt-cookie-consent";
const CHANGE = "mbt-consent-change";
const OPEN = "mbt-consent-open";

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  const before = readConsent();
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Privater Modus o. ä.: Wahl gilt dann nur für diesen Seitenaufruf
  }
  if (value === "denied") {
    removeGaCookies();
    // Einmal geladenes Analytics lässt sich nicht entladen: neu laden, damit es sicher weg ist
    if (before === "granted") window.location.reload();
  }
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE, { detail: value }));
}

/** Für useSyncExternalStore: meldet Änderungen, auch aus anderen Tabs. */
export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Auf dem Server ist die Wahl unbekannt: dann nichts anzeigen und nichts laden. */
export const consentOnServer = () => "pending" as const;

/** Öffnet den Banner erneut, z. B. über «Cookie-Einstellungen» im Footer. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN));
}

export function onConsentOpen(handler: () => void) {
  window.addEventListener(OPEN, handler);
  return () => window.removeEventListener(OPEN, handler);
}

function removeGaCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!name.startsWith("_ga")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}
