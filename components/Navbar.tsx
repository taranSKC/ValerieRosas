"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#story" },
    { label: "Book", href: "#book" },
    { label: "Speaking", href: "#speaking" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("#home");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const sections = links
            .map((l) => document.querySelector(l.href))
            .filter((el): el is Element => !!el);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(`#${entry.target.id}`);
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
        );

        sections.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const handleLinkClick = () => setMenuOpen(false);

    return (
        <>
            <motion.header
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 transition-all duration-500 md:px-14 ${scrolled || menuOpen
                        ? "border-b border-[#d9b36a]/15 bg-[#0A0806]/85 backdrop-blur-md"
                        : "bg-transparent"
                    }`}
            >
                <a
                    href="#home"
                    className="font-display z-10 text-lg tracking-widest text-[#F3EAD9]"
                >
                    <span className="text-[#D9B36A]">V</span>
                    <span className="text-[#D9B36A]">R</span>
                    <span className="ml-3 hidden text-xs tracking-[0.3em] text-[#F3EAD9]/70 sm:inline">
                        VALERIE ROSAS
                    </span>
                </a>

                <nav className="hidden gap-10 text-xs tracking-[0.2em] md:flex">
                    {links.map((l) => {
                        const isActive = active === l.href;
                        return (
                            <a
                                key={l.href}
                                href={l.href}
                                className={`relative py-1 uppercase transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-[#D9B36A] after:transition-all after:duration-300 ${isActive
                                    ? "text-[#D9B36A] after:w-full"
                                    : "text-[#F3EAD9]/80 after:w-0 hover:text-[#D9B36A] hover:after:w-full"
                                }`}
                            >
                                {l.label}
                            </a>
                        );
                    })}
                </nav>

                <a
                    href="#contact"
                    className="hidden rounded-sm border border-[#D9B36A]/60 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D9B36A] transition-all hover:bg-[#D9B36A] hover:text-[#0A0806] md:inline-block"
                >
                    Book Valerie
                </a>

        <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-[#D9B36A]/30 text-[#D9B36A] md:hidden"
        >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.header >

        <AnimatePresence>
            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-40 bg-[#0A0806]/95 backdrop-blur-md md:hidden"
                >
                    <motion.nav
                        initial={{ y: -24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -24, opacity: 0 }}
                        transition={{ duration: 0.35, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-full flex-col items-center justify-center gap-8"
                    >
                        {links.map((l, i) => (
                            <motion.a
                                key={l.href}
                                href={l.href}
                                onClick={handleLinkClick}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.06 }}
                                className={`font-display text-3xl tracking-wide ${active === l.href ? "text-[#D9B36A]" : "text-[#F3EAD9]/85"
                                    }`}
                            >
                                {l.label}
                            </motion.a>
                        ))}
                        <motion.a
                            href="#contact"
                            onClick={handleLinkClick}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + links.length * 0.06 }}
                            className="mt-4 rounded-sm border border-[#D9B36A]/60 px-8 py-3 text-xs uppercase tracking-[0.2em] text-[#D9B36A]"
                        >
                            Book Valerie
                        </motion.a>
                    </motion.nav>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
}