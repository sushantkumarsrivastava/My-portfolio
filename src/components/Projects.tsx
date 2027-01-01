"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Github,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { CppVisual, TrustGapVisual } from "./CardVisuals";

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "Projects" | "Certifications";
  period: string;
  image: string;
  description: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  projectUrl?: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "trust-gap",
    index: "01",
    title: "The Trust Gap",
    subtitle: "Verified Used-Car History & Inspection Platform for India",
    category: "Projects",
    period: "Oct – Nov 2026",
    image: "/images/project-kinetix.jpg",
    description:
      "Led a 5-student team to build a unified vehicle verification platform that joins RTO, insurance, and garage records into one profile, detects odometer rollback, and pairs a mechanic's inspection with a condition score and 12/24-month repair-cost forecast.",
    highlights: [
      "Led a team of 5 students across backend API design, data aggregation, and frontend workflows",
      "Unified RTO, insurance, and garage service histories to flag odometer rollback anomalies",
      "Integrated mechanic inspection scoring with 12-month and 24-month repair-cost forecasting",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "JavaScript"],
    metrics: [
      { label: "Role", value: "Team Lead (5)" },
      { label: "Backend", value: "Python" },
      { label: "Forecast", value: "12 / 24 Mo" },
    ],
    accentColor: "rgba(56, 189, 248, 0.22)",
    projectUrl: "https://github.com/sushantkumarsrivastava/The-Trust-Gap",
  },
  {
    id: "hanu-ai",
    index: "02",
    title: "Hanu AI",
    subtitle: "AI Coding Practice Assistant · On-Campus Hackathon",
    category: "Projects",
    period: "Sep 2025",
    image: "/images/project-aether.jpg",
    description:
      "Led a 2-member team during an On-Campus Hackathon to design and build an AI-powered application that helps students practice programming interactively and build problem-solving confidence.",
    highlights: [
      "Led a 2-member hackathon team from concept ideation to working interactive prototype",
      "Built an AI-assisted workflow tailored to helping students practice coding exercises",
      "Combined web fundamentals and API integration under rapid hackathon timelines",
    ],
    stack: ["Artificial Intelligence", "AIML", "HTML", "JavaScript", "Web Dev"],
    metrics: [
      { label: "Role", value: "Team Lead (2)" },
      { label: "Event", value: "Hackathon" },
      { label: "Focus", value: "AI EdTech" },
    ],
    accentColor: "rgba(224, 122, 56, 0.22)",
  },
  {
    id: "gcp-study-jam",
    index: "03",
    title: "Google Cloud Study Jam",
    subtitle: "Cloud Conqueror Certificate · GDG On Campus, SRMIST",
    category: "Certifications",
    period: "Oct 2025",
    image: "/images/project-gcp.jpg",
    description:
      "Awarded the 'Cloud Conqueror' certificate by Google Developer Group On Campus, SRMIST (Virtual) for completing all Google Cloud Study Jam hands-on labs and building practical cloud computing foundations.",
    highlights: [
      "Completed every guided lab exercise across the Google Cloud Study Jam curriculum",
      "Gained hands-on experience with Google Cloud Platform (GCP) concepts and cloud tooling",
      "Recognized with the Cloud Conqueror certification by GDG On Campus, SRMIST",
    ],
    stack: ["Google Cloud (GCP)", "Cloud Computing", "GDG SRMIST"],
    metrics: [
      { label: "Award", value: "Cloud Conqueror" },
      { label: "Org", value: "GDG SRMIST" },
      { label: "Mode", value: "Hands-On Labs" },
    ],
    accentColor: "rgba(56, 189, 248, 0.2)",
  },
  {
    id: "cpp-scaler",
    index: "04",
    title: "C++ Programming",
    subtitle: "Learn the Essentials · Scaler Topics",
    category: "Certifications",
    period: "May 2026",
    image: "/images/project-vespera.jpg",
    description:
      "Completed 'C++ Course: Learn the Essentials' from Scaler Topics, comprising 91 video tutorials, 14 modules, and 14 hands-on challenges covering core syntax, pointers, and object-oriented programming.",
    highlights: [
      "Completed 91 video tutorials across 14 structured modules and 14 coding challenges",
      "Built strong foundations in syntax, data types, control statements, functions, and arrays",
      "Practised pointers and object-oriented programming (OOP) through hands-on exercises",
    ],
    stack: ["C++", "Pointers", "OOP", "Problem Solving"],
    metrics: [
      { label: "Tutorials", value: "91 Videos" },
      { label: "Modules", value: "14 Modules" },
      { label: "Challenges", value: "14 Solved" },
    ],
    accentColor: "rgba(224, 122, 56, 0.2)",
  },
];

const CATEGORIES = ["All", "Projects", "Certifications"] as const;

const CERTIFICATE_PREVIEWS: Partial<
  Record<PortfolioItem["id"], { image: string; pdf: string; title: string }>
