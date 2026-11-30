const euroFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const decimalFormatters = new Map<number, Intl.NumberFormat>();

function getDecimalFormatter(maximumFractionDigits: number): Intl.NumberFormat {
  const cached = decimalFormatters.get(maximumFractionDigits);
  if (cached) {
    return cached;
  }
  const formatter = new Intl.NumberFormat("de-DE", { maximumFractionDigits });
  decimalFormatters.set(maximumFractionDigits, formatter);
  return formatter;
}

export function formatEuro(value: number): string {
  return euroFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatNumber(value: number, maximumFractionDigits = 0): string {
  return getDecimalFormatter(maximumFractionDigits).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number): string {
  return `${formatNumber(value, 1)} %`;
}

export function formatCompactEuro(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  const magnitude = Math.abs(safeValue);
  if (magnitude >= 1_000_000) {
    return `${formatNumber(safeValue / 1_000_000, 1)} Mio. €`;
  }
  if (magnitude >= 1_000) {
    return `${formatNumber(safeValue / 1_000, 0)} Tsd. €`;
  }
  return `${formatNumber(safeValue, 0)} €`;
}

const GROUPED_THOUSANDS_PATTERN = /^-?\d{1,3}(\.\d{3})+$/;

export function parseGermanNumber(input: string): number | null {
  const compact = input.replace(/[\s€%]/g, "").replace(/jahre?/gi, "");
  if (compact === "") {
    return null;
  }
  let normalized = compact;
  if (compact.includes(",")) {
    normalized = compact.replace(/\./g, "").replace(",", ".");
  } else if (GROUPED_THOUSANDS_PATTERN.test(compact)) {
    normalized = compact.replace(/\./g, "");
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}
