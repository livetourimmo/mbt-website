import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzerklärung von MBT-Consulting: welche Daten beim Besuch der Website und bei Kontaktaufnahmen bearbeitet werden. Keine Cookies, kein Tracking.",
  alternates: { canonical: "/datenschutz" },
};

function Abschnitt({ id, titel, children }: { id?: string; titel: string; children: ReactNode }) {
  return (
    <>
      <h2 id={id} className="mt-12 scroll-mt-24 font-display text-[1.25rem] font-semibold text-ink">
        {titel}
      </h2>
      <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink-soft">{children}</div>
    </>
  );
}

export default function DatenschutzPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 md:px-10 md:py-32">
      <h1 className="font-display text-[2rem] font-semibold text-ink">Datenschutz</h1>
      <p className="mt-6 text-[16px] leading-relaxed text-ink-soft">
        Der Schutz Ihrer Daten ist mir wichtig. Diese Datenschutzerklärung
        informiert Sie, welche Personendaten beim Besuch dieser Website und bei
        einer Kontaktaufnahme bearbeitet werden, wozu das geschieht und welche
        Rechte Sie haben. Sie richtet sich nach dem Schweizer
        Datenschutzgesetz (DSG). Sie gilt für die Websites{" "}
        <span className="whitespace-nowrap">mbt-consulting.ch</span> und{" "}
        <span className="whitespace-nowrap">mbt-coaching.ch</span>.
      </p>

      <Abschnitt titel="Verantwortliche Stelle">
        <div className="space-y-1">
          <p>MBT-Consulting Tappolet, Markus Tappolet</p>
          <p>Seestrasse 40, 8330 Pfäffikon ZH</p>
          <p>
            <a href="mailto:kontakt@mbt-consulting.ch" className="underline decoration-hairline underline-offset-4 hover:text-ink">
              kontakt@mbt-consulting.ch
            </a>
          </p>
        </div>
        <p>
          Für Fragen zum Datenschutz und für die Wahrnehmung Ihrer Rechte
          erreichen Sie mich unter dieser Adresse.
        </p>
      </Abschnitt>

      <Abschnitt id="cookies" titel="Cookies und Google Analytics">
        <p>
          Mit Ihrer Einwilligung verwende ich Google Analytics, einen
          Webanalysedienst von Google. Er zeigt mir, welche Seiten wie oft
          gelesen werden, woher Besucherinnen und Besucher kommen (etwa über
          eine Suchmaschine oder einen Link) und mit welchen Geräten sie die
          Website nutzen. So kann ich die Website verbessern.
        </p>
        <p>
          Google Analytics wird erst geladen, wenn Sie im Cookie-Hinweis auf
          «Akzeptieren» klicken. Vorher werden keine Daten an Google übermittelt
          und keine Cookies gesetzt. Nach Ihrer Zustimmung setzt Google Cookies
          (Namen beginnend mit «_ga»), die Ihren Browser bei weiteren Besuchen
          wiedererkennen; sie werden höchstens zwei Jahre gespeichert. Dabei
          werden insbesondere die aufgerufenen Seiten, Datum und Uhrzeit,
          ungefährer Standort (Land, Region), Gerät, Browser und die
          verweisende Website erfasst. Google Analytics speichert keine
          IP-Adressen. Werbefunktionen und Google Signals sind ausgeschaltet;
          die Auswertung dient nicht der Werbung. In Google Analytics werden die
          Daten spätestens nach 14 Monaten gelöscht.
        </p>
        <p>
          Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
          Dublin 4, Irland. Die Daten können auch an Google LLC in den USA
          übermittelt werden (siehe «Bekanntgabe ins Ausland»).
        </p>
        <p>
          Sie können Ihre Einwilligung jederzeit widerrufen oder neu erteilen:
          über «Cookie-Einstellungen» unten auf jeder Seite. Ihre Wahl wird
          dafür im Speicher Ihres Browsers abgelegt. Darüber hinaus setzt diese
          Website keine Cookies.
        </p>
        <p>
          Schriften, Bilder und Videos werden direkt von dieser Website
          ausgeliefert. Abgesehen von Google Analytics nach Ihrer Einwilligung
          werden keine Inhalte von Drittanbietern wie Google Fonts, YouTube
          oder Kartendiensten eingebunden.
        </p>
      </Abschnitt>

      <Abschnitt titel="Besuch der Website und Hosting">
        <p>
          Die Website wird bei Vercel Inc. (440 N Barranca Ave #4133, Covina,
          CA 91723, USA) betrieben. Beim Aufruf einer Seite erfasst der
          Hosting-Anbieter automatisch technische Angaben in Server-Logfiles,
          etwa die IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene
          Seite und den verwendeten Browser.
        </p>
        <p>
          Diese Angaben sind nötig, um die Website sicher und stabil
          auszuliefern und Missbrauch abzuwehren. Sie werden nicht mit anderen
          Daten zusammengeführt, nicht für Auswertungen über Sie genutzt und
          nach kurzer Zeit automatisch gelöscht.
        </p>
      </Abschnitt>

      <Abschnitt titel="Kontaktformular, E-Mail und Telefon">
        <p>
          Wenn Sie mir über das Kontaktformular schreiben, bearbeite ich Ihren
          Namen, Ihre E-Mail-Adresse und Ihre Nachricht. Das Gleiche gilt für
          Angaben, die Sie mir per E-Mail oder telefonisch mitteilen. Ich nutze
          sie, um Ihre Anfrage zu beantworten und gegebenenfalls ein
          Kennenlerngespräch zu vereinbaren.
        </p>
      </Abschnitt>

      <Abschnitt titel="Feedback zum Buch">
        <p>
          Über das Feedbackformular auf der Seite zum Buch können Sie mir Ihre
          Rückmeldung senden, auf Wunsch mit Ihrem Namen. Ich nutze sie, um das
          Buch und meine Arbeit weiterzuentwickeln.
        </p>
        <p>
          Nur wenn Sie im Formular ausdrücklich zustimmen, veröffentliche ich
          Ihr Feedback als Rezension auf dieser Website oder in Unterlagen zum
          Buch, mit Ihrem Namen, falls Sie einen angegeben haben. Diese
          Zustimmung können Sie jederzeit per E-Mail widerrufen. Ich entferne
          die Rezension dann, soweit mir das möglich ist; bereits gedruckte
          Unterlagen kann ich nicht mehr ändern.
        </p>
      </Abschnitt>

      <Abschnitt titel="Versand der Formulare">
        <p>
          Nachrichten aus dem Kontakt- und dem Feedbackformular werden über den
          E-Mail-Dienst Resend (Resend Inc., USA) an mich zugestellt. Resend
          bearbeitet die Angaben dabei ausschliesslich in meinem Auftrag und nur
          für den Versand.
        </p>
      </Abschnitt>

      <Abschnitt titel="Bekanntgabe ins Ausland">
        <p>
          Vercel und Resend haben ihren Sitz in den USA, Google bearbeitet
          Daten aus Google Analytics auch dort. Ihre Angaben können deshalb in
          den USA bearbeitet werden. Die Bekanntgabe stützt sich auf
          das Swiss-U.S. Data Privacy Framework, soweit der Anbieter danach
          zertifiziert ist, und im Übrigen auf die
          Standarddatenschutzklauseln, die Bestandteil der Verträge mit diesen
          Anbietern sind.
        </p>
      </Abschnitt>

      <Abschnitt titel="Aufbewahrung">
        <p>
          Ihre Nachrichten bewahre ich so lange auf, wie es für die Bearbeitung
          Ihrer Anfrage und eine allfällige Zusammenarbeit nötig ist. Wo das
          Gesetz längere Aufbewahrungsfristen vorschreibt, etwa für
          Geschäftskorrespondenz, gelten diese. Danach werden die Daten
          gelöscht.
        </p>
      </Abschnitt>

      <Abschnitt titel="Ihre Rechte">
        <p>
          Sie können jederzeit Auskunft darüber verlangen, ob und welche Daten
          ich über Sie bearbeite. Sie können verlangen, dass unrichtige Daten
          berichtigt oder Ihre Daten gelöscht werden, der Bearbeitung
          widersprechen und Ihre Daten in einem gängigen Format herausverlangen.
          Eine erteilte Einwilligung können Sie jederzeit widerrufen.
        </p>
        <p>
          Wenden Sie sich dazu einfach an die oben genannte Adresse. Sind Sie
          mit meiner Antwort nicht einverstanden, können Sie sich an den
          Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)
          wenden.
        </p>
      </Abschnitt>

      <Abschnitt titel="Änderungen">
        <p>
          Diese Datenschutzerklärung kann angepasst werden, etwa wenn sich die
          Website oder die rechtlichen Vorgaben ändern. Es gilt die jeweils hier
          veröffentlichte Fassung.
        </p>
        <p>Stand: Dezember 2026</p>
      </Abschnitt>
    </section>
  );
}
