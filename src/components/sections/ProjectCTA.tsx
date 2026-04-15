"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export const ProjectCTA = () => {
    return (
        <section className="w-full py-32 px-6">
            <div className="container mx-auto max-w-[1170px] text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight uppercase max-w-4xl mx-auto leading-tight">
                        Let&apos;s Create an Impactful <br />
                        Experience for Your Brand
                    </h2>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-16">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full border border-[#007FFF] text-white text-[10px] uppercase tracking-[0.4em] font-medium transition-colors hover:bg-[#007FFF]"
                        >
                            Request a Meeting
                        </motion.button>

                        <Link href="/">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 rounded-full border border-white/20 text-white text-[10px] uppercase tracking-[0.4em] font-medium transition-colors hover:bg-white hover:text-black"
                            >
                                Back to Homepage
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
