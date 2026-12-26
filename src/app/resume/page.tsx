"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { resolveAssetUrl } from "@/lib/assets";
const boyHiBody = resolveAssetUrl("images/boyHiBody.png");
const boyShrugging = resolveAssetUrl("images/boyShrugging.png");
const boyYay = resolveAssetUrl("images/boyYay.png");
import { playClickSound } from "@/lib/audio";

type LensId = "all" | "embedded" | "ml" | "infra" | "leadership";

interface ResumeLens {
  id: LensId;
  label: string;
  accent: string;
  mascot: string;
  note: string;
}

const LENSES: ResumeLens[] = [
  {
    id: "all",
    label: "Everything",
    accent: "#18181b",
    mascot: boyHiBody,
    note: "Full single-page engineering snapshot across hardware telemetry, ML pipelines & team leadership.",
  },
  {
    id: "embedded",
    label: "Embedded & EV",
    accent: "#c2410c",
    mascot: boyYay,
    note: "Highlighting STM32, ESP32, DAQ telemetry, FPGA AES-128 alerts, and Formula Student EV builds.",
  },
  {
    id: "ml",
    label: "AI / ML & Vision",
    accent: "#0f766e",
    mascot: boyYay,
    note: "Highlighting PyTorch, PennyLane, ResNet18 + SRM residuals, XGBoost, Monte Carlo, and RL.",
  },
  {
    id: "infra",
    label: "Systems & CI",
    accent: "#1d4ed8",
    mascot: boyHiBody,
    note: "Highlighting 8-tool MCP permissions, SHA-256 lineage, MLflow, FastAPI, and 96 passing CI tests.",
  },
  {
    id: "leadership",
    label: "Leadership & Product",
    accent: "#92400e",
    mascot: boyShrugging,
    note: "Highlighting Team Manager scope (40–50 engineers, INR 45L budget) & Industry 4.0 case.",
  },
];

interface ResumeProject {
  id: string;
  title: string;
  stack: string;
  repoLabel: string;
  repoUrl?: string;
  caseStudyHref: string;
  period: string;
  accent: string;
  lenses: LensId[];
  stats: string[];
  bullets: string[];
  skillsUsed: string[];
}

