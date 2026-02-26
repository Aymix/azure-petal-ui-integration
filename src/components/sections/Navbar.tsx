"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface NavbarProps {
    onMenuOpen: () => void;
}

export const Navbar = ({ onMenuOpen }: NavbarProps) => {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    // Dynamic background opacity based on scroll
    const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);
    const backdropBlur = useTransform(scrollY, [0, 100], [0, 12]);

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
                backgroundColor: `rgba(0, 0, 0, ${isScrolled ? 0.8 : 0})`,
                backdropFilter: isScrolled ? `blur(12px)` : 'none'
            }}
            className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
        >
            <div className="container mx-auto px-6 h-24 md:h-32 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-lg group-hover:border-[#007FFF] transition-colors overflow-hidden">
                        <span className="text-xl font-bold text-white group-hover:text-[#007FFF]">AP</span>
                    </div>
                </div>

                {/* Menu Trigger */}
                <button
                    onClick={onMenuOpen}
                    className="flex items-center gap-4 group"
                >
                    <span className="text-[10px] tracking-[0.4em] uppercase text-white/70 group-hover:text-[#007FFF] transition-colors hidden md:block">Menu.</span>
                    <div className="flex flex-col gap-1.5">
                        <div className="w-8 h-[1px] bg-white group-hover:bg-[#007FFF] transition-colors origin-right scale-x-100" />
                        <div className="w-8 h-[1px] bg-white group-hover:bg-[#007FFF] transition-colors origin-right scale-x-75 group-hover:scale-x-100" />
                        <div className="w-8 h-[1px] bg-white group-hover:bg-[#007FFF] transition-colors origin-right scale-x-50 group-hover:scale-x-100" />
                    </div>
                </button>
            </div>
        </motion.nav>
    );
};
