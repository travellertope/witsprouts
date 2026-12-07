import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { spotlights, getSpotlight, type SpotlightArticle } from "@/lib/content/spotlights";
import { longlist2026 } from "@/lib/content/longlist2026";
import { getSiteArticles, getArticle, type Article } from "@/lib/content/articles";

export async function generateStaticParams() {
  const spotlightSlugs = spotlights.map((s) => ({ slug: s.slug }));
  const articleSlugs = getSiteArticles()
    .filter((a) => !spotlights.some((s) => s.slug === a.slug))
    .map((a) => ({ slug: a.slug }));
  return [...spotlightSlugs, ...articleSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spotlight = getSpotlight(slug);
  const article = spotlight ?? getArticle(slug);
  if (!article) return {};
  const ogImage = spotlight
    ? (spotlight.editorialPhoto ?? longlist2026.find((n) => n.slug === spotlight.finalistSlug)?.photo)
    : (article as Article).thumbnail;
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://witsprouts.org/journal/${slug}`,
      type: "article",
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: article.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: ogImage ? [ogImage] : undefined,
    },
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

function NewsArticlePage({ article }: { article: Article }) {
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
        {/* Hero */}
        <header className="relative h-[380px] md:h-[440px] overflow-hidden">
          <Image
            src={article.thumbnail}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-teal/82" />
          <Container className="relative z-10 h-full flex flex-col justify-end pb-14">
            <p className="text-[12px] uppercase tracking-[0.08em] font-semibold text-white/55 mb-4">
              {article.date}
            </p>
            <h1 className="text-[clamp(22px,3.2vw,40px)] font-bold text-white leading-snug max-w-[720px]">
              {article.title}
            </h1>
          </Container>
        </header>

        {/* Body */}
        <section className="py-16 md:py-20 bg-paper">
          <Container>
            <div className="max-w-[680px] mx-auto">
              {article.excerpt && (
                <p className="text-[17px] leading-relaxed text-ink-soft font-light mb-10 pb-10 border-b border-line">
                  {article.excerpt}
                </p>
              )}
              {article.body ? (
                <div
                  className="article-body"
                  dangerouslySetInnerHTML={{ __html: article.body }}
                />
              ) : null}
            </div>
          </Container>
        </section>

        {/* Back */}
        <div className="border-t border-line py-10 bg-mist">
          <Container>
            <Link
              href="/journal"
              className="text-[13px] font-semibold text-ink/50 hover:text-teal transition-colors"
            >
              ← Back to Journal
            </Link>
          </Container>
        </div>
      </main>

      <Footer
        topDivider
        tagline="To foster a deeper engagement in African arts and culture."
        columns={[
          {
            title: "Journal",
            links: [
              { label: "All Articles", href: "/journal" },
              { label: "Shortlist Spotlights", href: "/journal?filter=shortlist-spotlight" },
            ],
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

export default async function JournalArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spotlight = getSpotlight(slug);

  // Regular news/announcement article
  if (!spotlight) {
    const article = getArticle(slug);
    if (!article) notFound();
    return <NewsArticlePage article={article} />;
  }

  const article = spotlight;
  const nominee = longlist2026.find((n) => n.slug === article.finalistSlug);
  const photo = article.editorialPhoto ?? nominee?.photo ?? "";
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
              <h1 className="text-[clamp(26px,4vw,50px)] font-bold leading-[1.1] tracking-tight">
                {article.title}
              </h1>
              <p className="mt-6 text-[16.5px] leading-relaxed text-white/82 max-w-[600px]">
                {article.excerpt}
              </p>
              <p className="mt-8 text-[12px] tracking-[0.06em] uppercase text-white/55">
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
                  </div>
                </div>

                {/* Intro paragraph */}
                <p
                  className="text-[17px] leading-[1.85] italic text-ink-soft mb-10"
                  dangerouslySetInnerHTML={{ __html: article.intro }}
                />

                <hr className="border-line mb-10" />

                {/* Inline editorial photo */}
                {article.editorialPhoto && (
                  <div className="mb-12">
                    <div className="relative overflow-hidden bg-mist" style={{ aspectRatio: "3/4" }}>
                      <Image
                        src={article.editorialPhoto}
                        alt={name}
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}

                {/* Q & A */}
                <div>
                  {article.qa.map((item, i) => (
                    <div
                      key={i}
                      className={i > 0 ? "mt-12 pt-12 border-t border-line/60" : ""}
                    >
                      <h2 className="text-[17px] font-bold text-teal leading-snug">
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

                {/* Selected Work — artworks / in-action photos */}
                {article.artworks && article.artworks.length > 0 && (
                  <div className="mt-16 pt-16 border-t border-line">
                    <h2 className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink-soft mb-8">
                      Selected Work
                    </h2>
                    <div className={article.artworks.length === 1
                      ? "space-y-5"
                      : "grid grid-cols-2 gap-5"}>
                      {article.artworks.map((work, i) => (
                        <div key={i}>
                          <div className={`relative overflow-hidden bg-mist ${
                            article.artworks!.length === 1 ? "aspect-[16/9]" : "aspect-[3/4]"
                          }`}>
                            <Image
                              src={work.src}
                              alt={work.title}
                              fill
                              sizes={article.artworks!.length === 1
                                ? "(min-width: 1024px) 560px, 100vw"
                                : "(min-width: 1024px) 280px, 45vw"}
                              className="object-cover object-center"
                            />
                          </div>
                          <p className="mt-2.5 text-[12px] text-ink-soft leading-snug">
                            {work.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </div>
          </Container>
        </section>

        {/* ── Read next ── */}
        <section className="bg-mist border-t border-line py-16">
          <Container size="prize">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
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
            <h2 className="font-bold text-[clamp(24px,3.2vw,38px)] leading-[1.12] tracking-tight max-w-[560px] mx-auto">
              Meet All Four Shortlisted Storytellers
            </h2>
            <p className="mt-5 text-[15px] text-white/82 max-w-[420px] mx-auto">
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
