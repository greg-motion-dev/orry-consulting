import Link from "next/link";
import { BookIcon, DownloadIcon } from "@/components/icons/Icons";
import { STARTER_GUIDE_AVAILABLE } from "@/config/starter-guide";
import type { StarterGuideContent } from "@/lib/wissen/types";

interface StarterGuideBannerProps {
  content: StarterGuideContent;
}

export function StarterGuideBanner({ content }: StarterGuideBannerProps) {
  const isDisabled = !STARTER_GUIDE_AVAILABLE;

  return (
    <section
      aria-labelledby="starter-guide-heading"
      className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-surface-subtle p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto] lg:p-14"
    >
      <div className="flex flex-col gap-5">
        <h2 id="starter-guide-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {content.headline} <span className="text-brand-cyan">{content.headlineHighlight}</span>
        </h2>
        <p className="leading-relaxed text-ink-muted">{content.lead}</p>
        <form aria-describedby="starter-guide-legal" action="#" method="post" className="flex flex-col gap-3">
          <fieldset disabled={isDisabled} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
            <label htmlFor="starter-guide-email" className="sr-only">
              {content.emailLabel}
            </label>
            <input
              id="starter-guide-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder={content.emailPlaceholder}
              className="min-h-13 w-full rounded-full border-2 border-ink-muted/40 bg-surface px-6 text-ink placeholder:text-ink-muted focus:border-brand-cyan focus:outline-none focus-visible:ring-3 focus-visible:ring-brand-cyan/25 disabled:cursor-not-allowed disabled:bg-canvas sm:max-w-xs sm:rounded-r-none sm:border-r-0"
            />
            <button
              type="submit"
              className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-coral px-6 text-[1.1875rem] font-bold text-white transition-colors hover:bg-brand-coral/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-l-none"
            >
              {content.submitLabel}
              <DownloadIcon className="size-5" />
            </button>
          </fieldset>
          {isDisabled ? (
            <p role="status" className="text-sm font-semibold text-brand-cyan">
              {content.comingSoonNotice}
            </p>
          ) : null}
          <p id="starter-guide-legal" className="text-xs leading-relaxed text-ink-muted">
            {content.reassurance} Details findest du in der{" "}
            <Link href="/datenschutz" className="font-medium text-brand-cyan underline underline-offset-2">
              Datenschutzerklärung
            </Link>
            .
          </p>
        </form>
      </div>
      <div
        aria-hidden="true"
        className="mx-auto flex size-40 items-center justify-center rounded-3xl bg-linear-to-br from-brand-cyan to-brand-cyan-dark text-white shadow-[0_24px_50px_-24px_rgb(6_67_72/0.6)] sm:size-48"
      >
        <BookIcon className="size-20" />
      </div>
    </section>
  );
}
