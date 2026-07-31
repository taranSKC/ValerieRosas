"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Instagram = (props: React.ComponentPropsWithoutRef<"svg">) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

export const Youtube = (props: React.ComponentPropsWithoutRef<"svg">) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z" />
        <path d="m10 15 5-3-5-3z" />
    </svg>
);


const fields = [
    { label: "Your Name", type: "text" },
    { label: "Email Address", type: "email" },
];

export default function ContactSection() {
    return (
        <section
            id="contact"
            className="relative border-t border-[#D9B36A]/10 px-6 py-32 md:px-14"
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mx-auto grid max-w-6xl gap-14 rounded-sm border border-[#D9B36A]/15 bg-[#120e0b]/60 p-8 md:grid-cols-[0.8fr_1.2fr] md:p-14"
            >
                <div>
                    <p className="mb-4 text-xs tracking-[0.35em] text-[#D9B36A]/70">
                        BOOK VALERIE
                    </p>
                    <h2 className="font-display text-4xl text-[#F3EAD9]">
                        Let&rsquo;s Connect
                    </h2>
                    <p className="mt-4 max-w-xs text-sm text-[#F3EAD9]/60">
                        Have an event, podcast, or opportunity in mind? I&rsquo;d love
                        to hear from you.
                    </p>

                    <div className="mt-8 space-y-5 text-sm text-[#F3EAD9]/75">
                        <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-[#D9B36A]" />
                            valerierosasministries@gmail.com
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-[#D9B36A]" />
                            (626) 755-8707
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-[#D9B36A]" />
                            Available to Travel
                        </div>
                    </div>

                    <div className="mt-8 flex gap-3">
                        {[Instagram, Youtube].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B36A]/30 text-[#D9B36A] transition-colors hover:bg-[#D9B36A] hover:text-[#0A0806]"
                            >
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {fields.map((f) => (
                            <input
                                key={f.label}
                                type={f.type}
                                placeholder={f.label}
                                className="w-full rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none transition-colors focus:border-[#D9B36A]"
                            />
                        ))}
                    </div>
                    <input
                        type="text"
                        placeholder="Organization / Event"
                        className="w-full rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none transition-colors focus:border-[#D9B36A]"
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <input
                            type="text"
                            placeholder="Event Type"
                            className="w-full rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none transition-colors focus:border-[#D9B36A]"
                        />
                        <input
                            type="text"
                            placeholder="Preferred Date"
                            className="w-full rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none transition-colors focus:border-[#D9B36A]"
                        />
                    </div>
                    <textarea
                        placeholder="Tell me about your event..."
                        rows={4}
                        className="w-full resize-none rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none transition-colors focus:border-[#D9B36A]"
                    />
                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#8C6A2F] to-[#D9B36A] py-3.5 text-xs uppercase tracking-[0.2em] text-[#0A0806] transition-transform hover:scale-[1.01]"
                    >
                        Send Message <Send className="h-3.5 w-3.5" />
                    </button>
                </form>
            </motion.div>
        </section >
    );
}