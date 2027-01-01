import React from "react";
import { ArrowUpRight, Download } from "lucide-react";

const cards = [
  {
    label: "Credentials",
    title: "Credly Badges",
    href: "https://www.credly.com/users/sushant-kumar-srivastava/badges/credly",
    external: true,
    action: "View badges",
  },
  {
    label: "Resume",
    title: "My Resume",
    href: "/Sushant_Kumar_Srivastava_Resume.pdf",
    external: true,
    action: "View resume",
    featured: true,
  },
];

export default function Credentials() {
  return (
    <section
      aria-label="Credentials and resume"
      className="bg-[#121212] px-6 pb-8 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:gap-8">
        {cards.map((card) => (
          <article
            key={card.title}
            id={card.featured ? "resume-card" : undefined}
            className={
              card.featured
                ? "relative flex min-h-[13.5rem] scroll-mt-28 flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#e07a38]/20 bg-gradient-to-br from-[#e07a38]/10 via-white/[0.03] to-white/[0.01] p-5 text-center shadow-[0_16px_50px_rgba(224,122,56,0.08)] backdrop-blur-xl sm:min-h-[15rem] sm:p-7"
                : "flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
            }
          >
            {card.featured && (
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e07a38]/70 to-transparent" />
            )}
            <div className={card.featured ? "relative w-full" : ""}>
              {"label" in card && (
                <div
                  className={
                    card.featured
                      ? "absolute left-0 top-0 font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]"
                      : "font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]"
                  }
                >
                  {card.label}
                </div>
              )}
              <h2
                className={
                  card.featured
                    ? "mt-7 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                    : "mt-3 text-xl font-medium text-white sm:text-2xl"
                }
              >
                {card.title}
              </h2>
            </div>
            {card.featured ? (
              <div className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-4">
                <div className="flex w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                  <a
                    href="/Sushant_Kumar_Srivastava_Resume-download.pdf"
                    download="Sushant_Kumar_Srivastava_Resume.pdf"
                    className="inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-all hover:border-[#e07a38]/60 hover:bg-[#e07a38]/10 sm:px-4 sm:text-xs"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                  <a
                    href="/Sushant_Kumar_Srivastava_Resume.docx"
                    download="Sushant_Kumar_Srivastava_Resume.docx"
                    className="inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-all hover:border-[#e07a38]/60 hover:bg-[#e07a38]/10 sm:px-4 sm:text-xs"
                  >
                    <Download className="h-4 w-4" />
                    Download Word File
                  </a>
                </div>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e07a38]/40 bg-[#e07a38]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#e07a38] hover:bg-[#e07a38] hover:text-black"
                >
                  {card.action}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e07a38]/40 bg-[#e07a38]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#e07a38] hover:bg-[#e07a38] hover:text-black"
              >
                {card.action}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
