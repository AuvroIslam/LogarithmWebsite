"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type HeroRevealRefs = {
  rootRef: RefObject<HTMLElement | null>;
  topLineRef: RefObject<HTMLDivElement | null>;
  isLoaded: boolean;
};

export function useHeroReveal({ rootRef, topLineRef, isLoaded }: HeroRevealRefs) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const topLine = topLineRef.current;
      if (!root || !topLine) return;

      // Make content visible immediately (it starts with opacity-0)
      const content = root.querySelector("[data-hero-content]");
      if (content) {
        gsap.set(content, { opacity: 1 });
      }

      // === ENTRANCE CHOREOGRAPHY ===
      const enterTL = gsap.timeline({ 
        defaults: { ease: "power4.out" },
        paused: true // Start paused, will play when isLoaded becomes true
      });

      timelineRef.current = enterTL;

      // 1. Kicker — fade in with letter-spacing narrowing
      const kicker = root.querySelector("[data-hero-kicker]");
      if (kicker) {
        enterTL.fromTo(
          kicker,
          { opacity: 0, letterSpacing: "0.35em", y: 12 },
          { opacity: 1, letterSpacing: "0.14em", y: 0, duration: 0.8 },
          0.2,
        );
      }

      // 2. Headline words — clip from bottom with subtle rotation (professional reveal)
      const heroWords = root.querySelectorAll(".hero-word");
      if (heroWords.length > 0) {
        enterTL.fromTo(
          heroWords,
          { yPercent: 120, rotateZ: 5, opacity: 0 },
          {
            yPercent: 0,
            rotateZ: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.06,
            ease: "power4.out",
          },
          0.35,
        );
      }

      // 3. Subtitle — clip-path reveal from bottom
      const subtitle = root.querySelector(".hero-subtitle");
      if (subtitle) {
        enterTL.fromTo(
          subtitle,
          { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 25 },
          { clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          0.7,
        );
      }

      // 4. CTA buttons — spring up
      const heroBtns = root.querySelectorAll(".hero-btn");
      if (heroBtns.length > 0) {
        enterTL.fromTo(
          heroBtns,
          { y: 40, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.4)",
          },
          1,
        );
      }

      // 5. Scroll indicator
      const scrollIndicator = root.querySelector("[data-hero-scroll-indicator]");
      if (scrollIndicator) {
        enterTL.fromTo(
          scrollIndicator,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          1.3,
        );
      }

      // 6. Marquee strip
      enterTL.fromTo(
        topLine,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        1.1,
      );

      // === GEOMETRIC SHAPES PARALLAX (continuous on scroll) ===
      const shapes = root.querySelectorAll("[class*='animate-float']");
      shapes.forEach((shape, i) => {
        gsap.to(shape, {
          yPercent: i % 2 === 0 ? -35 : 25,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });

      // === SCROLL PIN + SHRINK (desktop only) ===
      
    },
    { scope: rootRef },
  );

  // Play the timeline when isLoaded becomes true
  useEffect(() => {
    if (isLoaded && timelineRef.current) {
      timelineRef.current.play();
    }
  }, [isLoaded]);
}