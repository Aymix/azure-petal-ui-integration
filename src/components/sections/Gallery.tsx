"use client";

import { motion } from "framer-motion";

import Image from "next/image";

export const Gallery = () => {
    const images = [
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1964&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop"
    ];

    return (
        <section className="py-4 bg-black overflow-hidden">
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
                            <Image
                                src={img && img.startsWith('http') ? img : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"}
                                alt={`Gallery icon ${i}`}
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
