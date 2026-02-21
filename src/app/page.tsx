"use client";

import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { About } from "@/components/sections/About";
import { Marquee } from "@/components/sections/Marquee";
import { Divisions } from "@/components/sections/Divisions";
import { ProductionHouse } from "@/components/sections/ProductionHouse";
import { Projects } from "@/components/sections/Projects";
import { FeaturedInterview } from "@/components/sections/FeaturedInterview";
import { Interviews } from "@/components/sections/Interviews";
import { Gallery } from "@/components/sections/Gallery";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";
import { CurvedLine } from "@/components/sections/CurvedLine";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <div className="grain-overlay" />

      <Hero />
      <Manifesto />
      <CurvedLine />
      <About />
      <Marquee />
      <Divisions />
      <ProductionHouse />
      <Projects />
      <FeaturedInterview />
      <Interviews />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}
