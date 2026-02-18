"use client";

import { motion } from "framer-motion";

export const Projects = () => {
    const projects = [
        { title: "BINANCE", type: "Digital Campaign", color: "bg-[#F3BA2F]" },
        { title: "BECKHAM", type: "Metaverse Experience", url: "https://images.unsplash.com/photo-1614850523296-e8c041de439f?q=80&w=2070&auto=format&fit=crop" },
        { title: "MASHREQ", type: "Corporate Strategy", url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" },
    ];

    return (
        <section className="bg-black pt-24">
            {/* Header Section */}
            <div className="pb-default pt-default container flex flex-col items-center mb-24">
                <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: 100 }}
                    viewport={{ once: true }}
                    className="pb-default pt-default w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent mb-12"
                />
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-white text-center uppercase"
                >
                    Featured Projects
                </motion.h2>
            </div>

            <div className="flex flex-col">
                {projects.map((proj, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="relative h-[80vh] w-full border-t border-white/10 overflow-hidden group cursor-pointer"
                    >
                        {proj.url ? (
                            <img src={proj.url} alt={proj.title} className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                        ) : (
                            <div className={`absolute inset-0 ${proj.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
                        )}

                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none group-hover:scale-110 transition-transform duration-500 container">
                            <span className="text-gold text-xs tracking-[0.5em] mb-4">{proj.type}</span>
                            <h2 className="text-6xl md:text-9xl heading-premium text-white">{proj.title}</h2>
                        </div>

                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-[10px] tracking-widest border border-white/30 px-4 py-2 rounded-full backdrop-blur-md">CLICK TO VIEW</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
