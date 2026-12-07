import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { SECONDARY_BUTTON_CLASS } from "@/components/consent/consent-styles";
import { CONSENT_CATEGORIES } from "@/config/consent";

interface ConsentServiceListProps {
  buttonLabel: string;
}

export function ConsentServiceList({ buttonLabel }: ConsentServiceListProps) {
  return (
    <div className="my-6 flex flex-col items-start gap-6">
      {CONSENT_CATEGORIES.map((category) => (
        <div key={category.id} className="w-full rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
          <h3 className="text-lg font-bold text-ink">{category.title}</h3>
          <ul className="mt-4 flex flex-col gap-5">
            {category.services.map((service) => (
              <li key={service.name}>
                <p className="font-semibold text-ink">{service.name}</p>
                <dl className="mt-2 grid gap-x-4 gap-y-1 text-sm leading-relaxed sm:grid-cols-[7rem_minmax(0,1fr)]">
                  <dt className="text-ink-muted">Anbieter</dt>
                  <dd>{service.provider}</dd>
                  <dt className="text-ink-muted">Zweck</dt>
                  <dd>{service.purpose}</dd>
                  <dt className="text-ink-muted">Speicherung</dt>
                  <dd>{service.storage}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <CookieSettingsButton className={`${SECONDARY_BUTTON_CLASS} cursor-pointer`}>{buttonLabel}</CookieSettingsButton>
    </div>
  );
}
