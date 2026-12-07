import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <header className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/home/hero-bg.jpg"
        alt="African arts and culture performance"
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "center 40%" }}
      />

      {/* Top scrim — for nav readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/5 to-transparent pointer-events-none" />

      {/* Bottom scrim — for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 pb-16 md:pb-24 pt-48">
        <Container>
          <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-ochre mb-6">
            The Witsprouts Project
          </p>
          <h1 className="text-[clamp(48px,7.5vw,106px)] leading-[0.93] font-bold tracking-tighter text-white max-w-[14ch]">
            Where Culture
            <br />
            Becomes{" "}
            <span className="text-ochre">Power.</span>
          </h1>
          <p className="mt-7 text-[16px] md:text-[18px] text-white/60 max-w-[480px] leading-relaxed font-light">
            Building platforms, opportunities, and communities for
            Africa&apos;s creative generation.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/prize/2026"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-ochre text-white text-[13.5px] font-bold tracking-[0.02em] hover:bg-ochre/85 transition-colors"
            >
              2026 Storytelling Prize →
            </Link>
            <Link
              href="#about"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/35 text-white text-[13.5px] font-bold tracking-[0.02em] hover:bg-white/10 transition-colors"
            >
              What We Do
            </Link>
          </div>
        </Container>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <div className="flex flex-col items-center gap-1.5 opacity-40">
          <div className="w-px h-10 bg-white animate-[pulse_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </header>
  );
}
