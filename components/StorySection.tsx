"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

const stats = [
    { value: 20, suffix: "+", label: "Years of Transformation" },
    { value: 1000, suffix: "+", label: "Lives Impacted" },
    { value: 500, suffix: "+", label: "Events & Teachings" },
    { value: 1, suffix: "", label: "Mission: God's Glory" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, value, {
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => setDisplay(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, value]);

    return (
        <span ref={ref} className="font-display text-4xl text-[#D9B36A] sm:text-5xl">
            {display}
            {suffix}
        </span>
    );
}

export default function StorySection() {
    return (
    <section
      id="story"
      className="relative border-t border-[#D9B36A]/10 px-6 py-32 md:px-14"
    >
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-xs tracking-[0.35em] text-[#D9B36A]/70">
            MY STORY
          </p>
          <h2 className="font-display text-4xl leading-tight text-[#F3EAD9] sm:text-5xl">
            Grace Found Me <br /> Where I Wasn&rsquo;t.
          </h2>
          <div className="my-6 h-px w-14 bg-[#D9B36A]" />
          <p className="max-w-md text-[#F3EAD9]/65">
            I lived a life of hustle, brokenness, addiction, and
            hopelessness. But Jesus met me in my lowest place and rewrote my
            story. Now, I help others find freedom, healing, and their
            God-given purpose.
          </p>
          <p className="font-signature mt-4 text-3xl text-[#D9B36A]">
            Valerie Rosas
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-sm border border-[#D9B36A]/50 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F3EAD9]/85 transition-colors hover:border-[#D9B36A] hover:text-[#D9B36A]"
          >
            Read More →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="relative aspect-[4/5] w-full max-w-md justify-self-center overflow-hidden rounded-sm ring-1 ring-[#D9B36A]/20 md:justify-self-end"
        >
          {/* PHOTO: replace with Valerie's editorial portrait (seated, blazer) */}
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#241a10] via-[#150f0a] to-[#0A0806] text-xs tracking-[0.3em] text-[#D9B36A]/40">
            EDITORIAL PHOTO
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-8 border-t border-[#D9B36A]/10 pt-14 text-center sm:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <Counter value={s.value} suffix={s.suffix} />
            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#F3EAD9]/50">
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}