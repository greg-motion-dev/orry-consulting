"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent, SyntheticEvent } from "react";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "@/components/icons/Icons";
import { MainNavLinks } from "@/components/layout/MainNavLinks";
import { StarterGuideButton } from "@/components/layout/StarterGuideButton";

const SCROLL_LOCK_CLASS = "overflow-hidden";

export function MobileNav() {
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const root = document.documentElement;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      root.classList.add(SCROLL_LOCK_CLASS);
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
    if (!isOpen) {
      root.classList.remove(SCROLL_LOCK_CLASS);
    }

    return () => {
      root.classList.remove(SCROLL_LOCK_CLASS);
    };
  }, [isOpen]);

  function openMenu() {
    setIsOpen(true);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  function handleDialogClose(event: SyntheticEvent<HTMLDialogElement>) {
    if (event.currentTarget === event.target) {
      setIsOpen(false);
    }
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      setIsOpen(false);
    }
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Menü öffnen"
        aria-expanded={isOpen}
        aria-controls={dialogId}
        onClick={openMenu}
        className="inline-flex size-11 items-center justify-center rounded-full text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-cyan"
      >
        <MenuIcon className="size-6" />
      </button>

      <dialog
        id={dialogId}
        ref={dialogRef}
        aria-label="Hauptmenü"
        onClose={handleDialogClose}
        onClick={handleBackdropClick}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-sm translate-x-0 bg-canvas p-0 text-ink shadow-2xl transition-transform duration-300 ease-out backdrop:bg-ink/40 starting:open:translate-x-full motion-reduce:transition-none"
      >
        <div className="flex h-full flex-col gap-8 px-5 pt-5 pb-8">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Menü schließen"
              onClick={closeMenu}
              className="inline-flex size-11 items-center justify-center rounded-full text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-brand-cyan"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>
          <nav aria-label="Hauptnavigation mobil">
            <MainNavLinks layout="stacked" onNavigate={closeMenu} />
          </nav>
          <div className="mt-auto px-4 pt-4">
            <StarterGuideButton onNavigate={closeMenu} fullWidth />
          </div>
        </div>
      </dialog>
    </div>
  );
}
