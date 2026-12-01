import { CALCULATOR_MODES } from "@/config/calculator";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavSubLink extends NavLink {
  description: string;
}

export interface MainNavLink extends NavLink {
  children?: readonly NavSubLink[];
}

export type FooterEntry =
  | ({ type: "link" } & NavLink)
  | { type: "cookieSettings"; label: string };

export interface FooterColumn {
  title: string;
  entries: readonly FooterEntry[];
}

export type SocialPlatform = "tiktok" | "youtube" | "instagram";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export const MAIN_NAV_LINKS: readonly MainNavLink[] = [
  { label: "Wissen", href: "/wissen" },
  {
    label: "Rechner",
    href: "/rechner",
    children: [
      {
        label: CALCULATOR_MODES.compound.title,
        href: CALCULATOR_MODES.compound.path,
        description: "So wächst dein Vermögen mit Zinseszins",
      },
      {
        label: CALCULATOR_MODES.savingsGoal.title,
        href: CALCULATOR_MODES.savingsGoal.path,
        description: "So viel musst du für dein Ziel sparen",
      },
    ],
  },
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
    entries: [
      { type: "link", label: "Wissen", href: "/wissen" },
      { type: "link", label: "Rechner", href: "/rechner" },
      { type: "link", label: "Vergleiche", href: "/vergleich/depot" },
      { type: "link", label: "Über mich", href: "/#ueber-mich" },
    ],
  },
  {
    title: "Mehr für dich",
    entries: [
      { type: "link", label: "Starter Guide", href: "/starter-guide" },
      { type: "link", label: "Newsletter", href: "/#newsletter" },
      { type: "link", label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "Rechtliches",
    entries: [
      { type: "link", label: "Datenschutz", href: "/datenschutz" },
      { type: "link", label: "Impressum", href: "/impressum" },
      { type: "cookieSettings", label: "Cookie-Einstellungen" },
    ],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { platform: "tiktok", label: "Orryana auf TikTok", href: "https://www.tiktok.com/@orryana" },
  { platform: "youtube", label: "Orryana auf YouTube", href: "#" },
  { platform: "instagram", label: "Orryana auf Instagram", href: "#" },
];

export const SITE_TAGLINE = "Investieren verstehen. Selbstbestimmt entscheiden.";
