export interface ComingSoonLink {
  label: string;
  href: string;
}

export interface ComingSoonContent {
  breadcrumbLabel: string;
  title: string;
  titleHighlight: string;
  lead: string;
  linksTitle: string;
  links: readonly ComingSoonLink[];
}

export const STARTER_GUIDE_PAGE_CONTENT: ComingSoonContent = {
  breadcrumbLabel: "Starter Guide",
  title: "Dein Einstieg in die",
  titleHighlight: "Geldanlage",
  lead: "Der kostenlose Starter Guide ist gerade in Arbeit. Er zeigt dir verständlich und Schritt für Schritt, wie du deine Finanzen angehst.",
  linksTitle: "Damit kannst du schon heute starten",
  links: [
    { label: "Wissen entdecken", href: "/wissen" },
    { label: "Rechner ausprobieren", href: "/rechner" },
  ],
};

export const CONTACT_PAGE_CONTENT: ComingSoonContent = {
  breadcrumbLabel: "Kontakt",
  title: "Schreib mir",
  titleHighlight: "bald hier",
  lead: "Die Kontaktseite ist gerade in Arbeit. In Kürze findest du hier den direkten Weg zu mir.",
  linksTitle: "Bis dahin findest du mich hier",
  links: [
    { label: "Orryana auf TikTok", href: "https://www.tiktok.com/@orryana" },
    { label: "Zum Impressum", href: "/impressum" },
  ],
};
