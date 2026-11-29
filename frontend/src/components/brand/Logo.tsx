import Image from "next/image";
import Link from "next/link";

type LogoTone = "color" | "light";

interface LogoProps {
  tone?: LogoTone;
  eager?: boolean;
  className?: string;
}

const LOGO_SOURCES: Record<LogoTone, string> = {
  color: "/brand/orryana-logo.svg",
  light: "/brand/orryana-logo-white.svg",
};

const LOGO_WIDTH = 1612;
const LOGO_HEIGHT = 260;

export function Logo({ tone = "color", eager = false, className = "h-8 w-auto" }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Orryana – zur Startseite"
      className="inline-flex shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      <Image
        src={LOGO_SOURCES[tone]}
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        loading={eager ? "eager" : "lazy"}
        className={className}
      />
    </Link>
  );
}
