"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { useHeroReveal } from "@/hooks/use-hero-reveal";



const marqueeItems = [
  "/ BUSINESS VALUE",
  "/ PURPOSEFUL DESIGNS",
  "/ STRATEGIC EXPERIENCES",
  "/ RESULTS DRIVEN",
  "/ AWARD WINNING WORK",
  "/ DESIGN EXCELLENCE",
];

const headlineLine1 = ["We", "Engineer", "Digital"];
const headlineLine2 = ["Masterpieces"];

export function HeroSection({ isLoaded }: { isLoaded: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);

  useHeroReveal({ rootRef, topLineRef, isLoaded });

  return (
    <section
      ref={rootRef}
      className="section relative mb-16 pt-32 pb-24 lg:pt-44"
    >

      {/* Animated geometric decorations — perpetual CSS animations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Horizontal sweep lines */}
        <div className="absolute top-[22%] left-0 h-px w-full overflow-hidden">
          <div className="animate-line-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        <div className="absolute top-[68%] right-0 h-px w-full overflow-hidden">
          <div className="animate-line-sweep-rev h-full w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* Floating geometric shapes */}
        <div className="animate-float-a absolute top-[18%] left-[8%] h-4 w-4 rotate-45 border border-white/20" />
        <div className="animate-float-b absolute top-[32%] right-[12%] h-1.5 w-1.5 rounded-full bg-white/30" />
        <div className="animate-float-c absolute bottom-[35%] left-[18%] h-8 w-px bg-gradient-to-b from-white/20 to-transparent" />
        <div className="animate-float-a absolute bottom-[28%] right-[22%] h-2.5 w-2.5 rotate-45 border border-white/10" />
        <div className="animate-float-b absolute top-[55%] left-[65%] h-[2px] w-6 bg-white/15" />
        <div className="animate-float-c absolute top-[12%] right-[35%] h-3 w-3 rounded-full border border-white/10" />

        {/* Dot grids */}
        <div className="animate-pulse-grid absolute top-[10%] right-[5%] grid grid-cols-5 gap-3 opacity-[0.15]">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="h-[2px] w-[2px] rounded-full bg-white" />
          ))}
        </div>
        <div className="animate-pulse-grid-delay absolute bottom-[15%] left-[5%] grid grid-cols-4 gap-3 opacity-[0.1]">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-[2px] w-[2px] rounded-full bg-white" />
          ))}
        </div>

        {/* Large rotating ring */}
        <div className="animate-rotate-slow absolute top-[40%] left-[50%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
      </div>

      {/* Content */}
      <div className="container-shell relative z-10 text-center opacity-0" data-hero-content>
        <div data-hero-heading-wrap>
          <p
            className="hero-kicker text-white/60 mt-5 md:mt-0 font-medium tracking-[0.2em] uppercase text-xs"
            data-hero-kicker
          >
            Digital Agency
          </p>

          <h1 className="mt-8 font-display text-5xl font-bold tracking-tight leading-[1.1] text-white md:text-[5.5rem]">
            {headlineLine1.map((word, i) => (
              <span key={`a${i}`} className="inline-block overflow-hidden mr-3 md:mr-5">
                <span
                  className="hero-word inline-block drop-shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
                  style={{ willChange: "transform" }}
                >
                  {word}
                </span>
              </span>
            ))}
            <br className="hidden md:block" />
            {headlineLine2.map((word, i) => (
              <span key={`b${i}`} className="inline-block overflow-hidden">
                <span
                  className="hero-word inline-block text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                  style={{ willChange: "transform" }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-subtitle mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-slate-400 md:text-2xl md:leading-loose">
            We fuse cutting-edge technology with visionary design to build digital experiences that leave a lasting impact. Elevate your brand beyond the ordinary.
          </p>
        </div>

        <div
          className="mt-14 flex flex-col items-center justify-center gap-6 sm:flex-row md:gap-8"
          data-hero-actions
        >
          {/* Primary Eye-catching Button */}
          <a
            href="#contact"
            className="hero-btn relative flex items-center justify-center rounded-full border border-white bg-white px-10 py-4 text-sm font-semibold text-black shadow-lg transition-all duration-300 hover:bg-slate-200 hover:border-slate-200 hover:shadow-xl hover:-translate-y-0.5"
          >
            Start Your Project
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 ml-2">→</span>
          </a>

          {/* Secondary Premium Glass Button */}
          <a
            href="#projects"
            className="hero-btn relative flex items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-10 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:-translate-y-0.5"
          >
            View Masterpieces
          </a>
        </div>

        <div className="mt-6" data-hero-scroll-indicator>
          <a
            href="#about"
            className="animate-scroll-bounce inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-xl text-white/80 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
            aria-label="Scroll down"
          >
            ↓
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div
        ref={topLineRef}
        className="mt-20 overflow-hidden border-y border-white/10 bg-black/50 backdrop-blur-xl py-6 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        data-hero-marquee-wrap
      >
        <div className="marquee-track w-max whitespace-nowrap hover:[animation-play-state:paused]">
          <div className="marquee-segment">
            {marqueeItems.map((item, index) => (
              <span
                key={`a-${item}-${index}`}
                className="font-display text-2xl font-medium text-white/80"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="marquee-segment" aria-hidden="true">
            {marqueeItems.map((item, index) => (
              <span
                key={`b-${item}-${index}`}
                className="font-display text-2xl font-medium text-white/80"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}