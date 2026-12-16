import { FaqList } from "@/components/faq/FaqList";
import { HomeImage } from "@/components/home/HomeImage";
import { NEWSLETTER_SPLIT_LEFT_WIDTH_CLASS } from "@/components/home/home-layout";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import type { FaqSectionContent } from "@/content/home";
import { getFaqsByContext } from "@/lib/faq/data";

const FAQ_BACKGROUND_LAYER_CLASS = "absolute inset-0 size-full object-cover object-[70%_center] lg:object-[15%_center]";

const FAQ_READABILITY_GRADIENT_CLASS =
  "bg-linear-to-b from-surface-subtle to-transparent to-35% lg:bg-linear-to-r lg:from-white/90 lg:via-white/65 lg:via-45% lg:to-transparent lg:to-75%";

const FAQ_CUTOUT_FADE_CLASS = "[mask-image:linear-gradient(to_bottom,black_82%,transparent)]";

const FAQ_CUTOUT_MOBILE_CLASS = `absolute bottom-0 right-[8%] h-[85%] w-auto sm:right-[14%] lg:hidden ${FAQ_CUTOUT_FADE_CLASS}`;

const FAQ_CUTOUT_DESKTOP_CLASS = `hidden shrink-0 self-end lg:mr-[2%] lg:ml-auto lg:-mb-64 lg:block lg:w-[22.5rem] xl:mr-[5%] xl:w-[25.5rem] 2xl:w-[28.5rem] 3xl:w-[34.5rem] ${FAQ_CUTOUT_FADE_CLASS}`;

interface FaqSectionProps {
  content: FaqSectionContent;
}

export async function FaqSection({ content }: FaqSectionProps) {
  const faqs = await getFaqsByContext("home");

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative isolate -mb-40 flex flex-col overflow-hidden bg-surface-subtle sm:-mb-48 lg:-mb-56 lg:block"
    >
      <div className="relative order-last aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:order-none lg:aspect-auto">
        <HomeImage source={content.background} alt="" sizes="100vw" className={FAQ_BACKGROUND_LAYER_CLASS} />
        <div aria-hidden="true" className={`absolute inset-0 ${FAQ_READABILITY_GRADIENT_CLASS}`} />
        <HomeImage
          source={content.cutout}
          alt=""
          isTransparent
          sizes="(min-width: 640px) 40vw, 60vw"
          className={FAQ_CUTOUT_MOBILE_CLASS}
        />
      </div>

      <div className={`${PAGE_CONTAINER_CLASS} pt-12 pb-10 sm:pb-14 lg:pt-[calc(7rem+50px)] lg:pb-[calc(21rem-50px)]`}>
        <div className="flex items-end gap-8">
          <div className={`flex w-full flex-col gap-10 lg:shrink-0 ${NEWSLETTER_SPLIT_LEFT_WIDTH_CLASS}`}>
            <div className="flex flex-col gap-5">
              <h2
                id="faq-heading"
                className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl 3xl:text-6xl"
              >
                {content.headlineFirstLine}
                <br />
                {content.headlineSecondLinePrefix}{" "}
                <span className="text-brand-cyan">{content.headlineHighlight}</span>
              </h2>
              {content.lead ? (
                <p className="font-heading text-xl font-medium text-ink sm:text-2xl">{content.lead}</p>
              ) : null}
              {content.body ? (
                <p className="max-w-xl leading-relaxed text-ink-muted lg:text-ink">{content.body}</p>
              ) : null}
            </div>
            <FaqList faqs={faqs} />
          </div>
          <HomeImage
            source={content.cutout}
            alt={content.cutoutAlt}
            isTransparent
            sizes="(min-width: 2200px) 34.5rem, (min-width: 1536px) 28.5rem, 25.5rem"
            className={FAQ_CUTOUT_DESKTOP_CLASS}
          />
        </div>
      </div>
    </section>
  );
}
