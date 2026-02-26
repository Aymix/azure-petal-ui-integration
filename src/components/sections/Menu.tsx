"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Menu = ({ isOpen, onClose }: MenuProps) => {
    // Background scroll is allowed as per user request

    const menuItems = [
        { title: "HOME", href: "#home" },
        { title: "OUR WORK", href: "#work" },
        { title: "OUR STORY", href: "/our-story" },
        { title: "REQUEST A MEETING", href: "#contact" }
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[60] flex flex-col md:flex-row overflow-hidden backdrop-blur-lg bg-black/10"
                >
                    {/* Background Overlay Layer (for split look) */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 md:left-1/2 md:right-0 bg-[#BFC0C0]/60 backdrop-blur-xl z-0"
                    />

                    {/* Top Navigation inside Menu */}
                    <div className="absolute top-0 left-0 w-full h-24 md:h-32 px-6 flex items-center justify-between z-20">
                        {/* Logo */}
                        <div className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-lg">
                            <span className="text-xl font-bold text-white">D</span>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="group flex items-center gap-2"
                        >
                            <span className="text-[10px] tracking-[0.4em] uppercase text-white/70 group-hover:text-[#007FFF] transition-colors">Close.</span>
                            <div className="w-6 h-6 flex items-center justify-center relative">
                                <span className="absolute w-full h-[1px] bg-white group-hover:bg-[#007FFF] rotate-45 transition-colors" />
                                <span className="absolute w-full h-[1px] bg-white group-hover:bg-[#007FFF] -rotate-45 transition-colors" />
                            </div>
                        </button>
                    </div>

                    {/* Content Section */}
                    <div className="relative w-full h-full flex flex-col md:flex-row">
                        {/* Left Side: Menu Links - Slides from TOP to BOTTOM */}
                        <motion.div
                            initial={{ y: "-100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-100%" }}
                            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full md:w-1/2 h-full flex items-center px-12 md:px-24 pt-32 md:pt-0 bg-black/60 backdrop-blur-xl relative z-10"
                        >
                            <div className="flex flex-col gap-6 md:gap-10">
                                {menuItems.map((item, i) => (
                                    <motion.a
                                        key={item.title}
                                        href={item.href}
                                        onClick={onClose}
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            duration: 1.0,
                                            delay: 1.2 + i * 0.2,
                                            ease: "easeOut"
                                        }}
                                        className="text-2xl md:text-5xl font-bold tracking-wider text-white hover:text-[#007FFF] transition-colors uppercase whitespace-nowrap"
                                    >
                                        {item.title}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Side: Branding/Visuals - Slides from BOTTOM to TOP */}
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full md:w-1/2 h-full flex items-center justify-center p-12 bg-[#BFC0C0]/60 backdrop-blur-xl relative z-0"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{ duration: 2.0, delay: 1.5 }}
                                className="flex flex-col items-center pointer-events-none"
                            >
                                <h2 className="text-8xl font-black text-black tracking-[0.2em] uppercase select-none">AZURE</h2>
                                <h2 className="text-8xl font-black text-black tracking-[0.2em] uppercase select-none -mt-2">PETAL</h2>

                                <div className="mt-12 flex flex-col items-center gap-2">
                                    <span className="text-xs tracking-[1em] text-black/60 uppercase">Disrupt or be</span>
                                    <span className="text-2xl font-bold text-[#007FFF] tracking-[0.3em] uppercase italic">Disrupted</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Background Visual Elements (Blurred Shapes) */}
                    <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#007FFF]/10 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};
