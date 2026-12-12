import { toPlainText } from "@portabletext/react";
import { articleTitleText } from "@/lib/wissen/data";
import type { Article } from "@/lib/wissen/types";

interface ArticleJsonLdProps {
  article: Article;
}

function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function ArticleJsonLd({ article }: ArticleJsonLdProps) {
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: articleTitleText(article),
    description: article.excerpt,
    datePublished: article.publishedAt,
    inLanguage: "de-DE",
    author: { "@type": "Person", name: "Orryana" },
    publisher: { "@type": "Organization", name: "Orryana" },
  };
  const faqData =
    article.relatedFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.relatedFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: toPlainText([...faq.answer]) },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }} />
      {faqData ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqData) }} />
      ) : null}
    </>
  );
}
