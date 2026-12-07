"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { shortlist2026, type Nominee } from "@/lib/content/shortlist2026";

function ShortlistCard({ nominee }: { nominee: Nominee }) {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = nominee.bio.split("\n\n");
  const preview = paragraphs[0];
  const hasMore = paragraphs.length > 1;

  return (
    <article className="border border-line flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-mist">
        <Image
          src={nominee.photo}
          alt={nominee.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-col flex-1 px-6 pt-5 pb-6">
        <div className="text-[11px] tracking-[0.07em] uppercase font-bold text-ochre mb-2">
          2026 Shortlist
        </div>
        <h2 className="text-[19px] font-bold leading-snug">{nominee.name}</h2>
        <p className="text-[13px] text-ink-soft mt-0.5 mb-4">{nominee.role}</p>
        <div className="text-[13.5px] leading-relaxed text-ink-soft flex-1">
          <p>{preview}</p>
          {hasMore && expanded && (
            <div className="mt-3 space-y-3">
              {paragraphs.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </div>
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 self-start text-[12px] tracking-[0.03em] font-bold text-ochre hover:underline"
          >
            {expanded ? "Read less ↑" : "Read more ↓"}
          </button>
        )}
        <Link
          href={`/journal/shortlist-spotlight-${nominee.slug}`}
          className="mt-5 self-start inline-flex items-center gap-1.5 px-4 py-2 bg-teal text-paper text-[12px] font-bold tracking-[0.03em] hover:bg-teal/85 transition-colors"
        >
          Read interview →
        </Link>
      </div>
    </article>
  );
}

export function ShortlistGrid() {
  return (
    <section className="py-[88px]">
      <Container size="prize">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {shortlist2026.map((nominee) => (
            <ShortlistCard key={nominee.slug} nominee={nominee} />
          ))}
        </div>
      </Container>
    </section>
  );
}
