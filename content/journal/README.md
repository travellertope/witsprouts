# Journal Content

Each `.md` file in this directory is one article, news item or announcement.
The site reads all files here at build time — **adding a new entry is as simple as
creating a new `.md` file** (or editing an existing one) and pushing to the branch.

---

## Frontmatter fields

| Field       | Required | Description |
|-------------|----------|-------------|
| `slug`      | yes      | URL path: `/journal/[slug]`. Leave empty (`""`) for items with no article page. |
| `title`     | yes      | Display title. |
| `kicker`    | yes      | Small label shown above the title, e.g. `Shortlist Spotlight`. |
| `category`  | yes      | One of: `shortlist-spotlight` · `feature` · `news` · `announcement` |
| `excerpt`   | yes      | One or two sentence description shown in cards and archive. |
| `date`      | yes      | Display date, e.g. `Nov 20, 2026`. |
| `dateISO`   | yes      | ISO date for sorting, e.g. `"2026-11-20"`. Wrap in quotes. |
| `thumbnail` | yes      | Absolute image path, e.g. `/images/prize-2026/longlist/oyin-osikoya.png` |
| `href`      | yes      | `/journal/[slug]` for site articles. `#` if no page exists yet. |
| `series`    | no       | Groups related articles, e.g. `shortlist-spotlight-2026`. |
| `tags`      | no       | Comma-separated, e.g. `2026 prize, poetry`. |

---

## Template

```md
---
slug: my-article-slug
title: Article Title Here
kicker: Feature
category: feature
excerpt: One sentence description of this article.
date: Dec 7, 2026
dateISO: "2026-12-07"
thumbnail: /images/journal/my-thumbnail.jpg
href: /journal/my-article-slug
tags: tag one, tag two
---

Optional body notes here (not rendered on the site yet — for editor reference only).
```

---

## Article pages

For articles with a full page (`slug` is non-empty), the site renders
`/journal/[slug]` via `src/app/journal/[slug]/page.tsx`.

**Shortlist Spotlight** interviews: full Q&A content lives in
`src/lib/content/spotlights.ts`. The `.md` file holds the metadata only.

**Future articles** with body text: add the body below the `---` closing fence
and update the article page to render it.