const RESUME_PROJECTS: ResumeProject[] = [
  {
    id: "voltquant",
    title: "VoltQuant – Hybrid Quantum-ML Battery Safety System",
    stack: "PyTorch, PennyLane, FPGA",
    repoLabel: "github.com/Gunika19/voltquant.capstone",
    repoUrl: "https://github.com/Gunika19/voltquant.capstone",
    caseStudyHref: "/work/voltquant",
    period: "Project Lead · Team Capstone",
    accent: "#f59e0b",
    lenses: ["embedded", "ml"],
    stats: ["96.30% Bal Acc", "95.50% Macro F1", "20-cycle lead", "0% false trip", "FPGA AES-128"],
    bullets: [
      "Project lead, integration & hybrid quantum-classical model development alongside teammates Gunika Sohal (pipeline/architecture), Drishti Mittal (eval/HW integration), and Jeeya Ahuja & Mehak Chohan (FPGA RTL).",
      "Built the hybrid quantum-classical pipeline for EV battery prognostics: 96.30% balanced accuracy / 95.50% macro F1 vs LSTM 81.20% (NASA 23-cell track), 86.78 cyc RMSE vs 88.25 cyc Ridge (MIT LFP 124-cell), plus completed 0.44 µs Tang Nano 20K FPGA AES-128-CMAC benchtop prototype.",
    ],
    skillsUsed: ["Python", "PyTorch", "PennyLane", "FPGA (AES-128 encryption)", "real-time telemetry"],
  },
  {
    id: "image-forensics",
    title: "Compression-Aware Image Forensics (RGB-N Network)",
    stack: "Python, PyTorch, ResNet18, Grad-CAM",
    repoLabel: "github.com/mannatgoyal/image-forensics",
    repoUrl: "https://github.com/mannatgoyal/image-forensics",
    caseStudyHref: "/work/image-forensics",
    period: "Research & CV",
    accent: "#0f766e",
    lenses: ["ml"],
    stats: ["89.2% Acc", "0.89 AUC (CASIA 2.0)", "0% source overlap", "0.88 AUC @ JPEG 10"],
    bullets: [
      "Built a dual-stream tamper-detection classifier fusing RGB with frozen SRM high-pass noise residuals (6-channel ResNet18 input); 89.2% accuracy, 0.89 AUC on a 600-image CASIA 2.0 subset.",
      "Prevented train/validation leakage with source-ID group splits (0% overlap); added random JPEG (Q=20–50) augmentation and benchmarked JPEG 10–90, where the robust model held 0.88 AUC at JPEG 10 (baseline 0.86). Added Grad-CAM heatmaps.",
    ],
    skillsUsed: ["Python", "PyTorch", "CNNs (ResNet18)", "Grad-CAM", "NumPy", "pandas"],
  },
  {
    id: "autonomous-ml-lab",
    title: "Autonomous ML Research Lab",
    stack: "Python, PyTorch, MCP, MLflow, FastAPI, GitHub Actions",
    repoLabel: "github.com/mannatgoyal/auto_research_lab",
    repoUrl: "https://github.com/mannatgoyal/auto_research_lab",
    caseStudyHref: "/work/autonomous-ml-lab",
    period: "2026",
    accent: "#1d4ed8",
    lenses: ["ml", "infra"],
    stats: ["8 MCP tools", "3 permission tiers", "SHA-256 lineage", "96/96 CI tests"],
    bullets: [
      "Built a modular platform that turns natural-language questions into bounded, reproducible ML experiments, with an 8-tool MCP layer, typed schemas and READ_ONLY / SAFE_WRITE / HIGH_RISK permission boundaries.",
      "Added audit logging, defences against arbitrary code execution and path traversal, tool-call/iteration/timeout budgets, and SHA-256 dataset/config lineage; 96 automated tests pass in GitHub Actions CI.",
    ],
    skillsUsed: ["Python", "PyTorch", "Git", "GitHub Actions CI/CD", "automated testing", "FastAPI", "MLflow", "reproducible experiment pipelines"],
  },
  {
    id: "f1-strategy",
    title: "F1 Strategy Engineer Toolkit",
    stack: "Python, Simulation, Reinforcement Learning",
    repoLabel: "github.com/mannatgoyal/trust-strategy-motorsports",
    repoUrl: "https://github.com/mannatgoyal/trust-strategy-motorsports",
    caseStudyHref: "/work/trust-strategy-motorsports",
    period: "Completed",
    accent: "#c2410c",
    lenses: ["ml"],
    stats: ["Within 1 pit lap", "Monza 2023", "Silverstone 2024", "Bahrain 2024"],
    bullets: [
      "Built a modular race-strategy framework combining FastF1 telemetry, tyre/fuel/traffic models, Monte Carlo rollouts (10k trials in 7.18s), game theory, and Q-learning; recommendations landed within one lap across Monza 2023, Silverstone 2024 and Bahrain 2024.",
    ],
    skillsUsed: ["Python", "Monte Carlo simulation", "Q-learning", "scikit-learn", "XGBoost"],
  },
  {
    id: "evoquant",
    title: "EvoQuant – Quantitative Optimization Overfitting Audit",
    stack: "Python 3.13, yfinance, Grid Search, GA, PSO",
    repoLabel: "github.com/mannatgoyal/EvoQuant",
    repoUrl: "https://github.com/mannatgoyal/EvoQuant",
    caseStudyHref: "/work/evoquant",
    period: "2026",
    accent: "#7c3aed",
    lenses: ["ml", "infra"],
    stats: ["8,498 configs", "99.09% GA cache", "Negative OOS Sharpe", "6 pytest suites"],
    bullets: [
      "Built deterministic backtester integrating SPY historical OHLCV data (2015–2022) via yfinance across strict train/val/test splits to compare Grid Search, GA, and PSO under equal evaluation budgets.",
      "Demonstrated empirical strategy overfitting (-0.2862 Grid / -0.2152 GA / -0.2520 PSO Validation Sharpe) and diagnosed continuous PSO coordinate-rounding stagnation across 5 seeds.",
    ],
    skillsUsed: ["Python", "Grid Search", "Genetic Algorithms", "Particle Swarm Optimisation", "reproducible experiment pipelines"],
  },
];

