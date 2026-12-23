"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";

const PHONE_DISPLAY = "+91 9450797230";
const PHONE_TEL = "tel:+919450797230";

export default function Footer() {
  const [showPhoneFallback, setShowPhoneFallback] = useState(false);
  const [copied, setCopied] = useState(false);
  const phoneContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showPhoneFallback) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowPhoneFallback(false);
      }
    };
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        phoneContainerRef.current &&
        !phoneContainerRef.current.contains(e.target as Node)
      ) {
        setShowPhoneFallback(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [showPhoneFallback]);

  const handlePhoneClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isMobileDialer =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobileDialer) {
      return;
    }

    // On devices without a native phone keypad (desktop/laptop), show selectable text + copy button
    e.preventDefault();
    setShowPhoneFallback((prev) => !prev);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is restricted
      const input = document.createElement("input");
      input.value = PHONE_DISPLAY;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.08] bg-[#121212] px-6 py-20 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#e07a38]">
              04 / Career Objective &amp; Contact
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Open to software &amp; ML engineering internships.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              I&apos;m currently looking for an internship where I can put in
              what I&apos;ve learned, with the goal of becoming an ML engineer in
              the near future. I don&apos;t know everything yet, but I&apos;m
              willing to learn and I take my work seriously.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sushantofficial2022@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all hover:bg-[#e07a38] hover:text-black hover:shadow-[0_0_30px_rgba(224,122,56,0.35)]"
            >
              <Mail className="h-4 w-4" />
              <span>sushantofficial2022@gmail.com</span>
            </a>

            {/* Phone button: opens keypad on mobile, or reveals selectable number + Copy button on desktop */}
            <div ref={phoneContainerRef} className="relative">
              <a
                href={PHONE_TEL}
                onClick={handlePhoneClick}
                aria-expanded={showPhoneFallback}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 font-mono text-xs text-zinc-200 transition hover:border-white/30 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#e07a38]" />
                <span>{PHONE_DISPLAY}</span>
              </a>

              <AnimatePresence>
                {showPhoneFallback && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="dialog"
                    aria-label="Phone number copy dialog"
                    className="absolute bottom-full left-0 z-30 mb-3 w-72 rounded-2xl border border-white/15 bg-[#18181b]/95 p-4 shadow-2xl backdrop-blur-xl sm:left-auto sm:right-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                        Phone Number
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowPhoneFallback(false)}
                        aria-label="Close phone number popup"
                        className="text-zinc-400 transition-colors hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2">
                      <span className="select-all font-mono text-sm font-medium text-white">
                        {PHONE_DISPLAY}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-white transition hover:border-[#e07a38]/60 hover:bg-[#e07a38] hover:text-black"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>No dialer keypad detected</span>
                      <a
                        href={PHONE_TEL}
                        className="font-mono text-[#e07a38] underline-offset-4 hover:underline"
                      >
                        Dial anyway
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="https://github.com/sushantkumarsrivastava"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs text-zinc-100 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-zinc-200" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/sushant-kumar-srivastava-1a28b337a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs text-zinc-100 transition hover:border-sky-400/60 hover:bg-sky-400/15 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-sky-400" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <p>© {new Date().getFullYear()} Sushant Kumar Srivastava.</p>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-[#e07a38]" />
              Ghaziabad, India
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sushantofficial2022@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              sushantofficial2022@gmail.com
            </a>
            <a
              href="#sequence"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-200"
            >
              <span>Back to Top</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
