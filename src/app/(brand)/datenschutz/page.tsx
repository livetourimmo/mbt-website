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

      <Abschnitt id="cookies" titel="Cookies, Tracking und eingebundene Inhalte">
        <p>
          Diese Website verwendet keine Cookies und speichert auch sonst nichts
          in Ihrem Browser. Es gibt keine Besucherstatistik, keine Analyse- oder
          Werbedienste und kein Profiling. Darum erscheint auch kein
          Cookie-Hinweis.
        </p>
        <p>
          Schriften, Bilder und Videos werden direkt von dieser Website
          ausgeliefert. Es werden keine Inhalte von Drittanbietern wie Google
          Fonts, YouTube oder Kartendiensten eingebunden, die beim Seitenaufruf
          Daten über Sie erhalten könnten.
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
          Vercel und Resend haben ihren Sitz in den USA. Ihre Angaben können
          deshalb auch dort bearbeitet werden. Die Bekanntgabe stützt sich auf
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
