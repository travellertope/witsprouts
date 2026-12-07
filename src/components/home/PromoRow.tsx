import Image from "next/image";
import Link from "next/link";

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className="transition-transform duration-200 group-hover:translate-x-1">
      <path d="M1 7h11M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function PromoRow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-px bg-line">
      <Link
        href="/prize/2025/shortlist"
        className="group relative overflow-hidden text-paper p-10 min-h-[280px] flex flex-col justify-between"
      >
        <Image
          src="/images/home/guitar-stage.jpg"
          alt="Rachel Ajisafe, 2025 Storytelling Prize winner"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: "center 30%" }}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 hero-scrim-bottom" />
        <div className="relative">
          <div className="text-xs tracking-[0.08em] uppercase font-bold text-ochre">
            2025 Winner
          </div>
          <h3 className="text-2xl font-bold mt-3 max-w-[420px]">
            Rachel Ajisafe — “Haunting Song of Promises”
          </h3>
        </div>
        <span className="relative mt-5 text-[13px] tracking-[0.02em] font-semibold flex items-center gap-2">
          See Her Story <ArrowIcon />
        </span>
      </Link>
      <Link
        href="/prize/2026/shortlist"
        className="group relative overflow-hidden text-paper p-10 min-h-[280px] flex flex-col justify-between"
      >
        <Image
          src="/images/prize/hero-prize.jpg"
          alt="The 2026 Witsprouts Storytelling Prize Shortlist"
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 hero-scrim-bottom" />
        <div className="relative">
          <div className="text-xs tracking-[0.08em] uppercase font-bold text-ochre">
            2026 Shortlist · Now Live
          </div>
          <h3 className="text-2xl font-bold mt-3 max-w-[420px]">
            Four storytellers shortlisted for the 2nd Witsprouts Storytelling Prize.
          </h3>
        </div>
        <span className="relative mt-5 text-[13px] tracking-[0.02em] font-semibold flex items-center gap-2">
          Meet the Shortlisted Storytellers <ArrowIcon />
        </span>
      </Link>
    </div>
  );
}
