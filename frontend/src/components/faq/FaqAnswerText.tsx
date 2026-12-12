import { PortableText } from "@portabletext/react";
import type {
  PortableTextBlock,
  PortableTextComponentProps,
  PortableTextComponents,
  PortableTextMarkComponentProps,
} from "@portabletext/react";
import { PortableTextLink } from "@/components/portable-text/PortableTextLink";

const FAQ_ANSWER_COMPONENTS: PortableTextComponents = {
  block: {
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-brand-coral">{children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }: PortableTextMarkComponentProps) => <strong className="font-semibold text-ink">{children}</strong>,
    link: PortableTextLink,
  },
};

interface FaqAnswerTextProps {
  value: readonly PortableTextBlock[];
}

export function FaqAnswerText({ value }: FaqAnswerTextProps) {
  return <PortableText value={[...value]} components={FAQ_ANSWER_COMPONENTS} />;
}
