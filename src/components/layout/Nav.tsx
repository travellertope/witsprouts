"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export type NavLink = { label: string; href: string; current?: boolean };

export function Nav({
  links,
  ctaLabel,
  ctaHref,
  logoHref = "/",
  size = "default",
  overlay = false,
}: {
  links: NavLink[];
  ctaLabel: string;
  ctaHref: string;
  logoHref?: string;
  size?: "default" | "prize";
  overlay?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const navBar = (
    <Container size={size}>
      <nav
        className={`flex items-center justify-between py-3.5 gap-4 ${
          overlay ? "" : "border-b border-line"
        }`}
      >
        <Logo href={logoHref} size={size} variant={overlay ? "white" : "blue"} />

        <div className="hidden md:flex gap-7 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-1 group transition-colors ${
                overlay
                  ? link.current
                    ? "text-ochre"
                    : "text-white/80 hover:text-white"
                  : link.current
                  ? "text-ochre"
                  : "hover:text-teal"
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 -bottom-0.5 h-0.5 bg-ochre transition-all duration-200 group-hover:w-full ${
                  link.current ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={ctaHref} variant={overlay ? "white" : "solid"}>
              {ctaLabel}
            </Button>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 flex-none"
          >
            <span
              className={`block w-5 h-[1.5px] transition-transform duration-200 ${
                overlay ? "bg-white" : "bg-teal"
              } ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] transition-opacity duration-200 ${
                overlay ? "bg-white" : "bg-teal"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] transition-transform duration-200 ${
                overlay ? "bg-white" : "bg-teal"
              } ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>
    </Container>
  );

  const dropdown = open && (
    <div
      className={`md:hidden border-b py-3 flex flex-col gap-1 ${
        overlay
          ? "border-white/20 bg-teal/95 backdrop-blur-sm"
          : "border-line bg-white"
      }`}
    >
      <Container size={size}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`block py-2.5 text-[15px] font-medium ${
              overlay
                ? link.current
                  ? "text-ochre"
                  : "text-white/85"
                : link.current
                ? "text-ochre"
                : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
        <Button
          href={ctaHref}
          variant={overlay ? "white" : "solid"}
          className="sm:hidden mt-3 justify-center"
          onClick={() => setOpen(false)}
        >
          {ctaLabel}
        </Button>
      </Container>
    </div>
  );

  if (overlay) {
    return (
      <div className="absolute top-0 left-0 right-0 z-50">
        {navBar}
        {dropdown}
      </div>
    );
  }

  return (
    <>
      {navBar}
      {dropdown}
    </>
  );
}
