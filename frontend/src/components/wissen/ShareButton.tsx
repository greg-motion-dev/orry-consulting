"use client";

import { useState } from "react";
import { ShareIcon } from "@/components/icons/Icons";

type ShareStatus = "idle" | "copied" | "failed";

interface ShareButtonProps {
  title: string;
}

const STATUS_MESSAGE: Record<ShareStatus, string> = {
  idle: "",
  copied: "Link kopiert",
  failed: "Kopieren nicht möglich",
};

export function ShareButton({ title }: ShareButtonProps) {
  const [status, setStatus] = useState<ShareStatus>("idle");

  async function handleShare() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <span aria-live="polite" className="text-xs font-medium text-brand-cyan">
        {STATUS_MESSAGE[status]}
      </span>
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-9 items-center gap-2 rounded-full border border-ink/10 bg-surface px-4 text-sm font-medium text-ink shadow-sm transition-colors hover:border-brand-cyan hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
      >
        <ShareIcon className="size-4" />
        Teilen
      </button>
    </div>
  );
}
