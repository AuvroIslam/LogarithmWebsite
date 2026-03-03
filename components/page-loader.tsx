"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Minimum loading time to show the animation
    const minLoadTime = 1500; // Reduced to 1.5 seconds for faster exit
    const startTime = Date.now();
    let completed = false;

    const complete = () => {
      if (completed) return;
      completed = true;

      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minLoadTime - elapsed);

      setTimeout(() => {
        // Animate loader out
        const tl = gsap.timeline({
          onComplete: () => {
            setIsLoading(false);
            onComplete();
          },
        });

        tl.to(".loader-cube", {
          scale: 0,
          rotateX: 360,
          rotateY: 360,
          duration: 0.6,
          ease: "power2.in",
        })
          .to(
            ".loader-wrapper",
            {
              opacity: 0,
              duration: 0.4,
              ease: "power2.in",
            },
            "-=0.2"
          );
      }, remaining);
    };

    // Use DOMContentLoaded as primary trigger (fires when HTML is parsed)
    // This is much faster than 'load' event and works better in WebViews
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", complete);
    } else {
      // DOM already loaded, trigger immediately
      complete();
    }

    // Fallback: if load event fires first (rare), use that
    window.addEventListener("load", complete);

    // Safety fallback: force completion after 3 seconds max
    const safetyTimeout = setTimeout(complete, 3000);

    return () => {
      document.removeEventListener("DOMContentLoaded", complete);
      window.removeEventListener("load", complete);
      clearTimeout(safetyTimeout);
    };
  }, [onComplete]);

  if (!isLoading) return null;

  return (
    <div className="loader-wrapper fixed inset-0 z-[9999] flex items-center justify-center bg-[#020202]">
      {/* Animated 3D cube */}
      <div className="loader-cube relative" style={{ perspective: 1000 }}>
        <div
          className="cube-inner relative h-20 w-20"
          style={{
            transformStyle: "preserve-3d",
            animation: "rotateCube 3s infinite linear",
          }}
        >
          {/* 6 faces of the cube */}
          <div className="cube-face front absolute inset-0 border-2 border-cyan-400/40 bg-cyan-400/5 backdrop-blur-sm" />
          <div className="cube-face back absolute inset-0 border-2 border-cyan-400/40 bg-cyan-400/5 backdrop-blur-sm" />
          <div className="cube-face left absolute inset-0 border-2 border-fuchsia-500/40 bg-fuchsia-500/5 backdrop-blur-sm" />
          <div className="cube-face right absolute inset-0 border-2 border-fuchsia-500/40 bg-fuchsia-500/5 backdrop-blur-sm" />
          <div className="cube-face top absolute inset-0 border-2 border-cyan-400/40 bg-cyan-400/5 backdrop-blur-sm" />
          <div className="cube-face bottom absolute inset-0 border-2 border-cyan-400/40 bg-cyan-400/5 backdrop-blur-sm" />
        </div>

        {/* Glow effect */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/30 blur-3xl" />
      </div>

      {/* Loading text */}
      <div className="absolute bottom-[35%] left-1/2 -translate-x-1/2">
        <p className="flex items-center gap-2 font-display text-sm font-medium tracking-widest text-cyan-300">
          <span>LOADING</span>
          <span className="flex gap-1">
            <span className="animate-[bounce_1s_infinite_0s]">.</span>
            <span className="animate-[bounce_1s_infinite_0.2s]">.</span>
            <span className="animate-[bounce_1s_infinite_0.4s]">.</span>
          </span>
        </p>
      </div>

      <style jsx>{`
        @keyframes rotateCube {
          0% {
            transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg);
          }
          100% {
            transform: rotateX(360deg) rotateY(360deg) rotateZ(360deg);
          }
        }

        .cube-face {
          backface-visibility: hidden;
        }

        .front {
          transform: translateZ(40px);
        }
        .back {
          transform: rotateY(180deg) translateZ(40px);
        }
        .left {
          transform: rotateY(-90deg) translateZ(40px);
        }
        .right {
          transform: rotateY(90deg) translateZ(40px);
        }
        .top {
          transform: rotateX(90deg) translateZ(40px);
        }
        .bottom {
          transform: rotateX(-90deg) translateZ(40px);
        }
      `}</style>
    </div>
  );
}
