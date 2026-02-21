"use client";

import { motion } from "framer-motion";

export const About = () => {
    return (
        <section className="py-6 bg-black">
            <div className="pb-default container flex flex-col md:flex-row items-start gap-16 md:gap-32">
                <div className="flex-1 space-y-12">
                    <div className="space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-6xl md:text-8xl heading-premium tracking-[0.1em] text-white"
                        >
                            AZURE PETAL
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-[#007FFF] text-lg md:text-xl font-bold tracking-wider leading-snug uppercase max-w-2xl"
                        >
                            WE ARE YOUR STRATEGY, INNOVATION, CREATIVE AND PRODUCTION PARTNER.
                        </motion.p>
                    </div>

                    <div className="space-y-8 text-white/80 font-light leading-relaxed max-w-2xl">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            Disruptive brings together a team and network of global experts, special advisors, world-class talent,
                            change-makers and sector-defining organizations to amplify your impact.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            Serving as an extension of your team, Disruptive provides strategic, innovative, creative and
                            production solutions to enhance your capabilities and expand your competitive edge.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            Disruptive supports leaders, businesses, brands, and agencies to achieve their objectives while
                            blending human intelligence and artificial intelligence to provide a holistic end-to-end solution,
                            paving the way towards, future-fit market creation.
                        </motion.p>
                    </div>
                </div>

                <div className="flex-1 w-full relative">
                    {/* Philosophical Video Asset */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden relative"
                    >
                        <video
                            src="/spectre-video-1.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
