"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export const BTSSection = () => {
    return (
        <section className="w-full py-24 px-6">
            <div className="container mx-auto max-w-[1170px]">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-white text-3xl md:text-4xl font-bold text-center mb-16 tracking-[0.2em] uppercase"
                >
                    BTS SHOWREEL
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative aspect-video w-full overflow-hidden rounded-sm"
                >
                    <Image
                        src={"https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop"}
                        alt="Behind The Scenes"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-500">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
