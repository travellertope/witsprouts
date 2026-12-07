import type { MetadataRoute } from "next";
import { spotlights } from "@/lib/content/spotlights";
import { getSiteArticles } from "@/lib/content/articles";

const BASE = "https://witsprouts.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, priority: 1.0, changeFrequency: "weekly" },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE}/what-we-do`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE}/get-involved`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE}/contact`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${BASE}/journal`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE}/prize`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${BASE}/prize/2026`, priority: 1.0, changeFrequency: "weekly" },
    { url: `${BASE}/prize/2026/shortlist`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE}/prize/2026/longlist`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE}/prize/2025`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${BASE}/prize/2025/shortlist`, priority: 0.6, changeFrequency: "yearly" },
  ];

  const spotlightRoutes: MetadataRoute.Sitemap = spotlights.map((s) => ({
    url: `${BASE}/journal/${s.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const spotlightSlugs = new Set(spotlights.map((s) => s.slug));
  const newsRoutes: MetadataRoute.Sitemap = getSiteArticles()
    .filter((a) => !spotlightSlugs.has(a.slug))
    .map((a) => ({
      url: `${BASE}/journal/${a.slug}`,
      priority: 0.7,
      changeFrequency: "yearly" as const,
    }));

  return [...staticRoutes, ...spotlightRoutes, ...newsRoutes];
}
