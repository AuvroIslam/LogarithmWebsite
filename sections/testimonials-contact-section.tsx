"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useSectionMotion } from "@/hooks/use-section-motion";
import { testimonials } from "@/lib/site-data";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaDribbble,
  FaGithub,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Tech Arsenal", href: "#lab" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "Branding",
  "DevOps & Cloud",
  "Game Development",
];

const socialLinks = [
  { Icon: FaLinkedinIn, href: "#", label: "LinkedIn", hoverColor: "hover:bg-[#0A66C2]" },
  { Icon: FaXTwitter, href: "#", label: "X (Twitter)", hoverColor: "hover:bg-white/15" },
  { Icon: FaInstagram, href: "#", label: "Instagram", hoverColor: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]" },
  { Icon: FaDribbble, href: "#", label: "Dribbble", hoverColor: "hover:bg-[#EA4C89]" },
  { Icon: FaGithub, href: "#", label: "GitHub", hoverColor: "hover:bg-white/15" },
  { Icon: FaFacebookF, href: "#", label: "Facebook", hoverColor: "hover:bg-[#1877F2]" },
];

export function TestimonialsContactSection() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  useSectionMotion({ rootRef });

  useEffect(() => {
    // Setup the infinite marquee
    const track = trackRef.current;
    if (!track) return;

    // We duplicated the content 3 times in the JSX. 
    // We only need to animate from 0% to -33.333% (one full set).
    animationRef.current = gsap.to(track, {
      xPercent: -33.333,
      ease: "none",
      duration: 35, // Adjust duration for scroll speed
      repeat: -1,
    });

    return () => {
      if (animationRef.current) animationRef.current.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    if (animationRef.current) animationRef.current.pause();
  };

  const handleMouseLeave = () => {
    if (animationRef.current) animationRef.current.play();
  };

  return (
    <section ref={rootRef} className="section bg-[color:var(--color-surface)]" id="contact" style={{ paddingBottom: 0 }}>
      <div className="container-shell z-10 relative">
        <p className="hero-kicker mb-3 text-white/60 font-bold uppercase tracking-widest text-xs" data-reveal>
          We&apos;re explorers
        </p>
        <h2
          className="text-center font-display text-3xl font-bold text-white md:text-5xl"
          data-reveal
        >
          Ready to take the next step with us?
        </h2>

        {/* Testimonials auto-scroll carousel */}
        <div
          className="testimonials-container overflow-hidden pt-10 pb-4 mb-16"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={trackRef}
            className="testimonials-track flex gap-4 md:gap-6 will-change-transform"
            style={{ width: 'max-content' }}
          >
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="testimonial-card w-[84vw] max-w-[340px] shrink-0 rounded-2xl glass-panel p-5 transition-transform duration-500 hover:scale-[1.02] sm:w-[300px] md:w-[400px] md:p-6"
              >
                <p className="text-sm font-medium leading-relaxed text-white/70 mb-6">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10" />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact form card */}
        <div
          className="mt-8 rounded-[1.5rem] glass-panel p-5 md:mt-10 md:rounded-[2rem] md:p-10"
          data-reveal
          data-tilt
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
            <div className="flex flex-col justify-between">
              <div>
                <p className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/60">
                  Contact us
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold leading-[1.1] text-white md:mt-6 md:text-5xl md:leading-[1.05]">
                  Let&apos;s make
                  <br />
                  an impact
                </h3>
              </div>

              <div className="mt-10">
                <p className="text-sm font-medium text-white/80">
                  Our Testimonials: {testimonials.length}+
                </p>
                <div className="mt-4 flex gap-3">
                  <span className="animate-float-a grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 bg-white/5 text-sm">
                    C
                  </span>
                  <span className="animate-float-b grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 bg-white/5 text-sm">
                    ✦
                  </span>
                </div>
              </div>
            </div>

            {/* Form with animated inputs */}
            <form className="space-y-6">
              <div className="input-group relative">
                <input
                  type="text"
                  placeholder=" "
                  className="peer w-full border-b border-white/20 bg-transparent pt-5 pb-2 text-sm text-white outline-none transition-colors duration-300 focus:border-white hover:border-white/50"
                  id="name"
                  suppressHydrationWarning
                />
                <label
                  htmlFor="name"
                  className="pointer-events-none absolute left-0 top-5 text-xs font-bold text-white/40 transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-white peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]"
                >
                  Name
                </label>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-500 peer-focus:w-full" />
              </div>

              <div className="input-group relative">
                <input
                  type="email"
                  placeholder=" "
                  className="peer w-full border-b border-white/20 bg-transparent pt-5 pb-2 text-sm text-white outline-none transition-colors duration-300 focus:border-white hover:border-white/50"
                  id="email"
                  suppressHydrationWarning
                />
                <label
                  htmlFor="email"
                  className="pointer-events-none absolute left-0 top-5 text-xs font-bold text-white/40 transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-white peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]"
                >
                  Email
                </label>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-500 peer-focus:w-full" />
              </div>

              <div className="input-group relative">
                <textarea
                  rows={4}
                  placeholder=" "
                  className="peer w-full resize-none border-b border-white/20 bg-transparent pt-5 pb-2 text-sm text-white outline-none transition-colors duration-300 focus:border-white hover:border-white/50"
                  id="brief"
                  suppressHydrationWarning
                />
                <label
                  htmlFor="brief"
                  className="pointer-events-none absolute left-0 top-5 text-xs font-bold text-white/40 transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-white peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px]"
                >
                  Project brief
                </label>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-500 peer-focus:w-full" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-white/50">
                <span>Usually replies within 24 hours</span>
                <span>hello@logarithm.agency</span>
              </div>

              <button
                type="submit"
                className="group relative w-full overflow-hidden rounded-full py-3.5 text-sm font-bold bg-white text-black transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-sm hover:shadow-md hover:bg-slate-200"
              >
                <span className="relative z-10">Send message</span>
              </button>
            </form>
          </div>
        </div>

        {/* ─── Professional Footer ─── */}
        <footer className="mt-10 md:mt-24" data-reveal>
          {/* Top divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Main footer grid */}
          <div className="grid gap-6 py-8 md:gap-10 md:py-16 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr]">
            {/* Brand column — compact on mobile */}
            <div className="flex flex-col gap-3 md:gap-5">
              <a href="#" className="inline-flex w-fit items-center">
                <span className="font-display text-2xl font-black tracking-[0.2em] text-white">
                  LOGARITHM
                </span>
              </a>
              <p className="max-w-xs text-xs leading-relaxed text-white/50 md:text-sm">
                Design-first technology agency crafting strategic branding,
                immersive web experiences &amp; scalable digital products.
              </p>

              {/* Social icons */}
              <div className="flex gap-2 md:mt-2 md:gap-2.5">
                {socialLinks.map(({ Icon, href, label, hoverColor }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`group grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/5 text-white/70 transition-all duration-300 hover:scale-110 hover:border-transparent hover:text-white hover:bg-white/10 shadow-sm md:h-9 md:w-9`}
                  >
                    <Icon className="h-3 w-3 transition-transform duration-300 group-hover:scale-110 md:h-3.5 md:w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links + Services — side by side on mobile */}
            <div className="col-span-1 grid grid-cols-2 gap-4 md:contents">
              <div>
                <h4 className="mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-white/50 md:mb-4 md:text-xs">
                  Quick Links
                </h4>
                <ul className="space-y-1.5 md:space-y-2.5">
                  {quickLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="group flex items-center gap-2 text-xs font-medium text-white/70 transition-colors duration-200 hover:text-white md:text-sm"
                      >
                        <span className="hidden h-px w-0 bg-white transition-all duration-300 group-hover:w-3 md:inline-block" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-white/50 md:mb-4 md:text-xs">
                  Services
                </h4>
                <ul className="space-y-1.5 md:space-y-2.5">
                  {services.map((s) => (
                    <li key={s}>
                      <span className="text-xs font-medium text-white/70 md:text-sm">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact info — condensed on mobile */}
            <div>
              <h4 className="mb-2.5 text-[10px] font-semibold uppercase tracking-widest text-white/50 md:mb-4 md:text-xs">
                Get In Touch
              </h4>
              <ul className="space-y-2 text-xs text-white/70 font-medium md:space-y-3 md:text-sm">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-white/40">✉</span>
                  <a href="mailto:hello@logarithm.agency" className="transition-colors hover:text-white">
                    hello@logarithm.agency
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-white/40">📍</span>
                  <span>Dhaka, Bangladesh</span>
                </li>
                <li className="hidden items-start gap-2 md:flex">
                  <span className="mt-0.5 text-white/40">⏰</span>
                  <span>Usually replies within 24 hours</span>
                </li>
              </ul>

              {/* Newsletter mini form — hidden on mobile to save space */}
              <div className="mt-4 hidden md:block md:mt-6">
                <p className="mb-2 text-xs font-medium text-white/50">Stay updated</p>
                <div className="flex shadow-sm rounded-lg overflow-hidden glass-panel">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-transparent px-3 py-2 text-xs text-white outline-none placeholder:text-white/40 border-r-0"
                    suppressHydrationWarning
                  />
                  <button
                    type="button"
                    className="bg-white/10 px-4 text-xs font-bold text-white transition-opacity hover:opacity-90 hover:bg-white/20 border-l border-white/10"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="flex flex-col items-center justify-between gap-2 py-4 text-[10px] text-white/40 md:flex-row md:gap-3 md:py-6 md:text-xs">
            <span>© {new Date().getFullYear()} Logarithm. All rights reserved.</span>
            <div className="flex items-center gap-3 md:gap-5">
              <a href="#" className="transition-colors hover:text-white">Privacy</a>
              <span className="h-3 w-px bg-white/20" />
              <a href="#" className="transition-colors hover:text-white">Terms</a>
              <span className="h-3 w-px bg-white/20" />
              <a href="#" className="transition-colors hover:text-white">Cookies</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}