> = {
  "gcp-study-jam": {
    image: "/cloud-conqueror.jpg",
    pdf: "/cloud-conqueror.pdf",
    title: "Cloud Conqueror",
  },
  "cpp-scaler": {
    image: "/scaler-cpp-certificate.jpg",
    pdf: "/scaler-cpp-certificate.pdf",
    title: "Scaler C++",
  },
};

const EDUCATION = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "SRM IST Delhi NCR Campus",
    period: "2025 – 2029",
    detail: "Undergraduate CSE",
  },
  {
    degree: "Diploma, Web Development And Software Engineering",
    institution: "CLFM Academy",
    period: "2024 – 2025",
    detail: "CGPA: 4.00 / 5",
  },
  {
    degree: "Senior Secondary (XII), CISCE — Science",
    institution: "Regency Public School, Sitapur 261001",
    period: "2024",
    detail: "71.60%",
  },
  {
    degree: "Secondary (X), ICSE",
    institution: "Regency Public School, Sitapur 261001",
    period: "2022",
    detail: "82.84%",
  },
];

const HIGHER_EDUCATION = EDUCATION.slice(0, 2);
const SECONDARY_EDUCATION = EDUCATION.slice(2);

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    skills: ["Python", "C", "C++", "JavaScript", "HTML", "CSS"],
  },
  {
    label: "Frameworks",
    skills: ["FastAPI", "SQLAlchemy"],
  },
  {
    label: "Databases",
    skills: ["SQLite", "MySQL"],
  },
  {
    label: "Web",
    skills: ["Web Development", "Responsive Design", "APIs"],
  },
  {
    label: "Tools",
    skills: [
      "Git",
      "VS Code",
      "Visual Studio",
      "GitHub Copilot",
      "MS Excel",
      "MS PowerPoint",
    ],
  },
  {
    label: "Cloud & AI/ML",
    skills: ["Google Cloud Platform", "AI/ML"],
  },
];