interface SkillGroup {
  group: string;
  lenses: LensId[];
  color: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    group: "Programming",
    lenses: ["all", "embedded", "ml", "infra"],
    color: "#18181b",
    items: ["Python", "C++", "SQL", "TypeScript", "JavaScript"],
  },
  {
    group: "Embedded Systems & Electronics",
    lenses: ["embedded", "leadership"],
    color: "#c2410c",
    items: ["STM32", "ESP32", "sensor integration", "data acquisition (DAQ)", "real-time telemetry", "FPGA (AES-128 encryption)"],
  },
  {
    group: "Machine Learning & Vision",
    lenses: ["ml"],
    color: "#0f766e",
    items: ["PyTorch", "CNNs (ResNet18)", "Grad-CAM", "scikit-learn", "XGBoost", "NumPy", "pandas", "PennyLane"],
  },
  {
    group: "Software Engineering & Infrastructure",
    lenses: ["infra"],
    color: "#1d4ed8",
    items: ["Git", "GitHub Actions CI/CD", "automated testing", "FastAPI", "MLflow", "reproducible experiment pipelines"],
  },
  {
    group: "Simulation & Optimisation",
    lenses: ["ml"],
    color: "#92400e",
    items: ["Monte Carlo simulation", "Q-learning", "Grid Search", "Genetic Algorithms", "Particle Swarm Optimisation"],
  },
];

const AWARDS = [
  {
    event: "SUPRA SAE 2026 (TUFF 18)",
    result: "Overall EV P3 · Cost P1 · Eng. Design P2 · BPP (EV) P2 (TI cleared; stopped at brake test)",
    color: "#0f766e",
  },
  {
    event: "Formula Bharat 2026 (E04)",
    result: "75.30/100 Cost (23.00/25 Real Case) · Accumulator & Mech TI Cleared",
    color: "#92400e",
  },
  {
    event: "SUPRA SAE 2025 & FB 2025",
    result: "SUPRA '25 EV P3 & 1st Design · FB '25 Top 10 & Design Finalist · Pi-EV '24 Procurement Winner",
    color: "#c2410c",
  },
];

