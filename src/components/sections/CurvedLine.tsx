"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const CurvedLine = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 80%", "center center"]
    });

    // Use scaleY for the height growth effect
    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    // Smooth out the scroll progress for a more organic feel
    const smoothScaleY = useSpring(scaleY, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={sectionRef} className="bg-black py-12 overflow-hidden relative flex items-center">
            <div className="container flex justify-center">
                <motion.div
                    style={{
                        scaleY: smoothScaleY,
                        opacity,
                        transformOrigin: "top"
                    }}
                    className="w-full flex justify-center"
                >
                    <img
                        src="/curved-line.svg"
                        alt="Curved Decorative Line"
                        className="w-full max-w-6xl h-auto"
                    />
                </motion.div>
            </div>
        </section>
    );
};
