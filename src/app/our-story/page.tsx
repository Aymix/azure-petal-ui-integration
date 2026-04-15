"use client";

import { StoryHero } from "@/components/sections/StoryHero";
import { StoryGrid } from "@/components/sections/StoryGrid";
import { Navbar } from "@/components/sections/Navbar";
import { Menu } from "@/components/sections/Menu";
import { Footer } from "@/components/sections/Footer";
import { useState } from "react";

export default function OurStoryPage() {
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

            <StoryHero />
            <StoryGrid />

            <Footer />
        </main>
    );
}
