"use client";

import { motion } from "framer-motion";

export const Divisions = () => {
    const divisions = [
        { title: "Strategy", video: "/Strategy.mp4", desc: "Expand and accelerate your strategic vision through a carefully curated journey, guided by expertise and foresight, designed to meet your specific needs and goals for impactful growth, and market disruption." },
        { title: "Innovation", video: "/Innovation.mp4", desc: "We dissect the core of every brand to harness a competitive edge in an evolving world, pairing goals with innovative solutions through our partnership ecosystem to deliver sustainable long term growth." },
        { title: "Creative", video: "/Creative.mp4", desc: "Becoming your catalyst to ignite new direction, giving you the competitive advantage in delivering not only out of the box but beyond the box solutions with creativity as the driving force." },
        { title: "Production", video: "/Production.mp4", desc: "Our award-winning solutions combine high-impact content, sonic branding, and advanced AI and Web technologies, delivered by world-class talent that transform your vision into reality." },
    ];

    return (
        <section className="py-64 bg-black">
            <div className="pt-default pb-default container grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                {divisions.map((div, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="p-12 bg-black rounded-2xl flex flex-col items-center text-center gap-6 group transition-colors relative overflow-hidden"
                    >
                        {/* Video Background/Asset */}
                        <div className="w-48 h-48 md:w-64 md:h-64 mb-4 rounded-xl overflow-hidden bg-black/40 relative z-10">
                            <video
                                src={div.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            />
                        </div>

                        <h3 className="text-3xl heading-premium text-white relative z-10">{div.title}</h3>
                        <p className="text-white text-lg max-w-sm relative z-10 font-light leading-relaxed">{div.desc}</p>

                    </motion.div>
                ))}
            </div>
        </section>
    );
};
