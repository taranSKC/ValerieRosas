"use client";

import { motion } from "framer-motion";
import { Mic, CalendarDays, UserCheck } from "lucide-react";

const cards = [
    {
        icon: Mic,
        title: "Keynote Speaking",
        copy: "Powerful messages that ignite faith, heal hearts, and inspire change.",
        cta: "Learn More",
    },
    {
        icon: CalendarDays,
        title: "Events",
        copy: "Join upcoming events, conferences, and live experiences.",
        cta: "View Events",
    },
    {
        icon: UserCheck,
        title: "Book Valerie",
        copy: "Invite Valerie to speak at your next event or ministry gathering.",
        cta: "Book Now",
    },
];

export default function SpeakingSection() {
    return (
        <section
            id="speaking"
            className="relative border-t border-[#D9B36A]/10 px-6 py-32 md:px-14"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mx-auto mb-16 max-w-2xl text-center"
            >
                <p className="mb-4 text-xs tracking-[0.35em] text-[#D9B36A]/70">
                    SPEAKING & EVENTS
                </p>
                <h2 className="font-display text-4xl text-[#F3EAD9] sm:text-5xl">
                    Let&rsquo;s Inspire Transformation
                </h2>
            </motion.div>

            <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
                {cards.map(({ icon: Icon, title, copy, cta }, i) => (
                    <motion.div
                        key={title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, delay: i * 0.12 }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-sm border border-[#D9B36A]/15 bg-[#120e0b]"
                    >
                        {/* PHOTO: replace with speaking/event photo */}
                        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-[#241a10] to-[#0A0806] text-[10px] tracking-[0.3em] text-[#D9B36A]/30">
                            EVENT PHOTO
                        </div>
                        <div className="relative -mt-6 flex justify-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9B36A]/40 bg-[#0A0806] text-[#D9B36A] transition-colors group-hover:bg-[#D9B36A] group-hover:text-[#0A0806]">
                                <Icon className="h-4.5 w-4.5" />
                            </span>
                        </div>
                        <div className="p-8 pt-4 text-center">
                            <h3 className="mb-2 text-sm uppercase tracking-[0.2em] text-[#F3EAD9]">
                                {title}
                            </h3>
                            <p className="mb-6 text-sm text-[#F3EAD9]/60">{copy}</p>

                            <a
                                href="#contact"
                                className="inline-block border-b border-[#D9B36A]/40 pb-0.5 text-xs uppercase tracking-[0.2em] text-[#D9B36A] transition-colors hover:border-[#D9B36A]"
                            >
                                {cta} →
                            </a>
                    </div>
          </motion.div>
        ))}
        </div>
    </section>
  );
}