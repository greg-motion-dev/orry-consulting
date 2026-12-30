import { CALCULATOR_INFO } from "@/config/calculator";
import type { CalculatorKind } from "@/config/calculator";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavSubLink extends NavLink {
  description: string;
  icon: CalculatorKind;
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
        label: CALCULATOR_INFO.compound.title,
        href: CALCULATOR_INFO.compound.path,
        icon: "compound",
        description: "So wächst dein Vermögen mit Zinseszins",
      },
      {
        label: CALCULATOR_INFO.savingsGoal.title,
        href: CALCULATOR_INFO.savingsGoal.path,
        icon: "savingsGoal",
        description: "So viel musst du für dein Ziel sparen",
      },
      {
        label: CALCULATOR_INFO.budget.title,
        href: CALCULATOR_INFO.budget.path,
        icon: "budget",
        description: "So teilst du dein Budget auf",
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
];

export const SITE_TAGLINE = "Investieren verstehen. Selbstbestimmt entscheiden.";
