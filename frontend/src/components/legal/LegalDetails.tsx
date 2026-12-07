import { TEXT_LINK_CLASS } from "@/components/consent/consent-styles";
import type { LegalDetail } from "@/lib/legal/types";

function LegalDetailValue({ detail }: { detail: LegalDetail }) {
  if (detail.value === null) {
    return (
      <span className="inline-block rounded-full bg-surface-subtle px-3 py-0.5 text-sm font-medium text-brand-cyan-dark">
        Angabe folgt
      </span>
    );
  }
  switch (detail.kind) {
    case "email":
      return (
        <a href={`mailto:${detail.value}`} className={TEXT_LINK_CLASS}>
          {detail.value}
        </a>
      );
    case "phone":
      return (
        <a href={`tel:${detail.value.replace(/[^+\d]/g, "")}`} className={TEXT_LINK_CLASS}>
          {detail.value}
        </a>
      );
    case "text":
      return <span className="whitespace-pre-line">{detail.value}</span>;
  }
}

interface LegalDetailsProps {
  details: readonly LegalDetail[];
}

export function LegalDetails({ details }: LegalDetailsProps) {
  return (
    <dl className="my-4 flex flex-col gap-3">
      {details.map((detail) => (
        <div key={detail.label} className="grid gap-1 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-4">
          <dt className="text-ink-muted">{detail.label}</dt>
          <dd className="break-words text-ink">
            <LegalDetailValue detail={detail} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
