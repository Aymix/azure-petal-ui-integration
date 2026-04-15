"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const productions = [
    { title: "Commercial", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" },
    { title: "Music Video", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop" },
    { title: "Corporate", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" },
    { title: "Documentary", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop" },
    { title: "Photo", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=2074&auto=format&fit=crop" },
    { title: "Social", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2049&auto=format&fit=crop" }
];

export const ProductionsGrid = () => {
    return (
        <section className="w-full py-24 px-6">
            <div className="container mx-auto max-w-[1170px]">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-white text-3xl md:text-4xl font-bold text-center mb-16 tracking-[0.2em] uppercase"
                >
                    DISRUPTIVE PRODUCTIONS
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {productions.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[16/9] overflow-hidden mb-6 rounded-sm">
                                <Image
                                    src={item.image && item.image.startsWith('http') ? item.image : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors duration-500" />
                            </div>
                            <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>

                {/* Vertical Divider */}
                <div className="w-[1px] h-32 bg-gradient-to-b from-[#007FFF] to-transparent mx-auto mt-32" />
            </div>
        </section>
    );
};
