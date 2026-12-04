"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  GA_ID,
  readConsent,
  writeConsent,
  onConsentOpen,
  subscribeConsent,
  consentOnServer,
} from "@/lib/consent";

/**
 * Cookie-Banner für Google Analytics. Erscheint nur, solange keine Wahl
 * getroffen wurde (und nur, wenn überhaupt eine Mess-ID gesetzt ist).
 * «Ablehnen» und «Akzeptieren» sind bewusst gleich gestaltet.
 */
export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, consentOnServer);
  // Über «Cookie-Einstellungen» im Footer wieder geöffnet
  const [reopened, setReopened] = useState(false);

  useEffect(() => onConsentOpen(() => setReopened(true)), []);

  if (!GA_ID || (consent !== null && !reopened)) return null;

  const choose = (value: "granted" | "denied") => {
    writeConsent(value);
    setReopened(false);
  };

  // Beide Wahlmöglichkeiten bewusst gleich gestaltet: Ablehnen ist so einfach wie Zustimmen
  const button =
    "flex-1 rounded-full border border-ink px-6 py-2.5 text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-paper sm:flex-none";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6 animate-rise motion-reduce:animate-none"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-hairline bg-paper p-5 text-ink shadow-[0_14px_40px_-12px_rgba(31,44,87,0.25)] sm:p-6">
        <p id="cookie-banner-title" className="font-display text-[17px] font-semibold">
          Einverstanden mit Cookies?
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-soft sm:text-[15px]">
          Mit Google Analytics sehe ich, welche Seiten gelesen werden. Google
          setzt dafür Cookies, die Daten können in die USA gehen. Ohne
          Zustimmung wird nichts geladen.{" "}
          <Link href="/datenschutz#cookies" className="underline underline-offset-4 hover:text-ink">
            Datenschutzerklärung
          </Link>
          <span className="max-sm:hidden">
            . Deine Wahl kannst du jederzeit im Footer unter «Cookie-Einstellungen» ändern.
          </span>
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => choose("denied")}
            className={button}
          >
            Ablehnen
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className={button}
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}
