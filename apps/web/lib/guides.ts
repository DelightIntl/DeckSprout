import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  /** The one-sentence answer shown first (snippets and AI answers quote it). */
  answer: string;
  published: string;
  updated: string;
  author: string;
  faq: { q: string; a: string }[];
  /** Card shown as the guide's cover. */
  cover: string | null;
  tags: string[];
}

const DIR = join(process.cwd(), "content", "guides");

function read(file: string): { meta: GuideMeta; body: string } {
  const raw = readFileSync(join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug: file.replace(/\.mdx$/, ""),
      title: String(data.title),
      description: String(data.description),
      answer: String(data.answer ?? data.description),
      published: String(data.published),
      updated: String(data.updated ?? data.published),
      author: String(data.author ?? "Deck60"),
      faq: Array.isArray(data.faq) ? (data.faq as GuideMeta["faq"]) : [],
      cover: data.cover ? String(data.cover) : null,
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    },
    body: content,
  };
}

export function listGuides(): GuideMeta[] {
  let files: string[] = [];
  try {
    files = readdirSync(DIR).filter((f) => f.endsWith(".mdx"));
  } catch {
    return [];
  }
  return files.map((f) => read(f).meta).sort((a, b) => b.published.localeCompare(a.published));
}

export function getGuide(slug: string): { meta: GuideMeta; body: string } | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return read(`${slug}.mdx`);
  } catch {
    return null;
  }
}
