"use client";

import { motion } from "framer-motion";

export const StoryHero = () => {
    return (
        <section className="relative w-full min-h-[60vh] flex flex-col items-center justify-center pt-32 pb-12 px-6">
            <div className="container mx-auto max-w-[1170px] text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-8xl font-black text-white tracking-tight uppercase leading-none"
                >
                    DISRUPTIVE <span className="block italic mt-2">NEWS</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-16 flex flex-col items-center gap-4"
                >
                    <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
                        <motion.div
                            animate={{ y: [0, 48] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 left-0 w-full h-8 bg-[#007FFF]"
                        />
                    </div>
                    <span className="text-[10px] tracking-[0.4em] uppercase text-white/40">Scroll Down</span>
                </motion.div>
            </div>
        </section>
    );
};
