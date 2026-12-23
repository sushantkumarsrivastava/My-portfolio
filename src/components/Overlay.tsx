"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  activeFrame?: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {

  // Section 1 (0% scroll): Centered hero headline
  const heroOpacity = useTransform(scrollYProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, -75]);
  const heroScale = useTransform(scrollYProgress, [0, 0.22], [1, 0.96]);

  // Section 2 (~30% scroll): Left-aligned narrative beat
  const beatOneOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.26, 0.35, 0.44],
    [0, 1, 1, 0]
  );
  const beatOneY = useTransform(scrollYProgress, [0.18, 0.44], [64, -64]);

  // Section 3 (~60% scroll): Right-aligned narrative beat
  const beatTwoOpacity = useTransform(
    scrollYProgress,
    [0.48, 0.56, 0.67, 0.78],
    [0, 1, 1, 0]
  );
  const beatTwoY = useTransform(scrollYProgress, [0.48, 0.78], [64, -64]);

  // Outro cue (~84% - 99% scroll): Smooth transition into Projects & Resume
  const outroOpacity = useTransform(
    scrollYProgress,
    [0.82, 0.9, 0.98],
    [0, 1, 0.9]
  );
  const outroY = useTransform(scrollYProgress, [0.82, 0.98], [36, -12]);

  // Vertical scroll progress bar
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="relative h-full w-full max-w-7xl">
        {/* SECTION 1: 0% Scroll — Center */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
          className="absolute inset-0 flex flex-col items-center justify-end pb-20 text-center sm:pb-24"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e07a38]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">
              Ghaziabad, India · B.Tech CSE
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl">
            Sushant Kumar
            <span className="mt-1 block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text font-normal text-transparent">
              Srivastava.
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
            Aspiring ML Engineer &amp; Web Developer — building practical AI
            tools, full-stack web apps, and cloud-ready software.
          </p>

          <div className="mt-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#e07a38]" />
          </div>
        </motion.div>

        {/* SECTION 2: 30% Scroll — Left Aligned */}
        <motion.div
          style={{ opacity: beatOneOpacity, y: beatOneY }}
          className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center"
        >
          <div className="rounded-2xl border border-white/[0.08] bg-[#121212]/45 p-6 backdrop-blur-md sm:border-transparent sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#e07a38]">
              01 / Web &amp; AI Projects
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl">
              I build digital experiences.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-base">
              Leading student teams to ship real-world products — from vehicle
              history inspection platforms to AI coding companions.
            </p>
          </div>
        </motion.div>

        {/* SECTION 3: 60% Scroll — Right Aligned */}
        <motion.div
          style={{ opacity: beatTwoOpacity, y: beatTwoY }}
          className="absolute inset-y-0 right-0 flex max-w-xl flex-col items-end justify-center text-right md:pr-24 lg:pr-28"
        >
          <div className="rounded-2xl border border-white/[0.08] bg-[#121212]/45 p-6 backdrop-blur-md sm:border-transparent sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              02 / Growth &amp; Foundations
            </span>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl">
              Bridging design and engineering.
            </h2>
            <p className="mt-4 ml-auto max-w-md text-sm leading-relaxed text-zinc-300 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-base">
              Grounded in C++, Python, SQL, and Google Cloud — committed to
              learning fast and taking every piece of work seriously.
            </p>
          </div>
        </motion.div>

        {/* SECTION 4: ~90% Scroll — Outro transition into Projects */}
        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="absolute inset-x-0 bottom-16 flex flex-col items-center text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-400">
            03 / Projects &amp; Credentials
          </span>
          <p className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Selected Works
          </p>
          <div className="mt-4 h-10 w-px bg-gradient-to-b from-[#e07a38] to-transparent" />
        </motion.div>

        {/* Minimal Right-Edge Progress Rail */}
        <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end md:flex">
          <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{ scaleY: railScaleY, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-sky-400 via-white to-[#e07a38]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
