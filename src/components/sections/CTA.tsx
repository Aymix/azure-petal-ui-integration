"use client";

import { motion } from "framer-motion";

export const CTA = () => {
    return (
        <section className="py-32 bg-black">
            <div className="container flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row gap-6"
                >
                    <button className="px-10 py-4 border border-white heading-premium hover:bg-white hover:text-black transition-colors rounded-full text-sm tracking-widest">
                        SEE MORE WORK
                    </button>
                    <button className="px-10 py-4 bg-gold text-black heading-premium hover:opacity-80 transition-opacity rounded-full text-sm tracking-widest">
                        REQUEST A MEETING
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
