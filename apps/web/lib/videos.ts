import "server-only";
import data from "@/content/videos.json";

export interface Video {
  key: string;
  kind: "video" | "playlist";
  id: string;
  title: string;
  channel: string;
  note: string;
}

export interface Playlist {
  slug: string;
  title: string;
  for: string;
  why: string;
  deck?: string;
  items: Video[];
}

type Raw = { kind?: "playlist"; id?: string; title: string; channel: string; note: string };
const raw = data as unknown as { videos: Record<string, Raw>; playlists: (Omit<Playlist, "items"> & { items: string[] })[]; byDeck: Record<string, string[]> };

export function video(key: string): Video | null {
  const v = raw.videos[key];
  if (!v) return null;
  return { key, kind: v.kind ?? "video", id: v.id ?? key, title: v.title, channel: v.channel, note: v.note };
}

export function playlists(): Playlist[] {
  return raw.playlists.map((p) => ({ ...p, items: p.items.map(video).filter((v): v is Video => v != null) }));
}

export function videosForDeck(slug: string): Video[] {
  return (raw.byDeck[slug] ?? []).map(video).filter((v): v is Video => v != null);
}
