import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { getSiteArticles, getArticles } from "@/lib/content/articles";
import { spotlights } from "@/lib/content/spotlights";
import { longlist2026 } from "@/lib/content/longlist2026";

export const metadata: Metadata = {
  title: "Journal — Witsprouts",
  description:
    "Interviews, spotlights and stories from the Witsprouts community.",
};

export default function JournalIndex() {
  const siteArticles = getSiteArticles();
  const featured = siteArticles[0];
  const rest = siteArticles.slice(1);

  return (
    <>
      <Nav
        links={[
          { label: "About", href: "/about" },
          { label: "What We Do", href: "/what-we-do" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Storytelling Prize", href: "/prize/2026" },
        ]}
        ctaLabel="2026 Shortlist →"
        ctaHref="/prize/2026/shortlist"
      />

      <main className="flex-1">
        {/* ── Header ── */}
        <header className="relative text-paper py-24 md:py-32 overflow-hidden">
          <Image
            src="/images/home/journal-book.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 40%" }}
          />
          <div className="absolute inset-0 bg-teal/85" />
          <Container className="relative z-10">
            <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre mb-4">
              Witsprouts Journal
            </p>
            <h1 className="text-[clamp(36px,5vw,64px)] font-bold leading-[1.05] tracking-tight max-w-[700px]">
              Stories, Interviews &amp; Ideas
            </h1>
            <p className="mt-5 text-[16px] text-white/65 max-w-[480px] leading-relaxed">
              Conversations with African storytellers, writers, artists and
              creatives shaping the culture of today and tomorrow.
            </p>
          </Container>
        </header>

        {/* ── Article grid ── */}
        <section className="py-20 md:py-28 bg-paper">
          <Container>
            {/* Featured first article */}
            {featured && (
              <Link
                href={featured.href}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 border border-line mb-10 overflow-hidden"
              >
                <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-mist">
                  <Image
                    src={featured.thumbnail}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12 bg-paper">
                  <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre mb-3">
                    {featured.kicker}
                  </p>
                  <h2 className="text-[22px] md:text-[26px] font-bold leading-snug text-teal group-hover:text-ochre transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                    {featured.excerpt}
                  </p>
                  <p className="mt-6 pt-5 border-t border-line text-[12px] text-ink-soft">
                    {featured.date}
                  </p>
                </div>
              </Link>
            )}

            {/* Remaining articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  href={article.href}
                  className="group border border-line flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={article.thumbnail}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre mb-2">
                      {article.kicker}
                    </p>
                    <h2 className="text-[17px] font-bold leading-snug text-teal group-hover:text-ochre transition-colors flex-1">
                      {article.title}
                    </h2>
                    <p className="mt-5 pt-4 border-t border-line text-[12px] text-ink-soft">
                      {article.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer
        topDivider
        tagline="To foster a deeper engagement in African arts and culture."
        columns={[
          {
            title: "Journal",
            links: spotlights.map((s) => ({
              label: longlist2026.find((n) => n.slug === s.finalistSlug)?.name ?? s.finalistSlug,
              href: `/journal/${s.slug}`,
            })),
          },
          {
            title: "2026 Prize",
            links: [
              { label: "2026 Edition", href: "/prize/2026" },
              { label: "2026 Shortlist", href: "/prize/2026/shortlist" },
              { label: "2026 Longlist", href: "/prize/2026/longlist" },
            ],
          },
          {
            title: "Witsprouts",
            links: [
              { label: "About", href: "/about" },
              { label: "What We Do", href: "/what-we-do" },
              { label: "Get Involved", href: "/get-involved" },
              { label: "Contact", href: "/contact" },
            ],
          },
        ]}
        bottomLeft="© 2026 The Witsprouts Project. All rights reserved."
        bottomRight={<p className="text-xs text-white/45">witsprouts.org/journal</p>}
      />
    </>
  );
}
