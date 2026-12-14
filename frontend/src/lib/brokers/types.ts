import type { SanityImageData } from "@/sanity/lib/image";

export type DataPoint<T> = { status: "pending" } | { status: "verified"; value: T };

export interface BrokerFee {
  fixed: number;
  percent?: number;
  min?: number;
  max?: number;
}

export type BrokerFilterTag = "beginnerFriendly" | "etfSavingsPlan" | "free";

export type BrokerBadgeTone = "lemon" | "coral" | "cyan";

export interface BrokerBadge {
  label: string;
  tone: BrokerBadgeTone;
}

export interface BrokerLogo {
  initials: string;
  image?: SanityImageData;
}

export interface Broker {
  id: string;
  slug: string;
  name: string;
  depotName: string;
  logo: BrokerLogo;
  badge?: BrokerBadge;
  isWinner: boolean;
  rating: DataPoint<number>;
  depotFee: DataPoint<BrokerFee>;
  orderFee: DataPoint<BrokerFee>;
  etfSavingsPlanFee: DataPoint<BrokerFee>;
  goodFor: DataPoint<string>;
  filterTags: DataPoint<readonly BrokerFilterTag[]>;
  affiliateUrl: string | null;
  sortOrder: number;
}

export interface BrokerFilterOption {
  id: BrokerFilterTag | "all";
  label: string;
}

export type BrokerComparisonRowId =
  | "rating"
  | "depot"
  | "depotFee"
  | "orderFee"
  | "etfSavingsPlanFee"
  | "beginnerAnnualCost"
  | "goodFor";

export interface BrokerComparisonRow {
  id: BrokerComparisonRowId;
  label: string;
  explanation: string;
}

export interface RatingCriterion {
  title: string;
  description: string;
  weightPercent: number;
}

export interface BrokerComparisonContent {
  title: string;
  titleHighlight: string;
  subtitle: string;
  intro: string;
  editorialCard: {
    title: string;
    points: readonly string[];
  };
  lastUpdated: DataPoint<string>;
  filters: readonly BrokerFilterOption[];
  rows: readonly BrokerComparisonRow[];
  beginnerScenario: {
    monthlyContribution: number;
  };
  ratingCriteria: DataPoint<readonly RatingCriterion[]>;
  methodology: {
    title: string;
    intro: string;
    pendingNotice: string;
  };
  affiliateDisclosure: string;
  nonAdviceDisclaimer: string;
  pendingLabel: string;
  pendingLinkLabel: string;
}

export interface BrokerComparison {
  brokers: readonly Broker[];
  content: BrokerComparisonContent;
}
