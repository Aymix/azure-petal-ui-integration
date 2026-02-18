"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export const ProductionHouse = () => {
    return (
        <section className="py-32 bg-black text-center border-t border-white/5">
            <div className="pb-default container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <span className="text-muted text-[10px] tracking-[0.4em] uppercase mb-4 block">Creative Studio</span>
                    <h2 className="text-4xl md:text-7xl heading-premium">DISRUPTIVE PRODUCTION HOUSE</h2>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="w-full h-[475px] bg-zinc-900 overflow-hidden relative border-y border-white/10 group active:scale-[0.99] transition-transform cursor-pointer"
            >
                <video
                    src="/annonce.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center gap-4"
                    >

                    </motion.div>
                </div>
            </motion.div>


        </section>
    );
};
