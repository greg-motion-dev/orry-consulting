"use client";

import { useTikTokEmbedScript } from "@/lib/tiktok/use-tiktok-embed-script";

interface TikTokVideoEmbedProps {
  videoUrl: string;
  videoId: string;
}

export function TikTokVideoEmbed({ videoUrl, videoId }: TikTokVideoEmbedProps) {
  useTikTokEmbedScript(videoId);

  return (
    <blockquote
      className="tiktok-embed"
      cite={videoUrl}
      data-video-id={videoId}
      style={{ maxWidth: "605px", minWidth: "325px", margin: "0 auto" }}
    >
      <section>
        <a href={videoUrl} target="_blank" rel="noopener noreferrer">
          Video auf TikTok ansehen
        </a>
      </section>
    </blockquote>
  );
}