function renderItemMedia(
  item: PortfolioItem,
  className: string,
  eager = false
) {
  if (item.id === "trust-gap") {
    return <TrustGapVisual className={className} />;
  }
  if (item.id === "cpp-scaler") {
    return <CppVisual className={className} />;
  }
  return (
    <img
      src={item.image}
      alt={`${item.title} visual`}
      loading={eager ? "eager" : "lazy"}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

function PortfolioCard({
  item,
  index,
  onSelect,
}: {
  item: PortfolioItem;
  index: number;
  onSelect: (item: PortfolioItem) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-xl transition-colors duration-500 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#e07a38]/60 sm:p-5"
    >
      {/* Dynamic cursor-tracking ambient hover glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, ${item.accentColor}, transparent 45%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        {/* Visual Preview Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#0b0b0c]">
          {renderItemMedia(
            item,
            "transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-transparent to-transparent" />

          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300 backdrop-blur-md">
              {item.category}
            </span>
          </div>

          <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-zinc-200 backdrop-blur-md transition-all duration-300 group-hover:border-[#e07a38]/60 group-hover:bg-[#e07a38] group-hover:text-black">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Content */}
        <div className="mt-5 flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-zinc-100 sm:text-2xl">
                {item.title}
              </h3>
              <span className="shrink-0 font-mono text-xs text-zinc-500">
                {item.period}
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-zinc-400">
              {item.subtitle}
            </p>

            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-400/90">
              {item.description}
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] pt-4">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [experienceMousePos, setExperienceMousePos] = useState({ x: 0, y: 0 });
  const [experienceHovered, setExperienceHovered] = useState(false);

  useEffect(() => {
    if (!selectedItem && !experienceOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
        setExperienceOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, experienceOpen]);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((s) => s.category === activeCategory);
  const certificatePreview = selectedItem
    ? CERTIFICATE_PREVIEWS[selectedItem.id]
    : undefined;

  return (
    <section
      id="work"
      className="relative bg-[#121212] px-6 pt-24 pb-8 sm:px-10 sm:pt-32 sm:pb-8 md:px-16 lg:px-24"
    >
      {/* Ambient top divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[#e07a38]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>03 / Projects &amp; Certifications</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Hands-on builds,
              <span className="block text-zinc-400">
                backed by strong fundamentals.
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-300 ${
                    active
                      ? "border-[#e07a38]/60 bg-[#e07a38]/15 text-white shadow-[0_0_20px_rgba(224,122,56,0.2)]"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Glassmorphism Work & Credentials Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {filteredItems.map((item, idx) => (
            <PortfolioCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={setSelectedItem}
            />
          ))}
        </motion.div>

        {/* Resume Background: Education, Skills & Extracurriculars */}
        <div id="background" className="mt-24 space-y-6">
          {/* Education Card */}
          <div
            id="education-card"
            className="scroll-mt-28 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-5 backdrop-blur-xl sm:px-7 sm:py-6"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>

            <div className="mt-4 grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1fr_1px_1fr] md:gap-7">
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                {SECONDARY_EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between border-b border-white/[0.06] pb-3 last:border-none last:pb-0 sm:last:border-b md:border-b md:last:border-b"
                  >
                    <h3 className="text-sm font-medium leading-snug text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {edu.institution}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3 font-mono text-xs">
                      <span className="text-zinc-400">{edu.period}</span>
                      <span className="text-[#e07a38]">{edu.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative hidden md:block" aria-hidden="true">
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#e07a38]" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                {HIGHER_EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between border-b border-white/[0.06] pb-3 last:border-none last:pb-0 sm:last:border-b md:border-b md:last:border-b"
                  >
                    <h3 className="text-sm font-medium leading-snug text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {edu.institution}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3 font-mono text-xs">
                      <span className="text-zinc-400">{edu.period}</span>
                      <span className="text-[#e07a38]">{edu.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Experience Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]">
                <Briefcase className="h-4 w-4" />
                <span>Experience</span>
              </div>

              <motion.article
                role="button"
                tabIndex={0}
                onClick={() => setExperienceOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setExperienceOpen(true);
                  }
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setExperienceMousePos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                  });
                }}
                onMouseEnter={() => setExperienceHovered(true)}
                onMouseLeave={() => setExperienceHovered(false)}
                className="group relative mt-5 cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition-colors duration-500 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-[#e07a38]/60 sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-500"
                  style={{
                    opacity: experienceHovered ? 1 : 0,
                    background: `radial-gradient(420px circle at ${experienceMousePos.x}px ${experienceMousePos.y}px, rgba(224, 122, 56, 0.22), transparent 45%)`,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <h3 className="text-lg font-medium text-white">
                      AI Web Development Intern
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="shrink-0 font-mono text-xs text-zinc-400">
                        Dec. 2026 - Jan. 2027
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/30 text-zinc-200 transition-all duration-300 group-hover:border-[#e07a38]/60 group-hover:bg-[#e07a38] group-hover:text-black">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-sm italic text-zinc-400">
                    InAmigos Foundation (IAF), 2-week virtual internship
                  </p>
                </div>
              </motion.article>
            </div>

            {/* Technical Skills Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
                <Sparkles className="h-4 w-4" />
                <span>Technical Skills</span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                Languages, frameworks, databases, web technologies, tools, and
                cloud &amp; AI skills.
              </p>
              <div className="mt-6 space-y-5">
                {SKILL_CATEGORIES.map((category) => (
                  <div key={category.label}>
                    <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300/80">
                      {category.label}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leadership & Workshops Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#e07a38]">
                <Users className="h-4 w-4" />
                <span>Extra Curricular Leadership</span>
              </div>
              <h3 className="mt-3 text-xl font-medium text-white">
                Cultural Committee Member
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Led Management and Decoration across flagship university events
                including Dandiya Night, Fresher&apos;s Parties, and Independence
                Day celebrations.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
                <Award className="h-4 w-4" />
                <span>Workshops &amp; Summits</span>
              </div>
              <h3 className="mt-3 text-xl font-medium text-white">
                Bharat Bodhan AI Summit &amp; Govt. of India Workshops
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Participated in multiple workshops organized by the Government
                of India, including the Bharat Bodhan AI Summit, earning badges
                and recognition for active participation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Internship Detail Modal */}
      <AnimatePresence>
        {experienceOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExperienceOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#161618]/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setExperienceOpen(false)}
                aria-label="Close internship details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#e07a38]">
                Experience / Dec. 2026 - Jan. 2027
              </div>
              <h3
                id="experience-modal-title"
                className="mt-3 pr-12 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                AI Web Development Intern
              </h3>
              <p className="mt-1 text-sm italic text-zinc-400">
                InAmigos Foundation (IAF), 2-week virtual internship
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-zinc-300">
                {[
                  "Building responsive web pages using HTML, CSS and JavaScript",
                  "Using AI tools to support coding and debugging",
                  "Testing layouts across mobile and desktop, and managing code with Git and GitHub",
                ].map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e07a38]" />
                    {responsibility}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Study / Credential Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#161618]/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#e07a38]">
                <span>Item {selectedItem.index}</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-400">
                  {selectedItem.category} · {selectedItem.period}
                </span>
              </div>

              <h3
                id="case-study-modal-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {selectedItem.subtitle}
              </p>

              {selectedItem.projectUrl && (
                <div className="mt-4 flex justify-end">
                  <a
                    href={selectedItem.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#e07a38]/60 hover:bg-[#e07a38]/10"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}

              <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                {renderItemMedia(selectedItem, "aspect-[16/9]", true)}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedItem.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-base font-semibold text-white sm:text-lg">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {certificatePreview && (
                <a
                  href={certificatePreview.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${certificatePreview.title} certificate PDF in a new tab`}
                  className="mt-6 block overflow-hidden rounded-xl border border-white/10 transition hover:border-[#e07a38]/50"
                >
                  <Image
                    src={certificatePreview.image}
                    alt={`${certificatePreview.title} certificate awarded to Sushant Kumar Srivastava`}
                    width={1280}
                    height={900}
                    className="h-auto w-full"
                  />
                </a>
              )}

              <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selectedItem.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedItem.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e07a38]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedItem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
