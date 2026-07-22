"use client";

import { motion } from "framer-motion";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";


export default function Journal() {
    return (
        <section
            id="journal"
            className="relative py-32 px-6 overflow-hidden bg-[var(--bg-surface)] border-t border-[var(--gold)]/10"
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="max-w-6xl mx-auto"
            >
                {/* Heading */}

                <div className="flex flex-col items-center text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <div className="w-8 h-px bg-[var(--gold)]" />
                        <span className="text-[10px] font-mono tracking-[0.4em] text-[var(--gold)] uppercase">
                            Journal
                        </span>
                        <div className="w-8 h-px bg-[var(--gold)]" />
                    </motion.div>

                    <h2 style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(40px, 8vw, 80px)', lineHeight: 0.9 }} className="text-[var(--cream)]">
                        STORIES & <span className="font-serif italic lowercase tracking-normal text-[var(--gold)]" style={{ WebkitTextStroke: '0px' }}>Experiments</span>
                    </h2>

                    <p className="text-[var(--cream-muted)] mt-8 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-light">
                        A place where I document projects, lessons, cybersecurity,
                        powerlifting, random ideas, and everything worth remembering.
                    </p>
                </div>

                {/* Coming Soon Card */}

                <motion.div
                    whileHover={{
                        y: -5,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 25,
                    }}
                    className="group relative"
                >
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-none bg-[var(--gold)]/5 blur-3xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

                    <div className="relative border border-[var(--gold)]/15 bg-[var(--bg-surface)] hover:border-[var(--gold)]/40 transition-colors duration-500 overflow-hidden">
                        {/* Top Accent */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                        <div className="p-10 md:p-16">
                            <div className="flex items-center justify-between flex-wrap gap-8">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                                        <span className="text-[9px] font-mono tracking-[0.3em] text-[var(--gold)] uppercase">
                                            New Section
                                        </span>
                                    </div>

                                    <h3 style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 0.9 }} className="text-[var(--cream)] mb-6 group-hover:text-[var(--gold)] transition-colors duration-300">
                                        COMING SOON
                                    </h3>

                                    <p className="text-[var(--cream-muted)] text-sm leading-relaxed max-w-xl border-l border-[var(--gold)]/20 pl-4">
                                        I'm currently writing articles, technical walkthroughs,
                                        project deep dives, competition stories, and lessons from
                                        building things. Soon this space will become my digital
                                        notebook.
                                    </p>
                                </div>

                                <motion.div
                                    whileHover={{ x: 3, y: -3 }}
                                    className="flex items-center justify-center w-12 h-12 rounded-full border border-[var(--gold)]/20 text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--black)] transition-all duration-300"
                                >
                                    <ArrowRight size={18} />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}