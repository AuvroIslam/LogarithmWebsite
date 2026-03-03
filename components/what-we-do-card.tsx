"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ServiceItem } from "@/lib/site-data";

interface WhatWeDoCardProps {
    service: ServiceItem;
    index: number;
}

export function WhatWeDoCard({ service, index }: WhatWeDoCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const marqueeRef = useRef<HTMLDivElement>(null);
    const marqueeContentRef = useRef<HTMLDivElement>(null);
    const illustrationRef = useRef<HTMLDivElement>(null);
    const illustrationFillRef = useRef<HTMLDivElement>(null);
    const illustrationFillRef2 = useRef<HTMLDivElement>(null);
    const illustrationFillRef3 = useRef<HTMLDivElement>(null);
    const arrowRef = useRef<SVGSVGElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isActive, setIsActive] = useState(false); // For mobile tap state

    // Marquee Animation
    useEffect(() => {
        let ctx = gsap.context(() => {
            if (marqueeContentRef.current && marqueeRef.current) {
                // Clone the content for seamless looping
                const contentWidth = marqueeContentRef.current.offsetWidth;

                gsap.to(marqueeRef.current, {
                    x: -contentWidth,
                    duration: 15,
                    ease: "none",
                    repeat: -1,
                });
            }
        }, marqueeRef);

        return () => ctx.revert();
    }, [service.tags]);

    // Hover Animations
    useEffect(() => {
        let ctx = gsap.context(() => {
            const activeState = isHovered || isActive;

            // Card scale and visual lift
            gsap.to(cardRef.current, {
                y: activeState ? -8 : 0,
                boxShadow: activeState
                    ? "0 20px 40px -10px rgba(0, 229, 255, 0.05), 0 10px 20px -5px rgba(255, 0, 127, 0.05)"
                    : "0 0px 0px 0px rgba(0,0,0,0)",
                duration: 0.4,
                ease: "power2.out",
            });

            // Illustration subtle movement
            gsap.to(illustrationRef.current, {
                scale: activeState ? 1.05 : 1,
                duration: 0.5,
                ease: "power2.out",
            });

            // Arrow transition
            gsap.to(arrowRef.current, {
                x: activeState ? 4 : 0,
                opacity: activeState ? 1 : 0.4,
                duration: 0.3,
            });

            // Illustration Fill up animations
            if (illustrationFillRef.current) {
                gsap.to(illustrationFillRef.current, {
                    height: activeState ? "100%" : "30%",
                    opacity: activeState ? 1 : 0.4,
                    duration: 0.5,
                    ease: "power2.out",
                });
            }
            if (illustrationFillRef2.current) {
                gsap.to(illustrationFillRef2.current, {
                    height: activeState ? "100%" : "20%",
                    opacity: activeState ? 1 : 0.2,
                    duration: 0.6,
                    ease: "power2.out",
                });
            }
            if (illustrationFillRef3.current) {
                gsap.to(illustrationFillRef3.current, {
                    height: activeState ? "100%" : "50%",
                    opacity: activeState ? 1 : 0.5,
                    duration: 0.55,
                    ease: "power2.out",
                });
            }

        }, cardRef);

        return () => ctx.revert();
    }, [isHovered, isActive]);

    const toggleActive = () => {
        setIsActive(!isActive);
    };

    const showMarquee = isHovered || isActive;

    return (
        <div
            ref={cardRef}
            // Add pb-28 here to reserve space for the marquee. This fixes the jump!
            className="group relative flex h-full min-h-[440px] cursor-pointer flex-col overflow-hidden rounded-[2.5rem] glass-panel p-8 lg:p-10 pb-28 transition-colors hover:bg-white/[0.02]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setIsActive(false); // Reset click state on mouse leave for desktop
            }}
            onClick={toggleActive}
        >
            {/* Top Section: Title & Category */}
            <div className="flex items-start justify-between">
                <h3 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                    {service.title}
                </h3>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white/50">
                    {service.category}
                </span>
            </div>

            {/* Center Section: Abstract Illustration Area */}
            <div
                ref={illustrationRef}
                className="my-auto flex h-36 w-full items-center justify-center py-10"
            >
                {index === 0 && (
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex h-10 w-10 items-end overflow-hidden rounded-full border border-white/10 bg-white/5">
                                <div ref={i === 1 ? illustrationFillRef : illustrationFillRef2} className="w-full bg-white/80" style={{ height: "30%", opacity: 0.8 }} />
                            </div>
                        ))}
                        {[3, 4].map((i) => (
                            <div key={i} className="flex h-10 w-10 items-end overflow-hidden rounded-full border border-white/10 bg-white/5">
                                <div ref={i === 3 ? illustrationFillRef3 : null} className="w-full bg-white/40" style={{ height: "40%", opacity: 0.8 }} />
                            </div>
                        ))}
                    </div>
                )}
                {index === 1 && (
                    <div className="flex h-24 items-end gap-4">
                        <div className="relative h-14 w-8 overflow-hidden rounded-sm border border-white/10 bg-white/5">
                            <div ref={illustrationFillRef} className="absolute bottom-0 w-full bg-white/90" style={{ height: "30%", opacity: 0.8 }} />
                        </div>
                        <div className="relative h-24 w-8 overflow-hidden rounded-sm border border-white/10 bg-white/5">
                            <div ref={illustrationFillRef2} className="absolute bottom-0 w-full bg-white/40" style={{ height: "20%", opacity: 0.6 }} />
                        </div>
                        <div className="relative h-16 w-8 overflow-hidden rounded-sm border border-white/10 bg-white/5">
                            <div ref={illustrationFillRef3} className="absolute bottom-0 w-full bg-white/60" style={{ height: "50%", opacity: 0.7 }} />
                        </div>
                    </div>
                )}
                {index === 2 && (
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[2px] border-white/10 bg-white/5">
                        <div className="absolute flex h-[90%] w-[90%] items-end overflow-hidden rounded-full">
                            <div ref={illustrationFillRef} className="w-full bg-white/60" style={{ height: "30%", opacity: 0.8 }} />
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Section: Description & Arrow */}
            {/* We no longer change mb margins conditionally, avoiding layout jump */}
            <div className="mb-0 z-10">
                <p className="max-w-[85%] text-lg leading-relaxed text-slate-400 font-medium">
                    {service.description}
                </p>
            </div>

            {/* Read More / Arrow Button (Bottom Right) */}
            <div className="absolute bottom-8 right-8 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white shadow-md transition-all group-hover:bg-white group-hover:border-white group-hover:text-black">
                <svg
                    ref={arrowRef}
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-60 transition-opacity group-hover:opacity-100"
                >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                </svg>
            </div>

            {/* Animated Tag Marquee (Hidden by default, slides up on hover/active) */}
            <div
                className={`absolute bottom-0 left-0 right-0 z-0 flex h-20 items-center overflow-hidden border-t border-white/10 bg-white/5 backdrop-blur-3xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${showMarquee ? 'translate-y-0' : 'translate-y-full'
                    }`}
            >
                <div ref={marqueeRef} className="flex whitespace-nowrap pl-4">
                    {/* Double the content for seamless loop */}
                    {[1, 2].map((loopIndex) => (
                        <div
                            key={loopIndex}
                            ref={loopIndex === 1 ? marqueeContentRef : null}
                            className="flex items-center"
                        >
                            {service.tags.map((tag, tagIndex) => (
                                <div key={`${loopIndex}-${tagIndex}`} className="flex items-center">
                                    <span className="px-6 font-mono text-sm uppercase font-semibold tracking-widest text-white/70">
                                        {tag}
                                    </span>
                                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
