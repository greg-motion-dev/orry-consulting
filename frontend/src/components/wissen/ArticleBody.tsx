import Link from "next/link";
import { PortableText } from "@portabletext/react";
import type {
  PortableTextBlock,
  PortableTextComponentProps,
  PortableTextComponents,
  PortableTextMarkComponentProps,
  PortableTextTypeComponentProps,
} from "@portabletext/react";
import { CalculatorTeaser } from "@/components/wissen/blocks/CalculatorTeaser";
import { ChallengeCard } from "@/components/wissen/blocks/ChallengeCard";
import { MicroSavingsCard } from "@/components/wissen/blocks/MicroSavingsCard";
import { StatCallout } from "@/components/wissen/blocks/StatCallout";
import { VideoEmbed } from "@/components/wissen/blocks/VideoEmbed";
import type {
  ArticleBodyNode,
  CalculatorTeaserBlock,
  ChallengeCardBlock,
  MicroSavingsBlock,
  StatCalloutBlock,
  VideoEmbedBlock,
} from "@/lib/wissen/types";

interface LinkMark {
  _type: "link";
  href: string;
}

const LINK_CLASS =
  "font-medium text-brand-cyan underline underline-offset-2 hover:text-brand-cyan-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan";

function ArticleLink({ value, children }: PortableTextMarkComponentProps<LinkMark>) {
  const href = value?.href ?? "";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

const ARTICLE_COMPONENTS: PortableTextComponents = {
  block: {
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <p className="my-5 leading-relaxed text-ink-muted">{children}</p>
    ),
    h2: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h2 className="clear-both mt-12 mb-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{children}</h2>
    ),
    h3: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h3 className="mt-8 mb-3 text-xl font-bold text-ink">{children}</h3>
    ),
  },
  marks: {
    strong: ({ children }: PortableTextMarkComponentProps) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    link: ArticleLink,
  },
  types: {
    statCallout: ({ value }: PortableTextTypeComponentProps<StatCalloutBlock>) => <StatCallout block={value} />,
    microSavings: ({ value }: PortableTextTypeComponentProps<MicroSavingsBlock>) => (
      <MicroSavingsCard block={value} />
    ),
    challengeCard: ({ value }: PortableTextTypeComponentProps<ChallengeCardBlock>) => (
      <ChallengeCard block={value} />
    ),
    calculatorTeaser: ({ value }: PortableTextTypeComponentProps<CalculatorTeaserBlock>) => (
      <CalculatorTeaser block={value} />
    ),
    videoEmbed: ({ value }: PortableTextTypeComponentProps<VideoEmbedBlock>) => <VideoEmbed block={value} />,
  },
};

const SUMMARY_COMPONENTS: PortableTextComponents = {
  block: {
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <p className="leading-relaxed text-brand-cyan-dark">{children}</p>
    ),
  },
  marks: {
    strong: ({ children }: PortableTextMarkComponentProps) => <strong className="font-bold">{children}</strong>,
    link: ArticleLink,
  },
};

interface ArticleBodyProps {
  value: readonly ArticleBodyNode[];
}

export function ArticleBody({ value }: ArticleBodyProps) {
  return (
    <div className="flow-root">
      <PortableText value={[...value]} components={ARTICLE_COMPONENTS} />
    </div>
  );
}

interface ArticleSummaryTextProps {
  value: readonly PortableTextBlock[];
}

export function ArticleSummaryText({ value }: ArticleSummaryTextProps) {
  return <PortableText value={[...value]} components={SUMMARY_COMPONENTS} />;
}
