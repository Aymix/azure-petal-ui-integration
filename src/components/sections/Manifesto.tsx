"use client";

import { motion } from "framer-motion";

export const Manifesto = () => {
    return (
        <section className="py-4 bg-black">
            <div className="container flex items-center justify-center text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-4xl md:text-6xl heading-premium leading-tight"
                >
                    WHO EMBRACE <span className="text-[#007FFF]">PARADIGM SHIFTS</span> AND REWRITE THE RULES OF THE GAME
                </motion.h2>
            </div>
        </section>
    );
};
