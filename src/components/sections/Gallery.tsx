"use client";

import { motion } from "framer-motion";

export const Gallery = () => {
    const images = [
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1974&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2079&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=1964&auto=format&fit=crop"
    ];

    return (
        <section className="py-32 bg-black overflow-hidden">
            <div className="container mb-12">
                <h2 className="text-[10px] tracking-[0.5em] text-muted uppercase text-center md:text-left">Visual Flux</h2>
            </div>

            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-[400px]">
                    {images.map((img, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            className="relative h-full overflow-hidden border border-black/20"
                        >
                            <img
                                src={img}
                                alt={`Gallery icon ${i}`}
                                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
