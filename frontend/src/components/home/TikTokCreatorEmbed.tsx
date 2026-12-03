"use client";

import { useTikTokEmbedScript } from "@/lib/tiktok/use-tiktok-embed-script";

interface TikTokCreatorEmbedProps {
  username: string;
  profileUrl: string;
}

export function TikTokCreatorEmbed({ username, profileUrl }: TikTokCreatorEmbedProps) {
  useTikTokEmbedScript(username);

  return (
    <div className="mx-auto w-full max-w-[48.75rem] overflow-hidden rounded-3xl bg-surface">
      <blockquote
        className="tiktok-embed"
        cite={profileUrl}
        data-unique-id={username}
        data-embed-type="creator"
        style={{ maxWidth: "780px", minWidth: "288px", margin: 0 }}
      >
        <section>
          <a href={`${profileUrl}?refer=creator_embed`} target="_blank" rel="noopener noreferrer">
            @{username}
          </a>
        </section>
      </blockquote>
    </div>
  );
}
