import { InfoCircleIcon } from "@/components/icons/Icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { LegalBody } from "@/components/legal/LegalBody";
import type { LegalPage } from "@/lib/legal/types";

const LAST_UPDATED_FORMAT = new Intl.DateTimeFormat("de-DE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

interface LegalPageLayoutProps {
  page: LegalPage;
}

export function LegalPageLayout({ page }: LegalPageLayoutProps) {
  return (
    <div className={`${PAGE_CONTAINER_CLASS} py-10 lg:py-14`}>
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <header className="flex flex-col gap-5">
          <Breadcrumbs items={[{ label: "Orryana", href: "/" }, { label: page.title }]} />
          <h1 className="text-3xl font-bold tracking-tight break-words hyphens-auto text-brand-cyan sm:text-4xl lg:text-5xl">
            {page.title}
          </h1>
          <div className="flex flex-col gap-1 text-sm text-ink-muted">
            {page.subtitle ? <p>{page.subtitle}</p> : null}
            <p>
              Stand:{" "}
              <time dateTime={page.lastUpdated}>{LAST_UPDATED_FORMAT.format(new Date(page.lastUpdated))}</time>
            </p>
          </div>
          {page.isDraft ? (
            <p
              role="note"
              className="flex gap-3 rounded-2xl border border-brand-cyan/40 bg-surface p-5 text-sm leading-relaxed text-ink"
            >
              <InfoCircleIcon className="size-5 shrink-0 text-brand-cyan" />
              <span>
                <strong className="font-semibold">Entwurf:</strong> Diese Seite ist noch nicht vollständig und wird vor
                dem Start rechtlich geprüft. Fehlende Angaben sind gekennzeichnet.
              </span>
            </p>
          ) : null}
        </header>

        {page.sections.map((section, index) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
            <h2 id={`${section.id}-heading`} className="text-xl font-bold tracking-tight break-words text-ink sm:text-2xl">
              {page.hasNumberedSections ? `${index + 1}. ` : ""}
              {section.title}
            </h2>
            <LegalBody value={section.body} legalEntity={page.legalEntity} />
          </section>
        ))}
      </article>
    </div>
  );
}
