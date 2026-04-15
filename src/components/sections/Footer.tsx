"use client";

import { motion } from "framer-motion";

export const Footer = () => {
    return (
        <footer className="py-32 border-t border-white/10 bg-black">
            <div className="container flex flex-col items-center">
                <h2 className="text-5xl md:text-8xl heading-premium text-center mb-24">
                    DISRUPT <span className="text-[#007FFF]">OR</span> BE DISRUPTED
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-full mb-32">
                    <div className="flex flex-col gap-4">
                        <span className="text-[#007FFF] text-[10px] tracking-[0.3em] uppercase">Contact</span>
                        <p className="text-xl">hello@disruptive.art</p>
                        <p className="text-muted">+971 4 000 0000</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-[#007FFF] text-[10px] tracking-[0.3em] uppercase">Location</span>
                        <p className="text-xl">Les Berges du Lac, Tunis</p>
                        <p className="text-muted">1053 Tunis, Tunisia</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-[#007FFF] text-[10px] tracking-[0.3em] uppercase">Social</span>
                        <p className="text-xl hover:text-[#007FFF] cursor-pointer transition-colors">Instagram</p>
                        <p className="text-xl hover:text-[#007FFF] cursor-pointer transition-colors">LinkedIn</p>
                    </div>
                </div>

                <div className="w-full flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-muted border-t border-white/5 pt-12">
                    <span>&copy; {new Date().getFullYear()} Azure Petal. ALL RIGHTS RESERVED.</span>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <span className="hover:text-[#007FFF] cursor-pointer transition-colors uppercase">Privacy Policy</span>
                        <span className="hover:text-[#007FFF] cursor-pointer transition-colors uppercase">Terms of Use</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
