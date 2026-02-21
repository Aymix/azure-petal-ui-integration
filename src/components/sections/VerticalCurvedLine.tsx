"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const VerticalCurvedLine = () => {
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
        <div ref={sectionRef} className="flex justify-center items-stretch">
            <motion.div style={{ opacity }} className="flex items-center">
                <svg
                    viewBox="0 0 120 1200"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full max-h-[600px] w-auto"
                    fill="none"
                >
                    {/* Primary wave path — vertical */}
                    <motion.path
                        d="M60,0 C10,150 110,300 60,450 C10,600 110,750 60,900 C10,1050 90,1150 60,1200"
                        stroke="#007FFF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        fill="none"
                        style={{ pathLength }}
                    />
                    {/* Secondary subtle depth path */}
                    <motion.path
                        d="M70,0 C20,150 120,300 70,450 C20,600 120,750 70,900 C20,1050 100,1150 70,1200"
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
    );
};
