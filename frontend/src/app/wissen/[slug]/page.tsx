import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { FaqAnswerText } from "@/components/faq/FaqAnswerText";
import { BulbIcon } from "@/components/icons/Icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PAGE_CONTAINER_CLASS } from "@/components/layout/page-container";
import { ArticleBody, ArticleSummaryText } from "@/components/wissen/ArticleBody";
import { ArticleImageFrame } from "@/components/wissen/ArticleImageFrame";
import { ArticleJsonLd } from "@/components/wissen/ArticleJsonLd";
import { ShareButton } from "@/components/wissen/ShareButton";
import { StarterGuideBanner } from "@/components/wissen/StarterGuideBanner";
import {
  articleHref,
  articleTitleText,
  categoryHref,
  getArticleBySlug,
  getArticleSlugs,
  getCategories,
  getStarterGuideContent,
} from "@/lib/wissen/data";
import { buildCroppedImageUrl } from "@/sanity/lib/image";

const OPEN_GRAPH_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/wissen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return {};
  }
  const title = article.metaTitle ?? articleTitleText(article);
  const description = article.metaDescription ?? article.excerpt;
  const openGraphImage =
    article.image.kind === "sanity"
      ? [{ url: buildCroppedImageUrl(article.image.image, OPEN_GRAPH_IMAGE_SIZE), ...OPEN_GRAPH_IMAGE_SIZE, alt: article.image.alt }]
      : [];
  return {
    title,
    description,
    alternates: { canonical: articleHref(article.slug) },
    openGraph: { type: "article", title, description, publishedTime: article.publishedAt, images: openGraphImage },
  };
}

export default async function ArticlePage({ params }: PageProps<"/wissen/[slug]">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const [categories, starterGuide] = await Promise.all([getCategories(), getStarterGuideContent()]);
  const category = categories.find((entry) => entry.id === article.categoryId);
  const titleText = articleTitleText(article);
  const faqEntries = article.relatedFaqs.map((faq) => ({
    id: faq.id,
    question: faq.question,
    answer: <FaqAnswerText value={faq.answer} />,
    ...(faq.cta ? { cta: faq.cta } : {}),
  }));
  const [firstFaq] = faqEntries;

  return (
    <div className={`${PAGE_CONTAINER_CLASS} flex flex-col gap-16 py-10 lg:gap-20 lg:py-14`}>
      <ArticleJsonLd article={article} />
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Breadcrumbs
            items={[
              { label: "Orryana", href: "/" },
              { label: "Wissen", href: "/wissen" },
              { label: titleText },
            ]}
          />
          <span className="text-xs text-brand-cyan tabular-nums">{article.readingTimeMinutes} Min. Lesezeit</span>
        </div>

        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {category ? (
              <Link
                href={categoryHref(category.slug)}
                className="rounded-full border border-brand-cyan px-4 py-1 text-xs font-medium tracking-wide text-brand-cyan uppercase transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              >
                {category.title}
              </Link>
            ) : (
              <span />
            )}
            <ShareButton title={titleText} />
          </div>
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {article.title.before}
            {article.title.highlight ? <span className="text-brand-cyan">{article.title.highlight}</span> : null}
            {article.title.after}
          </h1>
          <figure className="relative overflow-hidden rounded-2xl bg-surface-subtle">
            <ArticleImageFrame
              image={article.image}
              aspectRatio={16 / 9}
              sizes="(min-width: 768px) 48rem, 100vw"
              className="aspect-[16/9] w-full"
              eager
            />
            {article.image.kind === "sanity" && article.image.credit ? (
              <figcaption className="absolute bottom-2 left-3 text-[0.7rem] text-white/85 drop-shadow">
                Foto: {article.image.credit}
              </figcaption>
            ) : null}
          </figure>
        </header>

        <aside
          aria-labelledby="kurz-erklaert-heading"
          className="flex gap-4 rounded-2xl border border-brand-cyan/40 bg-surface p-5 sm:gap-6 sm:p-7"
        >
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-cyan/10 text-brand-cyan sm:size-12"
          >
            <BulbIcon className="size-6" />
          </span>
          <div className="flex flex-col gap-2">
            <h2 id="kurz-erklaert-heading" className="font-heading text-lg font-bold text-brand-cyan-dark">
              Kurz erklärt
            </h2>
            <ArticleSummaryText value={article.summaryBox} />
          </div>
        </aside>

        <ArticleBody value={article.body} />
      </article>

      <div className="mx-auto w-full max-w-5xl">
        <StarterGuideBanner content={starterGuide} />
      </div>

      {faqEntries.length > 0 ? (
        <section aria-labelledby="article-faq-heading" className="mx-auto flex w-full max-w-3xl flex-col gap-8">
          <h2
            id="article-faq-heading"
            className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl"
          >
            <span className="text-brand-cyan">{article.faqTopic}:</span> die am häufigsten gestellten Fragen
          </h2>
          <FaqAccordion items={faqEntries} {...(firstFaq ? { defaultOpenId: firstFaq.id } : {})} />
        </section>
      ) : null}
    </div>
  );
}
