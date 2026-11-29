export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

export type SocialPlatform = "tiktok" | "youtube" | "instagram";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const MAIN_NAV_LINKS: readonly NavLink[] = [
  { label: "Wissen", href: "/wissen" },
  { label: "Rechner", href: "/rechner" },
  { label: "Vergleich", href: "/vergleich/depot" },
  { label: "Über mich", href: "/#ueber-mich" },
];

export const STARTER_GUIDE_LINK: NavLink = {
  label: "Starter Guide",
  href: "/starter-guide",
};

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Entdecken",
    links: [
      { label: "Wissen", href: "/wissen" },
      { label: "Rechner", href: "/rechner" },
      { label: "Vergleiche", href: "/vergleich/depot" },
      { label: "Über mich", href: "/#ueber-mich" },
    ],
  },
  {
    title: "Mehr für dich",
    links: [
      { label: "Starter Guide", href: "/starter-guide" },
      { label: "Newsletter", href: "/#newsletter" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "Impressum", href: "/impressum" },
    ],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { platform: "tiktok", label: "Orryana auf TikTok", href: "#" },
  { platform: "youtube", label: "Orryana auf YouTube", href: "#" },
  { platform: "instagram", label: "Orryana auf Instagram", href: "#" },
];

export const SITE_TAGLINE = "Investieren verstehen. Selbstbestimmt entscheiden.";
