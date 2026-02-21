"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const Marquee = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Smooth horizontal parallax based on scroll
    const xLeftBase = useTransform(scrollYProgress, [0, 1], [0, -300]);
    const xRightBase = useTransform(scrollYProgress, [0, 1], [-300, 0]);

    const xLeft = useSpring(xLeftBase, { stiffness: 100, damping: 30 });
    const xRight = useSpring(xRightBase, { stiffness: 100, damping: 30 });

    const line1 = ["STRATEGY", "COMMERCIAL", "CORPORATE"];
    const line2 = ["PRODUCTION", "INNOVATION LAB", "SONIC"];

    const MarqueeRow = ({ items, x }: { items: string[], x: any }) => (
        <div className="flex whitespace-nowrap overflow-hidden">
            <motion.div style={{ x }} className="flex gap-12 md:gap-24 items-center">
                {[...items, ...items, ...items, ...items].map((item, i) => (
                    <div key={i} className="flex items-center gap-12 md:gap-24">
                        <span className="text-4xl md:text-8xl heading-premium text-white/40 tracking-wider hover:text-white transition-colors duration-300 cursor-default">
                            {item}
                        </span>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-white/20" />
                    </div>
                ))}
            </motion.div>
        </div>
    );

    return (
        <section ref={containerRef} className="py-20 md:py-32 border-y border-white/5 bg-black flex flex-col gap-10 md:gap-16">
            <MarqueeRow items={line1} x={xLeft} />
            <MarqueeRow items={line2} x={xRight} />
        </section>
    );
};
