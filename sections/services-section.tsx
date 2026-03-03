"use client";

import { useRef } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";
import { services } from "@/lib/site-data";
import { WhatWeDoCard } from "@/components/what-we-do-card";

export function ServicesSection() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion({ rootRef });

  return (
    <section
      ref={rootRef}
      className="section mx-4 my-10 rounded-[3rem] glass-panel lg:mx-8"
      id="services"
    >
      <div className="container-shell">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-3" data-reveal>
            <span className="h-2 w-2 rounded-full bg-white/80" />
            <p className="hero-kicker text-white/60 font-semibold tracking-widest uppercase text-xs">what we do</p>
          </div>
          <h2
            className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl text-white"
            data-reveal
          >
            We create smart, brand-driven digital experiences. All low & no-code, faster than ever.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <WhatWeDoCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center w-full" data-reveal>
          <a
            href="#"
            className="btn-neon rounded-full border border-white/20 bg-white/5 text-white shadow-sm px-8 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md hover:bg-white/10 hover:border-white/30"
          >
            All services
          </a>
        </div>
      </div>
    </section>
  );
}