"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative border-t border-[#D9B36A]/10 px-6 py-16 md:px-14">
            <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="rounded-sm border border-[#D9B36A]/15 bg-[#120e0b]/60 p-8"
                >
                    <p className="mb-1 text-xs tracking-[0.3em] text-[#D9B36A]/70">
                        STAY CONNECTED
                    </p>
                    <h3 className="font-display text-2xl text-[#F3EAD9]">
                        Faith. Encouragement. Purpose. Delivered.
                    </h3>
                    <div className="mt-5 flex gap-3">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="w-full rounded-sm border border-[#D9B36A]/20 bg-[#0A0806] px-4 py-3 text-sm text-[#F3EAD9] placeholder:text-[#F3EAD9]/35 outline-none focus:border-[#D9B36A]"
                        />
                        <button className="whitespace-nowrap rounded-sm bg-[#D9B36A] px-5 text-xs uppercase tracking-[0.2em] text-[#0A0806]">
                            Subscribe
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex items-center justify-between rounded-sm border border-[#D9B36A]/15 bg-[#120e0b]/60 p-8"
                >
                    <div>
                        <p className="mb-1 text-xs tracking-[0.3em] text-[#D9B36A]/70">
                            SCHEDULE A CALL
                        </p>
                        <h3 className="font-display text-2xl text-[#F3EAD9]">
                            Let&rsquo;s Talk
                        </h3>
                        <button className="mt-4 rounded-sm border border-[#D9B36A]/50 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D9B36A] hover:bg-[#D9B36A] hover:text-[#0A0806]">
                            Schedule Now
                        </button>
                    </div>
                    {/* PHOTO: small circular photo of Valerie on a call */}
                    <div className="hidden h-20 w-20 shrink-0 rounded-full bg-gradient-to-br from-[#241a10] to-[#0A0806] ring-1 ring-[#D9B36A]/30 sm:block" />
                </motion.div>
            </div>

            <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#D9B36A]/10 pt-8 text-xs text-[#F3EAD9]/40 sm:flex-row">
                <p>© 2026 Valerie Rosas Ministries. All Rights Reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-[#D9B36A]">Privacy Policy</a>
                    <a href="#" className="hover:text-[#D9B36A]">Terms of Use</a>
                </div>
            </div>
        </footer>
    );
}