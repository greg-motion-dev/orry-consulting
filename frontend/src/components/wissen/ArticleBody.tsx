import { PortableText } from "@portabletext/react";
import type {
  PortableTextBlock,
  PortableTextComponentProps,
  PortableTextComponents,
  PortableTextMarkComponentProps,
  PortableTextTypeComponentProps,
} from "@portabletext/react";
import { PortableTextLink } from "@/components/portable-text/PortableTextLink";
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
    link: PortableTextLink,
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
    link: PortableTextLink,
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
