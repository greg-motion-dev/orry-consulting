import { bulletBlock, textBlock } from "@/lib/portable-text";
import type { SpanInput } from "@/lib/portable-text";
import type { LegalBodyNode, LegalDetail, LegalPage, LegalPageSlug, LegalSection } from "@/lib/legal/types";

interface LegalEntity {
  name: string | null;
  address: string | null;
  email: string | null;
  phone: string | null;
  vatId: string | null;
  hostingProvider: string | null;
  serverLocation: string | null;
  logRetention: string | null;
  analyticsRetention: string | null;
}

const LEGAL_ENTITY: LegalEntity = {
  name: null,
  address: null,
  email: null,
  phone: null,
  vatId: null,
  hostingProvider: null,
  serverLocation: null,
  logRetention: null,
  analyticsRetention: null,
};

type SectionInput =
  | { type: "paragraph"; spans: readonly SpanInput[] }
  | { type: "bullets"; items: readonly string[] }
  | { type: "details"; details: readonly LegalDetail[] }
  | { type: "consentServices"; buttonLabel: string };

function paragraph(...spans: readonly SpanInput[]): SectionInput {
  return { type: "paragraph", spans };
}

function bullets(...items: readonly string[]): SectionInput {
  return { type: "bullets", items };
}

function details(...entries: readonly LegalDetail[]): SectionInput {
  return { type: "details", details: entries };
}

function detail(label: string, value: string | null, kind: LegalDetail["kind"] = "text"): LegalDetail {
  return { label, value, kind };
}

function toBodyNodes(input: SectionInput, key: string): LegalBodyNode[] {
  switch (input.type) {
    case "paragraph":
      return [textBlock(key, "normal", input.spans)];
    case "bullets":
      return input.items.map((item, index) => bulletBlock(`${key}-${index}`, [item]));
    case "details":
      return [{ _type: "legalDetails", _key: key, details: input.details }];
    case "consentServices":
      return [{ _type: "consentServices", _key: key, buttonLabel: input.buttonLabel }];
  }
}

function section(id: string, title: string, ...inputs: readonly SectionInput[]): LegalSection {
  return { id, title, body: inputs.flatMap((input, index) => toBodyNodes(input, `${id}-${index}`)) };
}

const NAME_DETAIL = detail("Name", LEGAL_ENTITY.name);
const ADDRESS_DETAIL = detail("Anschrift", LEGAL_ENTITY.address);
const EMAIL_DETAIL = detail("E-Mail", LEGAL_ENTITY.email, "email");
const PHONE_DETAIL = detail("Telefon", LEGAL_ENTITY.phone, "phone");

