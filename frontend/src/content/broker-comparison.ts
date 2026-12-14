import type { BrokerComparisonContent } from "@/lib/brokers/types";

export const DEFAULT_BROKER_COMPARISON_CONTENT: BrokerComparisonContent = {
  title: "Vergleich",
  titleHighlight: "Broker & Depots",
  subtitle: "Die besten Aktiendepots & Online-Broker",
  intro:
    "Mit einem Wertpapierdepot kannst du langfristig vom Wachstum der Weltwirtschaft profitieren und Vermögen aufbauen. Welches Depot dafür am besten zu dir passt, findest du in meinem Vergleich heraus – mit allen wichtigen Konditionen auf einen Blick und jedem Fachbegriff einfach erklärt.",
  editorialCard: {
    title: "Broker-Vergleich",
    points: ["Konditionen im Überblick", "Affiliate-Links klar gekennzeichnet"],
  },
  lastUpdated: { status: "pending" },
  filters: [
    { id: "all", label: "Alle" },
    { id: "beginnerFriendly", label: "Anfängerfreundlich" },
    { id: "etfSavingsPlan", label: "ETF-Sparplan" },
    { id: "free", label: "Kostenlos" },
  ],
  rows: [
    {
      id: "rating",
      label: "Testnote",
      explanation:
        "Meine Gesamtbewertung des Brokers von 1 bis 5 Sternen. Wie sie zustande kommt, erkläre ich weiter unten unter „So bewerte ich“.",
    },
    {
      id: "depot",
      label: "Depot",
      explanation:
        "Das Depot ist dein Wertpapierkonto. Darin liegen deine Aktien und ETFs – ähnlich wie Geld auf einem Girokonto.",
    },
    {
      id: "depotFee",
      label: "Depotgebühr",
      explanation:
        "Was du pro Jahr zahlst, nur damit dein Depot existiert – auch wenn du gar nichts kaufst oder verkaufst.",
    },
    {
      id: "orderFee",
      label: "Kosten pro Order",
      explanation:
        "Was ein einzelner Kauf oder Verkauf kostet, zum Beispiel wenn du einmalig 1.000 € in einen ETF investierst.",
    },
    {
      id: "etfSavingsPlanFee",
      label: "Ausführungskosten ETF-Sparplan",
      explanation:
        "Was jede automatische Ausführung deines ETF-Sparplans kostet. Bei einem monatlichen Sparplan fällt das zwölfmal im Jahr an.",
    },
    {
      id: "beginnerAnnualCost",
      label: "Das kostet dich pro Jahr",
      explanation:
        "So viel zahlst du pro Jahr, wenn du jeden Monat 100 € per ETF-Sparplan anlegst: zwölf Sparplan-Ausführungen plus Depotgebühr. Die laufenden Kosten des ETFs selbst (TER) und Steuern sind nicht enthalten.",
    },
    {
      id: "goodFor",
      label: "Gut für",
      explanation: "Für wen sich der Broker aus meiner Sicht besonders eignet.",
    },
  ],
  beginnerScenario: {
    monthlyContribution: 100,
  },
  ratingCriteria: { status: "pending" },
  methodology: {
    title: "So bewerte ich",
    intro:
      "Damit du jede Testnote nachvollziehen kannst, lege ich offen, nach welchen Kriterien ich die Broker vergleiche und wie stark jedes Kriterium zählt.",
    pendingNotice:
      "Meine Bewertungskriterien werden gerade ausgearbeitet und folgen in Kürze. Bis dahin vergebe ich noch keine Testnoten.",
  },
  affiliateDisclosure:
    "Werbehinweis: Mit * gekennzeichnete Links sind Affiliate-Links. Eröffnest du darüber ein Depot, erhalte ich eventuell eine Provision. Für dich ändert sich dadurch nichts am Preis.",
  nonAdviceDisclaimer:
    "Keine Anlageberatung — dieser Vergleich dient ausschließlich zu Informations- und Bildungszwecken.",
  pendingLabel: "Daten folgen",
  pendingLinkLabel: "Link folgt",
};
