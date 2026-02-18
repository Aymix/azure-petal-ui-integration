"use client";

import { motion } from "framer-motion";

export const Interviews = () => {
    const items = [
        {
            title: "Executive Interviews",
            desc: "We capture authentic leadership stories, exploring personal narratives to reveal the impactful journeys of executives."
        },
        {
            title: "Community Flux",
            desc: "Musical co-creation, professional speaking, with a touch of stand-up comedy to create \"exponential togetherness\"."
        },
        {
            title: "Sonic Branding",
            desc: "We craft unique audio DNA to elevate your brand's identity, integrating it across every touchpoint in your brand's frequency."
        },
    ];

    return (
        <section className="py-32 bg-black">
            <div className="container grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10 border border-white/10">
                {items.map((item, i) => (
                    <motion.div
                        key={i}
                        className="relative  p-10 md:p-14 transition-all cursor-pointer group"
                    >
                        {/* Hover Border Effect */}
                        <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                        <div className="relative z-10 space-y-6">
                            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                {item.title}
                            </h3>
                            <p className="text-white/60 text-sm md:text-base font-light leading-relaxed max-w-[280px]">
                                {item.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
