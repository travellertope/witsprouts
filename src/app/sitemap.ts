import type { MetadataRoute } from "next";
import { spotlights } from "@/lib/content/spotlights";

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

  const articleRoutes: MetadataRoute.Sitemap = spotlights.map((s) => ({
    url: `${BASE}/journal/${s.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...articleRoutes];
}
