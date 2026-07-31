
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Fraunces, Inter } from "next/font/google";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  AnimatePresence,
  type Variants,
} from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Play,
  BookOpen,
  Sparkles,
  Users,
  HeartHandshake,
  Mic,
  CalendarDays,
  MailPlus,
  Phone,
  MapPin,
  Quote,
  ChevronDown,
  Activity,
  Home as HomeIcon,
  Lock,
  GraduationCap,
  Calendar,
  Clock,
  Heart,
  CheckCircle2,
  MessageSquare,
  AlertTriangle,
  ChevronRight,
  Info,
} from "lucide-react";
import { Instagram, Youtube } from "@/components/ContactSection";
import ScrollVideoBg from "@/components/ScrollVideoBg";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

const NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "book", label: "Book" },
  { id: "story", label: "Story" },
  { id: "speaking", label: "Speaking" },
  { id: "connect", label: "Connect" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function useActiveSection() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
}

/** Drifting gold embers — the page's ambient signature texture. */
function Embers({ count = 26 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 14 + Math.random() * 14,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.25 + Math.random() * 0.5,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-15">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ember"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Count-up number, triggers once when scrolled into view. */
function Counter({
  to,
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf = 0;
    const step = (t: number) => {
      if (start === null) start = t;
      const progress = Math.min((t - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * to));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Nav                                                                 */
/* ------------------------------------------------------------------ */

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-[#0A0806]/85 backdrop-blur-md border-b border-[#C9A15A]/15 py-3"
          : "bg-transparent py-6"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#hero" className="flex items-center gap-3 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A15A]/50 text-[#E9CC8C] font-display italic text-sm transition-colors group-hover:border-[#C9A15A]">
              VR
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-[15px] tracking-[0.15em] text-[#F6F1E7]">
                VALERIE
              </span>
              <span className="font-display text-[15px] tracking-[0.15em] text-[#C9A15A]">
                ROSAS
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV_SECTIONS.slice(1).map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`relative font-body text-[13px] uppercase tracking-[0.14em] transition-colors ${active === s.id
                  ? "text-[#E9CC8C]"
                  : "text-[#CFC6B5] hover:text-[#E9CC8C]"
                  }`}
              >
                {s.label}
                {active === s.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-[#C9A15A]"
                  />
                )}
              </a>
            ))}
          </nav>

          <a
            href="#connect"
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-6 py-2.5 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#150F09] shadow-[0_0_25px_-6px_rgba(201,161,90,0.7)] transition-transform hover:scale-105"
          >
            Book Valerie
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden text-[#F6F1E7]"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-x-0 top-[64px] z-40 overflow-hidden bg-[#0A0806]/97 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {NAV_SECTIONS.slice(1).map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="py-3 font-body text-sm uppercase tracking-[0.14em] text-[#E7DFCC] border-b border-white/5"
                >
                  {s.label}
                </a>
              ))}
              <a
                href="#connect"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-6 py-3 text-center font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#150F09]"
              >
                Book Valerie
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section rail — right side scroll indicator */}
      <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {NAV_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            className="group relative flex h-3 w-3 items-center justify-center"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${active === s.id
                ? "scale-150 bg-[#E9CC8C]"
                : "bg-[#C9A15A]/30 group-hover:bg-[#C9A15A]/70"
                }`}
            />
            <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded bg-[#17110B] px-2 py-1 font-body text-[10px] uppercase tracking-wider text-[#E9CC8C] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              {s.label}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const rayRotate = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const rayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-transparent pt-24"
    >
      {/* Signature light rays */}
      <motion.div
        style={{ rotate: rayRotate, opacity: rayOpacity }}
        className="pointer-events-none absolute -right-1/4 -top-1/3 h-[140%] w-[80%] origin-top-right"
      >
        <div className="ray-beam h-full w-full" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(ellipse at 75% 20%, rgba(201, 161, 90, 0.14), transparent 55%)' }} />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[0.85fr_1fr] lg:gap-8 lg:px-10"
      >
        {/* Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] border border-[#C9A15A]/25" />
          <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_20%,#3a2c1c,transparent_60%),linear-gradient(160deg,#241a10,#0a0806_75%)] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
            <Image
              src="/book-front.webp"
              alt="From Hustler to Holy Book Cover"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 opacity-40 mix-blend-overlay [background-image:radial-gradient(circle,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:3px_3px]" />
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0A0806] via-[#0A0806]/40 to-transparent" />
          </div>
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="absolute -bottom-8 left-4 right-4 rounded-2xl border border-[#C9A15A]/25 bg-[#0A0806]/80 p-5 backdrop-blur-md"
          >
            <Quote className="mb-2 h-4 w-4 text-[#C9A15A]" />
            <p className="font-display italic text-[15px] leading-snug text-[#F1E6C9]">
              "I traded survival for surrender, and God traded my ashes for
              His glory."
            </p>
            <p className="mt-2 font-display italic text-sm text-[#C9A15A]">
              — Valerie Rosas
            </p>
          </motion.blockquote>
        </motion.div>

        {/* Copy */}
        <motion.div style={{ y: textY }} className="relative pb-10 lg:pb-0">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-5 font-body text-[12px] font-medium uppercase tracking-[0.35em] text-[#C9A15A]"
          >
            Speaker · Author · Woman of Faith
          </motion.p>
          <h1 className="font-display text-[13vw] leading-[0.95] text-[#F6F1E7] sm:text-6xl lg:text-7xl">
            <motion.span
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="block font-light"
            >
              From Hustler
            </motion.span>
            <motion.span
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="block bg-gradient-to-r from-[#E9CC8C] via-[#C9A15A] to-[#8A6A34] bg-clip-text font-medium italic text-transparent pb-3"
            >
              to Holy
            </motion.span>
          </h1>
          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-[#CFC6B5]"
          >
            A true story of redemption, recovery, and the relentless love of
            God — from the streets Valerie survived to the purpose she now
            walks in.
          </motion.p>
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <a
              href="#book"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-[#150F09] shadow-[0_0_30px_-8px_rgba(201,161,90,0.8)] transition-transform hover:scale-105"
            >
              Get the Book
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button className="group inline-flex items-center gap-3 font-body text-[13px] uppercase tracking-[0.12em] text-[#F1E6C9]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A15A]/40 transition-colors group-hover:border-[#C9A15A]">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-[#E9CC8C] text-[#E9CC8C]" />
              </span>
              Watch Valerie's Story
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C9A15A]/60"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Book                                                                */
/* ------------------------------------------------------------------ */

const BOOK_FEATURES = [
  { icon: BookOpen, label: "Hardcover & eBook available" },
  { icon: Sparkles, label: "Inspired by a true story" },
  { icon: HeartHandshake, label: "Perfect for faith journeys" },
  { icon: Users, label: "A life-changing message" },
];

const BOOK_POINTS = [
  "A true story of transformation",
  "Faith in the fire",
  "Healing after brokenness",
  "Purpose beyond the pain",
];

function BookCover() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 14 });
  const sry = useSpring(ry, { stiffness: 120, damping: 14 });

  const onMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 30);
    rx.set(-py * 25);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      className="relative mx-auto flex justify-center"
      style={{ perspective: 1400 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* pedestal glow */}
      <div className="absolute left-1/2 top-[92%] h-12 w-64 -translate-x-1/2 rounded-[50%] bg-[#C9A15A]/20 blur-3xl" />
      <motion.div
        ref={cardRef}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className="relative mx-auto h-[480px] w-[330px] sm:h-[640px] sm:w-[440px]"
      >
        {/* realistic 3d book cover image */}
        <div className="relative h-full w-full drop-shadow-[0_45px_70px_rgba(0,0,0,0.9)]" style={{ transform: "translateZ(30px)" }}>
          <Image
            src="/book-realistic-bg-3d.png"
            alt="From Hustler to Holy Book"
            fill
            className="object-contain"
            priority
          />
        </div>
      </motion.div>
    </div>
  );
}

function BookSection() {
  return (
    <section
      id="book"
      className="relative overflow-hidden bg-transparent py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,161,90,0.08),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15%" }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 font-body text-[12px] font-medium uppercase tracking-[0.35em] text-[#C9A15A]"
          >
            The Book
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="font-display text-4xl leading-[1.05] text-[#F6F1E7] sm:text-5xl"
          >
            From Hustler
            <br />
            <span className="italic text-[#E9CC8C]">to Holy</span>
          </motion.h2>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-[#CFC6B5]"
          >
            From the streets to the sanctuary — this is my raw, unfiltered
            testimony of pain, purpose, and the power of God's grace.
          </motion.p>

          <motion.ul custom={3} variants={fadeUp} className="mt-8 space-y-3">
            {BOOK_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 font-body text-sm text-[#E7DFCC]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C9A15A]/50 text-[10px] text-[#C9A15A]">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </motion.ul>

          <motion.a
            custom={4}
            variants={fadeUp}
            href="#connect"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-[#150F09] shadow-[0_0_30px_-8px_rgba(201,161,90,0.8)] transition-transform hover:scale-105"
          >
            Order Your Copy
            <ArrowRight className="h-4 w-4" />
          </motion.a>

          <motion.div
            custom={5}
            variants={fadeUp}
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 sm:max-w-sm"
          >
            {BOOK_FEATURES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A15A]" />
                <span className="font-body text-[12px] leading-snug text-[#B8AF9C]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <BookCover />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Story + Stats                                                       */
/* ------------------------------------------------------------------ */

const STATS = [
  { to: 20, suffix: "+", label: "Years of Transformation" },
  { to: 1000, suffix: "+", label: "Lives Impacted" },
  { to: 500, suffix: "+", label: "Events & Teachings" },
  { to: 1, suffix: "", label: "Mission: God's Glory" },
];

function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="story"
      ref={ref}
      className="relative overflow-hidden bg-transparent py-28 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15%" }}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 font-body text-[12px] font-medium uppercase tracking-[0.35em] text-[#C9A15A]"
          >
            My Story
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="font-display text-4xl leading-[1.1] text-[#F6F1E7] sm:text-5xl"
          >
            Grace Found Me
            <br />
            <span className="italic text-[#E9CC8C]">Where I Wasn't.</span>
          </motion.h2>
          <motion.div
            custom={2}
            variants={fadeUp}
            className="my-7 h-px w-16 bg-[#C9A15A]/50"
          />
          <motion.p
            custom={3}
            variants={fadeUp}
            className="max-w-md font-body text-[15px] leading-relaxed text-[#CFC6B5]"
          >
            I lived a life of hustle, brokenness, addiction, and
            hopelessness. But Jesus met me in my lowest place and rewrote my
            story. Now, I help others find freedom, healing, and their
            God-given purpose.
          </motion.p>
          <motion.p
            custom={4}
            variants={fadeUp}
            className="mt-5 font-display italic text-lg text-[#C9A15A]"
          >
            — Valerie Rosas
          </motion.p>
          <motion.a
            custom={5}
            variants={fadeUp}
            href="#speaking"
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#C9A15A]/50 px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-[#F1E6C9] transition-colors hover:border-[#C9A15A] hover:bg-[#C9A15A]/10"
          >
            Read More
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </motion.div>

        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="h-full w-full overflow-hidden rounded-[1.75rem] border border-[#C9A15A]/20 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.85)] relative">
            <Image
              src="/author-writign-book-pose.png"
              alt="Valerie Rosas writing her book"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806] via-transparent to-transparent opacity-45" />
          </div>
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full border border-[#C9A15A]/30 bg-[#0A0806] overflow-hidden">
            <Image
              src="/badge-image.png"
              alt="Valerie Rosas Seal of Grace"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-y-10 border-t border-white/10 px-6 pt-14 sm:grid-cols-4 lg:px-10"
      >
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            custom={i}
            variants={fadeUp}
            className="text-center"
          >
            <div className="font-display text-4xl text-[#E9CC8C] sm:text-5xl">
              <Counter to={s.to} suffix={s.suffix} />
            </div>
            <p className="mt-2 font-body text-[11px] uppercase tracking-[0.16em] text-[#B8AF9C]">
              {s.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Speaking / Events & Ministry                                        */
/* ------------------------------------------------------------------ */

const SPEAKING_TOPICS = [
  {
    id: "hustler-to-holy",
    title: "From Hustler to Holy",
    tagline: "A Story of Redemption, Recovery, and Hope",
    description: "A powerful testimony of redemption, healing, and discovering God’s purpose after addiction and exploitation. Valerie shares her raw, inspiring history of turning brokenness into a life of faith and restoration.",
    takeaways: [
      "No life is beyond the reach of grace and transformation.",
      "Surrendering survival mode to step into a divine identity.",
      "Inspiring congregations to support the recovery journey with empathy."
    ]
  },
  {
    id: "no-one-far-gone",
    title: "No One Is Too Far Gone",
    tagline: "Unconditional Hope for Families & Individuals",
    description: "A message of hope for individuals and families affected by addiction, incarceration, and brokenness. Valerie addresses both the addict and the loved ones with compassion, providing guidance on how to stay anchored.",
    takeaways: [
      "Navigating relationships with loved ones facing active addiction.",
      "Finding hope and spiritual freedom even behind physical or mental bars.",
      "The role of faith and community in rebuilding a shattered life."
    ]
  },
  {
    id: "breaking-cycle",
    title: "Breaking the Cycle",
    tagline: "Generational Healing & Recovery",
    description: "How healing, faith, and recovery can stop generational patterns and build a new legacy. Valerie provides actionable concepts for mothers, fathers, and families on stopping cycles of trauma.",
    takeaways: [
      "Recognizing systemic generational trauma and cycles in your family.",
      "Practical tools to establish healthy, value-based boundaries.",
      "Building a brand-new legacy of recovery, stability, and faith for your children."
    ]
  },
  {
    id: "hope-after-bottom",
    title: "Hope After Rock Bottom",
    tagline: "Your Past Does Not Define You",
    description: "Practical encouragement for those who believe their past defines their future and that they've run out of chances. Valerie guides listeners from self-condemnation to a renewed sense of self-worth.",
    takeaways: [
      "Dismantling shame, regret, and disqualification.",
      "Reclaiming your voice and self-worth after exploitation or failure.",
      "Discovering that your deepest wounds can become your greatest ministry."
    ]
  },
  {
    id: "recovery-purpose",
    title: "Recovery with Purpose",
    tagline: "Building a Meaningful Life",
    description: "How recovery is about more than sobriety — it’s about building a meaningful life. Valerie focuses on the spiritual and daily steps required to live with purpose after active addiction.",
    takeaways: [
      "Moving beyond simple abstinence to active character growth.",
      "Aligning daily actions with spiritual purpose and calling.",
      "Fostering connection and service to sustain long-term restoration."
    ]
  }
];

const AUDIENCES_SERVED = [
  {
    title: "Churches",
    description: "Inspiring congregations to build supportive environments for those seeking recovery and faith.",
    icon: BookOpen,
    tag: "Faith Communities"
  },
  {
    title: "Women's Conferences",
    description: "Empowering women to release shame and step into their true calling with confidence.",
    icon: Sparkles,
    tag: "Healing & Identity"
  },
  {
    title: "Recovery Conferences",
    description: "Sharing clinical, practical, and spiritual insights for individuals on the journey.",
    icon: Activity,
    tag: "Sobriety & Growth"
  },
  {
    title: "Treatment Centers",
    description: "Delivering real, unfiltered hope directly to clients in early treatment stages.",
    icon: HeartHandshake,
    tag: "Support & Compassion"
  },
  {
    title: "Rescue Missions",
    description: "Restoring dignity and spiritual focus to individuals experiencing homelessness and exploitation.",
    icon: HomeIcon,
    tag: "Rehabilitation"
  },
  {
    title: "Prison & Jail Ministries",
    description: "Bringing a powerful message of redemption and rehabilitation to incarcerated populations.",
    icon: Lock,
    tag: "True Freedom"
  },
  {
    title: "Community Events",
    description: "Rallying advocates, raising awareness, and confronting generational patterns.",
    icon: MapPin,
    tag: "Advocacy & Unity"
  },
  {
    title: "Schools & Youth Programs",
    description: "Equipping young people to make life-changing choices and break destructive cycles.",
    icon: GraduationCap,
    tag: "Prevention & Legacy"
  }
];

const AUDIENCE_EXPECTATIONS = [
  {
    title: "Authentic & Engaging Presentation",
    description: "A raw, honest account of addiction and recovery that cuts through surface-level talk and inspires."
  },
  {
    title: "Practical Hope",
    description: "Actionable steps and insights rooted in real-world lived experience, not just concepts."
  },
  {
    title: "Family Encouragement",
    description: "Targeted strategies to help families navigate addiction and build healthy, healing relationships."
  },
  {
    title: "Faith-Centered Message",
    description: "A message built entirely around the relentless, redeeming love of God and Bible truths."
  },
  {
    title: "Interactive Dialogue",
    description: "Dedicated time for questions, answers, and genuine personal connection with the audience."
  }
];

interface SpeakingSectionProps {
  onRequestTopic: (topic: string) => void;
}

function SpeakingSection({ onRequestTopic }: SpeakingSectionProps) {
  const [activeTopic, setActiveTopic] = useState(0);

  return (
    <section
      id="speaking"
      className="relative overflow-hidden bg-transparent py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,161,90,0.08),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* Header */}
        <div className="text-center">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-4 font-body text-[12px] font-medium uppercase tracking-[0.35em] text-[#C9A15A]"
          >
            Speaking Topics &amp; Ministry
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="mx-auto max-w-2xl font-display text-4xl leading-tight text-[#F6F1E7] sm:text-5xl"
          >
            Authentic. Faith-Filled. <span className="italic text-[#E9CC8C]">Unforgettable.</span>
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl font-body text-sm text-[#CFC6B5]"
          >
            Valerie serves audiences with a message of hope, recovery, and redemption. Explore speaking topics, key expectations, and the groups she frequently addresses.
          </motion.p>
        </div>

        {/* SPEAKING TOPICS (Interactive Panel) */}
        <div className="mt-20">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-xl uppercase tracking-wider text-[#E9CC8C] flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A15A]" />
              Select a Topic to Explore
            </h3>
            <span className="text-[11px] font-body uppercase tracking-widest text-[#B8AF9C]">
              Topic {activeTopic + 1} of {SPEAKING_TOPICS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Left selector menu */}
            <div className="flex flex-row overflow-x-auto gap-3 pb-4 lg:flex-col lg:overflow-x-visible lg:pb-0 scrollbar-none">
              {SPEAKING_TOPICS.map((topic, index) => {
                const isActive = activeTopic === index;
                return (
                  <button
                    key={topic.id}
                    onClick={() => setActiveTopic(index)}
                    className={`group relative flex w-[260px] shrink-0 flex-col items-start rounded-xl border p-5 text-left transition-all duration-300 lg:w-full ${
                      isActive
                        ? "border-[#C9A15A] bg-[#C9A15A]/10 shadow-[0_0_20px_-8px_rgba(201,161,90,0.5)]"
                        : "border-white/10 bg-[#100b07]/50 hover:border-white/20 hover:bg-[#100b07]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className={`font-body text-xs font-semibold tracking-wider ${isActive ? "text-[#E9CC8C]" : "text-[#7c7362]"}`}>
                        0{index + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="active-indicator"
                          className="h-1.5 w-1.5 rounded-full bg-[#E9CC8C]"
                        />
                      )}
                    </div>
                    <h4 className={`mt-2 font-display text-lg ${isActive ? "text-[#F6F1E7]" : "text-[#B8AF9C] group-hover:text-[#F6F1E7]"}`}>
                      {topic.title}
                    </h4>
                    <p className="mt-1 line-clamp-1 font-body text-[11px] uppercase tracking-wider text-[#C9A15A]">
                      {topic.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right details box */}
            <div className="relative min-h-[350px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a130c] to-[#0e0a06] p-8 sm:p-10 shadow-2xl">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_70%_20%,rgba(201,161,90,0.15),transparent_60%)]" />
              <div className="absolute inset-0 opacity-40 mix-blend-overlay [background-image:radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopic}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-full flex flex-col justify-between"
                >
                  <div>
                    <span className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A15A]">
                      {SPEAKING_TOPICS[activeTopic].tagline}
                    </span>
                    <h4 className="mt-2 font-display text-3xl text-[#F6F1E7] sm:text-4xl">
                      {SPEAKING_TOPICS[activeTopic].title}
                    </h4>
                    <p className="mt-5 font-body text-sm leading-relaxed text-[#CFC6B5]">
                      {SPEAKING_TOPICS[activeTopic].description}
                    </p>

                    <div className="mt-8 border-t border-white/5 pt-6">
                      <h5 className="font-body text-[11px] uppercase tracking-[0.2em] text-[#E9CC8C] mb-4">
                        Key Session Takeaways
                      </h5>
                      <ul className="space-y-3.5">
                        {SPEAKING_TOPICS[activeTopic].takeaways.map((takeaway, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#C9A15A]" />
                            <span className="font-body text-xs leading-normal text-[#E7DFCC]">
                              {takeaway}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-body text-[11px] text-[#8c826e]">
                      Available for retreats, events, and conferences.
                    </span>
                    <button
                      onClick={() => onRequestTopic(SPEAKING_TOPICS[activeTopic].title)}
                      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-5 py-2.5 font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-[#150F09] transition-transform hover:scale-105 shadow-md"
                    >
                      Request This Topic
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* WHO VALERIE SPEAKS TO */}
        <div className="mt-28 border-t border-white/10 pt-20">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="mb-3 font-body text-[11px] uppercase tracking-[0.3em] text-[#C9A15A]">
              Impact &amp; Reach
            </p>
            <h3 className="font-display text-3xl text-[#F6F1E7] sm:text-4xl">
              Who Valerie Speaks To
            </h3>
            <p className="mt-3 font-body text-xs text-[#B8AF9C]">
              Wherever there is brokenness, there is a place for this message. Valerie serves diverse organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES_SERVED.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="group relative overflow-hidden rounded-xl border border-white/5 bg-[#100b07]/40 p-6 transition-all hover:border-[#C9A15A]/35 hover:bg-[#150e09]"
                >
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(201,161,90,0.06),transparent_50%)]" />
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A15A]/25 text-[#E9CC8C] transition-colors group-hover:border-[#C9A15A]/60">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-body text-[9px] uppercase tracking-widest text-[#8c826e] border border-white/5 rounded px-1.5 py-0.5">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="mt-5 font-display text-lg text-[#F6F1E7] group-hover:text-[#E9CC8C] transition-colors">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-body text-xs leading-relaxed text-[#B8AF9C] group-hover:text-[#CFC6B5] transition-colors">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* WHAT AUDIENCES CAN EXPECT */}
        <div className="mt-28 border-t border-white/10 pt-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] items-center">
            <div>
              <p className="mb-3 font-body text-[11px] uppercase tracking-[0.3em] text-[#C9A15A]">
                Event Standards
              </p>
              <h3 className="font-display text-3xl leading-tight text-[#F6F1E7] sm:text-4xl">
                What Audiences <br />
                <span className="italic text-[#E9CC8C]">Can Expect</span>
              </h3>
              <p className="mt-4 font-body text-sm leading-relaxed text-[#B8AF9C]">
                Valerie is committed to serving your organization with professionalism, compassion, and spiritual excellence. Every engagement is treated as a unique opportunity to build up individuals and families.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <span className="h-10 w-10 flex items-center justify-center rounded-full bg-[#C9A15A]/10 text-[#E9CC8C] border border-[#C9A15A]/20">
                  <Info className="h-4 w-4" />
                </span>
                <p className="font-body text-xs text-[#E7DFCC] max-w-xs leading-normal">
                  Customize topics or formatting to fit your event schedule. Ask about personal support during Booking.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {AUDIENCE_EXPECTATIONS.map((exp, i) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex items-start gap-4 rounded-xl border border-white/5 bg-[#100b07]/30 p-5 hover:border-white/10 transition-colors"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C9A15A]/15 font-body text-xs font-semibold text-[#E9CC8C] border border-[#C9A15A]/30">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-base text-[#F6F1E7]">
                      {exp.title}
                    </h4>
                    <p className="mt-1 font-body text-xs leading-relaxed text-[#B8AF9C]">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Connect / Contact & Support                                         */
/* ------------------------------------------------------------------ */

interface ConnectSectionProps {
  formTab: 'booking' | 'message';
  setFormTab: (tab: 'booking' | 'message') => void;
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedTime: string;
  setSelectedTime: (time: string) => void;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block font-body text-[11px] uppercase tracking-[0.14em] text-[#B8AF9C]">
      {children}
    </label>
  );
}

const inputClasses =
  "w-full rounded-lg border border-white/10 bg-[#0A0806] px-4 py-3 font-body text-sm text-[#F1E6C9] placeholder:text-[#5a5346] outline-none transition-colors focus:border-[#C9A15A]/70 focus:ring-1 focus:ring-[#C9A15A]/40";

function ConnectSection({
  formTab,
  setFormTab,
  selectedTopic,
  setSelectedTopic,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime
}: ConnectSectionProps) {
  const [bookingSent, setBookingSent] = useState(false);
  const [supportSent, setSupportSent] = useState(false);

  // Form Fields for Booking
  const [bookingFields, setBookingFields] = useState({
    firstName: "",
    lastName: "",
    organization: "",
    eventName: "",
    location: "",
    audienceSize: "",
    details: ""
  });

  // Form Fields for Support
  const [supportFields, setSupportFields] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSent(true);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportSent(true);
  };

  return (
    <section
      id="connect"
      className="relative overflow-hidden bg-transparent py-28 lg:py-36"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* Urgent Crisis Help Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 rounded-2xl border border-[#c95a5a]/25 bg-[#160b0b]/60 p-6 backdrop-blur-md max-w-4xl mx-auto shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-[#c95a5a]/5 rounded-full blur-3xl" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between relative z-10">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c95a5a]/10 border border-[#c95a5a]/25 text-[#f1a8a8]">
                <Heart className="h-5 w-5 animate-[pulse_2s_infinite]" />
              </span>
              <div>
                <h3 className="font-display text-lg text-[#F6F1E7] tracking-wide">
                  You Are Not Alone
                </h3>
                <p className="mt-1 font-body text-[12.5px] leading-relaxed text-[#cfc6b5] max-w-xl">
                  Struggling with addiction, mental health, or feeling hopeless? Help is available. If you are in immediate danger or experiencing a medical emergency, please reach out now.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="tel:988"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d95e5e] to-[#c95a5a] px-5 py-2.5 font-body text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-transform hover:scale-105"
              >
                <Phone className="h-3.5 w-3.5" />
                Call/Text 988
              </a>
              <a
                href="tel:911"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-[#B8AF9C] hover:bg-black/60 hover:text-white"
              >
                Call 911
              </a>
            </div>
          </div>
        </motion.div>

        {/* Section Header */}
        <div className="text-center">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-4 font-body text-[12px] font-medium uppercase tracking-[0.35em] text-[#C9A15A]"
          >
            Connect &amp; Contact
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="font-display text-4xl text-[#F6F1E7] sm:text-5xl"
          >
            Reach Out for <span className="italic text-[#E9CC8C]">Help &amp; Booking</span>
          </motion.h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          
          {/* Info Details Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl text-[#E9CC8C]">Valerie Rosas Ministries</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#CFC6B5]">
                Whether you wish to book Valerie to speak to your congregation, share her recovery story at a treatment center, or seek a confidential word of prayer and encouragement — we are here.
              </p>
            </div>

            <div className="space-y-5 border-t border-white/10 pt-8">
              <div className="flex items-start gap-4">
                <MailPlus className="mt-0.5 h-4.5 w-4.5 text-[#C9A15A]" />
                <div>
                  <h4 className="font-body text-[10px] uppercase tracking-wider text-[#8c826e]">Email Address</h4>
                  <p className="font-body text-sm text-[#E7DFCC] mt-0.5">valerierosasministries@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4.5 w-4.5 text-[#C9A15A]" />
                <div>
                  <h4 className="font-body text-[10px] uppercase tracking-wider text-[#8c826e]">Phone Contact</h4>
                  <p className="font-body text-sm text-[#E7DFCC] mt-0.5">(628) 755-8707</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4.5 w-4.5 text-[#C9A15A]" />
                <div>
                  <h4 className="font-body text-[10px] uppercase tracking-wider text-[#8c826e]">Travel &amp; Availability</h4>
                  <p className="font-body text-sm text-[#E7DFCC] mt-0.5">Available for travel nationwide</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8">
              <p className="mb-4 font-body text-[11px] uppercase tracking-[0.16em] text-[#B8AF9C]">
                Follow Along
              </p>
              <div className="flex gap-3">
                {[Instagram, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#E9CC8C] transition-colors hover:border-[#C9A15A]"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Interactive Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9 }}
            className="rounded-2xl border border-white/10 bg-[#100b07] p-6 sm:p-10 shadow-2xl relative"
          >
            {/* Sliding Tab Switcher */}
            <div className="mb-8 flex rounded-full border border-white/10 bg-black/40 p-1 relative z-10">
              <button
                type="button"
                onClick={() => setFormTab('booking')}
                className={`relative flex-1 rounded-full py-3 text-center font-body text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  formTab === 'booking' ? "text-[#150F09]" : "text-[#B8AF9C] hover:text-[#F6F1E7]"
                }`}
              >
                {formTab === 'booking' && (
                  <motion.span
                    layoutId="form-tab-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C]"
                  />
                )}
                <span className="relative z-10">Book Speaking</span>
              </button>
              <button
                type="button"
                onClick={() => setFormTab('message')}
                className={`relative flex-1 rounded-full py-3 text-center font-body text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  formTab === 'message' ? "text-[#150F09]" : "text-[#B8AF9C] hover:text-[#F6F1E7]"
                }`}
              >
                {formTab === 'message' && (
                  <motion.span
                    layoutId="form-tab-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C]"
                  />
                )}
                <span className="relative z-10">Confidential Message</span>
              </button>
            </div>

            {/* Form Content */}
            <AnimatePresence mode="wait">
              {formTab === 'booking' ? (
                <motion.form
                  key="booking-form"
                  onSubmit={handleBookingSubmit}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>First Name</FieldLabel>
                      <input
                        required
                        type="text"
                        className={inputClasses}
                        placeholder="Valerie"
                        value={bookingFields.firstName}
                        onChange={(e) => setBookingFields({ ...bookingFields, firstName: e.target.value })}
                      />
                    </div>
                    <div>
                      <FieldLabel>Last Name</FieldLabel>
                      <input
                        required
                        type="text"
                        className={inputClasses}
                        placeholder="Rosas"
                        value={bookingFields.lastName}
                        onChange={(e) => setBookingFields({ ...bookingFields, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Organization</FieldLabel>
                      <input
                        type="text"
                        className={inputClasses}
                        placeholder="Grace Church"
                        value={bookingFields.organization}
                        onChange={(e) => setBookingFields({ ...bookingFields, organization: e.target.value })}
                      />
                    </div>
                    <div>
                      <FieldLabel>Event Name</FieldLabel>
                      <input
                        required
                        type="text"
                        className={inputClasses}
                        placeholder="Annual Women's Retreat"
                        value={bookingFields.eventName}
                        onChange={(e) => setBookingFields({ ...bookingFields, eventName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Event Date</FieldLabel>
                      <input
                        type="date"
                        className={inputClasses}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <FieldLabel>Location (City, State)</FieldLabel>
                      <input
                        required
                        type="text"
                        className={inputClasses}
                        placeholder="Austin, TX"
                        value={bookingFields.location}
                        onChange={(e) => setBookingFields({ ...bookingFields, location: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FieldLabel>Expected Audience Size</FieldLabel>
                      <select
                        className={inputClasses}
                        value={bookingFields.audienceSize}
                        onChange={(e) => setBookingFields({ ...bookingFields, audienceSize: e.target.value })}
                      >
                        <option value="">Select size</option>
                        <option value="under-100">Under 100</option>
                        <option value="100-500">100 - 500</option>
                        <option value="500-1000">500 - 1,000</option>
                        <option value="1000-plus">1,000+</option>
                      </select>
                    </div>
                    <div>
                      <FieldLabel>Preferred Speaking Topic</FieldLabel>
                      <select
                        className={inputClasses}
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                      >
                        <option value="">Select topic</option>
                        <option value="From Hustler to Holy">From Hustler to Holy</option>
                        <option value="No One Is Too Far Gone">No One Is Too Far Gone</option>
                        <option value="Breaking the Cycle">Breaking the Cycle</option>
                        <option value="Hope After Rock Bottom">Hope After Rock Bottom</option>
                        <option value="Recovery with Purpose">Recovery with Purpose</option>
                        <option value="Other">Other / Custom</option>
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <FieldLabel>Additional Details</FieldLabel>
                    <textarea
                      rows={4}
                      className={inputClasses}
                      placeholder="Share details about the theme, your audience, scheduling slots, or custom topics..."
                      value={bookingFields.details}
                      onChange={(e) => setBookingFields({ ...bookingFields, details: e.target.value })}
                    />
                  </div>

                  {/* Scheduled call summary inside the form, if active */}
                  {selectedDate && selectedTime && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-lg border border-[#C9A15A]/30 bg-[#C9A15A]/5 p-4 flex items-center justify-between text-xs text-[#E9CC8C]"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-[#C9A15A]" />
                        <span>
                          Call requested for: <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => { setSelectedDate(""); setSelectedTime(""); }}
                        className="text-[#cfc6b5] hover:text-[#C9A15A]"
                      >
                        Clear
                      </button>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[#150F09] shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    {bookingSent ? "Request Received — Thank You" : "Submit Booking Request"}
                    {!bookingSent && <ArrowRight className="h-4 w-4" />}
                  </button>
                  <p className="text-[10px] text-center text-[#7c7362] mt-2">
                    By submitting, you agree to our Terms of Service &amp; Refund Policy.
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="support-form"
                  onSubmit={handleSupportSubmit}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div>
                    <FieldLabel>Name</FieldLabel>
                    <input
                      required
                      type="text"
                      className={inputClasses}
                      placeholder="Jane Doe"
                      value={supportFields.name}
                      onChange={(e) => setSupportFields({ ...supportFields, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <FieldLabel>Email Address</FieldLabel>
                    <input
                      required
                      type="email"
                      className={inputClasses}
                      placeholder="jane@email.com"
                      value={supportFields.email}
                      onChange={(e) => setSupportFields({ ...supportFields, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <FieldLabel>Phone (Optional)</FieldLabel>
                    <input
                      type="tel"
                      className={inputClasses}
                      placeholder="(555) 555-5555"
                      value={supportFields.phone}
                      onChange={(e) => setSupportFields({ ...supportFields, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <FieldLabel>Your Message</FieldLabel>
                    <textarea
                      required
                      rows={5}
                      className={inputClasses}
                      placeholder="Share as much or as little as you'd like. Valerie is here for you. All messages are confidential."
                      value={supportFields.message}
                      onChange={(e) => setSupportFields({ ...supportFields, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-[#150F09] shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    {supportSent ? "Message Sent — Valerie is praying for you" : "Send Confidential Message"}
                    {!supportSent && <ArrowRight className="h-4 w-4" />}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Newsletter & Schedule Widget                                        */
/* ------------------------------------------------------------------ */

function getNextBusinessDays() {
  const days = [];
  const today = new Date();
  let current = new Date(today);
  
  while (days.length < 5) {
    current.setDate(current.getDate() + 1);
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      days.push({
        dateString: current.toISOString().split('T')[0], // YYYY-MM-DD
        dayLabel: current.toLocaleDateString('en-US', { weekday: 'short' }), // Mon, Tue...
        dayNum: current.getDate(),
        monthLabel: current.toLocaleDateString('en-US', { month: 'short' }) // Aug, Sep...
      });
    }
  }
  return days;
}

interface CalendarWidgetProps {
  onScheduleCall: (date: string, time: string) => void;
}

function CalendarWidget({ onScheduleCall }: CalendarWidgetProps) {
  const businessDays = useMemo(() => getNextBusinessDays(), []);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  
  const timeSlots = ["10:00 AM", "01:30 PM", "04:00 PM"];
  const activeDay = businessDays[selectedDayIdx];

  const handleConfirm = () => {
    if (activeDay && selectedTimeSlot) {
      onScheduleCall(activeDay.dateString, selectedTimeSlot);
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-black/40 p-5 shadow-inner">
      <h4 className="font-display text-sm tracking-wide text-[#E9CC8C] mb-3 flex items-center gap-2">
        <Calendar className="h-4 w-4 text-[#C9A15A]" />
        Select a Free Call Slot
      </h4>
      
      {/* 5-day strip */}
      <div className="grid grid-cols-5 gap-2 mb-4">
        {businessDays.map((day, idx) => {
          const isSelected = selectedDayIdx === idx;
          return (
            <button
              key={day.dateString}
              type="button"
              onClick={() => { setSelectedDayIdx(idx); setSelectedTimeSlot(""); }}
              className={`flex flex-col items-center rounded-lg py-2 border text-center transition-all ${
                isSelected
                  ? "border-[#C9A15A] bg-[#C9A15A]/15 text-[#E9CC8C]"
                  : "border-white/5 bg-[#100b07]/60 text-[#B8AF9C] hover:border-white/15"
              }`}
            >
              <span className="text-[9px] uppercase tracking-wider opacity-60">
                {day.dayLabel.substring(0, 3)}
              </span>
              <span className="font-display text-base font-bold my-0.5">
                {day.dayNum}
              </span>
              <span className="text-[9px] uppercase tracking-wider opacity-60">
                {day.monthLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time slots */}
      <div className="mb-4">
        <span className="text-[10px] font-body uppercase tracking-wider text-[#8c826e] block mb-2">
          Available Times ({activeDay ? activeDay.dayLabel : ""})
        </span>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((slot) => {
            const isSelected = selectedTimeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTimeSlot(slot)}
                className={`rounded-full py-1.5 text-center text-xs font-semibold font-body border transition-all ${
                  isSelected
                    ? "border-[#C9A15A] bg-[#C9A15A]/25 text-[#E9CC8C] shadow-md shadow-[#C9A15A]/10"
                    : "border-white/5 bg-black/20 text-[#B8AF9C] hover:border-white/10"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action button */}
      <button
        type="button"
        disabled={!selectedTimeSlot}
        onClick={handleConfirm}
        className={`w-full text-center rounded-full py-2.5 font-body text-[11px] font-bold uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-2 ${
          selectedTimeSlot
            ? "bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] text-[#150F09] cursor-pointer shadow-lg shadow-[#C9A15A]/10"
            : "bg-white/5 text-[#7c7362] cursor-not-allowed border border-white/5"
        }`}
      >
        <span>
          {selectedTimeSlot
            ? `Book Call at ${selectedTimeSlot}`
            : "Select slot"}
        </span>
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

interface CtaBandProps {
  onScheduleCall: (date: string, time: string) => void;
}

function CtaBand({ onScheduleCall }: CtaBandProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section className="relative bg-transparent px-6 pb-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* Newsletter Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl border border-[#6E1F24]/30 bg-gradient-to-br from-[#241012] to-[#12090a] p-8 sm:p-10 shadow-xl"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#C9A15A]/10 blur-3xl" />
          <p className="font-body text-[11px] uppercase tracking-[0.28em] text-[#C9A15A]">
            Stay Connected
          </p>
          <h3 className="mt-3 font-display text-2xl leading-tight text-[#F6F1E7] sm:text-3xl">
            Faith. Encouragement.
            <br />
            <span className="italic text-[#E9CC8C]">Purpose. Delivered.</span>
          </h3>
          <p className="mt-3 max-w-sm font-body text-[13px] text-[#CFC6B5]">
            Subscribe to receive updates on upcoming events, new content, and personal words of encouragement.
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-full border border-white/15 bg-black/30 px-5 py-3 font-body text-sm text-[#F1E6C9] placeholder:text-[#6b6355] outline-none focus:border-[#C9A15A]/60"
            />
            <button className="rounded-full bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C] px-6 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#150F09]">
              {subscribed ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </motion.div>

        {/* Schedule Call Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden rounded-2xl border border-white/10 bg-[#100b07] p-8 sm:p-10 shadow-xl"
        >
          <div className="flex-1">
            <p className="font-body text-[11px] uppercase tracking-[0.28em] text-[#C9A15A]">
              Speaker Engagement
            </p>
            <h3 className="mt-3 font-display text-2xl leading-tight text-[#F6F1E7] sm:text-3xl">
              Schedule a <span className="italic text-[#E9CC8C]">30-Min Call</span>
            </h3>
            <p className="mt-3 max-w-xs font-body text-[13px] text-[#CFC6B5]">
              Interested in booking Valerie? Pick a time that works for you and we'll hop on a call to discuss your event and how Valerie can serve you best.
            </p>
          </div>
          
          <div className="w-full md:w-[280px] shrink-0">
            <CalendarWidget onScheduleCall={onScheduleCall} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#080604] px-6 pt-20 pb-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A15A]/50 font-display italic text-sm text-[#E9CC8C]">
              VR
            </span>
            <div className="leading-none">
              <p className="font-display text-sm tracking-[0.15em] text-[#F6F1E7]">
                VALERIE
              </p>
              <p className="font-display text-sm tracking-[0.15em] text-[#C9A15A]">
                ROSAS
              </p>
            </div>
          </div>
          <p className="mt-4 font-body text-[11px] uppercase tracking-[0.14em] text-[#7c7362]">
            Speaker · Author · Woman of Faith
          </p>
        </div>

        <div>
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.2em] text-[#C9A15A]">
            Quick Links
          </p>
          <ul className="space-y-2.5">
            {["About", "Book", "Speaking", "Events", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="font-body text-sm text-[#B8AF9C] transition-colors hover:text-[#E9CC8C]"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.2em] text-[#C9A15A]">
            The Mission
          </p>
          <p className="font-body text-sm leading-relaxed text-[#B8AF9C]">
            To share the love of Jesus and help others become transformed,
            healed, and set free.
          </p>
          <p className="mt-4 font-display italic text-sm text-[#C9A15A]">
            "To God be the Glory."
          </p>
        </div>

        <div className="flex items-start justify-start sm:justify-end">
          <div className="relative h-28 w-20 overflow-hidden rounded-md border border-[#C9A15A]/25">
            <Image
              src="/book-front.webp"
              alt="From Hustler to Holy Book Cover"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
        <p className="font-body text-[11px] text-[#6b6355]">
          © {new Date().getFullYear()} Valerie Rosas Ministries. All Rights
          Reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="font-body text-[11px] text-[#6b6355] hover:text-[#C9A15A]">
            Privacy Policy
          </a>
          <a href="#" className="font-body text-[11px] text-[#6b6355] hover:text-[#C9A15A]">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Preloader Component                                            */
/* ------------------------------------------------------------------ */

function MagicalPreloader({ onComplete }: { onComplete: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400); // smooth exit
          return 100;
        }
        // Organic random counter steps
        const next = prev + Math.floor(Math.random() * 9) + 4;
        return Math.min(next, 100);
      });
    }, 70);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0806]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,161,90,0.08),transparent_50%)]" />
      
      {/* preloader sparks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="preloader-ember"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 2}px`,
              height: `${2 + Math.random() * 2}px`,
              animationDuration: `${3.5 + Math.random() * 3}s`,
              animationDelay: `${-Math.random() * 3}s`,
              opacity: 0.3 + Math.random() * 0.4,
              "--preloader-drift": `${(Math.random() - 0.5) * 40}px`
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center">
        {/* logo glow geometry */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full border border-dashed border-[#C9A15A]/25" />
          <span className="absolute inset-2 animate-[pulse_2s_infinite] rounded-full border border-[#C9A15A]/10" />
          <span className="font-display italic text-xl tracking-wider text-[#E9CC8C] drop-shadow-[0_0_12px_rgba(233,204,140,0.25)]">
            VR
          </span>
        </div>

        <p className="mt-8 font-display text-[9px] uppercase tracking-[0.4em] text-[#C9A15A] opacity-75">
          Valerie Rosas Ministries
        </p>

        <p className="mt-3 font-body text-xs font-semibold tracking-widest text-[#E9CC8C]">
          {percent}%
        </p>

        {/* loading bar */}
        <div className="mt-4 h-[1px] w-40 overflow-hidden bg-white/5 rounded-full relative">
          <motion.div
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#C9A15A] to-[#E9CC8C]"
            style={{ width: `${percent}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>
      </div>
      
      <style>{`
        .preloader-ember {
          position: absolute;
          bottom: -10%;
          border-radius: 9999px;
          background: radial-gradient(circle, #f1e6c9 0%, #c9a15a 60%, transparent 80%);
          animation: preloader-rise infinite ease-in;
        }

        @keyframes preloader-rise {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translate(var(--preloader-drift), -115vh);
            opacity: 0;
          }
        }
      `}</style>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [siteLoading, setSiteLoading] = useState(true);
  const [formTab, setFormTab] = useState<'booking' | 'message'>('booking');
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);

  // Disable body scroll when loading
  useEffect(() => {
    if (siteLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [siteLoading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {siteLoading && (
          <MagicalPreloader key="preloader" onComplete={() => setSiteLoading(false)} />
        )}
      </AnimatePresence>

      <div
        className={`${display.variable} ${body.variable} relative min-h-screen font-[family-name:var(--font-body)] antialiased`}
      >
      {/* Scroll video background */}
      <ScrollVideoBg />

      {/* Global persistent ember particles */}
      <Embers count={35} />

      {/* global scroll progress beam */}
      <motion.div
        style={{ width: progressWidth }}
        className="fixed left-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[#8A6A34] via-[#E9CC8C] to-[#C9A15A]"
      />

      <div className="relative z-20">
        <NavBar />
        <Hero />
        <BookSection />
        <StorySection />
        
        <SpeakingSection
          onRequestTopic={(topic) => {
            setSelectedTopic(topic);
            setFormTab('booking');
            // Small delay to let states settle before scrolling
            setTimeout(() => {
              document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }}
        />
        
        <ConnectSection
          formTab={formTab}
          setFormTab={setFormTab}
          selectedTopic={selectedTopic}
          setSelectedTopic={setSelectedTopic}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          selectedTime={selectedTime}
          setSelectedTime={setSelectedTime}
        />
        
        <CtaBand
          onScheduleCall={(date, time) => {
            setSelectedDate(date);
            setSelectedTime(time);
            setFormTab('booking');
            setTimeout(() => {
              document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
            }, 50);
          }}
        />
        
        <Footer />
      </div>

      {/* Pulsing floating Help Hotline button */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          onClick={() => setCrisisModalOpen(true)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 rounded-full border border-[#c95a5a]/30 bg-[#0A0806]/90 px-4 py-2.5 text-xs font-body uppercase tracking-wider text-[#f1a8a8] shadow-lg backdrop-blur-md hover:border-[#c95a5a]/75"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c95a5a] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d95e5e]"></span>
          </span>
          Help Hotline
        </motion.button>
      </div>

      {/* Help Hotline Modal */}
      <AnimatePresence>
        {crisisModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg rounded-2xl border border-[#c95a5a]/30 bg-[#0A0806] p-8 text-center shadow-2xl"
            >
              <button
                onClick={() => setCrisisModalOpen(false)}
                className="absolute top-4 right-4 text-[#B8AF9C] hover:text-white"
              >
                <X size={20} />
              </button>
              
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#c95a5a]/10 border border-[#c95a5a]/30 text-[#f1a8a8]">
                <Heart className="h-6 w-6 animate-[pulse_1.5s_infinite]" />
              </div>

              <h3 className="mt-5 font-display text-2xl text-[#F6F1E7]">You Are Not Alone</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#CFC6B5]">
                If you or someone you love is struggling with addiction, mental health, or feeling hopeless — help is available. Reach out to one of the 24/7 resources below:
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href="tel:988"
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#d95e5e] to-[#c95a5a] py-3.5 font-body text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#c95a5a]/15 transition-transform hover:scale-[1.02]"
                >
                  <Phone className="h-4 w-4" />
                  Call or Text 988 (Lifeline)
                </a>
                
                <a
                  href="tel:911"
                  className="flex w-full items-center justify-center gap-3 rounded-full border border-[#c95a5a]/20 bg-white/5 py-3.5 font-body text-sm font-semibold uppercase tracking-[0.14em] text-[#cfc6b5] hover:bg-white/10 hover:text-white"
                >
                  Call 911 (Immediate Emergency)
                </a>
              </div>

              <p className="mt-5 font-body text-[11px] leading-normal text-[#8c826e]">
                Valerie is also here to support, listen, and pray with you. Select the "Confidential Message" tab on the form below to message her directly.
              </p>

              <button
                onClick={() => {
                  setCrisisModalOpen(false);
                  setFormTab('message');
                  setTimeout(() => {
                    document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                }}
                className="mt-6 font-body text-xs font-semibold uppercase tracking-wider text-[#C9A15A] hover:underline"
              >
                Send Valerie a Confidential Message →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .font-display { font-family: var(--font-display), serif; }
        .font-body { font-family: var(--font-body), sans-serif; }

        .ray-beam {
          background: conic-gradient(
            from 200deg at 100% 0%,
            transparent 0deg,
            rgba(233, 204, 140, 0.16) 8deg,
            transparent 20deg,
            transparent 40deg,
            rgba(201, 161, 90, 0.1) 50deg,
            transparent 64deg,
            transparent 360deg
          );
          filter: blur(2px);
        }

        .ember {
          position: absolute;
          bottom: -10%;
          border-radius: 9999px;
          background: radial-gradient(circle, #f1e6c9 0%, #c9a15a 60%, transparent 80%);
          animation-name: ember-rise;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
        }

        @keyframes ember-rise {
          0% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translate(var(--drift), -115vh);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
    </>
  );
}