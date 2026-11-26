"use client";

import { useState } from "react";
import type { Video } from "@/lib/videos";

/** Click-to-load YouTube embed: no third-party requests until the player asks for it. */
export function VideoCard({ v }: { v: Video }) {
  const [on, setOn] = useState(false);
  const src =
    v.kind === "playlist"
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${v.id}&autoplay=1`
      : `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
  const href = v.kind === "playlist" ? `https://www.youtube.com/playlist?list=${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
  return (
    <figure className="m-0 min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-[14px] bg-ink">
        {on ? (
          <iframe
            src={src}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play: ${v.title}`}>
            {v.kind === "video" ? (
              <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
            ) : (
              <span className="flex h-full w-full items-center justify-center p-6 text-left text-[18px] font-extrabold text-shelf wd-condensed">{v.title}</span>
            )}
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-shelf/95 shadow-lg transition-transform group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" className="text-ink" />
              </svg>
            </span>
            {v.kind === "playlist" ? (
              <span className="absolute bottom-3 left-3 rounded-full bg-shelf px-2.5 py-0.5 text-[12px] font-bold text-ink">Playlist</span>
            ) : null}
          </button>
        )}
      </div>
      <figcaption className="mt-2 space-y-0.5">
        <a href={href} target="_blank" rel="noopener nofollow" className="line-clamp-2 text-[15px] font-bold leading-snug text-ink no-underline hover:underline">
          {v.title}
        </a>
        <span className="block text-[13px] text-ink-muted">{v.channel}</span>
        <span className="block text-[14px] leading-snug text-ink-soft">{v.note}</span>
      </figcaption>
    </figure>
  );
}
