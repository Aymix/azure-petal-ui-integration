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
import { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Menu } from "@/components/sections/Menu";
import { Footer } from "@/components/sections/Footer";
import { CurvedLine } from "@/components/sections/CurvedLine";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black overflow-x-hidden pt-24 md:pt-0">
      <div className="grain-overlay" />

      <Navbar
        isOpen={isMenuOpen}
        onMenuOpen={() => setIsMenuOpen(true)}
        onMenuClose={() => setIsMenuOpen(false)}
      />
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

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
