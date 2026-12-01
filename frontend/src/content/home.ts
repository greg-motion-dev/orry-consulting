import type { StaticImageData } from "next/image";
import heroPortrait from "@/assets/images/portraits/hero.jpeg";
import { CALCULATOR_MODES } from "@/config/calculator";

export type HeroBadgeIcon = "piggyBank" | "euro" | "growthChart";

export type HeroBadgeTone = "coral" | "cyan";

export type HeroBadgePosition = "topRight" | "middleLeft" | "bottomRight";

export interface HeroBadge {
  label: string;
  description: string;
  href: string;
  icon: HeroBadgeIcon;
  tone: HeroBadgeTone;
  position: HeroBadgePosition;
}

export interface HeroCallToAction {
  label: string;
  href: string;
}

export interface HeroContent {
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd: string;
  lead: string;
  body: string;
  primaryCta: HeroCallToAction;
  secondaryCta: HeroCallToAction;
  portrait: StaticImageData;
  portraitAlt: string;
  badges: readonly HeroBadge[];
}

export const HERO_CONTENT: HeroContent = {
  headlineStart: "Vom Nullpunkt zum",
  headlineHighlight: "sechsstelligen",
  headlineEnd: "Aktiendepot",
  lead: "Ihr wollt investieren, aber fangt bei null an?",
  body: "Genau da war ich 2017 auch: kein Finanzhintergrund, keine reichen Eltern, keine Ahnung von Aktien. Hier zeige ich euch alles, was ich mir damals selbst beibringen musste – verständlich, ehrlich und ohne Umwege.",
  primaryCta: { label: "Jetzt loslegen", href: "/rechner" },
  secondaryCta: { label: "Wie alles begann", href: "/#ueber-mich" },
  portrait: heroPortrait,
  portraitAlt: "Orryana im korallroten Blazer vor einem türkisfarbenen Hintergrund",
  badges: [
    {
      label: "Sparplan-Rechner",
      description: "Lege Sparziele fest",
      href: CALCULATOR_MODES.savingsGoal.path,
      icon: "piggyBank",
      tone: "coral",
      position: "topRight",
    },
    {
      label: "Broker-Vergleich",
      description: "Broker persönlich getestet",
      href: "/vergleich/depot",
      icon: "euro",
      tone: "cyan",
      position: "middleLeft",
    },
    {
      label: "Zinseszins-Rechner",
      description: "Berechne dein Wachstum",
      href: CALCULATOR_MODES.compound.path,
      icon: "growthChart",
      tone: "cyan",
      position: "bottomRight",
    },
  ],
};
