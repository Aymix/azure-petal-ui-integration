"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

export const Projects = () => {
    const projects = [
        { title: "BECKHAM", type: "Metaverse Experience", video: "/beckham.mp4" },
        { title: "BINANCE", type: "Digital Campaign", color: "bg-[#007FFF]" },
        { title: "MASHREQ", type: "Corporate Strategy", url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" },
    ];

    const headerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: headerRef,
        offset: ["start 90%", "end center"]
    });
    const pathLength = useSpring(
        useTransform(scrollYProgress, [0, 1], [0, 1]),
        { stiffness: 80, damping: 25, restDelta: 0.001 }
    );
    const lineOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <section className="bg-black">
            {/* Header Section */}
            <div ref={headerRef} className=" pt-8 container flex flex-col items-center mb-24">
                {/* Scroll-driven SVG wave line */}
                <motion.div style={{ opacity: lineOpacity }} className="">
                    <svg
                        viewBox="0 0 40 480"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-8 h-[28rem]"
                        fill="none"
                    >
                        <motion.path
                            d="M20,0 C5,20 35,40 20,60 C5,80 35,100 20,120 C5,140 35,160 20,180 C5,200 35,220 20,240 C5,260 35,280 20,300 C5,320 35,340 20,360 C5,380 35,400 20,420 C5,440 35,460 20,480"
                            stroke="#007FFF"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            fill="none"
                            style={{ pathLength }}
                        />
                        <motion.path
                            d="M25,0 C10,20 40,40 25,60 C10,80 40,100 25,120 C10,140 40,160 25,180 C10,200 40,220 25,240 C10,260 40,280 25,300 C10,320 40,340 25,360 C10,380 40,400 25,420 C10,440 40,460 25,480"
                            stroke="#007FFF"
                            strokeWidth="0.5"
                            strokeLinecap="round"
                            fill="none"
                            opacity={0.3}
                            style={{ pathLength }}
                        />
                    </svg>
                </motion.div>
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
                        {proj.video ? (
                            <video
                                src={proj.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                            />
                        ) : proj.url ? (
                            <Image
                                src={proj.url}
                                alt={proj.title}
                                fill
                                className="object-cover opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                            />
                        ) : (
                            <div className={`absolute inset-0 ${proj.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
                        )}

                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none group-hover:scale-110 transition-transform duration-500 container">
                            <span className="text-[#007FFF] text-xs tracking-[0.5em] mb-4">{proj.type}</span>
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
