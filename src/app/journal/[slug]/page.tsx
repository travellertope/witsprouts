import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { spotlights, getSpotlight, type SpotlightArticle } from "@/lib/content/spotlights";
import { longlist2026 } from "@/lib/content/longlist2026";

export async function generateStaticParams() {
  return spotlights.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getSpotlight(slug);
  if (!article) return {};
  return {
    title: `${article.kicker}: ${article.title} — Witsprouts`,
    description: article.excerpt,
  };
}

function SeriesNav({
  current,
}: {
  current: SpotlightArticle;
}) {
  return (
    <div className="border-b border-line bg-mist">
      <Container size="prize">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold tracking-[0.07em] uppercase text-ink-soft whitespace-nowrap mr-2">
            In this series
          </span>
          {spotlights.map((s) => {
            const nominee = longlist2026.find((n) => n.slug === s.finalistSlug);
            const firstName = nominee?.name.split(" ")[0] ?? s.finalistSlug;
            const isCurrent = s.slug === current.slug;
            return (
              <Link
                key={s.slug}
                href={`/journal/${s.slug}`}
                className={`whitespace-nowrap px-3 py-1.5 text-[12px] font-bold tracking-[0.02em] transition-colors ${
                  isCurrent
                    ? "bg-teal text-paper"
                    : "text-ink-soft hover:text-teal"
                }`}
              >
                {firstName}
              </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}

export default async function JournalArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getSpotlight(slug);
  if (!article) notFound();

  const nominee = longlist2026.find((n) => n.slug === article.finalistSlug);
  const photo = nominee?.photo ?? "";
  const name = nominee?.name ?? "";
  const role = nominee?.role ?? "";

  const currentIndex = spotlights.findIndex((s) => s.slug === slug);
  const nextArticle = spotlights[(currentIndex + 1) % spotlights.length];
  const nextNominee = longlist2026.find((n) => n.slug === nextArticle.finalistSlug);

  return (
    <>
      <Nav
        size="prize"
        links={[
          { label: "About", href: "/prize/2026#about" },
          { label: "Shortlist", href: "/prize/2026/shortlist" },
          { label: "Longlist", href: "/prize/2026/longlist" },
          { label: "2025 Winner", href: "/prize/2026#spotlight" },
        ]}
        ctaLabel="2026 Edition →"
        ctaHref="/prize/2026"
      />

      <main className="flex-1">
        {/* ── Article header ── */}
        <header className="bg-teal text-paper py-20 md:py-28">
          <Container size="prize">
            <div className="max-w-[760px]">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre">
                  {article.kicker}
                </span>
                <span className="text-white/25 text-[11px]">·</span>
                <span className="text-[11px] font-bold tracking-[0.09em] uppercase text-white/50">
                  {article.discipline}
                </span>
              </div>
              <h1 className="text-[clamp(26px,4vw,50px)] font-bold leading-[1.1] tracking-tight">
                {article.title}
              </h1>
              <p className="mt-6 text-[16.5px] leading-relaxed text-white/70 max-w-[600px]">
                {article.excerpt}
              </p>
              <p className="mt-8 text-[12px] tracking-[0.06em] uppercase text-white/40">
                The Witsprouts Project · {article.date}
              </p>
            </div>
          </Container>
        </header>

        {/* ── Series navigation ── */}
        <SeriesNav current={article} />

        {/* ── Article body ── */}
        <section className="py-20 md:py-28 bg-paper">
          <Container size="prize">
            <div className="lg:flex lg:gap-16 lg:items-start">

              {/* Sidebar — sticky portrait on desktop */}
              <aside className="hidden lg:flex flex-col w-[200px] flex-none sticky top-10">
                <div className="relative aspect-[3/4] overflow-hidden bg-mist mb-5">
                  <Image
                    src={photo}
                    alt={name}
                    fill
                    sizes="200px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="font-bold text-[14px] leading-snug">{name}</p>
                <p className="text-[12.5px] text-ink-soft mt-0.5">{role}</p>
                <p className="text-[11px] font-bold tracking-[0.07em] uppercase text-ochre mt-2">
                  {article.discipline}
                </p>
                <div className="mt-6 pt-5 border-t border-line space-y-2">
                  <Link
                    href="/prize/2026/shortlist"
                    className="block text-[12px] font-bold text-teal hover:text-ochre transition-colors"
                  >
                    ← 2026 Shortlist
                  </Link>
                  <Link
                    href="/prize/2026/longlist"
                    className="block text-[12px] text-ink-soft hover:text-teal transition-colors"
                  >
                    View Longlist
                  </Link>
                </div>
              </aside>

              {/* Main content */}
              <article className="flex-1 min-w-0">

                {/* Mobile portrait */}
                <div className="lg:hidden mb-8">
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={photo}
                      alt={name}
                      fill
                      sizes="100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div>
                      <p className="font-bold text-[15px]">{name}</p>
                      <p className="text-[13px] text-ink-soft">{role}</p>
                    </div>
                    <span className="ml-auto text-[11px] font-bold tracking-[0.07em] uppercase text-ochre">
                      {article.discipline}
                    </span>
                  </div>
                </div>

                {/* Intro paragraph */}
                <p
                  className="text-[17px] leading-[1.85] italic text-ink-soft mb-10"
                  dangerouslySetInnerHTML={{ __html: article.intro }}
                />

                <hr className="border-line mb-10" />

                {/* Q & A */}
                <div>
                  {article.qa.map((item, i) => (
                    <div
                      key={i}
                      className={i > 0 ? "mt-12 pt-12 border-t border-line/60" : ""}
                    >
                      <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-ochre">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-1.5 text-[17px] font-bold text-teal leading-snug">
                        {item.q}
                      </h2>
                      <div className="mt-5 space-y-4">
                        {item.a.map((para, j) => (
                          <p
                            key={j}
                            className="text-[16px] leading-[1.85] text-ink"
                            dangerouslySetInnerHTML={{ __html: para }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Container>
        </section>

        {/* ── Read next ── */}
        <section className="bg-mist border-t border-line py-16">
          <Container size="prize">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre mb-2">
                  Read Next · Shortlist Spotlight
                </p>
                <p className="font-bold text-[18px] text-teal leading-snug max-w-[480px]">
                  {nextArticle.title}
                </p>
              </div>
              <div className="flex items-center gap-4 flex-none">
                {nextNominee && (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-mist flex-none">
                    <Image
                      src={nextNominee.photo}
                      alt={nextNominee.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <Link
                  href={`/journal/${nextArticle.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal text-paper text-[13px] font-bold tracking-[0.02em] hover:bg-teal/85 transition-colors"
                >
                  Read →
                </Link>
              </div>
            </div>
          </Container>
        </section>

        {/* ── Back to shortlist ── */}
        <section className="bg-teal text-paper py-20 text-center">
          <Container size="prize">
            <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-ochre mb-4">
              Witsprouts Storytelling Prize 2026
            </p>
            <h2 className="font-bold text-[clamp(24px,3.2vw,38px)] leading-[1.12] tracking-tight max-w-[560px] mx-auto">
              Meet All Four Shortlisted Storytellers
            </h2>
            <p className="mt-5 text-[15px] text-white/60 max-w-[420px] mx-auto">
              Read every Shortlist Spotlight, or return to the full shortlist page.
            </p>
            <div className="mt-8 flex gap-3 justify-center flex-wrap">
              <Link
                href="/prize/2026/shortlist"
                className="inline-flex items-center gap-2 px-6 py-3 bg-ochre text-white text-[13.5px] font-bold tracking-[0.02em] hover:bg-ochre/90 transition-colors"
              >
                View the Shortlist →
              </Link>
              <Link
                href="/prize/2026"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white text-[13.5px] font-bold tracking-[0.02em] hover:bg-white/10 transition-colors"
              >
                2026 Edition →
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <Footer
        size="prize"
        topDivider
        bottomDivider={false}
        tagline="An initiative of The Witsprouts Project. To foster a deeper engagement in African arts and culture."
        columns={[
          {
            title: "2026 Prize",
            links: [
              { label: "2026 Edition", href: "/prize/2026" },
              { label: "2026 Shortlist", href: "/prize/2026/shortlist" },
              { label: "2026 Longlist", href: "/prize/2026/longlist" },
            ],
          },
          {
            title: "Shortlist Spotlights",
            links: spotlights.map((s) => ({
              label: longlist2026.find((n) => n.slug === s.finalistSlug)?.name ?? s.finalistSlug,
              href: `/journal/${s.slug}`,
            })),
          },
          {
            title: "Contact",
            links: [
              { label: "prize@witsprouts.org", href: "mailto:prize@witsprouts.org" },
              { label: "witsprouts.org", href: "/" },
            ],
          },
        ]}
        bottomLeft="© 2026 The Witsprouts Project. All rights reserved."
        bottomRight={<p className="text-xs text-white/45">witsprouts.org/journal/{slug}</p>}
      />
    </>
  );
}
