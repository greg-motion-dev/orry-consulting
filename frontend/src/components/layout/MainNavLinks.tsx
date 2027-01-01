"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { CALCULATOR_ICONS } from "@/components/calculator/calculator-icons";
import { ChevronDownIcon } from "@/components/icons/Icons";
import { MAIN_NAV_LINKS } from "@/config/navigation";
import type { MainNavLink, NavSubLink } from "@/config/navigation";

interface MainNavLinksProps {
  layout: "inline" | "stacked";
  onNavigate?: () => void;
}

const FOCUS_RING_CLASS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan";

const INLINE_LINK_CLASS = `rounded-sm py-1 text-[0.95rem] text-ink transition-colors hover:text-brand-cyan aria-[current=page]:font-semibold aria-[current=page]:text-brand-cyan ${FOCUS_RING_CLASS}`;

const STACKED_LINK_CLASS = `block rounded-xl px-4 py-3 text-lg text-ink transition-colors hover:bg-surface-subtle aria-[current=page]:bg-surface-subtle aria-[current=page]:font-semibold aria-[current=page]:text-brand-cyan ${FOCUS_RING_CLASS}`;

const STACKED_SUB_LINK_CLASS = `flex items-center gap-3 rounded-xl py-2.5 pr-4 pl-8 text-base text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand-cyan ${FOCUS_RING_CLASS}`;

const DROPDOWN_CLOSE_DELAY_MS = 150;

export function isActivePath(pathname: string, href: string): boolean {
  if (href.includes("#")) {
    return false;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function currentPageProps(isCurrent: boolean) {
  return isCurrent ? { "aria-current": "page" as const } : {};
}

export function MainNavLinks({ layout, onNavigate }: MainNavLinksProps) {
  const pathname = usePathname();
  const navigateProps = onNavigate ? { onClick: onNavigate } : {};

  if (layout === "stacked") {
    return (
      <ul className="flex flex-col gap-1">
        {MAIN_NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              {...currentPageProps(pathname === link.href || (!link.children && isActivePath(pathname, link.href)))}
              {...navigateProps}
              className={STACKED_LINK_CLASS}
            >
              {link.label}
            </Link>
            {link.children ? (
              <ul aria-label={link.label} className="mt-1 flex flex-col gap-1">
                {link.children.map((child) => {
                  const Icon = CALCULATOR_ICONS[child.icon];
                  return (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        {...currentPageProps(isActivePath(pathname, child.href))}
                        {...navigateProps}
                        className={STACKED_SUB_LINK_CLASS}
                      >
                        <Icon className="size-5 shrink-0 text-brand-cyan" />
                        {child.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-8 xl:gap-10 2xl:gap-12 3xl:gap-14">
      {MAIN_NAV_LINKS.map((link) =>
        link.children ? (
          <NavDropdownItem key={link.href} link={link} subLinks={link.children} pathname={pathname} />
        ) : (
          <li key={link.href}>
            <Link
              href={link.href}
              {...currentPageProps(isActivePath(pathname, link.href))}
              className={INLINE_LINK_CLASS}
            >
              {link.label}
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

interface NavDropdownItemProps {
  link: MainNavLink;
  subLinks: readonly NavSubLink[];
  pathname: string;
}

function NavDropdownItem({ link, subLinks, pathname }: NavDropdownItemProps) {
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function cancelScheduledClose() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleMouseEnter() {
    cancelScheduledClose();
    setIsOpen(true);
  }

  function handleMouseLeave() {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => setIsOpen(false), DROPDOWN_CLOSE_DELAY_MS);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && isOpen) {
      event.stopPropagation();
      setIsOpen(false);
      buttonRef.current?.focus();
    }
  }

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    const nextFocus = event.relatedTarget;
    if (!(nextFocus instanceof Node) || !event.currentTarget.contains(nextFocus)) {
      setIsOpen(false);
    }
  }

  return (
    <li
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <div className="flex items-center gap-0.5">
        <Link
          href={link.href}
          {...currentPageProps(isActivePath(pathname, link.href))}
          className={INLINE_LINK_CLASS}
        >
          {link.label}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={`${link.label}-Menü ${isOpen ? "schließen" : "öffnen"}`}
          onClick={() => setIsOpen((current) => !current)}
          className={`inline-flex size-7 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-brand-cyan ${FOCUS_RING_CLASS}`}
        >
          <ChevronDownIcon
            className={`size-4 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <div key="nav-dropdown" className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3">
            <m.ul
              id={menuId}
              aria-label={link.label}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex w-96 flex-col gap-1 rounded-2xl bg-surface p-2 shadow-[0_20px_50px_-20px_rgb(17_24_28/0.35)] ring-1 ring-ink/5"
            >
              {subLinks.map((subLink) => {
                const Icon = CALCULATOR_ICONS[subLink.icon];
                return (
                  <li key={subLink.href}>
                    <Link
                      href={subLink.href}
                      {...currentPageProps(isActivePath(pathname, subLink.href))}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-surface-subtle aria-[current=page]:bg-surface-subtle ${FOCUS_RING_CLASS}`}
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-cyan/10 text-brand-cyan"
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <span className="font-semibold text-ink">{subLink.label}</span>
                        <span className="text-sm text-ink-muted">{subLink.description}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </m.ul>
          </div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
