const GROWTH_CURVE_PATH = "M0 560C325 705 603 624 839 358C983 179 1186 91 1440 77";

interface GrowthCurveBackdropProps {
  idPrefix: string;
  className: string;
}

export function GrowthCurveBackdrop({ idPrefix, className }: GrowthCurveBackdropProps) {
  const fillId = `${idPrefix}-curve-fill`;
  const fadeId = `${idPrefix}-curve-fade`;
  const maskId = `${idPrefix}-curve-mask`;

  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full ${className}`}
    >
      <defs>
        <linearGradient id={fillId} x1="1" y1="0" x2="0.35" y2="1">
          <stop offset="0%" className="[stop-color:var(--color-brand-cyan)]" stopOpacity="0.16" />
          <stop offset="100%" className="[stop-color:var(--color-brand-cyan)]" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id={maskId} maskContentUnits="userSpaceOnUse">
          <rect width="1440" height="720" fill={`url(#${fadeId})`} />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d={`${GROWTH_CURVE_PATH}V720H0Z`} fill={`url(#${fillId})`} />
        <path
          d={GROWTH_CURVE_PATH}
          fill="none"
          className="stroke-brand-cyan"
          strokeOpacity="0.22"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  );
}
