import type { MetadataRoute } from "next";
import { allCardNames, getDecks } from "@deck60/catalog";
import { listGuides } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["/", "/plan", "/decks", "/cards", "/rotation", "/guides", "/learn", "/about"].map((p) => ({
    url: absoluteUrl(p),
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: p === "/" ? 1 : 0.8,
  }));
  const decks = getDecks().map((d) => ({ url: absoluteUrl(`/decks/${d.slug}`), lastModified: new Date(d.updatedAt), changeFrequency: "daily" as const, priority: 0.7 }));
  const guides = listGuides().map((g) => ({ url: absoluteUrl(`/guides/${g.slug}`), lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.7 }));
  const cards = allCardNames({ legalOnly: true }).map((c) => ({ url: absoluteUrl(`/cards/${c.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 }));
  return [...fixed, ...decks, ...guides, ...cards];
}
