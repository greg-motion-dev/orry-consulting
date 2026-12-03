import type { FaqEntry } from "@/components/faq/FaqAccordion";
import type { Broker, BrokerComparisonContent } from "@/lib/brokers/types";

const PENDING = { status: "pending" } as const;

function pendingBroker(
  broker: Pick<Broker, "id" | "slug" | "name" | "depotName" | "logo" | "sortOrder">,
): Broker {
  return {
    ...broker,
    isWinner: false,
    rating: PENDING,
    depotFee: PENDING,
    orderFee: PENDING,
    etfSavingsPlanFee: PENDING,
    goodFor: PENDING,
    filterTags: PENDING,
    affiliateUrl: null,
  };
}

export const BROKERS: readonly Broker[] = [
  pendingBroker({
    id: "trade-republic",
    slug: "trade-republic",
    name: "Trade Republic",
    depotName: "Trade Republic Depot",
    logo: { initials: "TR" },
    sortOrder: 1,
  }),
  pendingBroker({
    id: "scalable-capital",
    slug: "scalable-capital",
    name: "Scalable Capital",
    depotName: "Scalable Capital Depot",
    logo: { initials: "SC" },
    sortOrder: 2,
  }),
  pendingBroker({
    id: "ing",
    slug: "ing",
    name: "ING",
    depotName: "ING Depot",
    logo: { initials: "ING" },
    sortOrder: 3,
  }),
  pendingBroker({
    id: "dkb",
    slug: "dkb",
    name: "DKB",
    depotName: "DKB Depot",
    logo: { initials: "DKB" },
    sortOrder: 4,
  }),
  pendingBroker({
    id: "etoro",
    slug: "etoro",
    name: "eToro",
    depotName: "eToro Depot",
    logo: { initials: "eT" },
    sortOrder: 5,
  }),
  pendingBroker({
    id: "comdirect",
    slug: "comdirect",
    name: "comdirect",
    depotName: "comdirect Depot",
    logo: { initials: "CD" },
    sortOrder: 6,
  }),
];

export const BROKER_COMPARISON_CONTENT: BrokerComparisonContent = {
  title: "Vergleich",
  titleHighlight: "Broker & Depots",
  subtitle: "Die besten Aktiendepots & Online-Broker",
  intro:
    "Mit einem Wertpapierdepot kannst du langfristig vom Wachstum der Weltwirtschaft profitieren und Vermögen aufbauen. Welches Depot dafür am besten zu dir passt, findest du in meinem Vergleich heraus – mit allen wichtigen Konditionen auf einen Blick und jedem Fachbegriff einfach erklärt.",
  editorialCard: {
    title: "Broker-Vergleich",
    points: ["Alle Broker von mir persönlich getestet", "Keine gesponserten Reviews"],
  },
  lastUpdated: PENDING,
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
  ratingCriteria: PENDING,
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

export const BROKER_FAQ_ITEMS: readonly FaqEntry[] = [
  {
    id: "mehrere-broker",
    question: "Darf man mehr als einen Broker besitzen?",
    answer:
      "Ja, du darfst mehrere Depots eröffnen. Achte nur darauf, deinen Freistellungsauftrag auf die Depots aufzuteilen – insgesamt sind es 1.000 € im Jahr pro Person.",
  },
  {
    id: "etablierte-banken",
    question: "Sind Depots bei etablierten Banken (DKB, ING) besser?",
    answer:
      "Nicht automatisch. Filialbanken und Direktbanken bieten oft mehr Service und Zusatzprodukte, Neobroker sind dafür meist günstiger. Entscheidend ist, was du brauchst: Wenn du vor allem per Sparplan in ETFs investierst, zählen niedrige Kosten und eine App, mit der du gut zurechtkommst.",
  },
  {
    id: "freistellungsauftrag",
    question: "Was ist ein Freistellungsauftrag bei einem Depot?",
    answer:
      "Mit einem Freistellungsauftrag sagst du deiner Bank, dass sie Kapitalerträge bis zu deinem Sparerpauschbetrag nicht versteuern soll. Der liegt bei 1.000 € pro Jahr, für Verheiratete bei 2.000 €. Ohne Freistellungsauftrag zieht die Bank die Steuer sofort ab.",
  },
  {
    id: "ab-wann",
    question: "Ab wann darf man ein Depot eröffnen?",
    answer:
      "Ein eigenes Depot kannst du ab 18 Jahren eröffnen. Für Kinder und Jugendliche können die Eltern ein Junior- oder Kinderdepot auf den Namen des Kindes anlegen.",
  },
  {
    id: "deutsche-broker",
    question: "Sind „deutsche“ Broker besser als ausländische?",
    answer:
      "Ein großer Unterschied ist die Steuer: Deutsche Broker führen die Abgeltungsteuer automatisch für dich ab. Bei ausländischen Brokern musst du deine Erträge meist selbst in der Steuererklärung angeben. Für Einsteiger ist ein steuereinfaches Depot deshalb oft bequemer.",
  },
];
