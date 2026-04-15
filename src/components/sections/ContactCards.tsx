"use client";

import { motion } from "framer-motion";

const cards = [
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#007FFF]">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
        title: "Visit Our Office",
        label: "VISIT OUR OFFICE",
        description: "Disruptive Art Production LLC\nConcord Tower, 10th Floor,\nMedia City, Dubai, UAE",
        badge: "OPEN"
    },
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#007FFF]">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
        ),
        title: "Drop us a line",
        label: "DROP US A LINE",
        description: "Ready to start your next project?",
        link: "hello@disruptive.art",
        href: "mailto:hello@disruptive.art"
    },
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#007FFF]">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
        title: "Call Anytime",
        label: "CALL ANYTIME",
        description: "We're always ready to talk.",
        numbers: ["+971 4 330 1707", "+971 50 985 1707"]
    }
];

export const ContactCards = () => {
    return (
        <section className="w-full py-24 px-6 bg-black relative">
            {/* Transition Divider */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-[#007FFF] to-transparent z-10" />

            <div className="container mx-auto max-w-[1170px]">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="pt-16 text-white text-4xl md:text-5xl lg:text-6xl font-black text-center mb-24 tracking-tight"
                >
                    Any Questions? Contact us
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="bg-[#0A0A0A] border border-white/5 rounded-sm p-12 flex flex-col items-center text-center group hover:border-[#007FFF]/20 transition-colors"
                        >
                            <div className="mb-8 transform transition-transform duration-500 group-hover:scale-110">
                                {card.icon}
                            </div>

                            {card.badge && (
                                <div className="mb-4 px-3 py-1 border border-[#007FFF]/30 rounded-sm">
                                    <span className="text-[8px] font-bold text-[#007FFF] tracking-[0.4em]">{card.badge}</span>
                                </div>
                            )}

                            <span className="text-[10px] font-bold text-[#007FFF] tracking-[0.4em] mb-4 uppercase">
                                {card.label}
                            </span>

                            <div className="text-white/60 space-y-4 font-light leading-relaxed">
                                {card.description.split('\n').map((line, i) => (
                                    <p key={i}>{line}</p>
                                ))}

                                {card.link && (
                                    <a
                                        href={card.href}
                                        className="block text-white font-bold hover:text-[#007FFF] transition-colors mt-2"
                                    >
                                        {card.link} ›
                                    </a>
                                )}

                                {card.numbers && card.numbers.map((num, i) => (
                                    <a
                                        key={i}
                                        href={`tel:${num.replace(/\s/g, '')}`}
                                        className="block text-[#007FFF] font-bold hover:text-white transition-colors"
                                    >
                                        {num} ›
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
