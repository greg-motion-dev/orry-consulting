import { defineArrayMember, defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons/Home";

const HERO_BADGE_ICONS = [
  { title: "Sparschwein", value: "piggyBank" },
  { title: "Euro", value: "euro" },
  { title: "Wachstumskurve", value: "growthChart" },
];

const HERO_BADGE_POSITIONS = [
  { title: "Oben rechts", value: "topRight" },
  { title: "Mitte links", value: "middleLeft" },
  { title: "Unten rechts", value: "bottomRight" },
];

const ABOUT_PILLAR_ICONS = [
  { title: "Herz", value: "heart" },
  { title: "Uhr", value: "clock" },
  { title: "Stern", value: "star" },
];

function readValues(items: unknown[] | undefined, fieldName: string): unknown[] {
  return (items ?? []).map((item) =>
    typeof item === "object" && item !== null ? Reflect.get(item, fieldName) : undefined,
  );
}

export const homePage = defineType({
  name: "homePage",
  title: "Startseite",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "calculator", title: "Rechner" },
    { name: "ratgeber", title: "Ratgeber" },
    { name: "about", title: "Über mich" },
    { name: "tiktok", title: "TikTok" },
    { name: "newsletter", title: "Newsletter" },
    { name: "faq", title: "FAQ" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "headlineStart", title: "Überschrift: Anfang", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineHighlight", title: "Überschrift: hervorgehoben", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineEnd", title: "Überschrift: Ende", type: "string" }),
        defineField({ name: "lead", title: "Einstiegsfrage", type: "string" }),
        defineField({ name: "body", title: "Text", type: "text", rows: 4 }),
        defineField({ name: "primaryCta", title: "Hauptbutton", type: "callToAction", validation: (rule) => rule.required() }),
        defineField({ name: "secondaryCta", title: "Zweiter Button", type: "callToAction" }),
        defineField({ name: "portrait", title: "Porträt", type: "accessibleImage", validation: (rule) => rule.required() }),
        defineField({
          name: "badges",
          title: "Badges um das Porträt",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "heroBadge",
              fields: [
                defineField({ name: "label", title: "Titel", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "description", title: "Beschreibung", type: "string" }),
                defineField({ name: "href", title: "Ziel", description: "Zum Beispiel /rechner/sparrechner", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "icon", title: "Symbol", type: "string", options: { list: HERO_BADGE_ICONS }, validation: (rule) => rule.required() }),
                defineField({
                  name: "tone",
                  title: "Farbe",
                  type: "string",
                  options: { list: [{ title: "Cyan", value: "cyan" }, { title: "Koralle", value: "coral" }], layout: "radio", direction: "horizontal" },
                  initialValue: "cyan",
                  validation: (rule) => rule.required(),
                }),
                defineField({ name: "position", title: "Position", type: "string", options: { list: HERO_BADGE_POSITIONS }, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "label", subtitle: "href" } },
            }),
          ],
          validation: (rule) =>
            rule.max(3).custom((badges) => {
              const positions = readValues(badges, "position").filter(Boolean);
              return new Set(positions).size === positions.length ? true : "Jede Position darf nur einmal vorkommen.";
            }),
        }),
      ],
    }),
    defineField({
      name: "calculator",
      title: "Rechner",
      type: "object",
      group: "calculator",
      fields: [
        defineField({ name: "headingPrefix", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Absätze", type: "array", of: [defineArrayMember({ type: "text", rows: 3 })] }),
      ],
    }),
    defineField({
      name: "ratgeber",
      title: "Ratgeber",
      type: "object",
      group: "ratgeber",
      fields: [
        defineField({ name: "heading", title: "Überschrift", type: "sectionHeading", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Einleitung", type: "text", rows: 2 }),
        defineField({ name: "allArticlesCta", title: "Button zu allen Artikeln", type: "callToAction", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "about",
      title: "Über mich",
      type: "object",
      group: "about",
      fields: [
        defineField({ name: "heading", title: "Überschrift", type: "sectionHeading", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Einleitung", type: "text", rows: 3 }),
        defineField({
          name: "pillars",
          title: "Werte",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "aboutPillar",
              fields: [
                defineField({ name: "icon", title: "Symbol", type: "string", options: { list: ABOUT_PILLAR_ICONS }, validation: (rule) => rule.required() }),
                defineField({ name: "title", title: "Titel", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "text", title: "Text", type: "text", rows: 2, validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: "title", subtitle: "text" } },
            }),
          ],
          validation: (rule) => rule.max(3),
        }),
        defineField({ name: "portrait", title: "Porträt", type: "accessibleImage", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "tiktok",
      title: "TikTok",
      type: "object",
      group: "tiktok",
      description: "Der Link zum Profil kommt aus „Einstellungen → Social Media“.",
      fields: [
        defineField({ name: "title", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "intro", title: "Einleitung", type: "text", rows: 2 }),
        defineField({
          name: "username",
          title: "TikTok-Name ohne @",
          type: "string",
          validation: (rule) => rule.required().regex(/^[\w.]+$/, { name: "TikTok-Name" }),
        }),
        defineField({ name: "moreVideosLabel", title: "Button-Beschriftung", type: "string", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "newsletter",
      title: "Newsletter",
      type: "object",
      group: "newsletter",
      fields: [
        defineField({ name: "badge", title: "Label über der Überschrift", type: "string" }),
        defineField({ name: "headline", title: "Überschrift", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineHighlight", title: "Hervorgehobener Teil", type: "string" }),
        defineField({ name: "lead", title: "Einleitung", type: "text", rows: 2 }),
        defineField({ name: "emailLabel", title: "Beschriftung E-Mail-Feld", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "emailPlaceholder", title: "Platzhalter E-Mail-Feld", type: "string" }),
        defineField({ name: "submitLabel", title: "Button-Beschriftung", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "reassurance", title: "Hinweis unter dem Formular", type: "string" }),
        defineField({ name: "doubleOptInNotice", title: "Hinweis zur Bestätigungs-E-Mail", type: "text", rows: 2, validation: (rule) => rule.required() }),
        defineField({ name: "comingSoonNotice", title: "Hinweis, solange die Anmeldung nicht aktiv ist", type: "string" }),
        defineField({ name: "illustration", title: "Bild", type: "accessibleImage" }),
      ],
    }),
    defineField({
      name: "faq",
      title: "FAQ",
      type: "object",
      group: "faq",
      description: "Die Fragen selbst pflegst du unter „FAQ“ mit „Anzeigen auf: Startseite“.",
      fields: [
        defineField({ name: "headlineFirstLine", title: "Überschrift: erste Zeile", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineSecondLinePrefix", title: "Überschrift: zweite Zeile", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headlineHighlight", title: "Überschrift: hervorgehoben", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "lead", title: "Einleitung", type: "string" }),
        defineField({ name: "body", title: "Text", type: "text", rows: 3 }),
        defineField({ name: "background", title: "Hintergrundbild", type: "accessibleImage" }),
        defineField({ name: "cutout", title: "Freigestelltes Porträt (PNG mit Transparenz)", type: "accessibleImage" }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Startseite" }),
  },
});
