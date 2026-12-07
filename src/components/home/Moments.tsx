import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getLatestArticles } from "@/lib/content/articles";

export function Moments() {
  const items = getLatestArticles(4);

  return (
    <section className="py-16 lg:py-24 bg-paper">
      <Container>
        <div className="flex justify-between items-end mb-16 border-b-2 border-teal pb-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-teal">
            Journal
          </h2>
          <Link
            href="/journal"
            className="hidden md:block text-sm font-semibold tracking-widest uppercase text-ink/50 hover:text-ochre transition-colors"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((article) => {
            const inner = (
              <>
                <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-mist">
                  <Image
                    src={article.thumbnail}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                </div>
                <p className="text-xs font-bold text-ochre uppercase tracking-widest mb-2">
                  {article.kicker}
                </p>
                <h3 className="text-base font-bold tracking-tight text-teal mb-2 leading-snug group-hover:text-ochre transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-ink/50 uppercase tracking-wider font-semibold">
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
