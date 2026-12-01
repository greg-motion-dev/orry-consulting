const HERO_CURVE_PATH = "M0 560C325 705 603 624 839 358C983 179 1186 91 1440 77";
const HERO_CURVE_FILL_ID = "hero-curve-fill";
const HERO_CURVE_FADE_ID = "hero-curve-fade";
const HERO_CURVE_MASK_ID = "hero-curve-mask";

export function HeroBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 720"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] w-full sm:h-[50%] lg:h-[88%]"
    >
      <defs>
        <linearGradient id={HERO_CURVE_FILL_ID} x1="1" y1="0" x2="0.35" y2="1">
          <stop offset="0%" className="[stop-color:var(--color-brand-cyan)]" stopOpacity="0.16" />
          <stop offset="100%" className="[stop-color:var(--color-brand-cyan)]" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={HERO_CURVE_FADE_ID} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id={HERO_CURVE_MASK_ID} maskContentUnits="userSpaceOnUse">
          <rect width="1440" height="720" fill={`url(#${HERO_CURVE_FADE_ID})`} />
        </mask>
      </defs>
      <g mask={`url(#${HERO_CURVE_MASK_ID})`}>
        <path d={`${HERO_CURVE_PATH}V720H0Z`} fill={`url(#${HERO_CURVE_FILL_ID})`} />
        <path
          d={HERO_CURVE_PATH}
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
