import Link from "next/link";
import { HeroBadgeLink } from "@/components/home/HeroBadgeLink";
import { HomeImage } from "@/components/home/HomeImage";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { GrowthCurveBackdrop } from "@/components/sections/GrowthCurveBackdrop";
import type { HeroContent } from "@/content/home";

const CTA_BASE_CLASS =
  "inline-flex min-h-12 items-center justify-center rounded-full px-8 py-3 whitespace-nowrap text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:min-h-16 sm:px-12 sm:text-lg lg:px-9 xl:px-12";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <GrowthCurveBackdrop idPrefix="hero" className="h-[38%] sm:h-[50%] lg:h-[88%]" />
      <div
        className={`${PAGE_CONTAINER_CLASS} grid items-center gap-14 pt-10 pb-20 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-28 lg:pt-20 lg:pb-32 xl:gap-x-32 2xl:gap-x-40 3xl:gap-x-56 3xl:pt-28 3xl:pb-40`}
      >
        <div className="flex max-w-2xl flex-col gap-6 3xl:max-w-3xl 3xl:gap-8">
          <h1
            id="hero-heading"
            className="text-4xl leading-[1.1] font-bold tracking-tight text-ink sm:text-5xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] 3xl:text-[4rem]"
          >
            {content.headlineStart}{" "}
            <span className="sm:block sm:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
              <span className="text-brand-coral">{content.headlineHighlight}</span> {content.headlineEnd}
            </span>
          </h1>
          {content.lead ? (
            <p className="font-heading text-xl font-semibold text-ink sm:text-2xl 3xl:text-3xl">{content.lead}</p>
          ) : null}
          {content.body ? (
            <p className="max-w-xl leading-relaxed text-ink-muted 3xl:max-w-2xl 3xl:text-lg">{content.body}</p>
          ) : null}
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link
              href={content.primaryCta.href}
              className={`${CTA_BASE_CLASS} bg-brand-cyan text-surface hover:bg-brand-cyan-dark`}
            >
              {content.primaryCta.label}
            </Link>
            {content.secondaryCta ? (
              <Link
                href={content.secondaryCta.href}
                className={`${CTA_BASE_CLASS} border-2 border-brand-cyan bg-surface/60 text-brand-cyan hover:bg-surface`}
              >
                {content.secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm lg:w-[20rem] lg:max-w-none xl:w-[27rem] 2xl:w-[30rem] 3xl:w-[36rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-linear-to-br from-brand-cyan-light/35 to-brand-cyan-dark/25 blur-3xl"
          />
          <div className="relative aspect-square overflow-hidden rounded-full shadow-[0_30px_80px_-30px_rgb(6_67_72/0.55)]">
            <HomeImage
              source={content.portrait}
              alt={content.portraitAlt}
              aspectRatio={1}
              eager
              sizes="(min-width: 2200px) 36rem, (min-width: 1536px) 30rem, (min-width: 1280px) 27rem, (min-width: 640px) 24rem, 17rem"
              className="size-full object-cover"
            />
          </div>
          {content.badges.map((badge) => (
            <HeroBadgeLink key={badge.position} badge={badge} />
          ))}
        </div>
      </div>
    </section>
  );
}
