// Master article registry — single source of truth for all journal content.
// Add every new article, news item, or announcement here.
// Swap static entries for WP/REST queries once the CMS is connected.

export type ArticleCategory =
  | "shortlist-spotlight"
  | "feature"
  | "news"
  | "announcement";

export type Article = {
  slug: string;       // used at /journal/[slug]; empty string for external/no-page items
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
};

export const articles: Article[] = [
  // ── 2026 Shortlist Spotlights ────────────────────────────────────────────
  {
    slug: "shortlist-spotlight-oyin-osikoya",
    title: "Oyin Osikoya",
    kicker: "Shortlist Spotlight",
    category: "shortlist-spotlight",
    excerpt:
      "The visual artist and writer on digital storytelling, vulnerability, and why the truth can still live inside a story that is not literally true.",
    date: "Nov 20, 2026",
    dateISO: "2026-11-20",
    thumbnail: "/images/prize-2026/longlist/oyin-osikoya.png",
    href: "/journal/shortlist-spotlight-oyin-osikoya",
    series: "shortlist-spotlight-2026",
    tags: ["2026 prize", "visual art", "writing"],
  },
  {
    slug: "shortlist-spotlight-nengi-adoki",
    title: "Nengi Adoki",
    kicker: "Shortlist Spotlight",
    category: "shortlist-spotlight",
    excerpt:
      "The actor, writer and producer on collaborative storytelling, the texture of African life, and why every story is trying to restore something that was lost.",
    date: "Nov 13, 2026",
    dateISO: "2026-11-13",
    thumbnail: "/images/prize-2026/longlist/nengi-adoki.jpg",
    href: "/journal/shortlist-spotlight-nengi-adoki",
    series: "shortlist-spotlight-2026",
    tags: ["2026 prize", "acting", "producing"],
  },
  {
    slug: "shortlist-spotlight-dorcas-rotimi",
    title: "Dorcas Rotimi",
    kicker: "Shortlist Spotlight",
    category: "shortlist-spotlight",
    excerpt:
      "The spoken word poet on writing in pursuit of feeling, the peculiarities of being human, and why spoken word is the last free space.",
    date: "Nov 6, 2026",
    dateISO: "2026-11-06",
    thumbnail: "/images/prize-2026/longlist/dorcas-rotimi.jpg",
    href: "/journal/shortlist-spotlight-dorcas-rotimi",
    series: "shortlist-spotlight-2026",
    tags: ["2026 prize", "spoken word", "poetry"],
  },
  {
    slug: "shortlist-spotlight-agbeye-oburumu",
    title: "Agbeye Oburumu",
    kicker: "Shortlist Spotlight",
    category: "shortlist-spotlight",
    excerpt:
      "The poet and civil rights advocate on dignity, democracy, and why the poem has to survive the moment it was written for.",
    date: "Oct 30, 2026",
    dateISO: "2026-10-30",
    thumbnail: "/images/prize-2026/longlist/agbeye-oburumu.jpg",
    href: "/journal/shortlist-spotlight-agbeye-oburumu",
    series: "shortlist-spotlight-2026",
    tags: ["2026 prize", "poetry", "civil rights"],
  },

  // ── 2026 Prize news ──────────────────────────────────────────────────────
  {
    slug: "",
    title: "Witsprouts Opens Nominations For The 2nd Edition Of The Storytelling Prize",
    kicker: "Announcement",
    category: "announcement",
    excerpt:
      "Applications are now open for the 2026 Witsprouts Storytelling Prize. No theme — every form of storytelling is welcome.",
    date: "Aug 3, 2026",
    dateISO: "2026-08-03",
    thumbnail: "/images/home/news-nominations.jpg",
    href: "#",
    tags: ["2026 prize", "nominations"],
  },

  // ── 2025 Prize ───────────────────────────────────────────────────────────
  {
    slug: "",
    title: "Rachel Ajisafe Wins ₦500,000 Inaugural Witsprouts Storytelling Prize",
    kicker: "News",
    category: "news",
    excerpt:
      "Rachel Ajisafe takes the inaugural prize with her performance of “Haunting Song of Promises” at the October 2025 final.",
    date: "Oct 9, 2025",
    dateISO: "2025-10-09",
    thumbnail: "/images/home/news-award.jpg",
    href: "#",
    tags: ["2025 prize", "winner"],
  },
  {
    slug: "",
    title: "Witsprouts Launches Storytelling Prize To Revive Oral Narratives Across Generations",
    kicker: "News",
    category: "news",
    excerpt:
      "The Witsprouts Project announces its inaugural Storytelling Prize, a ₦500,000 award celebrating African oral and written storytelling.",
    date: "May 9, 2025",
    dateISO: "2025-05-09",
    thumbnail: "/images/home/news-oral-storytelling.jpg",
    href: "#",
    tags: ["2025 prize", "launch"],
  },
  {
    slug: "",
    title: "The Witsprouts Project Calls For Submissions To Inaugural Storytelling Prize",
    kicker: "Announcement",
    category: "announcement",
    excerpt:
      "Submissions are open for the first Witsprouts Storytelling Prize. Writers, performers and oral storytellers from Nigeria and the diaspora are invited to apply.",
    date: "Mar 22, 2025",
    dateISO: "2025-03-22",
    thumbnail: "/images/home/news-submissions.jpg",
    href: "#",
    tags: ["2025 prize", "submissions"],
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

export function getArticles(options?: {
  category?: ArticleCategory;
  series?: string;
  limit?: number;
  excludeSlug?: string;
}): Article[] {
  let result = [...articles];
  if (options?.category) result = result.filter((a) => a.category === options.category);
  if (options?.series) result = result.filter((a) => a.series === options.series);
  if (options?.excludeSlug) result = result.filter((a) => a.slug !== options.excludeSlug);
  result.sort((a, b) => b.dateISO.localeCompare(a.dateISO));
  if (options?.limit) result = result.slice(0, options.limit);
  return result;
}

export function getLatestArticles(limit = 4): Article[] {
  return getArticles({ limit });
}

export function getSiteArticles(): Article[] {
  return getArticles().filter((a) => a.slug !== "");
}
