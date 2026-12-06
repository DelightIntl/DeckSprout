"use client";

import { useState } from "react";
import { OFFICIAL_VIDEOS, VIDEO_SERIES_URL, type VideoKey } from "@/lib/videos";

/**
 * An official How-to-Play video. Shows a still and loads YouTube (the
 * privacy-enhanced domain) only when tapped, so a guide page stays fast and
 * sets no YouTube cookies until a parent chooses to watch.
 */
function One({ k }: { k: VideoKey }) {
  const v = OFFICIAL_VIDEOS[k];
  const [play, setPlay] = useState(false);
  return (
    <figure className="m-0">
      <div className="relative aspect-video overflow-hidden rounded-[18px] bg-ink shadow-[var(--shadow-card)]">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${v.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- YouTube still */}
            <img
              src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="sticker h-14 w-14 rounded-full transition-[filter] group-hover:brightness-95">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-[0.9rem] font-semibold text-ink">{v.title}</figcaption>
    </figure>
  );
}

export function Videos({ keys, title = "Watch it first: official videos" }: { keys: string; title?: string }) {
  const list = keys
    .split(",")
    .map((s) => s.trim())
    .filter((k): k is VideoKey => k in OFFICIAL_VIDEOS);
  if (!list.length) return null;
  return (
    <section className="not-prose my-10 rounded-[24px] bg-step-3-soft p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[1.3rem] font-semibold text-ink wd-condensed">{title}</p>
        <a
          href={VIDEO_SERIES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-ink underline decoration-step-3 decoration-2 underline-offset-4"
        >
          All 25 on pokemon.com
        </a>
      </div>
      <div className={`mt-4 grid gap-5 ${list.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {list.map((k) => (
          <One key={k} k={k} />
        ))}
      </div>
    </section>
  );
}
