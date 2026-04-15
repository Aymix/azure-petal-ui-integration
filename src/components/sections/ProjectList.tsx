"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const featuredProjects = [
    {
        brand: "MASHREQ BANK",
        title: "EARLY RISERS - RAMADAN 2024",
        subtitle: "Click Video To View",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    },
    {
        brand: "MASHREQ BANK",
        title: "CLIMB 2 CHANGE",
        subtitle: "Click Video To View",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
    },
    {
        brand: "FLOYD MAYWEATHER JR.",
        title: '"The Legacy" - NFT',
        subtitle: "Click Video To View",
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=2074&auto=format&fit=crop",
    },
    {
        brand: "DISRUPTIVE AI",
        title: "Showreel",
        subtitle: "Click Video To View",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    }
];

export const ProjectList = () => {
    return (
        <section className="w-full py-12 px-6">
            <div className="container mx-auto max-w-[1170px]">
                <div className="flex flex-col space-y-32">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="group cursor-pointer text-center"
                        >
                            <div className="relative aspect-[16/7] w-full overflow-hidden mb-8 rounded-sm">
                                <Image
                                    src={project.image && project.image.startsWith('http') ? project.image : "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-[#007FFF] text-xl md:text-2xl font-bold tracking-wider uppercase">
                                    {project.brand}
                                </h4>
                                <h3 className="text-white text-lg md:text-xl font-medium tracking-[0.2em] uppercase">
                                    {project.title}
                                </h3>
                                <p className="text-white/30 text-[9px] uppercase tracking-[0.3em] mt-2 font-light">
                                    {project.subtitle}
                                </p>
                            </div>

                            {index !== featuredProjects.length - 1 && (
                                <div className="w-[1px] h-32 bg-gradient-to-b from-white/10 to-transparent mx-auto mt-32" />
                            )}
                        </motion.div>
                    ))}

                    {/* Final divider before productions grid */}
                    <div className="w-[1px] h-32 bg-gradient-to-b from-white/10 to-[#007FFF] mx-auto opacity-40" />
                </div>
            </div>
        </section>
    );
};