export default function ResumePage() {
  const [activeLens, setActiveLens] = useState<LensId>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const lensObj = useMemo(
    () => LENSES.find((l) => l.id === activeLens) ?? LENSES[0],
    [activeLens],
  );

  const handleCopyEmail = async () => {
    playClickSound();
    try {
      await navigator.clipboard.writeText("gmannat793@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:gmannat793@gmail.com";
    }
  };

  const isProjectHighlighted = (p: ResumeProject) => {
    if (selectedSkill) {
      return p.skillsUsed.includes(selectedSkill);
    }
    return activeLens === "all" || p.lenses.includes(activeLens);
  };

  return (
    <div className="w-full bg-[#f6f3ec] text-[#18181b] print:bg-white">
      <div className="site-container py-6 sm:py-8 space-y-6 print:py-0 print:px-0 print:max-w-none print:space-y-4">
        {/* TOP HEADER & ACTIONS */}
        <header className="border-b border-black/15 pb-5 print:pb-3 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-xs text-[#c2410c]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Patiala, Punjab, India</span>
                </span>
                <span aria-hidden="true" className="text-black/25">·</span>
                <span className="text-[#52525b]">Expected Grad: Jun 2027 · Open to Jan–Jun 2027 Internships</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#18181b] leading-none print:text-3xl">
                MANNAT GOYAL
              </h1>

              <p className="text-sm sm:text-[15px] text-[#3f3f46] leading-relaxed print:text-sm">
                Final-year Computer Engineering (TIET, 8.04 CGPA) and Data Science &amp; AI (IITG Online) student combining applied ML, hybrid quantum ML, MCP research infrastructure, quantitative optimization, and hands-on <strong className="text-[#18181b]">STM32/ESP32 EV telemetry</strong> leadership as Team Manager of Team Fateh.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 font-mono-tabular text-xs">
                <a
                  href="mailto:gmannat793@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/15 hover:border-[#18181b] text-[#18181b] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#c2410c]" aria-hidden="true" />
                  <span>gmannat793@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mannat-goyal28"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/15 hover:border-[#18181b] text-[#18181b] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#1d4ed8]" aria-hidden="true" />
                  <span>linkedin.com/in/mannat-goyal28</span>
                </a>
                <a
                  href="https://github.com/mannatgoyal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/15 hover:border-[#18181b] text-[#18181b] transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#18181b]" aria-hidden="true" />
                  <span>github.com/mannatgoyal</span>
                </a>
              </div>
            </div>

            {/* Playful Controls & Mascot */}
            <div className="flex flex-col items-start lg:items-end gap-3 print:hidden shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="pub-btn py-1.5 px-3.5 text-xs font-mono-tabular"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0f766e]" aria-hidden="true" />
                      <span className="text-[#0f766e]">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    window.print();
                  }}
                  className="pub-btn pub-btn-primary py-1.5 px-3.5 text-xs"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </div>

              <div className="flex items-center gap-3 bg-[#ede8dd] px-3.5 py-2.5 rounded-xl border border-black/10 max-w-xs">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={copiedEmail ? "yay" : lensObj.id}
                    src={copiedEmail ? boyYay : lensObj.mascot}
                    alt="Mannat mascot expression"
                    initial={{ scale: 0.85, rotate: -6, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.85, rotate: 6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="w-11 h-11 object-contain shrink-0"
                  />
                </AnimatePresence>
                <p className="text-xs text-[#3f3f46] leading-snug">
                  {lensObj.note}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Role Lens Switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden" role="tablist" aria-label="Filter resume highlights by focus area">
            <span className="font-mono-tabular text-xs font-semibold text-[#52525b] mr-1 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#c2410c]" aria-hidden="true" />
              <span>Focus lens:</span>
            </span>
            {LENSES.map((lens) => {
              const active = activeLens === lens.id && !selectedSkill;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playClickSound();
                    setSelectedSkill(null);
                    setActiveLens(lens.id);
                  }}
                  className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active ? "text-[#f6f3ec]" : "text-[#3f3f46] bg-white/75 border border-black/10 hover:border-black/30"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="resume-lens-pill"
                      style={{ backgroundColor: lens.accent }}
                      className="absolute inset-0 rounded-full -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{lens.label}</span>
                </button>
              );
            })}
            {selectedSkill && (
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setSelectedSkill(null);
                }}
                className="px-3 py-1.5 rounded-full text-xs font-mono-tabular bg-[#c2410c] text-white cursor-pointer"
              >
                Skill filter: {selectedSkill} ×
              </button>
            )}
          </div>
        </header>

        {/* EDUCATION + QUICK METRICS */}
        <section aria-labelledby="resume-edu" className="space-y-4">
          <div className="flex items-center gap-2 border-b border-black/15 pb-2">
            <GraduationCap className="w-4 h-4 text-[#0f766e]" aria-hidden="true" />
            <h2 id="resume-edu" className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#18181b]">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="bg-white/80 border border-black/10 rounded-xl p-4 sm:p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-[#18181b]">
                  Thapar Institute of Engineering &amp; Technology
                </h3>
                <span className="font-mono-tabular text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0f766e]/12 text-[#0f766e]">
                  Expected Jun 2027
                </span>
              </div>
              <p className="text-sm font-medium text-[#3f3f46]">
                B.E. Computer Engineering
              </p>
              <div className="space-y-1 pt-0.5">
                <div className="flex justify-between font-mono-tabular text-xs text-[#52525b]">
                  <span>CGPA</span>
                  <span className="font-bold text-[#18181b]">8.04 / 10</span>
                </div>
                <div className="h-2 rounded-full bg-[#ede8dd] overflow-hidden print:hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "80.4%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[#0f766e]"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="bg-white/80 border border-black/10 rounded-xl p-4 sm:p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-lg text-[#18181b]">
                    Indian Institute of Technology Guwahati
                  </h3>
                  <span className="font-mono-tabular text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#1d4ed8]/12 text-[#1d4ed8]">
                    Expected 2027
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-[#3f3f46]">
                  B.Sc. Data Science &amp; Artificial Intelligence (Online)
                </p>
              </div>
              <p className="font-mono-tabular text-xs text-[#52525b] pt-1">
                Concurrent dual-program coursework alongside Computer Engineering at TIET.
              </p>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section aria-labelledby="resume-exp" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-2">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#c2410c]" aria-hidden="true" />
              <h2 id="resume-exp" className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#18181b]">
                Experience — Team Fateh (Formula Student EV Program), TIET
              </h2>
            </div>
            <Link
              href="/leadership"
              className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1 print:hidden"
            >
              <span>Fleet &amp; team photos</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Competition Trophy Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 print:hidden">
            {AWARDS.map((award) => (
              <motion.div
                key={award.event}
                whileHover={{ y: -2 }}
                className="bg-[#ede8dd] border border-black/10 rounded-xl px-4 py-3 flex items-start gap-3"
              >
                <Award className="w-4 h-4 shrink-0 mt-0.5" style={{ color: award.color }} aria-hidden="true" />
                <div>
                  <div className="font-mono-tabular text-xs font-bold" style={{ color: award.color }}>
                    {award.event}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#18181b] leading-snug">
                    {award.result}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Role 1: Team Manager */}
            <motion.article
              animate={{
                opacity:
                  selectedSkill
                    ? 0.85
                    : activeLens === "all" || activeLens === "leadership" || activeLens === "embedded"
                    ? 1
                    : 0.48,
              }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-5 bg-white/85 border border-black/10 border-l-4 border-l-[#c2410c] rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-bold uppercase text-[#c2410c]">
                    Team Manager
                  </span>
                  <span className="font-mono-tabular text-xs text-[#52525b]">Jan 2026 – Present</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#18181b]">
                  Cross-Functional EV Team Leadership
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 font-mono-tabular text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#c2410c]/12 text-[#c2410c] font-semibold">
                  40–50 engineers
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#18181b]/8 text-[#18181b] font-semibold">
                  INR 45L budget
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#92400e]/12 text-[#92400e] font-semibold">
                  ISA95 Industry 4.0 case
                </span>
              </div>

              <ul className="list-disc pl-5 text-sm sm:text-base text-[#3f3f46] space-y-2 leading-relaxed">
                <li>
                  Lead a <strong>40–50 member</strong> cross-functional EV engineering team against an <strong>INR 45L</strong> budget across 6 technical divisions.
                </li>
                <li>
                  Coordinate sponsor engagement, industry relations, procurement, alumni engagement, design reviews, and Formula Bharat / SUPRA competition operations, plus led the ISA-95 Formula Bharat Real Case (<strong>23.00 / 25</strong>).
                </li>
              </ul>
            </motion.article>

            {/* Role 2: Electronics / DAQ Engineer */}
            <motion.article
              animate={{
                opacity:
                  selectedSkill
                    ? 0.9
                    : activeLens === "all" || activeLens === "embedded" || activeLens === "infra"
                    ? 1
                    : 0.48,
              }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-7 bg-white/85 border border-black/10 border-l-4 border-l-[#0f766e] rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-bold uppercase text-[#0f766e]">
                    Electronics / Data Acquisition Engineer
                  </span>
                  <span className="font-mono-tabular text-xs text-[#52525b]">Oct 2023 – Present</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#18181b]">
                  STM32 / ESP32 DAQ, EV Telemetry &amp; Systems Integration
                </h3>
              </div>

              <ul className="list-disc pl-5 text-sm sm:text-base text-[#3f3f46] space-y-2 leading-relaxed">
                <li>
                  Work at the hardware–software boundary on embedded platforms (<strong>STM32, ESP32</strong>): sensor integration, data acquisition (DAQ) and real-time vehicle telemetry for a Formula Student EV.
                </li>
                <li>
                  Integrate and troubleshoot sensors, electronics and telemetry across mechanical, electrical and software sub-teams, including the team&apos;s transition from an internal-combustion vehicle to an EV.
                </li>
                <li>
                  Designed an edge/cloud digital-manufacturing architecture (<strong>SolidWorks, Infor PLM/ERP/MES, AWS edge</strong>) modelling automated BOM sync, procurement controls and edge-based quality interlocks.
                </li>
                <li>
                  Team results: <strong>SUPRA SAE 2026</strong> – Overall EV P3, Cost P1, Engineering Design P2, BPP (EV) P2 (TI cleared; stopped at brake test); <strong>FB 2026</strong> – 75.30/100 Cost (23/25 Real Case); <strong>SUPRA SAE 2025</strong> – EV P3, 1st Design; <strong>FB 2025</strong> – Top 10 &amp; Design Finalist; <strong>Pi-EV 2024</strong> – Procurement Winner.
                </li>
              </ul>
            </motion.article>
          </div>
        </section>

        {/* PROJECTS */}
        <section aria-labelledby="resume-projects" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1d4ed8]" aria-hidden="true" />
              <h2 id="resume-projects" className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#18181b]">
                Projects
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1 print:hidden"
            >
              <span>All case studies &amp; project index</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {RESUME_PROJECTS.map((project) => {
              const highlighted = isProjectHighlighted(project);
              return (
                <motion.article
                  key={project.id}
                  animate={{ opacity: highlighted ? 1 : 0.42, scale: highlighted ? 1 : 0.99 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white/90 border border-black/12 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-black/30 transition-colors"
                  style={{ borderTop: `4px solid ${project.accent}` }}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#18181b] leading-snug">
                        {project.title}
                      </h3>
                      <span className="font-mono-tabular text-xs text-[#52525b] shrink-0">
                        {project.period}
                      </span>
                    </div>

                    <div className="font-mono-tabular text-xs text-[#52525b]">
                      {project.stack}
                    </div>

                    {/* Interactive Metric Pills */}
                    <div className="flex flex-wrap gap-1.5 print:hidden">
                      {project.stats.map((stat) => (
                        <span
                          key={stat}
                          className="font-mono-tabular text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f6f3ec] border border-black/10 text-[#18181b]"
                        >
                          {stat}
                        </span>
                      ))}
                    </div>

                    <ul className="list-disc pl-5 text-sm text-[#3f3f46] space-y-2 leading-relaxed pt-1">
                      {project.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tabular print:hidden">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#3f3f46] hover:text-[#18181b] underline decoration-black/20 underline-offset-4"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{project.repoLabel}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[#52525b]">{project.repoLabel}</span>
                    )}

                    <Link
                      href={project.caseStudyHref}
                      className="inline-flex items-center gap-1 font-semibold text-[#c2410c] hover:underline"
                    >
                      <span>Case study</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* TECHNICAL SKILLS PLAYGROUND */}
        <section aria-labelledby="resume-skills" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/15 pb-2">
            <h2 id="resume-skills" className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#18181b]">
              Technical Skills
            </h2>
            <span className="font-mono-tabular text-xs text-[#52525b] print:hidden">
              Click any skill chip to highlight matching projects above
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.group}
                className="bg-white/80 border border-black/10 rounded-xl p-5 space-y-3"
              >
                <div className="font-mono-tabular text-xs font-bold uppercase" style={{ color: group.color }}>
                  {group.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isPicked = selectedSkill === skill;
                    const linkedToProject = RESUME_PROJECTS.some((p) =>
                      p.skillsUsed.includes(skill),
                    );
                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        whileHover={linkedToProject ? { y: -1, scale: 1.03 } : undefined}
                        whileTap={linkedToProject ? { scale: 0.96 } : undefined}
                        onClick={() => {
                          if (!linkedToProject) return;
                          playClickSound();
                          setSelectedSkill((prev) => (prev === skill ? null : skill));
                        }}
                        className={`px-2.5 py-1 rounded-full font-mono-tabular text-xs transition-colors ${
                          isPicked
                            ? "bg-[#c2410c] text-white font-semibold cursor-pointer"
                            : linkedToProject
                            ? "bg-[#ede8dd] hover:bg-[#18181b] hover:text-[#f6f3ec] text-[#18181b] cursor-pointer"
                            : "bg-[#f6f3ec] text-[#3f3f46] cursor-default"
                        }`}
                      >
                        {skill}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
