// Article registry — reads from content/journal/*.md at build time.
// To add a new article: create a new .md file in content/journal/.
// Swap readArticlesFromDisk() for a WP/REST fetch once the CMS is connected.

import fs from "fs";
import path from "path";

export type ArticleCategory =
  | "shortlist-spotlight"
  | "feature"
  | "news"
  | "announcement";

export type Article = {
  slug: string;       // used at /journal/[slug]; empty string for items with no page
  title: string;
  kicker: string;     // display label shown above the title
  category: ArticleCategory;
  excerpt: string;
  date: string;       // display string, e.g. "Nov 20, 2026"
  dateISO: string;    // ISO date for sorting, e.g. "2026-11-20"
  thumbnail: string;  // absolute /images/… path
  href: string;       // /journal/[slug] for site articles; external URL or "#" otherwise
  series?: string;    // groups related articles, e.g. "shortlist-spotlight-2026"
  tags?: string[];
  body?: string;      // HTML body content parsed from below the frontmatter
};

// ── Frontmatter parser ────────────────────────────────────────────────────────
// Reads YAML-style frontmatter between --- delimiters. No external dependency.

function parseFrontmatter(source: string): Record<string, string> {
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const result: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim().replace(/^["']|["']$/g, "");
    if (key) result[key] = value;
  }
  return result;
}

// ── Disk reader ───────────────────────────────────────────────────────────────

function readArticlesFromDisk(): Article[] {
  const dir = path.join(process.cwd(), "content", "journal");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const source = fs.readFileSync(path.join(dir, file), "utf8");
      const fm = parseFrontmatter(source);
      const bodyMatch = source.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
      const body = bodyMatch?.[1]?.trim() || undefined;
      return {
        slug: fm.slug ?? "",
        title: fm.title ?? "",
        kicker: fm.kicker ?? "",
        category: (fm.category ?? "news") as ArticleCategory,
        excerpt: fm.excerpt ?? "",
        date: fm.date ?? "",
        dateISO: fm.dateISO ?? "",
        thumbnail: fm.thumbnail ?? "",
        href: fm.href ?? "#",
        series: fm.series || undefined,
        tags: fm.tags ? fm.tags.split(",").map((t) => t.trim()) : undefined,
        body,
      } satisfies Article;
    });
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function sorted(list: Article[]): Article[] {
  return [...list].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function getArticles(options?: {
  category?: ArticleCategory;
  series?: string;
  limit?: number;
  excludeSlug?: string;
}): Article[] {
  let result = sorted(readArticlesFromDisk());
  if (options?.category) result = result.filter((a) => a.category === options.category);
  if (options?.series) result = result.filter((a) => a.series === options.series);
  if (options?.excludeSlug) result = result.filter((a) => a.slug !== options.excludeSlug);
  if (options?.limit) result = result.slice(0, options.limit);
  return result;
}

export function getLatestArticles(limit = 4): Article[] {
  return getArticles({ limit });
}

export function getSiteArticles(): Article[] {
  return getArticles().filter((a) => a.slug !== "");
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug);
}
