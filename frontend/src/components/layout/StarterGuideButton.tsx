import Link from "next/link";
import { STARTER_GUIDE_LINK } from "@/config/navigation";

interface StarterGuideButtonProps {
  onNavigate?: () => void;
  fullWidth?: boolean;
}

export function StarterGuideButton({ onNavigate, fullWidth = false }: StarterGuideButtonProps) {
  return (
    <Link
      href={STARTER_GUIDE_LINK.href}
      {...(onNavigate ? { onClick: onNavigate } : {})}
      className={`relative inline-flex items-center justify-center rounded-full border-[1.5px] border-brand-cyan px-7 py-2.5 font-medium text-brand-cyan transition-colors hover:bg-brand-cyan hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
        fullWidth ? "w-full" : ""
      }`}
    >
      {STARTER_GUIDE_LINK.label}
      <span className="sr-only"> – </span>
      <span className="absolute -top-3 -left-3 rounded-full bg-brand-lemon px-2.5 py-0.5 text-xs font-semibold text-brand-cyan-dark">
        Gratis
      </span>
    </Link>
  );
}
