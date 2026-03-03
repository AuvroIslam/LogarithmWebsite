"use client";

import Image from "next/image";
import { useRef } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";

export function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion({ rootRef });

  return (
    <section ref={rootRef} className="section rounded-t-[3rem] bg-[color:var(--color-surface)]" id="about">
      <div className="container-shell grid gap-14 lg:grid-cols-2 lg:items-start">
        {/* Left column — showreel with image mask wipe */}
        <div data-about-visual>
          <div className="mb-8 flex items-center gap-3" data-reveal>
            <span className="h-2 w-2 rounded-full bg-[color:var(--color-dark-surface)]" />
            <p className="hero-kicker text-slate-700">Who we are</p>
          </div>

          <div
            className="about-image-card rounded-3xl bg-slate-100 p-4 shadow-lg"
            data-tilt
            data-float
          >
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgMo4er8b1mK2TPVCANhidAasjE3DR9MxhSdrfnPGA3CZWNH3CeBILn18BqPfTUs89dFmhQ28x51SCjtEasgIriqWzUvfkolOPuNCxsQHTzoUUZ8KD5RQoZpVde0NfQxsjoJJOaE2GQblbll2OhSQiPyUbYEWLgPCKwse5LERUcSJf8HIGH4wk0H9p_nof6szug1jHEttJoN5jCseXOuS8a7w3_9q6UJInV8pa8uF4QDD4hfs-s7MCd_Xia-batCEQ4OIjuxys14E"
                alt="Logarithm showreel"
                fill
                className="object-cover opacity-70"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 grid place-items-center">
                <span className="animate-play-pulse grid h-16 w-16 place-items-center rounded-full bg-white text-2xl shadow-lg">
                  ▶
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between px-1">
              <p className="font-display text-xl font-semibold">Logarithm Showreel</p>
              <p className="text-[color:var(--color-accent)]">▮▮▮</p>
            </div>
          </div>
        </div>

        {/* Right column — text content with staggered line reveals */}
        <div className="lg:pt-12">
          <h2 className="about-heading font-display text-4xl font-bold leading-tight md:text-5xl">
            <span className="block overflow-hidden">
              <span className="about-line inline-block">We are a design-first</span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-line inline-block">creative studio</span>
            </span>
          </h2>
          <p className="about-text mt-8 text-lg leading-relaxed text-slate-600">
            We believe in the power of purposeful design to solve real business
            challenges. Every line, color, and interaction is crafted with intent,
            creating experiences that connect and drive impact.
          </p>
          <p className="about-text mt-5 text-lg leading-relaxed text-slate-600">
            Our mission is to turn ideas into strategic visual systems that resonate
            deeply and support our clients&apos; goals. For us, design is an
            influential growth tool.
          </p>

          <a
            href="#"
            className="about-cta btn-neon mt-10 inline-flex rounded-full px-8 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          >
            About us
          </a>
        </div>
      </div>
    </section>
  );
}