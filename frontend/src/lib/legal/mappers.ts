import type { LegalBodyNode, LegalDetailField, LegalPageContent } from "@/lib/legal/types";
import { toTextBlock } from "@/lib/portable-text";
import type { LEGAL_PAGE_QUERY_RESULT } from "@/sanity/types";

type LegalPageRow = NonNullable<LEGAL_PAGE_QUERY_RESULT["page"]>;
type LegalBodyRow = LegalPageRow["sections"][number]["body"][number];

const LEGAL_DETAIL_FIELDS: ReadonlySet<string> = new Set<LegalDetailField>([
  "name",
  "address",
  "email",
  "phone",
  "vatId",
  "hostingProvider",
  "serverLocation",
  "logRetention",
  "analyticsRetention",
]);

function isLegalDetailField(value: string): value is LegalDetailField {
  return LEGAL_DETAIL_FIELDS.has(value);
}

function toBodyNode(row: LegalBodyRow): LegalBodyNode {
  switch (row._type) {
    case "block":
      return toTextBlock(row);
    case "legalDetails":
      return { _type: "legalDetails", _key: row._key, details: row.details.filter(isLegalDetailField) };
    case "consentServices":
      return { _type: "consentServices", _key: row._key, buttonLabel: row.buttonLabel };
  }
}

export function toLegalPageContent(row: LegalPageRow): LegalPageContent {
  return {
    title: row.title,
    subtitle: row.subtitle,
    metaDescription: row.metaDescription,
    lastUpdated: row.lastUpdated,
    isDraft: row.isDraft,
    hasNumberedSections: row.hasNumberedSections ?? false,
    sections: row.sections.map((section) => ({
      id: section.anchor,
      title: section.title,
      body: section.body.map(toBodyNode),
    })),
  };
}
