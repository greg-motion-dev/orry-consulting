import type { PortableTextBlock } from "@portabletext/react";

export type LegalPageSlug = "impressum" | "datenschutz";

export type LegalDetailField =
  | "name"
  | "address"
  | "email"
  | "phone"
  | "vatId"
  | "hostingProvider"
  | "serverLocation"
  | "logRetention"
  | "analyticsRetention";

export type LegalEntity = Partial<Record<LegalDetailField, string>>;

export interface LegalDetailsBlock {
  _type: "legalDetails";
  _key: string;
  details: readonly LegalDetailField[];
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

export interface LegalPageContent {
  title: string;
  subtitle: string | null;
  metaDescription: string;
  lastUpdated: string;
  isDraft: boolean;
  hasNumberedSections: boolean;
  sections: readonly LegalSection[];
}

export interface LegalPage extends LegalPageContent {
  legalEntity: LegalEntity;
}
