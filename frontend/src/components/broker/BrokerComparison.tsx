"use client";

import * as m from "motion/react-m";
import { useId, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRightIcon, InfoCircleIcon, StarIcon } from "@/components/icons/Icons";
import { SanityImage } from "@/components/sanity/SanityImage";
import { calculateBeginnerAnnualCost, describeFee, formatFeeAmount } from "@/lib/brokers/costs";
import type {
  Broker,
  BrokerBadgeTone,
  BrokerComparisonContent,
  BrokerComparisonRow,
  BrokerComparisonRowId,
  BrokerFilterOption,
  BrokerLogo,
  DataPoint,
} from "@/lib/brokers/types";
import { formatNumber } from "@/lib/format";
import { getCroppedAspectRatio } from "@/sanity/lib/image";

interface BrokerComparisonProps {
  brokers: readonly Broker[];
  content: BrokerComparisonContent;
}

const BADGE_TONE_CLASS: Record<BrokerBadgeTone, string> = {
  lemon: "bg-brand-lemon text-brand-cyan-dark",
  coral: "bg-brand-coral text-white",
  cyan: "bg-brand-cyan text-white",
};

const AFFILIATE_LINK_REL = "sponsored nofollow noopener noreferrer";

const NOTICE_CLASS = "rounded-3xl bg-surface p-8 text-center text-ink-muted shadow-sm ring-1 ring-ink/5";

const COLUMN_CLASS = "min-w-[8.25rem] px-3 text-center align-middle sm:min-w-[9.5rem] sm:px-4 lg:min-w-[8.5rem]";

function matchesFilter(broker: Broker, filterId: BrokerFilterOption["id"]): boolean {
  if (filterId === "all") {
    return true;
  }
  return broker.filterTags.status === "verified" && broker.filterTags.value.includes(filterId);
}

