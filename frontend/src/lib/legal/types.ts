import type { PortableTextBlock } from "@portabletext/react";

export type LegalPageSlug = "impressum" | "datenschutz";

export interface LegalDetail {
  label: string;
  value: string | null;
  kind: "text" | "email" | "phone";
}

export interface LegalDetailsBlock {
  _type: "legalDetails";
  _key: string;
  details: readonly LegalDetail[];
}

export interface ConsentServicesBlock {
  _type: "consentServices";
  _key: string;
  buttonLabel: string;
}

export type LegalBodyNode = PortableTextBlock | LegalDetailsBlock | ConsentServicesBlock;

export interface LegalSection {
  id: string;
  title: string;
  body: readonly LegalBodyNode[];
}

export interface LegalPage {
  slug: LegalPageSlug;
  title: string;
  subtitle: string | null;
  metaDescription: string;
  lastUpdated: string;
  isDraft: boolean;
  hasNumberedSections: boolean;
  sections: readonly LegalSection[];
}
