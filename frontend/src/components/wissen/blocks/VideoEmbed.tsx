import { ConsentGate } from "@/components/consent/ConsentGate";
import { TikTokIcon } from "@/components/icons/Icons";
import { TikTokVideoEmbed } from "@/components/wissen/blocks/TikTokVideoEmbed";
import type { VideoEmbedBlock } from "@/lib/wissen/types";

const TIKTOK_VIDEO_ID_PATTERN = /\/video\/(\d+)/;

interface VideoEmbedProps {
  block: VideoEmbedBlock;
}

export function VideoEmbed({ block }: VideoEmbedProps) {
  const videoId = block.videoUrl ? TIKTOK_VIDEO_ID_PATTERN.exec(block.videoUrl)?.[1] : undefined;
  const preview = (
    <div className="flex flex-col items-center gap-3">
      <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-brand-cyan text-white">
        <TikTokIcon className="size-7" />
      </span>
      <span className="font-heading font-semibold text-ink">{block.caption}</span>
    </div>
  );

  return (
    <figure className="my-8 clear-both">
      {block.videoUrl && videoId ? (
        <ConsentGate category="externalMedia" serviceName="TikTok" preview={preview}>
          <TikTokVideoEmbed videoUrl={block.videoUrl} videoId={videoId} />
        </ConsentGate>
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-surface-subtle p-8 text-center">
          {preview}
          <p className="text-sm text-ink-muted">Video folgt</p>
        </div>
      )}
    </figure>
  );
}
