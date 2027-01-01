"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="flex w-full max-w-5xl items-center justify-between rounded-full border border-white/[0.1] bg-[#121212]/65 px-4 py-2.5 backdrop-blur-xl sm:px-6"
      >
        <a
          href="#sequence"
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#e07a38] shadow-[0_0_10px_#e07a38]" />
          <span>S. K. Srivastava</span>
        </a>

        <div className="hidden items-center gap-7 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 sm:flex">
          <a href="#sequence" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#work" className="transition-colors hover:text-white">
            Projects
          </a>
          <a
            href="/Sushant_Kumar_Srivastava_Resume.docx"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Resume
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/sushantkumarsrivastava"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sushant Kumar Srivastava GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/sushant-kumar-srivastava-1a28b337a"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sushant Kumar Srivastava LinkedIn profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-all hover:border-sky-400/60 hover:bg-sky-400/15 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sushantofficial2022@gmail.com&su=Internship%20%2F%20Opportunity%20for%20Sushant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-all hover:border-[#e07a38]/60 hover:bg-[#e07a38] hover:text-black"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
