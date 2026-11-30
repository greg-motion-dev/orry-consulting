export type ConsentCategory = "necessary" | "statistics" | "externalMedia";

export type OptionalConsentCategory = Exclude<ConsentCategory, "necessary">;

export type ConsentChoices = Record<OptionalConsentCategory, boolean>;

export interface StoredConsent {
  version: number;
  decidedAt: string;
  choices: ConsentChoices;
}

export type ConsentStatus = "pending" | "undecided" | "decided";

export type ConsentSnapshot =
  | { status: "pending" }
  | { status: "undecided" }
  | { status: "decided"; consent: StoredConsent };

export interface ConsentService {
  name: string;
  provider: string;
  purpose: string;
  storage: string;
}

export interface ConsentCategoryInfo {
  id: ConsentCategory;
  title: string;
  description: string;
  services: readonly ConsentService[];
}
