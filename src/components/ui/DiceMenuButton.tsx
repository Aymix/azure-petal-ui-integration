"use client";

import { motion } from "framer-motion";

interface DiceMenuButtonProps {
    isOpen: boolean;
    onClick: () => void;
}

export const DiceMenuButton = ({ isOpen, onClick }: DiceMenuButtonProps) => {
    return (
        <button
            onClick={onClick}
            className="group relative w-24 h-10 perspective-1000 overflow-visible z-[110]"
        >
            <motion.div
                animate={{ rotateX: isOpen ? -90 : 0 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="w-full h-full relative preserve-3d pointer-events-none"
            >
                {/* Front Face: MENU. */}
                <div
                    className="absolute inset-0 w-full h-full flex items-center justify-end backface-hidden"
                    style={{
                        transform: "translateZ(20px)",
                    }}
                >
                    <span className="text-[14px] font-black tracking-widest text-white uppercase select-none">MENU.</span>
                </div>

                {/* Bottom Face: CLOSE. */}
                <div
                    className="absolute inset-0 w-full h-full flex items-center justify-end backface-hidden"
                    style={{
                        transform: "rotateX(90deg) translateZ(20px)",
                    }}
                >
                    <span className="text-[14px] font-black tracking-widest text-white uppercase select-none">CLOSE.</span>
                </div>
            </motion.div>
        </button>
    );
};
