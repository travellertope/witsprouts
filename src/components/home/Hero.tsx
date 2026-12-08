import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <header className="relative min-h-[67vh] flex flex-col justify-center overflow-hidden">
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

      {/* Uniform overlay */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 py-16 md:py-20 text-center">
        <Container>
          <h1 className="text-[clamp(38px,5.5vw,80px)] leading-[0.95] font-bold tracking-tighter text-white mx-auto">
            Where Culture
            <br />
            Becomes Power.
          </h1>
          <p className="mt-6 text-[15px] md:text-[17px] text-white/82 max-w-[420px] leading-relaxed font-light mx-auto">
            Building platforms, opportunities, and communities for
            Africa&apos;s creative generation.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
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


    </header>
  );
}
