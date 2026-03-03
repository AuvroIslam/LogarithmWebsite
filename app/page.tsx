"use client";

import { useState } from "react";
import { CustomCursor } from "@/components/custom-cursor";
import { PageLoader } from "@/components/page-loader";
import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/sections/about-section";
import { CreativeLabSection } from "@/sections/creative-lab-section";
import { FaqSection } from "@/sections/faq-section";
import { FeaturedWorksSection } from "@/sections/featured-works-section";
import { HeroSection } from "@/sections/hero-section";
import { ServicesSection } from "@/sections/services-section";
import { TestimonialsContactSection } from "@/sections/testimonials-contact-section";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <PageLoader onComplete={() => setIsLoaded(true)} />

      <SiteHeader />
      <main className="overflow-x-clip">
        <HeroSection isLoaded={isLoaded} />
        <AboutSection />
        <ServicesSection />
        <FeaturedWorksSection />
        <CreativeLabSection />
        <FaqSection />
        <TestimonialsContactSection />
      </main>
    </>
  );
}