export function BrokerComparison({ brokers, content }: BrokerComparisonProps) {
  const [activeFilter, setActiveFilter] = useState<BrokerFilterOption["id"]>("all");
  const visibleBrokers = brokers.filter((broker) => matchesFilter(broker, activeFilter));
  const activeFilterLabel = content.filters.find((filter) => filter.id === activeFilter)?.label ?? "";

  if (brokers.length === 0) {
    return (
      <p className={NOTICE_CLASS}>Der Vergleich wird gerade vorbereitet. Die ersten Broker findest du hier in Kürze.</p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Broker filtern" className="flex flex-wrap gap-2">
          {content.filters.map((filter) => {
            const isActive = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative inline-flex min-h-10 items-center rounded-full border border-brand-cyan px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                  isActive ? "text-white" : "text-brand-cyan hover:bg-surface-subtle"
                }`}
              >
                {isActive ? (
                  <m.span
                    layoutId="broker-filter-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-brand-cyan"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{filter.label}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="text-sm text-ink-muted tabular-nums">
          {visibleBrokers.length} von {brokers.length} Brokern
        </p>
      </div>

      {visibleBrokers.length === 0 ? (
        <p className={NOTICE_CLASS}>
          Für „{activeFilterLabel}“ liegen noch keine geprüften Daten vor. Die Angaben zu den Brokern folgen in Kürze.
        </p>
      ) : (
        <ComparisonTable brokers={visibleBrokers} content={content} />
      )}
    </div>
  );
}

interface ComparisonTableProps {
  brokers: readonly Broker[];
  content: BrokerComparisonContent;
}

function ComparisonTable({ brokers, content }: ComparisonTableProps) {
  return (
    <div className="flex flex-col gap-3">
      <p aria-hidden="true" className="text-center text-xs font-medium text-ink-muted lg:hidden">
        ← Wischen für alle Broker →
      </p>
      <div className="relative">
        <div
          tabIndex={0}
          role="region"
          aria-label="Brokervergleich, horizontal scrollbar"
          className="overflow-x-auto rounded-3xl bg-surface shadow-[0_24px_60px_-30px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
        >
          <table className="w-full border-separate border-spacing-0 text-sm">
            <caption className="sr-only">
              Vergleich von {brokers.length} Brokern nach Testnote, Kosten und Eignung
            </caption>
            <thead>
              <tr>
                <td className="sticky left-0 z-10 min-w-[7.75rem] bg-surface sm:min-w-[12rem]" />
                {brokers.map((broker) => (
                  <th
                    key={broker.id}
                    scope="col"
                    className={`${COLUMN_CLASS} relative pt-8 pb-5 font-heading font-bold text-ink ${
                      broker.isWinner ? "bg-brand-cyan/5" : ""
                    }`}
                  >
                    {broker.badge ? (
                      <span
                        className={`absolute top-2 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-semibold whitespace-nowrap ${BADGE_TONE_CLASS[broker.badge.tone]}`}
                      >
                        {broker.badge.label}
                      </span>
                    ) : null}
                    <span className="flex flex-col items-center gap-3">
                      <BrokerLogoMark logo={broker.logo} />
                      {broker.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.rows.map((row) => (
                <tr key={row.id}>
                  <RowHeader row={row} />
                  {brokers.map((broker) => (
                    <td
                      key={broker.id}
                      className={`${COLUMN_CLASS} border-t border-surface-subtle py-4 tabular-nums ${
                        broker.isWinner ? "bg-brand-cyan/5" : ""
                      }`}
                    >
                      {renderCell(row.id, broker, content)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="sticky left-0 z-10 border-t border-surface-subtle bg-surface" />
                {brokers.map((broker) => (
                  <td
                    key={broker.id}
                    className={`${COLUMN_CLASS} border-t border-surface-subtle py-5 ${
                      broker.isWinner ? "bg-brand-cyan/5" : ""
                    }`}
                  >
                    <BrokerCallToAction broker={broker} pendingLinkLabel={content.pendingLinkLabel} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 rounded-r-3xl bg-linear-to-l from-surface to-transparent lg:hidden"
        />
      </div>
    </div>
  );
}

interface BrokerLogoMarkProps {
  logo: BrokerLogo;
}

function BrokerLogoMark({ logo }: BrokerLogoMarkProps) {
  if (!logo.image) {
    return (
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-xl bg-surface-subtle font-heading text-sm font-bold text-brand-cyan-dark"
      >
        {logo.initials}
      </span>
    );
  }
  return (
    <span className="flex h-12 w-24 items-center justify-center">
      <SanityImage
        image={logo.image}
        alt=""
        aspectRatio={getCroppedAspectRatio(logo.image)}
        sizes="6rem"
        className="size-full object-contain"
      />
    </span>
  );
}

interface RowHeaderProps {
  row: BrokerComparisonRow;
}

function RowHeader({ row }: RowHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const explanationId = useId();

  return (
    <th
      scope="row"
      className="sticky left-0 z-10 min-w-[7.75rem] border-t border-r border-surface-subtle bg-surface px-3 py-4 text-left align-middle font-heading font-semibold text-brand-cyan-dark hyphens-auto sm:min-w-[12rem] sm:px-5 sm:hyphens-none"
    >
      <span className="flex items-start justify-between gap-1.5 sm:gap-2">
        <span className="min-w-0">{row.label}</span>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={explanationId}
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-cyan"
        >
          <InfoCircleIcon className="size-5" />
          <span className="sr-only">Was heißt {row.label}?</span>
        </button>
      </span>
      <span
        id={explanationId}
        hidden={!isOpen}
        className="mt-2 block max-w-[14rem] text-xs leading-relaxed font-normal text-ink-muted"
      >
        {row.explanation}
      </span>
    </th>
  );
}

function PendingValue({ label }: { label: string }) {
  return <span className="text-xs font-medium text-ink-muted italic">{label}</span>;
}

function renderDataPoint<T>(point: DataPoint<T>, pendingLabel: string, render: (value: T) => ReactNode): ReactNode {
  return point.status === "verified" ? render(point.value) : <PendingValue label={pendingLabel} />;
}

function renderCell(rowId: BrokerComparisonRowId, broker: Broker, content: BrokerComparisonContent): ReactNode {
  const pending = content.pendingLabel;

  switch (rowId) {
    case "rating":
      return renderDataPoint(broker.rating, pending, (rating) => <RatingStars rating={rating} />);
    case "depot":
      return broker.affiliateUrl ? (
        <a
          href={broker.affiliateUrl}
          target="_blank"
          rel={AFFILIATE_LINK_REL}
          className="font-medium text-ink underline underline-offset-2 hover:text-brand-cyan"
        >
          {broker.depotName}*
        </a>
      ) : (
        <span className="font-medium text-ink">{broker.depotName}</span>
      );
    case "depotFee":
      return renderDataPoint(broker.depotFee, pending, (fee) => describeFee(fee));
    case "orderFee":
      return renderDataPoint(broker.orderFee, pending, (fee) => describeFee(fee));
    case "etfSavingsPlanFee":
      return renderDataPoint(broker.etfSavingsPlanFee, pending, (fee) => describeFee(fee));
    case "beginnerAnnualCost":
      return renderDataPoint(
        calculateBeginnerAnnualCost(
          broker.depotFee,
          broker.etfSavingsPlanFee,
          content.beginnerScenario.monthlyContribution,
        ),
        pending,
        (cost) => <span className="text-base font-bold text-brand-cyan">{formatFeeAmount(cost)}</span>,
      );
    case "goodFor":
      return renderDataPoint(broker.goodFor, pending, (text) => <span className="text-ink-muted">{text}</span>);
  }
}

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.round(rating);
  return (
    <span className="flex flex-col items-center gap-1" aria-label={`${formatNumber(rating, 1)} von 5 Sternen`}>
      <span aria-hidden="true" className="font-semibold text-ink">
        {formatNumber(rating, 1)}
      </span>
      <span aria-hidden="true" className="flex gap-0.5 text-brand-cyan">
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon
            key={index}
            className={`size-3.5 ${index < fullStars ? "fill-current" : "opacity-30"}`}
          />
        ))}
      </span>
    </span>
  );
}

interface BrokerCallToActionProps {
  broker: Broker;
  pendingLinkLabel: string;
}

function BrokerCallToAction({ broker, pendingLinkLabel }: BrokerCallToActionProps) {
  const baseClass =
    "inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap";

  if (!broker.affiliateUrl) {
    return (
      <span className={`${baseClass} border border-ink-muted/30 text-ink-muted`}>
        {pendingLinkLabel}
      </span>
    );
  }

  return (
    <a
      href={broker.affiliateUrl}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      className={`${baseClass} transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
        broker.isWinner
          ? "bg-brand-cyan text-white hover:bg-brand-cyan-dark"
          : "border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-white"
      }`}
    >
      Zum Broker*
      <ArrowRightIcon className="size-4" />
      <span className="sr-only">(öffnet {broker.name} in einem neuen Tab)</span>
    </a>
  );
}
