"use client";

import { useRef, useState, useCallback } from "react";
import { useSectionMotion } from "@/hooks/use-section-motion";

const faqs = [
  {
    q: "What services does Logarithm offer?",
    a: "We deliver end-to-end digital solutions — from strategic branding and UI/UX design to full-stack web & mobile development, game development, and DevOps infrastructure. Every project is tailored to your business goals.",
  },
  {
    q: "How long does a typical project take?",
    a: "Timelines vary by scope. A brand identity or landing page can take 2–4 weeks, while a full-stack web application typically runs 8–16 weeks. We provide a detailed timeline during the discovery phase so there are no surprises.",
  },
  {
    q: "What is your design process?",
    a: "We follow a structured 5-stage process: Discovery & Research → Strategy & Architecture → Design & Prototyping → Development & Testing → Launch & Optimization. Each stage includes client checkpoints and feedback loops.",
  },
  {
    q: "Do you work with startups or only enterprises?",
    a: "Both. We've partnered with early-stage startups building their first MVP as well as established companies looking to modernize their digital presence. Our flexible engagement models adapt to your budget and scale.",
  },
  {
    q: "What technologies do you specialize in?",
    a: "Our core stack includes React, Next.js, Node.js, TypeScript, Flutter, and cloud platforms like AWS and Azure. For game development we work with Unity, Unreal Engine, and Godot. We choose the right tool for each project.",
  },
];

function AccordionItem({
  question,
  answer,
  index,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`faq-item group overflow-hidden rounded-2xl glass-panel transition-all duration-500 ease-out shadow-lg ${isOpen
          ? "border-white/20 bg-white/10"
          : "hover:border-white/15 hover:bg-white/5"
        }`}
      data-reveal
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-4 px-6 py-5 text-left md:py-6"
        aria-expanded={isOpen}
      >
        {/* Number */}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-bold text-white/50 transition-all duration-500 group-hover:border-white/30 group-hover:text-white md:h-9 md:w-9">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Question */}
        <span className="flex-1 font-display text-sm font-bold tracking-wide text-white/80 transition-colors duration-300 md:text-lg group-hover:text-white">
          {question}
        </span>

        {/* Toggle icon */}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-in-out md:h-10 md:w-10 ${isOpen
              ? "rotate-[135deg] border-white/40 bg-white/10 text-white shadow-sm"
              : "rotate-0 border-white/10 bg-white/5 text-white/40 group-hover:border-white/30 group-hover:text-white"
            }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="transition-transform duration-500"
          >
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {/* Answer Container using CSS Grid for smooth animation */}
      <div
        className="grid transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)"
        style={{
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pl-16 pr-6 text-sm font-medium leading-relaxed text-white/60 md:pb-8 md:text-base md:leading-loose">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqSection() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion({ rootRef });

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section
      ref={rootRef}
      className="section relative overflow-hidden bg-[color:var(--color-surface)]"
      id="faq"
    >
      {/* Container - glow removed for cleaner look output */}
      <div className="container-shell relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span
            className="mb-4 inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest text-white/80 uppercase"
            data-reveal
          >
            FAQ
          </span>
          <h2
            className="font-display text-3xl font-bold md:text-5xl lg:text-6xl text-white"
            data-reveal
          >
            Frequently Asked{" "}
            <span className="text-white/60">
              Questions
            </span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-lg text-sm text-white/50 font-medium md:text-base"
            data-reveal
          >
            Everything you need to know about working with us. Can&apos;t find
            what you&apos;re looking for?{" "}
            <a href="#contact" className="text-white font-bold underline underline-offset-2 transition-colors hover:text-white/70">
              Reach out directly
            </a>
            .
          </p>
        </div>

        {/* Single centered column */}
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                question={faq.q}
                answer={faq.a}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => handleToggle(i)}
              />
            ))}
          </div>
        </div>

        {/* CTA below FAQ */}
        <div className="mt-12 flex flex-col items-center gap-3 text-center md:mt-16" data-reveal>
          <p className="text-sm font-medium text-white/60">
            Still have questions? We&apos;d love to hear from you.
          </p>
          <a
            href="#contact"
            className="btn-neon inline-flex rounded-full border border-white/20 bg-white/5 shadow-sm px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] hover:shadow-md hover:bg-white/10 hover:border-white/30"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
