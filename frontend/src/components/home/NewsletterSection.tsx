import Link from "next/link";
import { HomeImage } from "@/components/home/HomeImage";
import { NEWSLETTER_SPLIT_GRID_CLASS } from "@/components/home/home-layout";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { NEWSLETTER_SIGNUP_ENABLED } from "@/config/newsletter";
import type { NewsletterContent } from "@/content/home";

interface NewsletterSectionProps {
  content: NewsletterContent;
}

export function NewsletterSection({ content }: NewsletterSectionProps) {
  const isDisabled = !NEWSLETTER_SIGNUP_ENABLED;

  return (
    <section aria-labelledby="newsletter-heading" className={`${PAGE_CONTAINER_CLASS} py-16 lg:py-24`}>
      <div className={`grid overflow-hidden rounded-[2rem] bg-surface shadow-[0_30px_70px_-35px_rgb(17_24_28/0.35)] ring-1 ring-ink/5 ${NEWSLETTER_SPLIT_GRID_CLASS}`}>
        <div className="flex flex-col gap-6 p-6 sm:p-10 lg:p-14 xl:p-16">
          {content.badge ? (
            <span className="self-start rounded-full border border-brand-cyan px-5 py-1.5 text-sm font-medium text-brand-cyan">
              {content.badge}
            </span>
          ) : null}
          <h2
            id="newsletter-heading"
            className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl xl:text-[2.75rem] 3xl:text-5xl"
          >
            {content.headline} <span className="text-brand-coral">{content.headlineHighlight}</span>
          </h2>
          {content.lead ? <p className="max-w-md text-lg leading-relaxed text-ink">{content.lead}</p> : null}

          <form
            aria-describedby="newsletter-legal"
            className="mt-2 flex flex-col gap-3"
            action="#"
            method="post"
          >
            <fieldset disabled={isDisabled} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
              <label htmlFor="newsletter-email" className="sr-only">
                {content.emailLabel}
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder={content.emailPlaceholder}
                className="min-h-14 w-full rounded-full border-2 border-ink-muted/40 bg-surface px-6 text-ink placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none focus-visible:ring-3 focus-visible:ring-brand-cyan/25 disabled:cursor-not-allowed disabled:bg-canvas sm:max-w-xs sm:rounded-r-none sm:border-r-0"
              />
              <button
                type="submit"
                className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-cyan px-7 font-semibold text-white transition-colors hover:bg-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan disabled:cursor-not-allowed disabled:bg-brand-cyan/50 sm:rounded-l-none"
              >
                {content.submitLabel}
                <ArrowRightIcon className="size-5" />
              </button>
            </fieldset>
            {isDisabled ? (
              <p role="status" className="text-sm font-semibold text-brand-cyan">
                {content.comingSoonNotice}
              </p>
            ) : null}
            <p id="newsletter-legal" className="max-w-md text-xs leading-relaxed text-ink-muted">
              {content.reassurance} {content.doubleOptInNotice}{" "}
              <Link
                href="/datenschutz"
                className="font-medium text-brand-cyan underline underline-offset-2 hover:text-brand-cyan-dark"
              >
                Datenschutzerklärung
              </Link>
              .
            </p>
          </form>
        </div>

        <div className="relative flex items-center justify-center bg-surface-subtle p-8 sm:p-12">
          <HomeImage
            source={content.illustration}
            alt=""
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="w-full max-w-md mix-blend-multiply [mask-image:radial-gradient(ellipse_closest-side,black_62%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
