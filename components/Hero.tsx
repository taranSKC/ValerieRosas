"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const beamY = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section
            id="home"
            ref={ref}
            className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 md:px-14"
        >
            {/* light beam */}
            <motion.div
                style={{ y: beamY }}
                className="pointer-events-none absolute right-[-10%] top-[-20%] h-[140%] w-[50%] rotate-[18deg] bg-gradient-to-b from-[#D9B36A]/25 via-[#D9B36A]/5 to-transparent blur-2xl"
            />

            <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 md:grid-cols-[0.85fr_1.15fr] md:items-center">
                {/* Portrait */}
                <motion.div
                    style={{ y: portraitY }}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease }}
                    className="relative mx-auto aspect-[4/5] w-full max-w-md"
                >
                    {/* PHOTO: replace with next/image of Valerie's portrait */}
                    <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-[#2b2118] via-[#171009] to-[#0A0806] ring-1 ring-[#D9B36A]/20">
                        <div className="flex h-full items-center justify-center text-xs tracking-[0.3em] text-[#D9B36A]/40">
                            PORTRAIT PHOTO
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.9, ease }}
                        className="absolute -bottom-8 -left-6 max-w-[80%] rounded-sm border border-[#D9B36A]/25 bg-[#0A0806]/90 p-5 backdrop-blur"
                    >
                        <span className="font-display text-3xl leading-none text-[#D9B36A]/50">
                            &ldquo;
                        </span>
                        <p className="text-sm leading-relaxed text-[#F3EAD9]/85">
                            I traded survival for surrender, and God traded my ashes for
                            His glory.
                        </p>
                        <p className="font-signature mt-2 text-2xl text-[#D9B36A]">
                            Valerie Rosas
                        </p>
                    </motion.div>
                </motion.div>

                {/* Copy */}
                <div>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease }}
                        className="mb-5 text-xs tracking-[0.35em] text-[#D9B36A]/70"
                    >
                        SPEAKER &middot; AUTHOR &middot; WOMAN OF FAITH
                    </motion.p>

                    <h1 className="font-display text-6xl leading-[0.95] text-[#F3EAD9] sm:text-7xl lg:text-8xl">
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease }}
                            className="block"
                        >
                            From Hustler
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.25, ease }}
                            className="block italic text-[#F3EAD9]/60"
                        >
                            to
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease }}
                            className="text-gradient-gold block"
                        >
                            Holy
                        </motion.span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="mt-8 max-w-md text-[#F3EAD9]/70"
                    >
                        A powerful true story of redemption, recovery, and the
                        relentless love of God.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.7 }}
                        className="mt-10 flex flex-wrap items-center gap-8"
                    >
                        <a
                            href="#book"
                            className="group flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#8C6A2F] to-[#D9B36A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#0A0806] transition-transform hover:scale-[1.03]"
                        >
                            Get the Book
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </a>
                        <button className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F3EAD9]/80">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B36A]/50 transition-colors group-hover:bg-[#D9B36A]/10">
                                <Play className="h-3 w-3 fill-[#D9B36A] text-[#D9B36A]" />
                            </span>
                            Watch Valerie&rsquo;s Story
                        </button>
                    </motion.div>
                </div>
            </motion.div>

            {/* section rail */}
            <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
                <span className="text-[10px] tracking-widest text-[#D9B36A]/60">01</span>
                <div className="h-16 w-px bg-gradient-to-b from-[#D9B36A]/60 to-transparent" />
                <span className="text-[10px] tracking-widest text-[#F3EAD9]/30">06</span>
            </div>
        </section>
  );
}