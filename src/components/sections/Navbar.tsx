"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { DiceMenuButton } from "../ui/DiceMenuButton";

interface NavbarProps {
    isOpen: boolean;
    onMenuOpen: () => void;
    onMenuClose: () => void;
}

export const Navbar = ({ isOpen, onMenuOpen, onMenuClose }: NavbarProps) => {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    // Dynamic background opacity based on scroll
    const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);
    const backdropBlur = useTransform(scrollY, [0, 100], [0, 12]);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setIsScrolled(latest > 50);
        });
        return () => unsubscribe();
    }, [scrollY]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
                backgroundColor: isOpen ? '#000000' : `rgba(0, 0, 0, ${isScrolled ? 0.9 : 0})`,
                backdropFilter: (isOpen || isScrolled) ? `blur(12px)` : 'none'
            }}
            className="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
        >
            <div className="container mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center group cursor-pointer">
                    <div className="w-8 h-8 flex items-center justify-center border border-white/20 rounded-md group-hover:border-[#007FFF] transition-colors">
                        <span className="text-lg font-black text-white">D</span>
                    </div>
                </div>

                {/* Menu Trigger with 3D Dice Effect */}
                <DiceMenuButton
                    isOpen={isOpen}
                    onClick={() => {
                        if (isOpen) onMenuClose();
                        else onMenuOpen();
                    }}
                />
            </div>
        </motion.nav>
    );
};
