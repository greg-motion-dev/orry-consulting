import { PORTFOLIO_NOTICE, SITE_IS_INDEXABLE } from "@/config/site";

export function PortfolioNotice() {
  if (SITE_IS_INDEXABLE) {
    return null;
  }

  return (
    <div className="bg-ink px-5 py-2 text-center text-xs font-medium tracking-wide text-white/90 sm:text-sm">
      <p>{PORTFOLIO_NOTICE}</p>
    </div>
  );
}
