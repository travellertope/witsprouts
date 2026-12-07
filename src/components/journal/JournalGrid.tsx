"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content/articles";

type FilterId = "all" | "shortlist-spotlight" | "news";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shortlist-spotlight", label: "Spotlights" },
  { id: "news", label: "News" },
];

function matches(a: Article, f: FilterId) {
  if (f === "all") return true;
  if (f === "shortlist-spotlight") return a.category === "shortlist-spotlight";
  return a.category === "news" || a.category === "announcement";
}

export function JournalGrid({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState<FilterId>("all");

  const filtered = articles.filter((a) => matches(a, active));
  const featured = filtered[0] ?? null;
  const rest = filtered.slice(1);

  const counts: Record<FilterId, number> = {
    all: articles.length,
    "shortlist-spotlight": articles.filter((a) => a.category === "shortlist-spotlight").length,
    news: articles.filter((a) => a.category === "news" || a.category === "announcement").length,
  };

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-12">
        {FILTERS.map((f) => {
          const on = active === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 text-[13px] font-semibold tracking-[0.02em] border transition-colors ${
                on
                  ? "bg-teal text-paper border-teal"
                  : "text-ink-soft border-line hover:border-teal/50 hover:text-teal"
              }`}
            >
              {f.label}
              <span
                className={`text-[11px] font-bold tabular-nums leading-none px-1.5 py-0.5 rounded-sm ${
                  on ? "bg-white/15 text-white/80" : "bg-ink/8 text-ink/40"
                }`}
              >
                {counts[f.id]}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-ink/35 text-sm py-24">Nothing here yet.</p>
      )}

      {/* Featured card */}
      {featured && (() => {
        const hasPage = featured.href && featured.href !== "#";
        const inner = (
          <>
            <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-mist">
              <Image
                src={featured.thumbnail}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover object-top transition-transform duration-700 ease-out${hasPage ? " group-hover:scale-105" : ""}`}
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12 bg-paper">
              <h2
                className={`text-[22px] md:text-[26px] font-bold leading-snug text-teal transition-colors${
                  hasPage ? " group-hover:text-ochre" : ""
                }`}
              >
                {featured.title}
              </h2>
              {featured.excerpt && (
                <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                  {featured.excerpt}
                </p>
              )}
              <p className="mt-6 pt-5 border-t border-line text-[12px] text-ink-soft">
                {featured.date}
              </p>
            </div>
          </>
        );
        return hasPage ? (
          <Link
            href={featured.href}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-line mb-10 overflow-hidden"
          >
            {inner}
          </Link>
        ) : (
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-line mb-10 overflow-hidden">
            {inner}
          </div>
        );
      })()}

      {/* Article grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((article) => {
            const hasPage = article.href && article.href !== "#";
            const inner = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image
                    src={article.thumbnail}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover object-top transition-transform duration-700 ease-out${hasPage ? " group-hover:scale-105" : ""}`}
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <h2
                    className={`text-[17px] font-bold leading-snug text-teal transition-colors flex-1${
                      hasPage ? " group-hover:text-ochre" : ""
                    }`}
                  >
                    {article.title}
                  </h2>
                  {article.excerpt && (
                    <p className="mt-3 text-[13px] leading-relaxed text-ink-soft line-clamp-2">
                      {article.excerpt}
                    </p>
                  )}
                  <p className="mt-5 pt-4 border-t border-line text-[12px] text-ink-soft">
                    {article.date}
                  </p>
                </div>
              </>
            );
            return hasPage ? (
              <Link
                key={article.slug || article.title}
                href={article.href}
                className="group border border-line flex flex-col overflow-hidden"
              >
                {inner}
              </Link>
            ) : (
              <div
                key={article.slug || article.title}
                className="group border border-line flex flex-col overflow-hidden"
              >
                {inner}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
