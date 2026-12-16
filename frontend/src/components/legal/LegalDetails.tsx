import { TEXT_LINK_CLASS } from "@/components/consent/consent-styles";
import type { LegalDetailField, LegalEntity } from "@/lib/legal/types";

const LEGAL_DETAIL_LABELS: Record<LegalDetailField, string> = {
  name: "Name",
  address: "Anschrift",
  email: "E-Mail",
  phone: "Telefon",
  vatId: "USt-IdNr. gemäß § 27a UStG",
  hostingProvider: "Hosting-Anbieter",
  serverLocation: "Serverstandort",
  logRetention: "Speicherdauer der Logfiles",
  analyticsRetention: "Speicherdauer in Google Analytics",
};

interface LegalDetailValueProps {
  field: LegalDetailField;
  value: string | undefined;
}

function LegalDetailValue({ field, value }: LegalDetailValueProps) {
  if (!value) {
    return (
      <span className="inline-block rounded-full bg-surface-subtle px-3 py-0.5 text-sm font-medium text-brand-cyan-dark">
        Angabe folgt
      </span>
    );
  }
  switch (field) {
    case "email":
      return (
        <a href={`mailto:${value}`} className={TEXT_LINK_CLASS}>
          {value}
        </a>
      );
    case "phone":
      return (
        <a href={`tel:${value.replace(/[^+\d]/g, "")}`} className={TEXT_LINK_CLASS}>
          {value}
        </a>
      );
    default:
      return <span className="whitespace-pre-line">{value}</span>;
  }
}

interface LegalDetailsProps {
  details: readonly LegalDetailField[];
  legalEntity: LegalEntity;
}

export function LegalDetails({ details, legalEntity }: LegalDetailsProps) {
  return (
    <dl className="my-4 flex flex-col gap-3">
      {details.map((field) => (
        <div key={field} className="grid gap-1 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-4">
          <dt className="text-ink-muted">{LEGAL_DETAIL_LABELS[field]}</dt>
          <dd className="break-words text-ink">
            <LegalDetailValue field={field} value={legalEntity[field]} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
