"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { resolveAssetUrl } from "@/lib/assets";
const boyHiBody = resolveAssetUrl("images/boyHiBody.png");
const boyYay = resolveAssetUrl("images/boyYay.png");
const boyShrugging = resolveAssetUrl("images/boyShrugging.png");
import { playClickSound } from "@/lib/audio";

const SKILL_GROUPS = [
  {
    domain: "AI, ML & Quantum ML",
    skills: ["Python", "PyTorch", "PennyLane", "XGBoost", "LightGBM", "scikit-learn", "BioBERT v1.1", "ResNet18 + SRM", "Grad-CAM", "SHAP"],
    links: [
      { label: "VoltQuant", href: "/work/voltquant" },
      { label: "AIbiomed", href: "/work/aibiomed-ckd" },
      { label: "Image Forensics", href: "/work/image-forensics" },
    ],
    note: "Hybrid VQC residual models, clinical BioBERT fusion, and compression-aware CV.",
  },
  {
    domain: "Research Infrastructure & Agent Systems",
    skills: ["MCP Python SDK", "READ_ONLY / SAFE_WRITE Tiers", "MLflow Parent/Child", "FastAPI", "Pydantic", "SHA-256 Lineage", "pytest (96/96 CI)", "GitHub Actions"],
    links: [{ label: "Autonomous ML Lab", href: "/work/autonomous-ml-lab" }],
    note: "Bounded NL-to-experiment orchestration preventing metric hallucination and split skew.",
  },
  {
    domain: "Embedded Systems, Telemetry & FPGA",
    skills: ["STM32", "ESP32", "DAQ & Sensor Integration", "Tang Nano 20K FPGA", "Verilog", "AES-128-CMAC", "SPI / I²C", "HIL Bench Testing"],
    links: [
      { label: "Team Fateh EV", href: "/work/formula-student-ev" },
      { label: "VoltQuant Hardware", href: "/work/voltquant" },
    ],
    note: "Formula Student EV telemetry integration plus 0.44 µs Tang Nano 20K CMAC prototype.",
  },
  {
    domain: "Quantitative Research & Optimization",
    skills: ["yfinance", "FastF1", "Grid Search", "Genetic Algorithms", "Particle Swarm Optimization", "Monte Carlo Simulation", "Q-Learning", "Nash / Stackelberg", "SLSQP"],
    links: [
      { label: "EvoQuant", href: "/work/evoquant" },
      { label: "F1 Strategy Toolkit", href: "/work/trust-strategy-motorsports" },
    ],
    note: "Out-of-sample overfitting audits, discrete stagnation studies, and pit-window rollouts.",
  },
  {
    domain: "Programming & Web Platforms",
    skills: ["Python", "C++", "SQL", "TypeScript", "JavaScript", "Next.js", "React", "TailwindCSS", "Three.js / Cannon.js"],
    links: [
      { label: "teamfateh.com", href: "/work/team-fateh-portal" },
      { label: "3D Keyboard Car", href: "/work/portfolio-3d-sandbox" },
    ],
    note: "Production Next.js motorsport portal and lazy-loaded interactive WebGL sandbox.",
  },
];

const CURIOSITY_CARDS = [
  {
    id: "origin",
    label: "Dual foundations",
    sticker: boyHiBody,
    headline: "Connecting hardware systems with statistical ML.",
    body: "Studying B.E. Computer Engineering at TIET alongside IIT Guwahati's B.Sc. in Data Science & AI gives me two vocabularies: MCU pinouts, timing margins, and SPI frames on one side; data splits, priors, and validation methodology on the other.",
  },
  {
    id: "honesty",
    label: "Keeping losses visible",
    sticker: boyShrugging,
    headline: "When baselines win, report them cleanly.",
    body: "On VoltQuant m05, Classical Ridge beat our hybrid quantum network. On EvoQuant, GA and PSO both posted negative validation Sharpe. On AIbiomed, SMOTE explained an inflated 0.9982 AUC. Leaving losses visible keeps engineering honest.",
  },
  {
    id: "leadership",
    label: "Systems leadership",
    sticker: boyYay,
    headline: "Running 40–50 engineers is systems debugging too.",
    body: "As Team Manager at Team Fateh, managing six technical divisions, ₹45L budgets, sponsors, and scrutineering bottlenecks uses the exact same discipline as decoupling inference loops from deterministic guardrails.",
  },
];

