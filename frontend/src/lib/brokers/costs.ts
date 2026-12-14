import type { BrokerFee, DataPoint } from "@/lib/brokers/types";

const EURO_WITH_CENTS = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  trailingZeroDisplay: "stripIfInteger",
});

const FEE_PERCENT = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatFeePercent(value: number): string {
  return `${FEE_PERCENT.format(value)} %`;
}

export function formatFeeAmount(value: number): string {
  return EURO_WITH_CENTS.format(value);
}

export function applyFee(fee: BrokerFee, amount: number): number {
  const raw = fee.fixed + (fee.percent ? (amount * fee.percent) / 100 : 0);
  const withMin = fee.min === undefined ? raw : Math.max(raw, fee.min);
  return fee.max === undefined ? withMin : Math.min(withMin, fee.max);
}

export function describeFee(fee: BrokerFee): string {
  const amounts = [
    fee.fixed === 0 && fee.percent ? null : formatFeeAmount(fee.fixed),
    fee.percent ? formatFeePercent(fee.percent) : null,
  ].filter((amount): amount is string => amount !== null);
  const price = amounts.join(" + ");
  const limits = [
    fee.min === undefined ? null : `min. ${formatFeeAmount(fee.min)}`,
    fee.max === undefined ? null : `max. ${formatFeeAmount(fee.max)}`,
  ].filter((limit): limit is string => limit !== null);
  return limits.length > 0 ? `${price} (${limits.join(", ")})` : price;
}

export function calculateBeginnerAnnualCost(
  depotFee: DataPoint<BrokerFee>,
  savingsPlanFee: DataPoint<BrokerFee>,
  monthlyContribution: number,
): DataPoint<number> {
  if (depotFee.status === "pending" || savingsPlanFee.status === "pending") {
    return { status: "pending" };
  }
  const yearlyExecutions = 12 * applyFee(savingsPlanFee.value, monthlyContribution);
  const yearlyDepotFee = applyFee(depotFee.value, 0);
  return { status: "verified", value: Math.round((yearlyExecutions + yearlyDepotFee) * 100) / 100 };
}
