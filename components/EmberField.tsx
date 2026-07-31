"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

type Ember = {
    x: number;
    y: number;
    r: number;
    speed: number;
    drift: number;
    flicker: number;
};

export default function EmberField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();
    const progressRef = useRef(0);

    useEffect(() => {
        const unsub = scrollYProgress.on("change", (v) => {
            progressRef.current = v;
        });
        return () => unsub();
    }, [scrollYProgress]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const count = width < 768 ? 45 : 90;
        const embers: Ember[] = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.8 + 0.4,
            speed: Math.random() * 0.4 + 0.15,
            drift: Math.random() * 0.6 - 0.3,
            flicker: Math.random() * Math.PI * 2,
        }));

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", onResize);

        let raf: number;
        const ash = { r: 120, g: 112, b: 104 };
        const gold = { r: 217, g: 179, b: 106 };

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            const p = Math.min(progressRef.current * 2.2, 1); // fully gold by ~45% scroll

            const rC = Math.round(ash.r + (gold.r - ash.r) * p);
            const gC = Math.round(ash.g + (gold.g - ash.g) * p);
            const bC = Math.round(ash.b + (gold.b - ash.b) * p);

            for (const e of embers) {
                e.y -= e.speed;
                e.x += Math.sin(e.flicker) * 0.15;
                e.flicker += 0.02;
                if (e.y < -10) {
                    e.y = height + 10;
                    e.x = Math.random() * width;
                }

                const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(e.flicker * 1.3));
                ctx.beginPath();
                ctx.arc(e.x, e.y, e.r + p * 0.6, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rC}, ${gC}, ${bC}, ${alpha})`;
                ctx.shadowBlur = 6 + p * 6;
                ctx.shadowColor = `rgba(${rC}, ${gC}, ${bC}, 0.8)`;
                ctx.fill();
            }
            raf = requestAnimationFrame(render);
        };
        render();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70"
            aria-hidden
        />
    );
}