"use client";

import { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Menu } from "@/components/sections/Menu";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactCards } from "@/components/sections/ContactCards";
import { Footer } from "@/components/sections/Footer";

export default function ContactUsPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <main className="bg-black min-h-screen">
            <Navbar
                isOpen={isMenuOpen}
                onMenuOpen={() => setIsMenuOpen(true)}
                onMenuClose={() => setIsMenuOpen(false)}
            />
            <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

            <ContactHero />
            <ContactCards />

            <Footer />
        </main>
    );
}
