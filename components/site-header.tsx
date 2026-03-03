"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const navItems = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Lab", href: "#lab" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Smart nav: hide on scroll down, show on scroll up
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let lastScroll = 0;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 60) {
          gsap.to(header, { yPercent: 0, duration: 0.35, ease: "power2.out" });
          header.classList.remove("nav-scrolled");
        } else if (y > lastScroll && y > 120) {
          gsap.to(header, { yPercent: -100, duration: 0.35, ease: "power2.in" });
        } else {
          gsap.to(header, { yPercent: 0, duration: 0.35, ease: "power2.out" });
          header.classList.add("nav-scrolled");
        }
        lastScroll = y;
        ticking = false;
      });
    };

    // Staggered entrance for nav links
    const links = header.querySelectorAll(".nav-link");
    gsap.fromTo(
      links,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power3.out", delay: 0.3 },
    );

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className="site-nav fixed inset-x-0 top-4 z-50 px-4 md:top-5 md:px-6 lg:px-10"
    >
      <div className="nav-inner mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl glass-panel px-4 md:h-16 md:px-6">
        {/* Logo */}
        <a href="#" className="inline-flex items-center">
          <span className="font-display text-lg font-black tracking-[0.2em] text-white md:text-xl">
            LOGARITHM
          </span>
        </a>

        {/* Center nav links — pill style */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link relative rounded-full px-4 py-1.5 text-[13px] font-medium text-white/70 transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA button */}
        <a
          href="#contact"
          className="group relative hidden overflow-hidden rounded-full border border-white/20 bg-white/5 px-5 py-2 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:shadow-lg hover:shadow-white/5 md:inline-flex"
        >
          <span className="relative z-10">Let&apos;s chat</span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/80 transition-all duration-200 hover:bg-white/[0.08] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <div className="flex w-4 flex-col gap-[5px]">
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
            />
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ${isMenuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
            />
          </div>
        </button>
      </div>

      <div
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl glass-panel transition-all duration-300 md:hidden ${isMenuOpen ? "max-h-80 opacity-100 shadow-2xl" : "max-h-0 border-transparent opacity-0"
          }`}
      >
        <nav className="flex flex-col gap-1 p-3">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/[0.06] hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-1 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10"
            onClick={() => setIsMenuOpen(false)}
          >
            Let&apos;s chat
          </a>
        </nav>
      </div>
    </header>
  );
}