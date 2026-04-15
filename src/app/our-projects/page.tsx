"use client";

import { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Menu } from "@/components/sections/Menu";
import { ProjectHero } from "@/components/sections/ProjectHero";
import { ProjectList } from "@/components/sections/ProjectList";
import { ProductionsGrid } from "@/components/sections/ProductionsGrid";
import { BTSSection } from "@/components/sections/BTSSection";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { Footer } from "@/components/sections/Footer";

export default function OurProjectsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <main className="bg-black min-h-screen">
            <Navbar
                isOpen={isMenuOpen}
                onMenuOpen={() => setIsMenuOpen(true)}
                onMenuClose={() => setIsMenuOpen(false)}
            />
            <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

            <ProjectHero />
            <ProjectList />
            <ProductionsGrid />
            <BTSSection />
            <ProjectCTA />

            <Footer />
        </main>
    );
}
