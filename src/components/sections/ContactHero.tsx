"use client";

import { motion } from "framer-motion";

export const ContactHero = () => {
    return (
        <section className="w-full pt-48 pb-24 px-6 bg-black">
            <div className="container mx-auto max-w-[1170px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Left Column: Heading */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
                            Let&apos;s <br />
                            co-create.
                        </h1>
                        <p className="text-white/60 mt-8 text-lg md:text-xl font-light">
                            Please fill out the form below. Let&apos;s get started on your project:
                        </p>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    >
                        <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                            {/* Name Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="First name"
                                        className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors"
                                    />
                                </div>
                                <div className="space-y-2 flex flex-col justify-end">
                                    <input
                                        type="text"
                                        placeholder="Last name"
                                        className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Company Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 ml-1">Company</label>
                                    <input
                                        type="text"
                                        placeholder="Company name"
                                        className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors"
                                    />
                                </div>
                                <div className="space-y-2 flex flex-col justify-end relative">
                                    <select className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white/20 appearance-none focus:outline-none focus:border-[#007FFF] transition-colors cursor-pointer">
                                        <option>Your industry?</option>
                                        <option>Technology</option>
                                        <option>Media</option>
                                        <option>Fashion</option>
                                        <option>Other</option>
                                    </select>
                                    <div className="absolute right-4 bottom-5 pointer-events-none text-white/20">
                                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 ml-1">Contact</label>
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors"
                                    />
                                </div>
                                <div className="space-y-2 flex flex-col justify-end">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Message Row */}
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 ml-1">Message</label>
                                <textarea
                                    rows={5}
                                    placeholder="Enter any additional details here"
                                    className="w-full bg-[#111] border border-white/5 rounded-sm p-4 text-white placeholder:text-white/10 focus:outline-none focus:border-[#007FFF] transition-colors resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                className="w-full bg-[#007FFF] hover:bg-[#3399FF] text-black font-bold py-5 rounded-sm text-[10px] uppercase tracking-[0.4em] transition-colors shadow-lg shadow-[#007FFF]/20"
                            >
                                Submit
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
