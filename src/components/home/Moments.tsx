import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getLatestArticles } from "@/lib/content/articles";

export function Moments() {
  const items = getLatestArticles(4);

  return (
    <section className="py-16 lg:py-24 bg-paper">
      <Container>
        <div className="flex justify-between items-end mb-12 border-b-2 border-teal pb-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-teal">
              Journal
            </h2>
            <p className="mt-2 text-sm text-ink/50 font-medium">
              2026 Shortlist Spotlights — in conversation with this year&apos;s shortlisted storytellers
            </p>
          </div>
          <Link
            href="/journal"
            className="hidden md:block text-sm font-semibold tracking-widest uppercase text-ink/50 hover:text-ochre transition-colors flex-none ml-8"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((article) => {
            const inner = (
              <>
                <div className="relative overflow-hidden aspect-[4/3] mb-5 bg-mist">
                  <Image
                    src={article.thumbnail}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                </div>
                <h3 className="text-base font-bold tracking-tight text-teal mb-2 leading-snug group-hover:text-ochre transition-colors">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="text-[13px] text-ink/60 leading-relaxed line-clamp-3 mb-3">
                    {article.excerpt}
                  </p>
                )}
                <p className="text-xs text-ink/40 uppercase tracking-wider font-semibold mt-auto">
                  {article.date}
                </p>
              </>
            );

            return article.href && article.href !== "#" ? (
              <Link
                key={article.slug || article.title}
                href={article.href}
                className="group flex flex-col cursor-pointer"
              >
                {inner}
              </Link>
            ) : (
              <div key={article.slug || article.title} className="group flex flex-col">
                {inner}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
