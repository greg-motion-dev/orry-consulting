import Link from "next/link";
import type { ReactNode } from "react";
import { SECONDARY_BUTTON_CLASS } from "@/components/consent/consent-styles";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import type { ComingSoonContent, ComingSoonLink } from "@/content/coming-soon";

function ComingSoonLinkButton({ link }: { link: ComingSoonLink }) {
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={SECONDARY_BUTTON_CLASS}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON_CLASS}>
      {link.label}
      <span className="sr-only"> (öffnet in einem neuen Tab)</span>
    </a>
  );
}

interface ComingSoonPageProps {
  content: ComingSoonContent;
  children?: ReactNode;
}

export function ComingSoonPage({ content, children }: ComingSoonPageProps) {
  return (
    <div className={`${PAGE_CONTAINER_CLASS} py-10 lg:py-14`}>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12">
        <header className="flex flex-col items-start gap-5">
          <Breadcrumbs items={[{ label: "Orryana", href: "/" }, { label: content.breadcrumbLabel }]} />
          <p className="rounded-full bg-brand-lemon px-4 py-1 text-sm font-semibold text-brand-cyan-dark">
            Bald verfügbar
          </p>
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {content.title} <span className="text-brand-cyan">{content.titleHighlight}</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">{content.lead}</p>
        </header>
        {children}
        <section aria-labelledby="coming-soon-links-heading" className="flex flex-col gap-5">
          <h2 id="coming-soon-links-heading" className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {content.linksTitle}
          </h2>
          <ul className="flex flex-col gap-3 sm:flex-row">
            {content.links.map((link) => (
              <li key={link.href} className="flex flex-col">
                <ComingSoonLinkButton link={link} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
