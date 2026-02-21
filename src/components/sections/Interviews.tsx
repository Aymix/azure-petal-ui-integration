"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export const Interviews = () => {
    const [activeIndex, setActiveIndex] = useState(0);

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
        <section className="pt-default pb-default py-32 bg-black">
            <div className=" grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10 border border-white/10">
                {items.map((item, i) => (
                    <motion.div
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className="relative p-6 transition-all cursor-pointer group"
                    >
                        {/* Selected/Hover Border Effect */}
                        <div
                            className={`absolute inset-0 border border-[#007FFF] transition-opacity pointer-events-none ${i === activeIndex ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                }`}
                        />

                        <div className={`relative z-10 space-y-6 transition-opacity ${i === activeIndex ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                            }`}>
                            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                {item.title}
                            </h3>
                            <p className="text-white text-sm md:text-base font-light leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
