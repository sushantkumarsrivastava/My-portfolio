"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FRAME_COUNT, getFramePath } from "@/lib/frames";

interface CropBounds {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

interface ScrollyCanvasProps {
  renderOverlay?: (
    scrollYProgress: MotionValue<number>,
    activeFrame: MotionValue<number>
  ) => React.ReactNode;
}

/**
 * Inspects a single horizontal band of the first loaded frame to trim any
 * baked-in black side pillarboxes so `object-fit: cover` fills edge-to-edge.
 */
function detectActiveCropBounds(img: HTMLImageElement): CropBounds {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const fallback: CropBounds = { sx: 0, sy: 0, sw: w, sh: h };

  try {
    const probe = document.createElement("canvas");
    probe.width = w;
    probe.height = h;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    if (!pctx) return fallback;

    pctx.drawImage(img, 0, 0);
    const sampleY = Math.floor(h * 0.72);
    const row = pctx.getImageData(0, sampleY, w, 1).data;
    const threshold = 12;

    let left = 0;
    while (left < Math.floor(w * 0.18)) {
      const i = left * 4;
      if (row[i] > threshold || row[i + 1] > threshold || row[i + 2] > threshold) {
        break;
      }
      left++;
    }

    let right = w - 1;
    while (right > Math.floor(w * 0.82)) {
      const i = right * 4;
      if (row[i] > threshold || row[i + 1] > threshold || row[i + 2] > threshold) {
        break;
      }
      right--;
    }

    // Add a 2px safety inset to eliminate dark compression fringes along pillarbox edges
    const sx = left > 4 ? Math.min(left + 2, Math.floor(w * 0.18)) : 0;
    const ex = right < w - 5 ? Math.max(right - 2, Math.floor(w * 0.82)) : w - 1;
    const sw = Math.max(1, ex - sx + 1);

    return { sx, sy: 0, sw, sh: h };
  } catch {
    return fallback;
  }
}

export default function ScrollyCanvas({ renderOverlay }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array(FRAME_COUNT).fill(null)
  );
  const cropBoundsRef = useRef<CropBounds | null>(null);
  const currentDrawnIndexRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 38,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const activeFrameMotion = useMotionValue(0);
  const mappedFrame = useTransform(
    smoothProgress,
    [0, 1],
    [0, FRAME_COUNT - 1]
  );

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));

    // Find exact frame or nearest already-loaded frame to prevent flicker
    let img = imagesRef.current[clamped];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const back = imagesRef.current[clamped - offset];
        if (back && back.complete && back.naturalWidth > 0) {
          img = back;
          break;
        }
        const fwd = imagesRef.current[clamped + offset];
        if (fwd && fwd.complete && fwd.naturalWidth > 0) {
          img = fwd;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (!cropBoundsRef.current) {
      cropBoundsRef.current = detectActiveCropBounds(img);
    }

    const { sx, sy, sw, sh } = cropBoundsRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssWidth = rect.width;
    const cssHeight = rect.height;
    if (cssWidth === 0 || cssHeight === 0) return;

    const targetWidth = Math.round(cssWidth * dpr);
    const targetHeight = Math.round(cssHeight * dpr);
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    // Object-fit: cover projection with slight upward portrait anchor on wide screens
    const imgRatio = sw / sh;
    const canvasRatio = cssWidth / cssHeight;

    let drawWidth: number;
    let drawHeight: number;
    let dx: number;
    let dy: number;

    if (canvasRatio > imgRatio) {
      drawWidth = cssWidth;
      drawHeight = cssWidth / imgRatio;
      dx = 0;
      dy = (cssHeight - drawHeight) * 0.25;
    } else {
      drawHeight = cssHeight;
      drawWidth = cssHeight * imgRatio;
      dx = (cssWidth - drawWidth) * 0.5;
      dy = 0;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawWidth, drawHeight);

    currentDrawnIndexRef.current = clamped;
  }, []);

  // Preload all 92 WebP frames cleanly on mount
  useEffect(() => {
    let cancelled = false;
    let completed = 0;

    const loadFrame = (index: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(index);

      const handleReady = () => {
        if (cancelled) return;
        imagesRef.current[index] = img;
        completed += 1;
        setLoadedCount(completed);

        if (index === 0) {
          setFirstFrameReady(true);
          drawFrame(0);
        } else if (currentDrawnIndexRef.current === index) {
          drawFrame(index);
        }
      };

      img.onload = handleReady;
      img.onerror = () => {
        if (cancelled) return;
        completed += 1;
        setLoadedCount(completed);
      };
    };

    // Prioritize frame 0 first so above-the-fold renders immediately
    loadFrame(0);
    for (let i = 1; i < FRAME_COUNT; i++) {
      loadFrame(i);
    }

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Redraw when scroll position changes
  useMotionValueEvent(mappedFrame, "change", (latest) => {
    const nextIndex = Math.round(latest);
    activeFrameMotion.set(nextIndex);

    if (nextIndex === currentDrawnIndexRef.current) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(nextIndex);
      rafRef.current = null;
    });
  });

  // Keep canvas crisp on viewport resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const idx = Math.max(0, currentDrawnIndexRef.current);
      drawFrame(idx);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(canvas);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawFrame]);

  const loadPercent = Math.round((loadedCount / FRAME_COUNT) * 100);
  const isFullyLoaded = loadedCount >= FRAME_COUNT;

  return (
    <section
      id="sequence"
      ref={containerRef}
      aria-label="Interactive portrait scroll sequence"
      className="relative h-[500vh] w-full bg-[#121212]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className={`h-full w-full block transition-opacity duration-700 ${
            firstFrameReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Cinematic radial vignette + seamless edge blending into #121212 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 38%, rgba(18, 18, 18, 0.45) 78%, rgba(18, 18, 18, 0.92) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121212]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#121212] via-[#121212]/65 to-transparent"
        />

        {/* Subtle film grain */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 opacity-60"
        />

        {/* Parallax Typography & Narrative Overlay */}
        {renderOverlay?.(smoothProgress, activeFrameMotion)}

        {/* Non-blocking preload status badge */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isFullyLoaded ? 0 : 1 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none fixed bottom-6 left-6 z-20 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121212]/70 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e07a38]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            Buffering sequence {loadPercent}%
          </span>
        </motion.div>
      </div>
    </section>
  );
}
