"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { VerticalCurvedLine } from "./VerticalCurvedLine";

export const FeaturedInterview = () => {
    return (
        <section className="py-24 bg-black">
            <div className="container flex flex-col md:flex-row items-center gap-8 md:gap-16">
                {/* Text Content */}
                <div className="flex-1 space-y-12">
                    <div className="space-y-8">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl font-bold tracking-tight text-white uppercase leading-none"
                        >
                            EXECUTIVE<br />INTERVIEWS
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-lg font-light leading-relaxed max-w-xl"
                        >
                            Designed to capture authentic narratives of top leaders, we reveal the stories behind their success.
                            Through in-depth interviews, we explore experiences and visions that shape executive leadership.
                            Each narrative is uniquely personal, showcasing milestones and lessons learned, serving as a powerful
                            communication tool for current and future leaders.
                        </motion.p>
                    </div>
                </div>

                {/* Vertical Decorative Wave Divider */}
                <div className="hidden md:block self-stretch py-8">
                    <VerticalCurvedLine />
                </div>

                {/* Media Content */}
                <div className="flex-1 w-full space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative aspect-video w-full bg-zinc-900 overflow-hidden group border border-white/10"
                    >
                        <video
                            src="/mini-vid.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-20 h-20 rounded-full border border-[#007FFF] flex items-center justify-center backdrop-blur-sm cursor-pointer"
                            >
                                <Play className="text-white fill-current w-6 h-6 ml-1" />
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-white/40 text-[10px] tracking-[0.2em] uppercase text-center md:text-left md:ml-12"
                    >
                        Crafted to uncover and share your impactful narrative,<br />
                        capturing the right story for your audience.
                    </motion.p>
                </div>
            </div>
        </section>
    );
};
