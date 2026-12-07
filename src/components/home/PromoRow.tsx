import Link from "next/link";
import { Container } from "@/components/ui/Container";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className="transition-transform duration-200 group-hover:translate-x-1">
      <path d="M1 7h11M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function PromoRow() {
  return (
    <section className="bg-paper py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-5">

          {/* 2025 Winner — teal */}
          <Link
            href="/prize/2025/shortlist"
            className="group bg-teal text-paper p-10 min-h-[260px] flex flex-col justify-between hover:opacity-95 transition-opacity"
          >
            <h3 className="text-2xl font-bold max-w-[320px] leading-snug">
              Rachel Ajisafe &mdash; {"“"}Haunting Song of Promises{"”"}
            </h3>
            <span className="mt-8 text-[13px] tracking-[0.02em] font-semibold flex items-center gap-2 text-white/75 group-hover:text-white transition-colors">
              See Her Story <ArrowIcon />
            </span>
          </Link>

          {/* 2026 Shortlist — ochre */}
          <Link
            href="/prize/2026/shortlist"
            className="group bg-ochre text-paper p-10 min-h-[260px] flex flex-col justify-between hover:opacity-95 transition-opacity"
          >
            <h3 className="text-2xl font-bold max-w-[420px] leading-snug">
              Four storytellers shortlisted for the 2nd Witsprouts Storytelling Prize.
            </h3>
            <span className="mt-8 text-[13px] tracking-[0.02em] font-semibold flex items-center gap-2 text-white/75 group-hover:text-white transition-colors">
              Meet the Shortlisted Storytellers <ArrowIcon />
            </span>
          </Link>

        </div>
      </Container>
    </section>
  );
}
