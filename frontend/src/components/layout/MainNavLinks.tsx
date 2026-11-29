"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_LINKS } from "@/config/navigation";

interface MainNavLinksProps {
  layout: "inline" | "stacked";
  onNavigate?: () => void;
}

export function isActivePath(pathname: string, href: string): boolean {
  if (href.includes("#")) {
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNavLinks({ layout, onNavigate }: MainNavLinksProps) {
  const pathname = usePathname();
  const listClass =
    layout === "inline" ? "flex items-center gap-8 xl:gap-10" : "flex flex-col gap-1";
  const linkClass =
    layout === "inline"
      ? "rounded-sm py-1 text-[0.95rem] text-ink transition-colors hover:text-brand-cyan aria-[current=page]:font-semibold aria-[current=page]:text-brand-cyan"
      : "block rounded-xl px-4 py-3 text-lg text-ink transition-colors hover:bg-surface-subtle aria-[current=page]:bg-surface-subtle aria-[current=page]:font-semibold aria-[current=page]:text-brand-cyan";

  return (
    <ul className={listClass}>
      {MAIN_NAV_LINKS.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            {...(isActivePath(pathname, link.href) ? { "aria-current": "page" as const } : {})}
            {...(onNavigate ? { onClick: onNavigate } : {})}
            className={`${linkClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
