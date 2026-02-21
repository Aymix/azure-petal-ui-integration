"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const CurvedLine = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 90%", "end center"]
    });

    const pathLength = useSpring(
        useTransform(scrollYProgress, [0, 1], [0, 1]),
        { stiffness: 80, damping: 25, restDelta: 0.001 }
    );

    const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <section ref={sectionRef} className="bg-black py-12 overflow-hidden relative flex items-center">
            <div className="container flex justify-center">
                <motion.div
                    style={{ opacity }}
                    className="w-full flex justify-center"
                >
                    <svg
                        viewBox="0 0 1200 120"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full max-w-6xl h-auto"
                        fill="none"
                    >
                        <motion.path
                            d="M0,60 C150,10 300,110 450,60 C600,10 750,110 900,60 C1050,10 1150,90 1200,60"
                            stroke="#007FFF"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            fill="none"
                            style={{ pathLength }}
                        />
                        {/* Second subtle line for depth */}
                        <motion.path
                            d="M0,70 C150,20 300,120 450,70 C600,20 750,120 900,70 C1050,20 1150,100 1200,70"
                            stroke="#007FFF"
                            strokeWidth="0.5"
                            strokeLinecap="round"
                            fill="none"
                            opacity={0.3}
                            style={{ pathLength }}
                        />
                    </svg>
                </motion.div>
            </div>
        </section>
    );
};