export default function AboutPage() {
  const [activeNote, setActiveNote] = useState(0);
  const current = CURIOSITY_CARDS[activeNote];

  return (
    <div className="w-full bg-[#f6f3ec] text-[#18181b]">
      <section className="border-b border-black/10">
        <div className="site-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="font-mono-tabular text-xs sm:text-sm text-[#c2410c]">
              Thapar Institute &apos;27 · Patiala · Open to Jan–Jun 2027 Internships
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#18181b] leading-tight">
              {PROFILE.name}
            </h1>
            <p className="text-base sm:text-lg text-[#3f3f46] max-w-2xl leading-relaxed">
              I&apos;m a final-year <strong className="text-[#18181b]">{PROFILE.educationConfirmed.degree}</strong> student at{" "}
              <strong className="text-[#18181b]">{PROFILE.educationConfirmed.institution}</strong> ({PROFILE.educationConfirmed.cgpa} CGPA, graduating {PROFILE.educationConfirmed.graduation}) concurrently completing an online{" "}
              <strong className="text-[#18181b]">{PROFILE.secondaryEducation.degree}</strong> at{" "}
              <strong className="text-[#18181b]">{PROFILE.secondaryEducation.institution}</strong>. My work sits at the overlap of applied ML, hybrid quantum computing, reproducible research infrastructure, quantitative optimization, and Formula Student EV systems leadership.
            </p>
            <p className="text-sm text-[#52525b] max-w-2xl leading-relaxed">
              Moving between debugging embedded sensors on electric racecars, writing bounded MCP experiment harnesses, and auditing ML datasets for target leakage taught me that organizational coordination and reliable software depend on the same thing: clear boundaries at every interface.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/resume" className="pub-btn pub-btn-primary text-sm">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </Link>
              <Link href="/work" className="pub-btn text-sm">
                <span>Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <div className="lg:col-span-5 space-y-4 border-l-2 border-[#c2410c] pl-5">
            <div className="flex flex-wrap gap-5 border-b border-black/10 pb-2" role="tablist" aria-label="About story perspectives">
              {CURIOSITY_CARDS.map((card, i) => {
                const isSel = activeNote === i;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    onClick={() => {
                      playClickSound();
                      setActiveNote(i);
                    }}
                    className={`relative text-xs pb-1.5 cursor-pointer transition-colors ${
                      isSel ? "text-[#18181b] font-semibold" : "text-[#71717a] hover:text-[#18181b]"
                    }`}
                  >
                    <span>{card.label}</span>
                    {isSel && (
                      <motion.span
                        layoutId="about-tab-underline"
                        className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#c2410c]"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-4"
              >
                <motion.img
                  src={current.sticker}
                  alt="Mannat mascot sticker"
                  initial={{ scale: 0.9, rotate: -4 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 340, damping: 22 }}
                  className="w-16 h-16 object-contain shrink-0"
                />
                <div className="space-y-1">
                  <h2 className="font-editorial italic text-xl font-bold text-[#18181b] leading-snug">
                    {current.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#3f3f46] leading-relaxed">{current.body}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-[#ede8dd] border-b border-black/10">
        <div className="site-container py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2 border-l-2 border-[#0f766e] pl-5">
            <div className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#0f766e]">
              Primary Degree · {PROFILE.educationConfirmed.period}
            </div>
            <h2 id="edu-heading" className="font-display font-bold text-xl sm:text-2xl text-[#18181b]">
              {PROFILE.educationConfirmed.institution}
            </h2>
            <p className="text-base font-medium text-[#18181b]">
              {PROFILE.educationConfirmed.degree} · CGPA {PROFILE.educationConfirmed.cgpa}
            </p>
            <p className="text-sm text-[#52525b]">Expected graduation: {PROFILE.educationConfirmed.graduation}</p>
          </div>

          <div className="space-y-2 border-l-2 border-[#1d4ed8] pl-5">
            <div className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#1d4ed8]">
              Online Degree · {PROFILE.secondaryEducation.period}
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#18181b]">
              {PROFILE.secondaryEducation.institution}
            </h2>
            <p className="text-base font-medium text-[#18181b]">{PROFILE.secondaryEducation.degree}</p>
            <p className="text-sm text-[#52525b]">Concurrent undergraduate data science track</p>
          </div>

          <div className="space-y-2 border-l-2 border-[#c2410c] pl-5">
            <div className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c]">
              Formula Student · Oct 2023 – Present
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#18181b]">
              Team Fateh Electric
            </h2>
            <p className="text-base text-[#3f3f46]">{PROFILE.fatehRole} · 40–50 engineers · ₹45L budget</p>
            <Link href="/leadership" className="inline-flex items-center gap-1 font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline pt-1">
              <span>Leadership &amp; SUPRA / FB record</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="border-b border-black/10">
        <div className="site-container py-12 space-y-6">
          <div className="space-y-1">
            <h2 id="skills-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]">
              Skills Organized by Domain &amp; Linked to Proof
            </h2>
            <p className="text-sm text-[#52525b]">
              Every tool below appears in an inspected repository or Formula Student build in this portfolio.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SKILL_GROUPS.map((g) => (
              <div key={g.domain} className="space-y-3 border-t border-black/15 pt-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#18181b]">{g.domain}</h3>
                  <div className="flex flex-wrap gap-1.5 font-mono-tabular text-xs text-[#18181b]">
                    {g.skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-[#ede8dd]">
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#52525b]">{g.note}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {g.links.map((l) => (
                    <Link key={l.href + l.label} href={l.href} className="font-mono-tabular text-xs font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1">
                      <span>{l.label}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Contact links">
        <div className="site-container py-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#18181b]">Availability &amp; Contact</h2>
            <p className="text-sm text-[#52525b]">Graduating June 2027 · Open to January–June 2027 internships &amp; full-time AI/ML, systems, or technical product roles.</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="pub-btn py-2 px-3.5 text-xs sm:text-sm font-mono-tabular">
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="pub-btn py-2 px-3.5 text-xs sm:text-sm font-mono-tabular">
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="pub-btn pub-btn-primary py-2 px-3.5 text-xs sm:text-sm font-mono-tabular">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
