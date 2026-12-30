import type { ReactNode, SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

function StrokeIcon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor" stroke="none" />
      <path d="M10 9.25v5.5L14.75 12 10 9.25Z" className="fill-brand-cyan-dark" stroke="none" />
    </StrokeIcon>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M14 3.5v11.25a3.75 3.75 0 1 1-3.75-3.75" />
      <path d="M14 3.5c.35 2.6 2.2 4.45 4.75 4.75" />
    </StrokeIcon>
  );
}

export function PiggyBankIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M19.5 12c0-3.3-3-5.75-6.75-5.75H11.4C10.5 5.4 9.2 4.75 7.75 4.75v2.9C6.6 8.3 5.75 9.3 5.35 10.5H3.75v3.5h1.6c.45 1.2 1.3 2.25 2.4 2.95v2.3h3v-1.5h3.5v1.5h3v-2.4c1.4-1 2.25-2.6 2.25-4.3Z" />
      <path d="M11.25 9h3" />
      <circle cx="8.75" cy="11" r="0.6" fill="currentColor" stroke="none" />
      <path d="M19.5 11.25c.9 0 1.5-.55 1.5-1.4" />
    </StrokeIcon>
  );
}

export function EuroCircleIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.25 8.6a4.25 4.25 0 1 0 0 6.8" />
      <path d="M7.75 10.75h5" />
      <path d="M7.75 13.25h5" />
    </StrokeIcon>
  );
}

export function GrowthChartIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 19.5v-3" />
      <path d="M9.5 19.5v-5.5" />
      <path d="M14 19.5v-4" />
      <path d="M18.5 19.5v-7.5" />
      <path d="m4.5 12 4.75-4.25 3.5 2.5 5.75-5.5" />
      <path d="M15.25 4.75h3.25V8" />
    </StrokeIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </StrokeIcon>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m12 3.5 2.6 5.3 5.85.85-4.23 4.12 1 5.83L12 16.85 6.78 19.6l1-5.83-4.23-4.12 5.85-.85L12 3.5Z" />
    </StrokeIcon>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M17.5 7.5V5.75c0-.7-.55-1.25-1.25-1.25H5.75a2 2 0 0 0 0 4" />
      <path d="M3.75 6.5v11.25c0 1.1.9 2 2 2h13c.7 0 1.25-.55 1.25-1.25V9.75c0-.7-.55-1.25-1.25-1.25H5.75" />
      <path d="M20 12h-3.25a1.75 1.75 0 0 0 0 3.5H20" />
    </StrokeIcon>
  );
}

export function PercentIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M18 6 6 18" />
      <circle cx="7.5" cy="7.5" r="2.25" />
      <circle cx="16.5" cy="16.5" r="2.25" />
    </StrokeIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </StrokeIcon>
  );
}

export function QuestionCircleIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.4a2.5 2.5 0 0 1 4.85.85c0 1.65-2.45 2.3-2.45 3.75" />
      <circle cx="12" cy="16.75" r="0.6" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function InfoCircleIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="7.75" r="0.6" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function BulbIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.55 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.65 1.1-2.2A6 6 0 0 0 12 3Z" />
    </StrokeIcon>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="18" cy="5.5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18.5" r="2.5" />
      <path d="m8.2 10.8 7.6-4.1" />
      <path d="m8.2 13.2 7.6 4.1" />
    </StrokeIcon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 4v11" />
      <path d="m7 10.5 5 5 5-5" />
      <path d="M5 19.5h14" />
    </StrokeIcon>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3v-12Z" />
      <path d="M5 16.5a3 3 0 0 1 3-3h11" />
      <path d="M9 8.5h6" />
    </StrokeIcon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m6 9 6 6 6-6" />
    </StrokeIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m9 6 6 6-6 6" />
    </StrokeIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </StrokeIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </StrokeIcon>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.3 4.4 6.7C19.5 15.4 12 20 12 20Z" />
    </StrokeIcon>
  );
}
