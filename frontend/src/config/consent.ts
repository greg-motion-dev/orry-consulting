import type { ConsentCategoryInfo, ConsentChoices } from "@/lib/consent/types";

export const CONSENT_STORAGE_KEY = "orryana-consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 365;

export const NO_OPTIONAL_CONSENT: ConsentChoices = {
  statistics: false,
  externalMedia: false,
};

export const ALL_OPTIONAL_CONSENT: ConsentChoices = {
  statistics: true,
  externalMedia: true,
};

export const CONSENT_CATEGORIES: readonly ConsentCategoryInfo[] = [
  {
    id: "necessary",
    title: "Technisch notwendig",
    description:
      "Diese Speicherungen sind für den Betrieb der Website erforderlich, zum Beispiel um deine Cookie-Auswahl zu speichern. Sie können nicht deaktiviert werden.",
    services: [
      {
        name: "Cookie-Einstellungen",
        provider: "Orryana",
        purpose: "Speichert deine Einwilligungsentscheidung.",
        storage: "Local Storage „orryana-consent“, 12 Monate",
      },
    ],
  },
  {
    id: "statistics",
    title: "Statistik / Analyse",
    description:
      "Hilft uns zu verstehen, wie Besucher:innen die Website nutzen, damit wir Inhalte verbessern können. Daten können dabei an Server in den USA übertragen werden.",
    services: [
      {
        name: "Google Analytics 4",
        provider: "Google Ireland Limited",
        purpose: "Anonymisierte Reichweitenmessung und Nutzungsstatistiken.",
        storage: "Cookies „_ga“ und „_ga_*“, bis zu 2 Jahre",
      },
    ],
  },
  {
    id: "externalMedia",
    title: "Externe Medien & Marketing",
    description:
      "Erlaubt das Laden von Inhalten externer Plattformen wie TikTok- oder YouTube-Videos. Dabei werden Daten wie deine IP-Adresse an den jeweiligen Anbieter übertragen.",
    services: [
      {
        name: "TikTok",
        provider: "TikTok Technology Limited",
        purpose: "Einbettung von TikTok-Videos.",
        storage: "Cookies des Anbieters, Laufzeit laut Anbieter",
      },
      {
        name: "YouTube",
        provider: "Google Ireland Limited",
        purpose: "Einbettung von YouTube-Videos.",
        storage: "Cookies des Anbieters, Laufzeit laut Anbieter",
      },
    ],
  },
];

export const CONSENT_COPY = {
  bannerTitle: "Cookies & Datenschutz",
  bannerText:
    "Wir verwenden technisch notwendige Speicherungen, damit diese Website funktioniert. Mit deiner Einwilligung nutzen wir außerdem Google Analytics zur Reichweitenmessung und laden externe Inhalte wie TikTok- und YouTube-Videos. Dabei können Daten an Anbieter in Drittländern wie den USA übertragen werden. Du kannst deine Auswahl jederzeit über „Cookie-Einstellungen“ im Footer ändern.",
  acceptAll: "Alle akzeptieren",
  rejectAll: "Nur notwendige",
  openSettings: "Einstellungen",
  settingsTitle: "Cookie-Einstellungen",
  settingsIntro:
    "Hier entscheidest du, welche Kategorien wir verwenden dürfen. Deine Auswahl kannst du jederzeit ändern oder widerrufen.",
  saveSelection: "Auswahl speichern",
  closeSettings: "Einstellungen schließen",
  alwaysActive: "Immer aktiv",
  privacyLinkLabel: "Datenschutzerklärung",
  imprintLinkLabel: "Impressum",
  externalContentTitle: "Externer Inhalt",
  loadExternalContent: "Inhalt laden",
} as const;
