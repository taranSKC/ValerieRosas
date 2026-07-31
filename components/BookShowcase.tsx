"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Lock, Users, HeartHandshake, Sparkles, ShoppingCart } from "lucide-react";

const features = [
    "A True Story of Transformation",
    "Faith in the Fire",
    "Healing After Brokenness",
    "Purpose Beyond the Pain",
];

const perks = [
    { icon: Lock, label: "Hardcover & Ebook Available" },
    { icon: Users, label: "Inspired by a True Story" },
    { icon: HeartHandshake, label: "Perfect for Faith Journeys" },
    { icon: Sparkles, label: "Life-Changing Message" },
];

export default function BookShowcase() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-25, 0, 25]);
    const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -8]);
    const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.5, 0.15]);

    return (
        <section
            id="book"
            ref={ref}
            className="relative overflow-hidden border-t border-[#D9B36A]/10 px-6 py-32 md:px-14"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-[1fr_1fr_1fr]">
                {/* Left copy */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="mb-4 text-xs tracking-[0.35em] text-[#D9B36A]/70">
                        THE BOOK
                    </p>
                    <h2 className="font-display text-5xl leading-tight text-[#F3EAD9]">
                        From Hustler <br /> to Holy
                    </h2>
                    <div className="my-6 h-px w-14 bg-[#D9B36A]" />
                    <p className="mb-6 max-w-sm text-[#F3EAD9]/65">
                        From the streets to the sanctuary — this is my raw, unfiltered
                        testimony of pain, purpose, and the power of God&rsquo;s grace.
                    </p>
                    <ul className="mb-8 space-y-3">
                        {features.map((f) => (
                            <li
                                key={f}
                                className="flex items-center gap-3 text-sm text-[#F3EAD9]/80"
                            >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#D9B36A]/40 text-[10px] text-[#D9B36A]">
                                    ✓
                                </span>
                                {f}
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-sm border border-[#D9B36A]/60 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#D9B36A] transition-all hover:bg-[#D9B36A] hover:text-[#0A0806]"
                    >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        Order Your Copy
                    </a>
            </motion.div>

            {/* 3D Book */}
            <div className="relative flex justify-center" style={{ perspective: 1200 }}>
                <motion.div
                    style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
                    className="relative h-[420px] w-[280px]"
                >
                    <motion.div
                        style={{ opacity: glow }}
                        className="absolute -inset-10 rounded-full bg-[#D9B36A] blur-3xl"
                    />
                    {/* Book cover */}
                    <div
                        className="absolute inset-0 flex flex-col justify-between rounded-sm border border-[#D9B36A]/30 bg-gradient-to-br from-[#1c140b] via-[#120e0b] to-[#0A0806] p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
                        style={{ transform: "translateZ(20px)" }}
                    >
                        <p className="text-center text-xs tracking-[0.3em] text-[#F3EAD9]/50">
                            VALERIE ROSAS
                        </p>
                        <div className="text-center">
                            <p className="font-display text-3xl text-[#F3EAD9]">From</p>
                            <p className="font-display text-4xl text-[#F3EAD9]">Hustler</p>
                            <p className="font-display italic text-[#F3EAD9]/50">to</p>
                            <p className="text-gradient-gold font-display text-5xl">
                                Holy
                            </p>
                        </div>
                        <p className="text-center text-[10px] tracking-widest text-[#F3EAD9]/40">
                            A TRUE STORY OF REDEMPTION AND GRACE
                        </p>
                    </div>
                    {/* Spine */}
                    <div
                        className="absolute left-0 top-0 h-full w-6 bg-gradient-to-b from-[#3a2a15] to-[#0A0806]"
                        style={{ transform: "rotateY(-90deg) translateZ(-3px)" }}
                    />
                </motion.div>

                {/* pedestal */}
                <div className="absolute bottom-[-40px] h-6 w-[320px] rounded-full bg-[#D9B36A]/10 blur-xl" />
            </div>

            {/* Perks */}
            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-2 gap-6 md:grid-cols-1"
            >
                {perks.map(({ icon: Icon, label }) => (
                    <div key={label} className="flex flex-col items-start gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9B36A]/30 text-[#D9B36A]">
                            <Icon className="h-4 w-4" />
                        </span>
                        <p className="text-xs uppercase tracking-wide text-[#F3EAD9]/70">
                            {label}
                        </p>
                    </div>
                ))}
            </motion.div>
        </div>
    </section>
  );
}