const IMPRINT: LegalPage = {
  slug: "impressum",
  title: "Impressum",
  subtitle: "Angaben gemäß § 5 DDG",
  metaDescription: "Impressum und Anbieterkennzeichnung von Orryana.",
  lastUpdated: "2026-12-07",
  isDraft: true,
  hasNumberedSections: false,
  sections: [
    section("anbieter", "Anbieter", details(NAME_DETAIL, ADDRESS_DETAIL)),
    section("kontakt", "Kontakt", details(EMAIL_DETAIL, PHONE_DETAIL)),
    section(
      "umsatzsteuer",
      "Umsatzsteuer-Identifikationsnummer",
      details(detail("USt-IdNr. gemäß § 27a UStG", LEGAL_ENTITY.vatId)),
    ),
    section(
      "redaktion",
      "Redaktionell verantwortlich",
      paragraph("Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 18 Abs. 2 MStV:"),
      details(NAME_DETAIL, ADDRESS_DETAIL),
    ),
    section(
      "keine-anlageberatung",
      "Keine Anlageberatung",
      paragraph(
        "Alle Inhalte, Vergleiche und Berechnungen auf dieser Website dienen ausschließlich zu Informations- und Bildungszwecken. Sie sind keine Anlage-, Steuer- oder Rechtsberatung und keine Aufforderung zum Kauf oder Verkauf von Finanzprodukten. Geldanlagen sind mit Risiken verbunden, bis hin zum Verlust des eingesetzten Kapitals.",
      ),
    ),
    section(
      "werbehinweis",
      "Werbehinweis",
      paragraph(
        "Mit * gekennzeichnete Links sind Affiliate-Links. Wenn du über einen solchen Link ein Angebot abschließt, können wir eine Provision erhalten. ",
        { text: "Zum Brokervergleich", href: "/vergleich/depot" },
      ),
    ),
    section(
      "haftung-inhalte",
      "Haftung für Inhalte",
      paragraph(
        "Für eigene Inhalte auf dieser Website sind wir nach den allgemeinen Gesetzen verantwortlich. Wir erstellen sie mit Sorgfalt, können aber keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität übernehmen. Wenn dir ein Fehler oder ein rechtswidriger Inhalt auffällt, gib uns bitte Bescheid.",
      ),
    ),
    section(
      "haftung-links",
      "Haftung für Links",
      paragraph(
        "Diese Website enthält Links zu externen Websites, auf deren Inhalte wir keinen Einfluss haben. Für diese Inhalte ist der jeweilige Anbieter verantwortlich. Sobald uns Rechtsverletzungen bekannt werden, entfernen wir die betroffenen Links.",
      ),
    ),
    section(
      "urheberrecht",
      "Urheberrecht",
      paragraph(
        "Die Inhalte dieser Website unterliegen dem deutschen Urheberrecht. Eine Nutzung außerhalb der gesetzlich erlaubten Fälle braucht die vorherige Zustimmung der jeweiligen Rechteinhaber:innen.",
      ),
    ),
    section(
      "streitbeilegung",
      "Verbraucherstreitbeilegung",
      paragraph(
        "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ),
    ),
  ],
};

const PRIVACY_POLICY: LegalPage = {
  slug: "datenschutz",
  title: "Datenschutzerklärung",
  subtitle: null,
  metaDescription: "Welche Daten Orryana verarbeitet, wofür das nötig ist und welche Rechte du hast.",
  lastUpdated: "2026-12-07",
  isDraft: true,
  hasNumberedSections: true,
  sections: [
    section(
      "verantwortlich",
      "Verantwortlich",
      paragraph("Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:"),
      details(NAME_DETAIL, ADDRESS_DETAIL, EMAIL_DETAIL),
    ),
    section(
      "hosting",
      "Hosting und Server-Logfiles",
      paragraph(
        "Wenn du diese Website aufrufst, verarbeitet unser Hosting-Anbieter technisch erforderliche Verbindungsdaten. Dazu können gehören:",
      ),
      bullets(
        "IP-Adresse",
        "Datum und Uhrzeit des Abrufs",
        "aufgerufene Adresse (URL) und zuvor besuchte Seite (Referrer)",
        "Browsertyp, Browserversion und Betriebssystem",
      ),
      paragraph(
        "Das ist nötig, um die Website auszuliefern und sie stabil und sicher zu betreiben. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO).",
      ),
      details(
        detail("Hosting-Anbieter", LEGAL_ENTITY.hostingProvider),
        detail("Serverstandort", LEGAL_ENTITY.serverLocation),
        detail("Speicherdauer der Logfiles", LEGAL_ENTITY.logRetention),
      ),
      paragraph(
        "Schriftarten liefern wir von unserem eigenen Webspace aus. Dabei wird keine Verbindung zu Google Fonts aufgebaut.",
      ),
    ),
    section(
      "rechner",
      "Rechner",
      paragraph(
        "Unsere Rechner arbeiten direkt in deinem Browser. Du brauchst kein Konto, und wir speichern deine Eingaben nicht in einer Datenbank.",
      ),
      paragraph(
        "Wenn du einen Link zu deiner Berechnung kopierst, stehen deine Werte in diesem Link. Wer ihn bekommt, kann sie sehen. Beim Öffnen des Links können die Werte als Teil der aufgerufenen Adresse in Server-Logfiles und, wenn du der Statistik zugestimmt hast, in Google Analytics erscheinen.",
      ),
    ),
    section(
      "cookies",
      "Cookies und lokale Speicherung",
      paragraph(
        "Technisch notwendige Speicherungen nutzen wir auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG. Deine Cookie-Auswahl speichern wir in deinem Browser, um deine Entscheidung zu beachten (Art. 6 Abs. 1 lit. f DSGVO).",
      ),
      paragraph(
        "Alle anderen Dienste laden wir erst, wenn du eingewilligt hast (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Diese Dienste sind vorgesehen:",
      ),
      { type: "consentServices", buttonLabel: "Cookie-Einstellungen öffnen" },
    ),
    section(
      "google-analytics",
      "Google Analytics 4",
      paragraph(
        "Mit deiner Einwilligung nutzen wir Google Analytics 4 der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Damit verstehen wir, wie die Website genutzt wird, zum Beispiel welche Seiten aufgerufen werden.",
      ),
      paragraph(
        "Google verarbeitet dabei unter anderem aufgerufene Seiten, Geräte- und Browserdaten, den ungefähren Standort und eine zufällige Kennung aus Cookies. Diese Daten sind pseudonym, nicht anonym. Google-Signale und personalisierte Werbung haben wir in der Einbindung deaktiviert.",
      ),
      paragraph(
        "Daten können auch an die Google LLC in den USA übertragen werden. Mehr dazu findest du in der ",
        { text: "Datenschutzerklärung von Google", href: "https://policies.google.com/privacy?hl=de" },
        ".",
      ),
      details(detail("Speicherdauer in Google Analytics", LEGAL_ENTITY.analyticsRetention)),
    ),
    section(
      "tiktok",
      "TikTok-Videos",
      paragraph(
        "Wir binden Inhalte von TikTok ein. Anbieter im Europäischen Wirtschaftsraum ist die TikTok Technology Limited, Irland. Bis du externen Medien zustimmst, siehst du nur eine lokale Vorschau, und es wird keine Verbindung zu TikTok aufgebaut.",
      ),
      paragraph(
        "Nach deiner Einwilligung erhält TikTok unter anderem deine IP-Adresse, Geräte- und Browserdaten und die Information, welche Seite du besuchst. TikTok kann Cookies setzen und die Daten mit deinem TikTok-Konto verknüpfen, wenn du dort angemeldet bist. Dabei können Daten auch in Länder außerhalb des Europäischen Wirtschaftsraums gelangen. Mehr dazu findest du in der ",
        {
          text: "Datenschutzerklärung von TikTok",
          href: "https://www.tiktok.com/legal/page/eea/privacy-policy/de",
        },
        ".",
      ),
    ),
    section(
      "newsletter",
      "Newsletter und Starter Guide",
      paragraph(
        "Die Anmeldung zum Newsletter und der Download des Starter Guides sind noch nicht aktiv. Über diese Formulare erheben wir derzeit keine Daten. Bevor wir sie freischalten, ergänzen wir hier den Versanddienst, die Rechtsgrundlage und die Speicherdauer.",
      ),
    ),
    section(
      "kontaktaufnahme",
      "Kontaktaufnahme",
      paragraph(
        "Wenn du uns schreibst oder anrufst, verarbeiten wir deine Angaben, um deine Anfrage zu beantworten. Rechtsgrundlage ist unser berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO) oder, wenn es um einen Vertrag geht, Art. 6 Abs. 1 lit. b DSGVO. Wir löschen die Daten, sobald sie nicht mehr nötig sind und keine gesetzlichen Aufbewahrungspflichten bestehen.",
      ),
    ),
    section(
      "externe-links",
      "Externe Links und Affiliate-Links",
      paragraph(
        "Wir verlinken auf Websites anderer Anbieter, zum Beispiel auf unser TikTok-Profil. Erst wenn du einen Link anklickst, werden Daten an den jeweiligen Anbieter übertragen. Dort gelten dessen Datenschutzhinweise.",
      ),
      paragraph(
        "Affiliate-Links kennzeichnen wir mit *. Derzeit sind noch keine Affiliate-Links aktiv. Bevor wir sie freischalten, ergänzen wir hier die beteiligten Partner und die Datenverarbeitung.",
      ),
    ),
    section(
      "rechte",
      "Deine Rechte",
      paragraph("Im Rahmen der gesetzlichen Voraussetzungen hast du folgende Rechte:"),
      bullets(
        "Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)",
        "Berichtigung falscher Daten (Art. 16 DSGVO)",
        "Löschung (Art. 17 DSGVO)",
        "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
        "Datenübertragbarkeit (Art. 20 DSGVO)",
        "Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)",
        "Beschwerde bei einer Datenschutz-Aufsichtsbehörde, zum Beispiel an deinem Wohnort (Art. 77 DSGVO)",
      ),
    ),
    section(
      "widerspruch",
      "Dein Widerspruchsrecht",
      paragraph({
        text: "Wenn wir Daten auf Grundlage unseres berechtigten Interesses verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), kannst du dem aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO). Der Verarbeitung für Direktwerbung kannst du jederzeit ohne Angabe von Gründen widersprechen.",
        strong: true,
      }),
    ),
  ],
};

export const LEGAL_PAGES: Record<LegalPageSlug, LegalPage> = {
  impressum: IMPRINT,
  datenschutz: PRIVACY_POLICY,
};
