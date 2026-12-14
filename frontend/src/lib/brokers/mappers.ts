import { DEFAULT_BROKER_COMPARISON_CONTENT } from "@/content/broker-comparison";
import type {
  Broker,
  BrokerComparisonContent,
  BrokerFee,
  BrokerFilterTag,
  DataPoint,
  RatingCriterion,
} from "@/lib/brokers/types";
import { toSanityImageData } from "@/sanity/lib/image";
import type {
  BROKER_COMPARISON_PAGE_QUERY_RESULT,
  BROKERS_QUERY_RESULT,
  BrokerFee as BrokerFeeRow,
} from "@/sanity/types";

type BrokerRow = BROKERS_QUERY_RESULT[number];
type BrokerComparisonPageRow = NonNullable<BROKER_COMPARISON_PAGE_QUERY_RESULT>;

interface PublishableBrokerData {
  ratings: boolean;
  fees: boolean;
}

const FILTER_TAGS: ReadonlySet<string> = new Set<BrokerFilterTag>(["beginnerFriendly", "etfSavingsPlan", "free"]);

const FEE_BASED_FILTER_TAG: BrokerFilterTag = "free";

function isFilterTag(value: string): value is BrokerFilterTag {
  return FILTER_TAGS.has(value);
}

function toDataPoint<T>(value: T | null | undefined): DataPoint<T> {
  return value === null || value === undefined ? { status: "pending" } : { status: "verified", value };
}

function toListDataPoint<T>(values: readonly T[]): DataPoint<readonly T[]> {
  return values.length > 0 ? { status: "verified", value: values } : { status: "pending" };
}

function toFee(row: BrokerFeeRow): BrokerFee {
  return {
    fixed: row.fixed,
    ...(typeof row.percent === "number" ? { percent: row.percent } : {}),
    ...(typeof row.min === "number" ? { min: row.min } : {}),
    ...(typeof row.max === "number" ? { max: row.max } : {}),
  };
}

function toFeeDataPoint(row: BrokerFeeRow | null, isPublishable: boolean): DataPoint<BrokerFee> {
  return toDataPoint(row && isPublishable ? toFee(row) : null);
}

function toFilterTags(values: readonly string[] | null, areFeesPublishable: boolean): readonly BrokerFilterTag[] {
  return (values ?? [])
    .filter(isFilterTag)
    .filter((tag) => areFeesPublishable || tag !== FEE_BASED_FILTER_TAG);
}

export function toBroker(row: BrokerRow, publishable: PublishableBrokerData): Broker {
  const logoImage = toSanityImageData(row.logo);
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    depotName: row.depotName,
    logo: { initials: row.initials, ...(logoImage ? { image: logoImage } : {}) },
    ...(row.badge && publishable.ratings ? { badge: { label: row.badge.label, tone: row.badge.tone } } : {}),
    isWinner: publishable.ratings && row.isWinner === true,
    rating: toDataPoint(publishable.ratings ? row.rating : null),
    depotFee: toFeeDataPoint(row.depotFee, publishable.fees),
    orderFee: toFeeDataPoint(row.orderFee, publishable.fees),
    etfSavingsPlanFee: toFeeDataPoint(row.etfSavingsPlanFee, publishable.fees),
    goodFor: toDataPoint(row.goodFor),
    filterTags: toListDataPoint(toFilterTags(row.filterTags, publishable.fees)),
    affiliateUrl: row.affiliateUrl,
    sortOrder: row.sortOrder,
  };
}

function toRatingCriteria(rows: BrokerComparisonPageRow["ratingCriteria"]): readonly RatingCriterion[] {
  return (rows ?? []).map((row) => ({
    title: row.title,
    description: row.description ?? "",
    weightPercent: row.weightPercent,
  }));
}

export function toBrokerComparisonContent(row: BrokerComparisonPageRow): BrokerComparisonContent {
  const defaults = DEFAULT_BROKER_COMPARISON_CONTENT;
  return {
    title: row.title,
    titleHighlight: row.titleHighlight,
    subtitle: row.subtitle ?? defaults.subtitle,
    intro: row.intro ?? defaults.intro,
    editorialCard: row.editorialCard ?? defaults.editorialCard,
    lastUpdated: toDataPoint(row.lastUpdated),
    filters: defaults.filters.map(({ id, label }) => ({ id, label: row.filterLabels?.[id] ?? label })),
    rows: defaults.rows.map(({ id, label, explanation }) => ({
      id,
      label: row.rows?.[id]?.label ?? label,
      explanation: row.rows?.[id]?.explanation ?? explanation,
    })),
    beginnerScenario: { monthlyContribution: row.beginnerMonthlyContribution },
    ratingCriteria: toListDataPoint(toRatingCriteria(row.ratingCriteria)),
    methodology: {
      title: row.methodology?.title ?? defaults.methodology.title,
      intro: row.methodology?.intro ?? defaults.methodology.intro,
      pendingNotice: row.methodology?.pendingNotice ?? defaults.methodology.pendingNotice,
    },
    affiliateDisclosure: row.affiliateDisclosure,
    nonAdviceDisclaimer: row.nonAdviceDisclaimer,
    pendingLabel: row.pendingLabel,
    pendingLinkLabel: row.pendingLinkLabel,
  };
}
