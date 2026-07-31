"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";

const TOTAL_FRAMES = 283;
const getFramePath = (index: number) => {
  const padded = String(index).padStart(3, "0");
  return `/video-bg/ezgif-11b9377e05a6adbc-jpg/ezgif-frame-${padded}.jpg`;
};

export default function ScrollVideoBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Track global page scroll
  const { scrollYProgress } = useScroll();

  // Map scroll progress to complete at 50% of the total scroll height and clamp
  const frameIndexValue = useTransform(scrollYProgress, [0, 0.5], [1, TOTAL_FRAMES], {
    clamp: true,
  });

  // Smooth the frame transition with a spring to feel organic and premium
  const smoothFrameIndex = useSpring(frameIndexValue, {
    stiffness: 120, // slightly soft to smooth out scrolling hiccups
    damping: 26,    // control oscillation
    restDelta: 0.01,
  });

  // Keep track of latest frame to avoid redrawing if index hasn't changed
  const lastDrawnIndexRef = useRef<number>(-1);

  // Helper to draw a frame to the canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (index === lastDrawnIndexRef.current) return;

    let img = imagesRef.current[index];

    // Fallback: If current frame is not loaded, find the closest loaded frame
    if (!img) {
      let closestIndex = -1;
      let minDiff = Infinity;
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (imagesRef.current[i]) {
          const diff = Math.abs(i - index);
          if (diff < minDiff) {
            minDiff = diff;
            closestIndex = i;
          }
        }
      }
      if (closestIndex !== -1) {
        img = imagesRef.current[closestIndex];
      }
    }

    if (!img) return;

    // Dynamically adjust canvas buffer resolution once to match image resolution
    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    lastDrawnIndexRef.current = index;
  };

  // Preload image sequence on mount
  useEffect(() => {
    let active = true;
    const preloadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Preload first frame immediately to display a placeholder
    const firstImg = new Image();
    firstImg.src = getFramePath(1);
    firstImg.onload = () => {
      if (!active) return;
      preloadedImages[1] = firstImg;
      imagesRef.current = preloadedImages;
      drawFrame(1);
    };

    // Load remaining frames using a worker-pool pattern (concurrency = 8)
    const loadAllImages = async () => {
      let currentIndex = 2;
      const concurrency = 8;

      const worker = async () => {
        while (currentIndex <= TOTAL_FRAMES && active) {
          const index = currentIndex++;
          await new Promise<void>((resolve) => {
            const img = new Image();
            img.src = getFramePath(index);
            img.onload = () => {
              preloadedImages[index] = img;
              loadedCount++;
              setLoadProgress(Math.round((loadedCount / (TOTAL_FRAMES - 1)) * 100));
              resolve();
            };
            img.onerror = () => {
              // Resolve anyway to keep progress moving in case of a missing file
              resolve();
            };
          });
        }
      };

      // Spawn concurrent loaders
      const workers = Array.from({ length: concurrency }).map(() => worker());
      await Promise.all(workers);

      if (active) {
        imagesRef.current = preloadedImages;
        setImagesLoaded(true);
      }
    };

    // Start loading the rest of the frames after a short delay
    const startDelay = setTimeout(() => {
      loadAllImages();
    }, 400);

    return () => {
      active = false;
      clearTimeout(startDelay);
    };
  }, []);

  // Subscribe to changes in the smoothFrameIndex and draw the frames
  useEffect(() => {
    const unsubscribe = smoothFrameIndex.on("change", (latest) => {
      const roundedIndex = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(latest))
      );
      requestAnimationFrame(() => drawFrame(roundedIndex));
    });

    return () => unsubscribe();
  }, [smoothFrameIndex]);

  // Handle window resizing to redraw current frame (helps canvas rendering clear)
  useEffect(() => {
    const handleResize = () => {
      const roundedIndex = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(smoothFrameIndex.get()))
      );
      drawFrame(roundedIndex);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [smoothFrameIndex]);

  return (
    <>
      {/* Scroll video canvas background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none transition-opacity duration-700"
        style={{
          opacity: 0.9,
        }}
      />
      {/* Dark overlay to ensure content readability */}
      <div className="fixed inset-0 bg-[#0A0806]/65 backdrop-blur-[0.5px] pointer-events-none z-10" />

      {/* Subtle loader for loading images */}
      {!imagesLoaded && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-[11px] font-body tracking-wider text-[#C9A15A] backdrop-blur-md border border-[#C9A15A]/20">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#E9CC8C]" />
          <span>Buffering Cinematic BG: {loadProgress}%</span>
        </div>
      )}
    </>
  );
}
