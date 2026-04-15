"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stories = [
    {
        title: "Disruptive Forms Partnership With Leaders On Purpose At COP28",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    },
    {
        title: "An Atomic Evening In Dubai: Oliver Stone's 'Nuclear Now' MoVlogs",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Disruptive's SDG Panel Talk: A Night Of Insight And Entertainment At F1 Abu Dhabi",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Abu Dhabi Sustainability Week With Web3 Insights",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Visionary Insights On Storytelling At AIUla, KSA",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2076&auto=format&fit=crop",
    },
    {
        title: "Keynote At The Marketing Society Annual Event: Impact And The Future Of Marketing Communications",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "How Disruptive Is Leading Industry Readiness For The Metaverse And Beyond",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "David Zennie, CEO And Founder Of Disruptive, And David Beckham On Set In London.",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop",
    },
    {
        title: "AB UAE Forum: Possibilities 'Endless' For How Metaverse Could Impact The UAE, Experts Agree",
        subtitle: "Disruptive News",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    }
];

// Fallback for missing image
const defaultImage = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop";

export const StoryGrid = () => {
    return (
        <section className="w-full py-24 px-6">
            <div className="container mx-auto max-w-[1170px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden mb-6 rounded-sm">
                                <Image
                                    src={story.image && story.image.startsWith('http') ? story.image : defaultImage}
                                    alt={story.title || "Story image"}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-white leading-tight mb-3 group-hover:text-[#007FFF] transition-colors line-clamp-3">
                                {story.title}
                            </h3>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                                {story.subtitle}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
