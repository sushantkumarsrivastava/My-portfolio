import React from "react";
import { ArrowUpRight } from "lucide-react";

const cards = [
  {
    label: "Credentials",
    title: "Credly Badges",
    href: "https://www.credly.com/users/sushant-kumar-srivastava/badges/credly",
    external: true,
    action: "View badges",
  },
  {
    title: "My Resume",
    href: "/Sushant_Kumar_Srivastava_Resume.docx",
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
                ? "flex min-h-72 flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center backdrop-blur-xl sm:min-h-80 sm:p-8"
                : "flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
            }
          >
            <div className={card.featured ? "w-full" : ""}>
              {"label" in card && (
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]">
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
            <a
              href={card.href}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noopener noreferrer" : undefined}
              className={
                card.featured
                  ? "mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-[#e07a38]/40 bg-[#e07a38]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#e07a38] hover:bg-[#e07a38] hover:text-black"
                  : "inline-flex w-fit items-center gap-2 rounded-full border border-[#e07a38]/40 bg-[#e07a38]/10 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#e07a38] hover:bg-[#e07a38] hover:text-black"
              }
            >
              {card.action}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
