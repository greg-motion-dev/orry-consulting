import type { ComponentType } from "react";
import { HomeImage } from "@/components/home/HomeImage";
import { ClockIcon, HeartIcon, StarIcon } from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { GrowthCurveBackdrop } from "@/components/sections/GrowthCurveBackdrop";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { AboutContent, AboutPillarIcon } from "@/content/home";

const PILLAR_ICONS: Record<AboutPillarIcon, ComponentType<{ className?: string }>> = {
  heart: HeartIcon,
  clock: ClockIcon,
  star: StarIcon,
};

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="ueber-mich"
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-28 overflow-hidden"
    >
      <GrowthCurveBackdrop idPrefix="about" className="h-[45%] lg:h-full" />
      <div
        className={`${PAGE_CONTAINER_CLASS} grid items-center gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-24 lg:py-28 xl:gap-x-32 2xl:gap-x-40`}
      >
        <div className="flex flex-col gap-10 lg:gap-12">
          <SectionHeading id="about-heading" heading={content.heading}>
            {content.intro ? (
              <p className="max-w-xl text-lg leading-relaxed text-ink sm:text-xl 3xl:text-2xl">{content.intro}</p>
            ) : null}
          </SectionHeading>
          <ul className="flex max-w-xl flex-col gap-8">
            {content.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <li key={pillar.title} className="flex gap-5 sm:gap-6">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-brand-cyan bg-surface/60 text-brand-coral">
                    <Icon className="size-6" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-bold text-ink sm:text-xl">{pillar.title}</h3>
                    <p className="leading-relaxed text-ink-muted">{pillar.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[18rem] sm:max-w-sm lg:w-[22rem] lg:max-w-none xl:w-[27rem] 3xl:w-[34rem]">
          <div className="aspect-square overflow-hidden rounded-full border-[10px] border-brand-cyan shadow-[0_30px_80px_-30px_rgb(6_67_72/0.6)] sm:border-[12px]">
            <HomeImage
              source={content.portrait}
              alt={content.portraitAlt}
              aspectRatio={1}
              sizes="(min-width: 2200px) 34rem, (min-width: 1280px) 27rem, (min-width: 640px) 24rem, 18rem"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
