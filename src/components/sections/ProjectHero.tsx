"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export const ProjectHero = () => {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const words = ["Future", "Impact", "Vision"];
    const period = 2000;

    useEffect(() => {
        let ticker = setInterval(() => {
            tick();
        }, typingSpeed);

        return () => { clearInterval(ticker) };
    }, [text, typingSpeed]);

    const tick = () => {
        let i = loopNum % words.length;
        let fullText = words[i];
        let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

        setText(updatedText);

        if (isDeleting) {
            setTypingSpeed(prevSpeed => prevSpeed / 2);
        }

        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setTypingSpeed(period);
        } else if (isDeleting && updatedText === "") {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setTypingSpeed(150);
        }
    };

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    src="/projects-hero-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 max-w-[1170px]">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mt-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="max-w-2xl"
                    >
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1]">
                            The Art Of <br />
                            Creating <br />
                            <span className="text-[#007FFF]">
                                the {text}
                                <span className="animate-pulse font-light ml-1">|</span>
                            </span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="flex items-center gap-6 group cursor-pointer"
                    >
                        <div className="relative">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#007FFF]/20 border border-[#007FFF]/30 flex items-center justify-center transition-all duration-500 group-hover:bg-[#007FFF] group-hover:scale-110">
                                <span className="font-bold text-white text-xl">D</span>
                                <div className="absolute inset-0 rounded-full border border-[#007FFF]/50 animate-ping opacity-20" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="h-[1px] w-12 bg-white/30 mb-2 transition-all duration-500 group-hover:w-20 group-hover:bg-[#007FFF]" />
                            <span className="text-[10px] uppercase tracking-[0.4em] text-white font-medium">View Showreel</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient for Transition */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10" />
        </section>
    );
};
