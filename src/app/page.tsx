"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#121212] text-zinc-100">
      <Navbar />

      {/* 500vh Sticky Canvas Scrollytelling Sequence + Parallax Narrative Overlay */}
      <ScrollyCanvas
        renderOverlay={(scrollYProgress, activeFrame) => (
          <Overlay
            scrollYProgress={scrollYProgress}
            activeFrame={activeFrame}
          />
        )}
      />

      {/* Selected Case Studies & Capabilities */}
      <Projects />

      <Credentials />

      <Footer />
    </main>
  );
}
