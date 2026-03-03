"use client";

import Image from "next/image";
import { useRef } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";
import { featuredWorks } from "@/lib/site-data";

export function FeaturedWorksSection() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion({ rootRef });

  return (
    <section ref={rootRef} className="section bg-[color:var(--color-surface)]" id="projects">
      <div className="container-shell">
        <div className="mb-12 flex items-center gap-3" data-reveal>
          <span className="h-2 w-2 rounded-full bg-white/80" />
          <p className="hero-kicker text-white/60 font-semibold tracking-widest uppercase text-xs">Featured works</p>
        </div>

        <div className="space-y-24">
          {featuredWorks.map((work, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={work.id}
                className="work-card group grid items-center gap-10 lg:grid-cols-2"
              >
                <div className={reverse ? "order-2" : "order-2 lg:order-1"}>
                  <p className="mb-2 text-xs font-semibold text-white/50 tracking-wider uppercase">{work.region}</p>
                  <h3 className="font-display text-4xl font-bold text-white">
                    {work.title}
                  </h3>
                  <p className="mt-6 text-lg leading-relaxed text-slate-400 font-medium">
                    {work.description}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white/70 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto font-display text-xl font-bold text-white/20">
                      {work.number}
                    </span>
                  </div>
                </div>

                <div
                  className={`${work.imageShellClassName} relative overflow-hidden rounded-[2rem] p-7 shadow-2xl ${
                    reverse ? "order-1" : "order-1 lg:order-2"
                  }`}
                  data-tilt
                  data-float
                  data-layer-speed={reverse ? "8" : "-8"}
                  data-cursor-hover
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                    <div className="relative h-full w-full transition-all duration-700 ease-out grayscale-[30%] group-hover:scale-105 group-hover:grayscale-0">
                      <Image
                        src={work.image}
                        alt={work.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                      />
                    </div>
                  </div>
                  {/* Hover overlay — "View" label */}
                  <div className="absolute inset-0 grid place-items-center rounded-[2rem] bg-black/0 transition-colors duration-500 group-hover:bg-black/40">
                    <span className="translate-y-4 rounded-full border border-white/20 bg-black/60 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white opacity-0 shadow-lg backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View project
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center" data-reveal>
          <a
            href="#"
            className="btn-neon rounded-full border border-white/20 bg-white/5 text-white shadow-sm px-8 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md hover:bg-white/10 hover:border-white/30"
          >
            All projects
          </a>
        </div>
      </div>
    </section>
  );
}