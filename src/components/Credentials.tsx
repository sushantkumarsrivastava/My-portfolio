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
            className={
              card.featured
                ? "flex min-h-[10.8rem] flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center backdrop-blur-xl sm:min-h-[12rem] sm:p-8"
                : "flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
            }
          >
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
                    ? "text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                    : "mt-3 text-xl font-medium text-white sm:text-2xl"
                }
              >
                {card.title}
              </h2>
            </div>
            {card.featured ? (
              <div className="mt-auto flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="/Sushant_Kumar_Srivastava_Resume.pdf"
                    download="Sushant_Kumar_Srivastava_Resume.pdf"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-[#e07a38]/60 hover:bg-[#e07a38]/10"
                  >
                    <Download className="h-4 w-4" />
                    PDF
                  </a>
                  <a
                    href="/Sushant_Kumar_Srivastava_Resume.docx"
                    download="Sushant_Kumar_Srivastava_Resume.docx"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-colors hover:border-[#e07a38]/60 hover:bg-[#e07a38]/10"
                  >
                    <Download className="h-4 w-4" />
                    Word File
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
