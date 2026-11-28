import type { MetadataRoute } from "next";
import { allGuides } from "@/lib/guides";
import { site } from "@/lib/site";
import { HUBS } from "@/lib/hubs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/guides", ...HUBS.map((h) => `/${h.slug}`), "/tools/binder-check", "/app", "/about"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const guides = allGuides().map((g) => ({
    url: `${site.url}/guides/${g.slug}`,
    lastModified: g.updated ? new Date(g.updated) : now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...fixed, ...guides];
}
