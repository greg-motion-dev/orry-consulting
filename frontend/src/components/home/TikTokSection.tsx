import { ConsentGate } from "@/components/consent/ConsentGate";
import { TikTokCreatorEmbed } from "@/components/home/TikTokCreatorEmbed";
import { ArrowRightIcon, TikTokIcon } from "@/components/icons/Icons";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import type { TikTokContent } from "@/content/home";

interface TikTokSectionProps {
  content: TikTokContent;
}

export function TikTokSection({ content }: TikTokSectionProps) {
  return (
    <section aria-labelledby="tiktok-heading" className="bg-brand-cyan">
      <div
        className={`${PAGE_CONTAINER_CLASS} grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,48.75rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:py-24 xl:gap-x-24`}
      >
        <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2
            id="tiktok-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl 3xl:text-5xl"
          >
            {content.title}
          </h2>
          {content.intro ? (
            <p className="max-w-md text-lg leading-relaxed text-white/85 3xl:text-xl">{content.intro}</p>
          ) : null}
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ConsentGate
            category="externalMedia"
            serviceName="TikTok"
            className="mx-auto w-full max-w-[48.75rem] py-10"
            preview={
              <div className="flex flex-col items-center gap-3">
                <span className="flex size-16 items-center justify-center rounded-full bg-brand-cyan text-white">
                  <TikTokIcon className="size-8" />
                </span>
                <span className="font-heading text-lg font-bold text-ink">@{content.username}</span>
              </div>
            }
          >
            <TikTokCreatorEmbed username={content.username} profileUrl={content.profileUrl} />
          </ConsentGate>
        </div>

        <a
          href={content.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-3 self-start justify-self-center rounded-full border-2 border-white px-10 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-lg lg:col-start-1 lg:row-start-2 lg:justify-self-start"
        >
          {content.moreVideosLabel}
          <ArrowRightIcon className="size-5" />
          <span className="sr-only">(öffnet TikTok in einem neuen Tab)</span>
        </a>
      </div>
    </section>
  );
}
