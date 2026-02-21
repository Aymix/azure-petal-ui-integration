"use client";

import { motion } from "framer-motion";

export const CTA = () => {
    return (
        <section className="py-4 bg-black pt-default pb-default">
            <div className="container flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center gap-12"
                >
                    <button className="w-full h-[50px] md:w-[400px] border border-[#007FFF] hover:bg-[#007FFF]/10 transition-colors rounded-2xl text-sm md:text-base font-bold tracking-[0.3em] text-white">
                        SEE MORE WORK
                    </button>

                    <span className="text-4xl md:text-5xl font-bold text-white tracking-widest">
                        OR
                    </span>

                    <button className="w-full h-[50px] md:w-[400px] border border-[#007FFF] hover:bg-[#007FFF]/10 transition-colors rounded-2xl text-sm md:text-base font-bold tracking-[0.3em] text-white">
                        REQUEST A MEETING
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
