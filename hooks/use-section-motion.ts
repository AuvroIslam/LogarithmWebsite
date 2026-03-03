"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";
import { DEFAULT_EASE } from "@/lib/animation";

gsap.registerPlugin(ScrollTrigger);

type UseSectionMotionArgs = {
  rootRef: RefObject<HTMLElement | null>;
};

// Helper: reversible toggleActions (play on enter, reverse on leave)
const TOGGLE_IN_OUT = "play reverse play reverse";

export function useSectionMotion({ rootRef }: UseSectionMotionArgs) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      // ===================================================================
      // SECTION-LEVEL PARALLAX (continuous — every section gets subtle y-shift)
      // This ensures there's ALWAYS movement when scrolling, never static.
      // ===================================================================

      gsap.fromTo(
        root,
        { yPercent: 3 },
        {
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );

      // ===================================================================
      // ABOUT SECTION — image mask wipe, text line clip, play pulse
      // ===================================================================

      const aboutVisual = root.querySelector("[data-about-visual]");
      if (aboutVisual) {
        const imageCard = aboutVisual.querySelector(".about-image-card");
        if (imageCard) {
          gsap.fromTo(
            imageCard,
            { clipPath: "inset(0 100% 0 0)", opacity: 0 },
            {
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: imageCard,
                start: "top 95%",
                end: "bottom top",
                toggleActions: TOGGLE_IN_OUT,
              },
            },
          );
        }
      }

      const aboutLines = root.querySelectorAll(".about-line");
      if (aboutLines.length > 0) {
        gsap.fromTo(
          aboutLines,
          { yPercent: 110, rotateZ: 3 },
          {
            yPercent: 0,
            rotateZ: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: root.querySelector(".about-heading"),
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      }

      const aboutTexts = root.querySelectorAll(".about-text");
      if (aboutTexts.length > 0) {
        gsap.fromTo(
          aboutTexts,
          { clipPath: "inset(0 0 100% 0)", opacity: 0, y: 20 },
          {
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: aboutTexts[0],
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      }

      const aboutCta = root.querySelector(".about-cta");
      if (aboutCta) {
        gsap.fromTo(
          aboutCta,
          { y: 30, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: aboutCta,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      }

      // ===================================================================
      // FEATURED WORKS — alternating slide-in, image parallax (always active)
      // ===================================================================

      const workCards = root.querySelectorAll(".work-card");
      workCards.forEach((card, index) => {
        const isReversed = index % 2 === 1;

        // Card entrance — reversible
        gsap.fromTo(
          card,
          { opacity: 0, x: isReversed ? 80 : -80, y: 30 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );

        // Image parallax zoom — SCRUB (continuous, always moves)
        const img = card.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.05 },
            {
              scale: 1.15,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        // Tags stagger in — reversible
        const tags = card.querySelectorAll("span.rounded-full");
        if (tags.length > 0) {
          gsap.fromTo(
            tags,
            { opacity: 0, y: 10, scale: 0.85 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "back.out(1.2)",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                end: "bottom top",
                toggleActions: TOGGLE_IN_OUT,
              },
            },
          );
        }

        // Per-card continuous subtle rotation on scroll (always active, never static)
        gsap.fromTo(
          card,
          { rotateY: isReversed ? -1 : 1 },
          {
            rotateY: isReversed ? 1 : -1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });

      // ===================================================================
      // SERVICES — staggered entrance (reversible) + number counter
      // ===================================================================

      const servicesList = root.querySelector(".services-list");
      if (servicesList) {
        const serviceItems = servicesList.querySelectorAll(".service-item");
        if (serviceItems.length > 0) {
          gsap.fromTo(
            serviceItems,
            { opacity: 0, y: 40, rotateX: 4 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: servicesList,
                start: "top 95%",
                end: "bottom top",
                toggleActions: TOGGLE_IN_OUT,
              },
            },
          );

          // Service number counters
          serviceItems.forEach((item) => {
            const numberEl = item.querySelector(".service-number");
            if (numberEl) {
              const numText = numberEl.textContent || "01";
              const numVal = parseInt(numText, 10);
              gsap.fromTo(
                { val: 0 },
                { val: 0 },
                {
                  val: numVal,
                  duration: 0.8,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 95%",
                    end: "bottom top",
                    toggleActions: TOGGLE_IN_OUT,
                  },
                  onUpdate: function () {
                    const current = Math.round(this.targets()[0].val);
                    numberEl.textContent = current
                      .toString()
                      .padStart(2, "0");
                  },
                },
              );
            }
          });

          // Continuous parallax per service row (subtle staggered y drift)
          serviceItems.forEach((item, i) => {
            gsap.fromTo(
              item,
              { yPercent: 0 },
              {
                yPercent: i % 2 === 0 ? -4 : 4,
                ease: "none",
                scrollTrigger: {
                  trigger: servicesList,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              },
            );
          });
        }
      }

      // ===================================================================
      // TECH ORBIT — subtle tilt shift on scroll (continuous)
      // ===================================================================

      const orbitTilt = root.querySelector(".tech-orbit-tilt");
      if (orbitTilt) {
        gsap.fromTo(
          orbitTilt,
          { rotateX: 55, rotateZ: -15 },
          {
            rotateX: 45,
            rotateZ: -5,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      }

      // Mobile orbit — fade in on scroll
      const mobileOrbit = root.querySelector(".tech-orbit-mobile");
      if (mobileOrbit) {
        gsap.fromTo(
          mobileOrbit,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: mobileOrbit,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      }

      // ===================================================================
      // TESTIMONIALS — reversible entrance + auto-scroll marquee (perpetual)
      // ===================================================================

      const testimonialsContainer = root.querySelector(
        ".testimonials-container",
      );
      if (testimonialsContainer) {
        gsap.fromTo(
          testimonialsContainer,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: DEFAULT_EASE,
            scrollTrigger: {
              trigger: testimonialsContainer,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );

        const cards =
          testimonialsContainer.querySelectorAll(".testimonial-card");
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 24, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "back.out(1.2)",
              scrollTrigger: {
                trigger: testimonialsContainer,
                start: "top 95%",
                end: "bottom top",
                toggleActions: TOGGLE_IN_OUT,
              },
              delay: 0.15,
            },
          );
        }

        // Auto-scroll the testimonial track (perpetual)
        const track = testimonialsContainer.querySelector(
          ".testimonials-track",
        );
        if (track) {
          let paused = false;
          const scrollSpeed = 0.5;

          const autoScroll = () => {
            if (!paused && testimonialsContainer) {
              testimonialsContainer.scrollLeft += scrollSpeed;
              if (
                testimonialsContainer.scrollLeft >=
                testimonialsContainer.scrollWidth -
                  testimonialsContainer.clientWidth -
                  1
              ) {
                testimonialsContainer.scrollLeft = 0;
              }
            }
            requestAnimationFrame(autoScroll);
          };

          testimonialsContainer.addEventListener("mouseenter", () => {
            paused = true;
          });
          testimonialsContainer.addEventListener("mouseleave", () => {
            paused = false;
          });

          setTimeout(() => requestAnimationFrame(autoScroll), 2000);
        }
      }

      // ===================================================================
      // GENERIC ANIMATIONS (all reversible + continuous parallax)
      // ===================================================================

      // [data-reveal] — reversible entrance
      const revealTargets = root.querySelectorAll("[data-reveal]");
      if (revealTargets.length > 0) {
        gsap.fromTo(
          revealTargets,
          { opacity: 0, yPercent: 16, scale: 0.98 },
          {
            opacity: 1,
            yPercent: 0,
            scale: 1,
            duration: 0.9,
            ease: DEFAULT_EASE,
            stagger: 0.1,
            scrollTrigger: {
              trigger: root,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      }

      // [data-float] — continuous parallax (always moves on scroll)
      const floatTargets = root.querySelectorAll("[data-float]");
      floatTargets.forEach((target, index) => {
        gsap.fromTo(
          target,
          { yPercent: 0 },
          {
            yPercent: index % 2 === 0 ? -6 : -3,
            ease: "none",
            scrollTrigger: {
              trigger: target,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });

      // [data-tilt] — reversible entrance
      const tiltTargets = root.querySelectorAll("[data-tilt]");
      tiltTargets.forEach((target) => {
        gsap.fromTo(
          target,
          { opacity: 0, yPercent: 12, scale: 0.98 },
          {
            opacity: 1,
            yPercent: 0,
            scale: 1,
            duration: 0.95,
            ease: DEFAULT_EASE,
            scrollTrigger: {
              trigger: target,
              start: "top 95%",
              end: "bottom top",
              toggleActions: TOGGLE_IN_OUT,
            },
          },
        );
      });

      // [data-layer-speed] — layered parallax (continuous, always active)
      const layeredTargets = root.querySelectorAll("[data-layer-speed]");
      layeredTargets.forEach((target) => {
        const rawSpeed = Number(
          (target as HTMLElement).getAttribute("data-layer-speed") ?? "10",
        );
        const speed = Math.max(-12, Math.min(12, rawSpeed));

        gsap.fromTo(
          target,
          { yPercent: 0 },
          {
            yPercent: speed,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          },
        );
      });

      // ===================================================================
      // PINNED SECTIONS (desktop, scrub = inherently reversible)
      // ===================================================================

      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          const pinSections = root.querySelectorAll("[data-pin-section]");
          pinSections.forEach((section) => {
            const pinContent = section.querySelector("[data-pin-content]");
            const pinFade = section.querySelectorAll("[data-pin-fade]");

            const timeline = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=110%",
                pin: true,
                scrub: 0.9,
              },
            });

            if (pinContent) {
              timeline.to(pinContent, { yPercent: -14, opacity: 0.6 }, 0);
            }

            if (pinFade.length > 0) {
              timeline.to(
                pinFade,
                { yPercent: 8, opacity: 0, stagger: 0.06 },
                0,
              );
            }
          });
        },
      });
    },
    { scope: rootRef },
  );
}