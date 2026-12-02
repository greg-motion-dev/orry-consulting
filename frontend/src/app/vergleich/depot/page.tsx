import type { Metadata } from "next";
import Image from "next/image";
import heroPortrait from "@/assets/images/portraits/hero.jpeg";
import { BrokerComparison } from "@/components/broker/BrokerComparison";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { getBrokerComparisonContent, getBrokerFaqItems, getBrokers } from "@/lib/brokers/data";
import type { BrokerComparisonContent } from "@/lib/brokers/types";

export const metadata: Metadata = {
  title: "Brokervergleich: Depots im Überblick",
  description:
    "Depots und Online-Broker im einfachen Vergleich: Kosten, Sparplan-Gebühren und Eignung für Einsteiger – jeder Fachbegriff verständlich erklärt.",
  alternates: { canonical: "/vergleich/depot" },
};

const LAST_UPDATED_FORMAT = new Intl.DateTimeFormat("de-DE", { day: "numeric", month: "long", year: "numeric" });

const SUBTITLE_MONTH_FORMAT = new Intl.DateTimeFormat("de-DE", { month: "2-digit", year: "numeric" });

function formatLastUpdated(content: BrokerComparisonContent): string {
  return content.lastUpdated.status === "verified"
    ? LAST_UPDATED_FORMAT.format(new Date(content.lastUpdated.value))
    : content.pendingLabel;
}

function formatSubtitle(content: BrokerComparisonContent): string {
  return content.lastUpdated.status === "verified"
    ? `${content.subtitle} ${SUBTITLE_MONTH_FORMAT.format(new Date(content.lastUpdated.value))}`
    : content.subtitle;
}

export default async function BrokerComparisonPage() {
  const [brokers, content, faqItems] = await Promise.all([
    getBrokers(),
    getBrokerComparisonContent(),
    getBrokerFaqItems(),
  ]);
  const [firstFaq] = faqItems;
  const lastUpdated = formatLastUpdated(content);

  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-14 py-10 lg:gap-20 lg:py-14`}>
      <div className="flex flex-col gap-8">
        <Breadcrumbs items={[{ label: "Orryana", href: "/" }, { label: "Brokervergleich" }]} />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <header className="flex max-w-3xl flex-col gap-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {content.title}: <span className="text-brand-cyan">{content.titleHighlight}</span>
            </h1>
            <p className="font-heading text-xl font-medium text-ink sm:text-2xl">{formatSubtitle(content)}</p>
            <p className="leading-relaxed text-ink-muted">{content.intro}</p>
          </header>
          <aside
            aria-label={content.editorialCard.title}
            className="relative mx-auto flex w-full max-w-md items-center sm:max-w-lg lg:mx-0"
          >
            <div className="relative z-10 flex w-[62%] flex-col gap-3 rounded-2xl bg-surface p-5 shadow-[0_24px_50px_-24px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 sm:p-6">
              <p className="font-heading font-bold text-ink">{content.editorialCard.title}</p>
              <ul className="flex flex-col gap-2 text-sm text-ink-muted">
                {content.editorialCard.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-coral" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-ink-muted">Aktualisiert am: {lastUpdated}</p>
            </div>
            <div className="-ml-[14%] aspect-square w-[52%] shrink-0 overflow-hidden rounded-full shadow-[0_24px_60px_-30px_rgb(6_67_72/0.55)]">
              <Image
                src={heroPortrait}
                alt="Orryana, die Autorin des Brokervergleichs"
                placeholder="blur"
                sizes="(min-width: 1024px) 15rem, 50vw"
                className="size-full object-cover"
              />
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="broker-table-heading" className="flex flex-col gap-6">
        <h2 id="broker-table-heading" className="sr-only">
          Broker im Vergleich
        </h2>
        <BrokerComparison brokers={brokers} content={content} />
        <div className="flex flex-col gap-2 text-xs leading-relaxed text-ink-muted">
          <p id="werbehinweis">{content.affiliateDisclosure}</p>
          <p>Stand der Daten: {lastUpdated}</p>
          <p className="font-semibold text-ink">{content.nonAdviceDisclaimer}</p>
        </div>
      </section>

      <section aria-labelledby="methodology-heading" className="flex max-w-3xl flex-col gap-4">
        <h2 id="methodology-heading" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {content.methodology.title}
        </h2>
        <p className="leading-relaxed text-ink-muted">{content.methodology.intro}</p>
        {content.ratingCriteria.status === "verified" ? (
          <ul className="flex flex-col gap-4">
            {content.ratingCriteria.value.map((criterion) => (
              <li key={criterion.title} className="rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-ink/5">
                <p className="flex items-baseline justify-between gap-4 font-heading font-bold text-ink">
                  {criterion.title}
                  <span className="text-sm font-semibold text-brand-cyan tabular-nums">
                    {criterion.weightPercent} %
                  </span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{criterion.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-surface-subtle p-5 text-sm leading-relaxed text-ink">
            {content.methodology.pendingNotice}
          </p>
        )}
      </section>

      <section aria-labelledby="broker-faq-heading" className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <h2
          id="broker-faq-heading"
          className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
        >
          <span className="text-brand-cyan">Depot:</span> die am häufigsten gestellten Fragen
        </h2>
        <FaqAccordion items={faqItems} {...(firstFaq ? { defaultOpenId: firstFaq.id } : {})} />
      </section>
    </div>
  );
}
