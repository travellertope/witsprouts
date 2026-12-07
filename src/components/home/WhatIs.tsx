import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function WhatIs() {
  return (
    <section className="py-16 lg:py-24 bg-paper" id="about">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">

          {/* Image */}
          <div className="order-2 lg:order-1 relative h-[60vh] lg:h-[80vh] w-full">
            <div className="relative w-full h-full">
              <Image
                src="/images/home/whatis-bg.jpg"
                alt="People engaging with art at an exhibition"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "65% center" }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-ochre -z-10 hidden md:block" />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-teal mb-10 leading-tight">
              What We Do
            </h2>
            <div className="space-y-6 text-lg text-ink/75 leading-relaxed font-light">
              <p>
                We believe arts and culture are not a luxury sitting outside
                development — they are development. A community that can tell
                its own stories, celebrate its own heritage, and build
                livelihoods from its own creativity is a community building
                real, lasting resilience.
              </p>
              <p>
                We&apos;re building a model that can travel — first across
                Nigeria, then across West Africa, and outward to the wider
                African diaspora.
              </p>
            </div>
            <div className="mt-12">
              <Link
                href="/get-involved"
                className="group inline-flex items-center gap-4 text-teal font-semibold tracking-wide uppercase text-sm border-b-2 border-teal pb-1 hover:text-ochre hover:border-ochre transition-all duration-300"
              >
                Get Involved
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
