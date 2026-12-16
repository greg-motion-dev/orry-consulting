import { PortableText } from "@portabletext/react";
import type {
  PortableTextBlock,
  PortableTextComponentProps,
  PortableTextComponents,
  PortableTextMarkComponentProps,
  PortableTextTypeComponentProps,
} from "@portabletext/react";
import { ConsentServiceList } from "@/components/legal/ConsentServiceList";
import { LegalDetails } from "@/components/legal/LegalDetails";
import { PortableTextLink } from "@/components/portable-text/PortableTextLink";
import type { ConsentServicesBlock, LegalBodyNode, LegalDetailsBlock, LegalEntity } from "@/lib/legal/types";

const LEGAL_COMPONENTS: PortableTextComponents = {
  block: {
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <p className="my-4 leading-relaxed text-ink">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-4 flex list-disc flex-col gap-2 pl-6 leading-relaxed text-ink marker:text-brand-coral">
        {children}
      </ul>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }: PortableTextMarkComponentProps) => <strong className="font-semibold">{children}</strong>,
    link: PortableTextLink,
  },
  types: {
    consentServices: ({ value }: PortableTextTypeComponentProps<ConsentServicesBlock>) => (
      <ConsentServiceList buttonLabel={value.buttonLabel} />
    ),
  },
};

interface LegalBodyProps {
  value: readonly LegalBodyNode[];
  legalEntity: LegalEntity;
}

export function LegalBody({ value, legalEntity }: LegalBodyProps) {
  const components: PortableTextComponents = {
    ...LEGAL_COMPONENTS,
    types: {
      ...LEGAL_COMPONENTS.types,
      legalDetails: ({ value: block }: PortableTextTypeComponentProps<LegalDetailsBlock>) => (
        <LegalDetails details={block.details} legalEntity={legalEntity} />
      ),
    },
  };
  return <PortableText value={[...value]} components={components} />;
}
