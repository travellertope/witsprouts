import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { PromoRow } from "@/components/home/PromoRow";
import { WhatIs } from "@/components/home/WhatIs";
import { Mission } from "@/components/home/Mission";
import { Moments } from "@/components/home/Moments";
import { Newsletter } from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "The Witsprouts Project — Where Culture Becomes Power",
  description:
    "Building platforms, opportunities, and communities for Africa's creative generation. Home of the Witsprouts Storytelling Prize.",
  openGraph: {
    title: "The Witsprouts Project — Where Culture Becomes Power",
    description:
      "Building platforms, opportunities, and communities for Africa's creative generation.",
    url: "https://witsprouts.org",
    images: [{ url: "/images/home/hero-bg.jpg", width: 1200, height: 630 }],
  },
};

export default function Home() {
  return (
    <>
      {/* Hero with overlaid nav */}
      <div className="relative">
        <Nav
          overlay
          links={[
            { label: "About", href: "/about" },
            { label: "What We Do", href: "/what-we-do" },
            { label: "Get Involved", href: "/get-involved" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Storytelling Prize"
          ctaHref="/prize/2026"
        />
        <Hero />
      </div>

      <main className="flex-1">
        <PromoRow />
        <WhatIs />
        <Mission />
        <Moments />
        <Newsletter />
      </main>

      <Footer
        topDivider
        tagline="To foster a deeper engagement in African arts and culture."
        columns={[
          {
            title: "About",
            links: [
              { label: "Our Story", href: "/about#story" },
              { label: "Vision & Mission", href: "/about#mission" },
              { label: "The ACE Framework", href: "/about#ace" },
              { label: "Get in Touch", href: "/contact" },
            ],
          },
          {
            title: "What We Do",
            links: [
              { label: "Arts & Culture Engagement", href: "/what-we-do#p1" },
              { label: "Talent Development", href: "/what-we-do#p2" },
              { label: "Community & Inclusion", href: "/what-we-do#p3" },
              { label: "Amplifying Marginalised Voices", href: "/what-we-do#p4" },
            ],
          },
          {
            title: "Get Involved",
            links: [
              { label: "Storytelling Prize", href: "/prize" },
              { label: "Become a Mentor", href: "/get-involved#mentor" },
              { label: "Partner With Us", href: "/get-involved#org" },
              { label: "Volunteer", href: "/get-involved#volunteer" },
            ],
          },
          {
            title: "Witsprouts Family",
            links: [
              { label: "Witsprouts Books", href: "https://witsprouts.com/books" },
              { label: "Witsprouts Bookstack", href: "https://bookstack.witsprouts.com" },
              { label: "Storyrat", href: "https://storyrat.witsprouts.com" },
              { label: "The Moveee", href: "https://themoveee.com" },
            ],
          },
        ]}
        bottomLeft="© 2026 The Witsprouts Project. All rights reserved."
        bottomLinks={[
          { label: "Privacy Policy", href: "#" },
          { label: "Terms", href: "#" },
        ]}
      />
    </>
  );
}
