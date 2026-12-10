export const SINGLETON_DOCUMENTS = {
  homePage: { type: "homePage", id: "homePage", title: "Startseite" },
  brokerComparisonPage: { type: "brokerComparisonPage", id: "brokerComparisonPage", title: "Brokervergleich-Seite" },
  imprint: { type: "legalPage", id: "impressum", title: "Impressum" },
  privacyPolicy: { type: "legalPage", id: "datenschutz", title: "Datenschutz" },
  siteSettings: { type: "siteSettings", id: "siteSettings", title: "Einstellungen" },
} as const;

export const SINGLETON_TYPES: ReadonlySet<string> = new Set(
  Object.values(SINGLETON_DOCUMENTS).map((singleton) => singleton.type),
);

export const SINGLETON_IDS: ReadonlySet<string> = new Set(
  Object.values(SINGLETON_DOCUMENTS).map((singleton) => singleton.id),
);
