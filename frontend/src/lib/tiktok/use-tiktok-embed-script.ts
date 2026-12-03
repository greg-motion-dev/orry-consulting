"use client";

import { useEffect } from "react";

const TIKTOK_EMBED_SCRIPT_SRC = "https://www.tiktok.com/embed.js";
const TIKTOK_EMBED_SCRIPT_ID = "tiktok-embed-script";

export function useTikTokEmbedScript(embedKey: string) {
  useEffect(() => {
    document.getElementById(TIKTOK_EMBED_SCRIPT_ID)?.remove();
    const script = document.createElement("script");
    script.id = TIKTOK_EMBED_SCRIPT_ID;
    script.src = TIKTOK_EMBED_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [embedKey]);
}
