"use client";

import { useRef } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";
import { TechOrbit, TechOrbitMobile } from "@/components/tech-orbit";

const categories = [
  { label: "Web Development", count: 12 },
  { label: "Mobile Apps", count: 4 },
  { label: "Game Development", count: 4 },
  { label: "DevOps & Cloud", count: 11 },
];

export function CreativeLabSection() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion({ rootRef });

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-[color:var(--color-surface)]"
      id="lab"
    >
      {/* Background glow accents removed for clean look */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-white/5 blur-[120px]" />
        <div className="absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-white/5 blur-[120px]" />
      </div>

      {/* Heading */}
      <div className="relative z-10 flex flex-col items-center pt-20 text-center md:pt-28 ">
        <span
          className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-widest text-white/60 uppercase"
          data-reveal
        >
          Our Tech Arsenal
        </span>
        <h2
          className="font-display text-3xl font-bold md:text-6xl lg:text-7xl text-white"
          data-reveal
        >
          Technologies We
          <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
            {" "}Master
          </span>
        </h2>
        <p
          className="mx-auto mt-4 max-w-xl px-4 text-base text-slate-400 md:max-w-2xl md:px-0 md:text-lg"
          data-reveal
        >
          From frontend to infrastructure — a full-spectrum stack powering
          exceptional digital products.
        </p>

        {/* Category pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3" data-reveal>
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm shadow-sm"
            >
              <span className="font-semibold text-white/80">{cat.count}+</span>
              <span className="text-white/60">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Flat Tech Orbit */}
      <div className="relative z-10 hidden pb-20 md:block md:pb-28">
        <div className="mx-auto" style={{ maxWidth: 800 }}>
          <TechOrbit />
        </div>
      </div>

      {/* Mobile: Single 3D ellipse orbit */}
      <div className="relative z-10 flex items-center justify-center pb-16 md:hidden">
        <TechOrbitMobile />
      </div>
    </section>
  );
}