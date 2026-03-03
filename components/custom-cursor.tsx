"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Only on devices with a fine pointer (mouse)
    if (!window.matchMedia("(pointer: fine)").matches) {
      dot.style.display = "none";
      ring.style.display = "none";
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    let hovering = false;

    const moveCursor = (e: MouseEvent) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const handleOver = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, input, textarea, select, [data-cursor-hover]"
      );
      if (target && !hovering) {
        hovering = true;
        gsap.to(dot, { scale: 3, opacity: 0.15, duration: 0.3, ease: "power2.out" });
        gsap.to(ring, {
          scale: 1.6,
          borderColor: "rgba(102,230,255,0.7)",
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    const handleOut = (e: Event) => {
      const target = (e.target as HTMLElement).closest(
        "a, button, input, textarea, select, [data-cursor-hover]"
      );
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (
        target &&
        hovering &&
        !related?.closest("a, button, input, textarea, select, [data-cursor-hover]")
      ) {
        hovering = false;
        gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(102,230,255,0.35)",
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--color-primary)] md:block"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 md:block"
        style={{ willChange: "transform", borderColor: "rgba(102,230,255,0.35)" }}
      />
    </>
  );
}
