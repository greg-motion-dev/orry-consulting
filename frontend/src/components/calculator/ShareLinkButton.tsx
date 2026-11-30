"use client";

import { useState } from "react";

interface ShareLinkButtonProps {
  path: string;
}

type CopyState = "idle" | "copied" | "failed";

export function ShareLinkButton({ path }: ShareLinkButtonProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [copiedPath, setCopiedPath] = useState(path);

  if (copiedPath !== path) {
    setCopiedPath(path);
    setCopyState("idle");
  }

  const absoluteUrl = typeof window === "undefined" ? path : new URL(path, window.location.origin).toString();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(new URL(path, window.location.origin).toString());
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border-[1.5px] border-brand-cyan px-5 py-2 text-sm font-semibold text-brand-cyan transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
      >
        Link kopieren
      </button>
      <p aria-live="polite" className="text-xs text-ink-muted">
        {copyState === "copied" ? "Link kopiert – deine Werte sind im Link gespeichert." : null}
        {copyState === "failed" ? "Kopieren nicht möglich. Kopiere den Link bitte manuell:" : null}
      </p>
      {copyState === "failed" ? (
        <input
          type="text"
          readOnly
          value={absoluteUrl}
          aria-label="Link zu deiner Berechnung"
          onFocus={(event) => event.currentTarget.select()}
          className="w-full rounded-xl border border-surface-subtle bg-canvas px-3 py-2 text-xs text-ink"
        />
      ) : null}
    </div>
  );
}
