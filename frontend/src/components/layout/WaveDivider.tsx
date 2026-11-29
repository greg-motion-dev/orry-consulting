const WAVE_GRADIENT_ID = "orryana-wave-gradient";

export function WaveDivider() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className="block h-16 w-full sm:h-24 lg:h-32"
    >
      <defs>
        <linearGradient id={WAVE_GRADIENT_ID} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="[stop-color:var(--color-brand-cyan-light)]" stopOpacity="0.35" />
          <stop offset="100%" className="[stop-color:var(--color-brand-cyan-dark)]" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M0 46C160 8 300 2 450 30C600 58 700 108 880 92C1060 76 1180 18 1300 14C1370 12 1410 24 1440 34V160H0Z"
        fill={`url(#${WAVE_GRADIENT_ID})`}
      />
      <path
        d="M0 78C150 46 300 54 450 84C600 114 720 140 900 118C1080 96 1200 50 1320 46C1380 44 1420 52 1440 58V160H0Z"
        className="fill-brand-cyan-dark"
      />
    </svg>
  );
}
