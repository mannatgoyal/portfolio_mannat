"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  Mic,
  PhoneOff,
  Sparkles,
  Video,
} from "lucide-react";
import { CASE_STUDIES, PROFILE } from "@/data/portfolioData";
import { CRAFTS_BRIDGE_NOTES } from "@/data/cabinetData";
import { resolveAssetUrl } from "@/lib/assets";
import { RichText } from "@/components/RichText";
import { Wayfinder } from "@/components/Wayfinder";
import { SpotifyPill } from "@/components/SpotifyPill";
import { CuriosityCabinet, type CubbyId } from "@/components/CuriosityCabinet";
import {
  CozyEngineerSketchDoodle,
  CraftToolsIllustration,
  DesktopFolderIcon,
  HandSquiggle,
  WindowTitleBar,
} from "@/components/StudioDoodles";

interface ActTwoEntry {
  slug: string;
  channelName: string;
  tag: string;
  accent: string;
  previewImage?: string;
  previewAlt?: string;
  previewCaption?: string;
  whatItSolves: string;
  howIBuiltIt: string;
  stack: string[];
  featured?: boolean;
}

const ACT_TWO_ENTRIES: ActTwoEntry[] = [
  {
    slug: "voltquant",
    channelName: "# voltquant",
    tag: "AI / QML + FPGA",
    accent: "#2D5BFF",
    featured: true,
    previewImage: "assets/voltquant/voltquant_hld_architecture.png",
    previewAlt: "VoltQuant high-level quantum-classical pipeline and FPGA verifier diagram",
    previewCaption: "voltquant_pipeline.png",
    whatItSolves:
      "Aged Li-ion cells can drop from 3.0 V to 2.75 V cutoff in 13.2–72.8 s, and regular BMS frames don't have hardware auth—so we wanted early warnings paired with FPGA verification.",
    howIBuiltIt:
      "I led the project, glued the pipeline together end-to-end, and built the hybrid VQC/LSTM/RF models across NASA 23-cell (96.30% VQC Bal Acc vs 81.20% LSTM), MIT-Stanford 124-cell (m04 86.78 cyc RMSE), and CALCE LOCO while my teammates built the ESP32 + Tang Nano 20K FPGA AES-128-CMAC check (0.44 µs, 1,847 LUT4s).",
    stack: ["PyTorch", "PennyLane", "Verilog", "ESP32", "AES-128-CMAC"],
  },
  {
    slug: "autonomous-ml-lab",
    channelName: "# auto-ml-lab",
    tag: "AI Systems & MCP",
    accent: "#C8F27A",
    featured: true,
    whatItSolves:
      "I wanted a natural-language ML experiment runner that actually keeps things reproducible without letting an LLM touch dangerous paths or make up metrics.",
    howIBuiltIt:
      "I built an 8-tool MCP server from scratch with READ_ONLY / SAFE_WRITE / HIGH_RISK permission tiers, 215 JSONL audit log checks, SHA-256 MLflow lineage tracking, and 96/96 passing pytest tests.",
    stack: ["Python", "MCP", "MLflow", "FastAPI", "Pytest (96/96)"],
  },
  {
    slug: "aibiomed-ckd",
    channelName: "# aibiomed-ckd",
    tag: "Clinical NLP + XGBoost",
    accent: "#FF6B4A",
    featured: true,
    previewImage: "assets/aibiomed/fig4_shap_summary.png",
    previewAlt: "AIbiomed SHAP feature importance summary chart",
    previewCaption: "shap_leakage_audit.png",
    whatItSolves:
      "Predicting CKD risk by combining drug-label warnings with patient lab values—plus catching why earlier benchmark runs looked way too good.",
    howIBuiltIt:
      "I fused BioBERT v1.1 drug-monograph embeddings with clinical labs in XGBoost, tracked down the pre-split SMOTE leakage that inflated older numbers, and got a clean 0.8227 ± 0.0411 5-fold CV ROC-AUC.",
    stack: ["BioBERT v1.1", "XGBoost", "Scikit-Learn", "SHAP"],
  },
  {
    slug: "evoquant",
    channelName: "# evoquants",
    tag: "Quantitative Audit",
    accent: "#8FD3E8",
    whatItSolves:
      "Checking whether evolutionary trading optimizers actually beat basic baselines once you stop leaking future validation data.",
    howIBuiltIt:
      "Built a yfinance SPY backtester comparing Grid Search, Genetic Algorithms, and Particle Swarm Optimization across strict walk-forward splits with multi-seed logs.",
    stack: ["Python", "yfinance", "GA / PSO", "Walk-Forward CV"],
  },
  {
    slug: "image-forensics",
    channelName: "# forensics-cv",
    tag: "CV Security",
    accent: "#FF6B4A",
    previewImage: "assets/image-forensics/fig1_srm_rgbn_architecture.png",
    previewAlt: "6-channel RGB + SRM noise residual ResNet18 forensics architecture",
    previewCaption: "rgb_srm_streams.png",
    whatItSolves:
      "Spotting edited images even after social-media compression mangles normal RGB pixels.",
    howIBuiltIt:
      "Trained a 6-channel RGB + 30 SRM noise residual ResNet18 with source-ID-safe splits, dynamic compression down to JPEG 10, and Grad-CAM heatmaps.",
    stack: ["PyTorch", "ResNet18", "SRM Filters", "Grad-CAM"],
  },
  {
    slug: "cyberattack-detection",
    channelName: "# cyber-rl",
    tag: "Security + RL",
    accent: "#C8F27A",
    previewImage: "assets/cyberattack-detection/fig2_model_importance_and_dqn_rollout.png",
    previewAlt: "XGBoost feature importance and DQN defensive response rollout chart",
    previewCaption: "dqn_host_rollout.png",
    whatItSolves:
      "Connecting network attack alerts to an RL agent that practices picking defensive host actions.",
    howIBuiltIt:
      "Trained a 12-class CICIDS2017 XGBoost detector and wired it into a 79-D Gymnasium host-health MDP to run DQN policy rollouts.",
    stack: ["XGBoost", "Gymnasium", "DQN", "CICIDS2017"],
  },
  {
    slug: "trust-strategy-motorsports",
    channelName: "# f1-strategy",
    tag: "Simulation & Control",
    accent: "#FDE047",
    previewImage: "assets/motorsports/telemetry_corrected.png",
    previewAlt: "Formula 1 race strategy pit simulation chart",
    previewCaption: "pit_window_sim.png",
    whatItSolves:
      "Modeling F1 pit-stop timing when tire degradation, fuel weight, Safety Cars, and rival undercuts all hit at once.",
    howIBuiltIt:
      "Wrote lap-time ODEs, Monte Carlo Safety Car sims, two-car Nash game-theory matrices, and Q-learning pit-stop agents in Python.",
    stack: ["Python", "Monte Carlo", "Game Theory", "Q-Learning"],
  },
  {
    slug: "team-fateh-portal",
    channelName: "# fateh-web",
    tag: "Web Production",
    accent: "#BCE3D7",
    whatItSolves:
      "Giving Team Fateh a proper public site for sponsors, recruits, and our past electric/IC racecars.",
    howIBuiltIt:
      "Co-built our Next.js portal (teamfateh.com), organized the TUFF 17–19 vehicle archive, and wrote essays about life on the team.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Markdown"],
  },
];

export default function HomePage() {
  const [requestedCubby, setRequestedCubby] = useState<CubbyId | null>(null);

  const studyMap = useMemo(() => {
    const map = new Map(CASE_STUDIES.map((s) => [s.slug, s]));
    return map;
  }, []);

  const featuredEntries = ACT_TWO_ENTRIES.filter((e) => e.featured);
  const gridEntries = ACT_TWO_ENTRIES.filter((e) => !e.featured);

  const openSpotifyInCabinet = () => {
    setRequestedCubby("spotify");
    document.getElementById("act-04")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen biscord-desk text-[#3D2820]">
      {/* Persistent Retro OS Top Ribbon */}
      <Wayfinder />

      <main className="pb-16">
        {/* ================================================================ */}
        {/* ACT 01 — CRYSTAL-CLEAR INTRO ("BISCORD" LAYERED DESK WINDOW)     */}
        {/* ================================================================ */}
        <section id="act-01" className="scroll-mt-32">
          <div className="site-container pt-6 sm:pt-10 pb-10">
            <div className="relative flex items-start gap-6 w-full min-w-0">
              {/* Left Desktop Folders Column (visible on xl desktop margin!) */}
              <div className="hidden xl:flex flex-col gap-5 pt-4 shrink-0">
                <a href="#act-02">
                  <DesktopFolderIcon label="projects" tint="#BCE3D7" badge="8" />
                </a>
                <a href="#act-03">
                  <DesktopFolderIcon label="team_fateh" tint="#FF6B4A" badge="EV" />
                </a>
                <Link href="/resume">
                  <DesktopFolderIcon label="resume.pdf" tint="#FDF8DA" />
                </Link>
                <Link href="/sandbox">
                  <DesktopFolderIcon label="3d_car" tint="#C8F27A" badge="!" />
                </Link>
              </div>

              {/* Layered Back Browser Tab + Front Biscord Desk Window */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="relative flex-1 min-w-0 w-full pt-3 sm:pt-5"
              >
                {/* Peeking background browser tab (just like the Biscord inspo!) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center justify-between px-4 py-1.5 w-[86%] mx-auto -mb-3 rounded-t-xl border-[2.5px] border-[#1C1917] bg-[#F5EED0]"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A] border border-[#1C1917]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FDE047] border border-[#1C1917]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#86EFAC] border border-[#1C1917]" />
                    <span className="ml-2 font-hand text-sm text-[#52525B]">
                      mannat_goyal / b.e._tiet_&apos;27 / b.sc._iitg
                    </span>
                  </div>
                  <span className="font-hand text-sm text-[#52525B]">+</span>
                </div>

                {/* Front Main Biscord Window */}
                <div className="biscord-window overflow-hidden relative z-10 w-full min-w-0">
                  <WindowTitleBar
                    title="MANNAT'S DESK ✨"
                    rightLabel="June '27 · Patiala"
                    bg="#FFF6BF"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] min-w-0">
                    {/* Left Mint-Sage Sidebar (#BCE3D7 — hidden on phone so headline leads above fold!) */}
                    <aside className="hidden lg:flex bg-[#BCE3D7] border-r-[2.5px] border-[#1C1917] p-4 flex-col justify-between gap-5">
                      <div className="space-y-4">
                        <div>
                          <div className="font-hand text-xs uppercase tracking-wider text-[#3F3F46]">
                            Text Channels
                          </div>
                          <ul className="mt-1.5 space-y-1 font-hand text-base text-[#1C1917]">
                            <li>
                              <a
                                href="#act-01"
                                className="block px-2 py-0.5 rounded bg-[#FFFDF5] border-[1.75px] border-[#1C1917]"
                              >
                                # hello-im-mannat
                              </a>
                            </li>
                            <li>
                              <a
                                href="#act-02"
                                className="block px-2 py-0.5 rounded hover:bg-[#FFFDF5]/70"
                              >
                                # build-log
                              </a>
                            </li>
                            <li>
                              <a
                                href="#act-03"
                                className="block px-2 py-0.5 rounded hover:bg-[#FFFDF5]/70"
                              >
                                # formula-student
                              </a>
                            </li>
                            <li>
                              <a
                                href="#act-04"
                                className="block px-2 py-0.5 rounded hover:bg-[#FFFDF5]/70"
                              >
                                # curiosity-cabinet
                              </a>
                            </li>
                          </ul>
                        </div>

                        <div>
                          <div className="font-hand text-xs uppercase tracking-wider text-[#3F3F46]">
                            Voice Lounge · yapping!
                          </div>
                          <ul className="mt-1.5 space-y-1.5 text-xs font-hand">
                            <li className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A] border border-[#1C1917]" />
                              <span>ML &amp; QML systems</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#FDE047] border border-[#1C1917]" />
                              <span>EV DAQ &amp; 40+ crew</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#2D5BFF] border border-[#1C1917]" />
                              <span>Arts &amp; craft chaos</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Bottom Biscord mini voice controls with Mannat pixel buddy */}
                      <div className="pt-3 border-t-[2px] border-[#1C1917]/20 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-hand text-sm text-[#1C1917]">
                          <img
                            src={resolveAssetUrl("stickers/mannat-pixel.png")}
                            alt="Mannat pixel character with headphones"
                            className="w-7 h-7 rounded-full border border-[#3D2820] bg-[#FFFDF5] object-contain"
                          />
                          Mannat
                        </span>
                        <span className="flex items-center gap-1.5 text-[#1C1917]">
                          <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </aside>

                    {/* Right Buttercream Desk Pane */}
                    <div className="p-4 sm:p-7 lg:p-8 bg-[#FDF8DA] min-w-0">
                      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-6 items-center min-w-0">
                        {/* Main Greeting & Action Buttons */}
                        <div className="space-y-4 min-w-0">
                          {/* Parallel Double Degree Pills — unmistakable on desktop & mobile */}
                          <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="px-2.5 py-1 rounded-full bg-[#BCE3D7] border-[1.75px] border-[#3D2820] font-hand text-xs sm:text-sm font-bold text-[#3D2820]">
                              B.E. Computer Engg @ TIET &apos;27
                            </span>
                            <span className="font-hand text-sm font-bold text-[#FF6B4A]">+</span>
                            <span className="px-2.5 py-1 rounded-full bg-[#C8F27A] border-[1.75px] border-[#3D2820] font-hand text-xs sm:text-sm font-bold text-[#3D2820]">
                              B.Sc. (Hons.) DS &amp; AI @ IIT Guwahati
                            </span>
                          </div>

                          <h1 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.09] text-[#1C1917] break-words">
                            Hi, I&apos;m Mannat —{" "}
                            <span className="relative inline-block font-hand text-[#FF6B4A]">
                              computer engineer
                              <HandSquiggle color="#C8F27A" className="w-full h-3 -mt-1" />
                            </span>{" "}
                            + maker &amp; Formula Student team manager.
                          </h1>

                          <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-[65ch]">
                            I&apos;m doing a <strong className="text-[#1C1917]">parallel double degree</strong> (Computer
                            Engineering at TIET + Data Science &amp; AI at IIT Guwahati), working on ML
                            &amp; quantum-classical models, wiring telemetry onto our electric racecars with{" "}
                            <strong className="text-[#1C1917]">Team Fateh</strong>, and making chaotic hands-on
                            stuff whenever I step away from my laptop. Graduating{" "}
                            <strong className="text-[#1C1917]">June 2027</strong> (looking for Jan–Jun 2027 internships!).
                          </p>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href="#act-02"
                              className="biscord-pill inline-flex items-center gap-2 bg-[#2D5BFF] text-[#FFFDF9] px-4 py-2.5 font-hand text-base sm:text-lg font-bold"
                            >
                              <span>Explore Engineering Work</span>
                              <ArrowDown className="w-4 h-4" aria-hidden="true" />
                            </a>

                            <a
                              href="#act-04"
                              className="biscord-pill inline-flex items-center gap-2 bg-[#FF6B4A] text-[#FFFDF9] px-4 py-2.5 font-hand text-base sm:text-lg font-bold"
                            >
                              <Sparkles className="w-4 h-4" aria-hidden="true" />
                              <span>Open Curiosity Cabinet</span>
                            </a>

                            <Link
                              href="/resume"
                              className="biscord-pill inline-flex items-center gap-1.5 bg-[#FFFDF5] text-[#1C1917] px-3.5 py-2.5 font-hand text-base font-bold"
                            >
                              <FileText className="w-4 h-4" aria-hidden="true" />
                              <span>Resume</span>
                            </Link>
                          </div>

                          <CozyEngineerSketchDoodle className="w-full max-w-[270px] h-24 pt-1 hidden sm:block" />
                        </div>

                        {/* Right Biscord-Style Picture Frame + Pixel Spidey + Spotify Mixtape */}
                        <div className="relative flex flex-col items-center gap-4">
                          <img
                            src={resolveAssetUrl("stickers/spidey-pixel.png")}
                            alt="Pixel Spider-Man swinging by"
                            aria-hidden="true"
                            className="hidden sm:block w-14 h-14 object-contain absolute -top-6 -right-3 z-20 rotate-6 drop-shadow"
                          />
                          <div className="w-full max-w-[290px] biscord-wobble bg-[#FFFDF5] p-2.5 -rotate-1">
                            <div className="rounded-lg overflow-hidden border-[2px] border-[#1C1917] bg-[#1C1917]">
                              <img
                                src={resolveAssetUrl("tuff_18.png")}
                                alt="Team Fateh TUFF 18 electric Formula Student car"
                                className="w-full h-40 object-cover"
                              />
                            </div>
                            <div className="mt-2 flex items-center justify-between px-1">
                              <span className="font-hand text-base font-bold text-[#1C1917]">
                                pit-04 · tuff-18
                              </span>
                              <div className="flex items-center gap-1.5" aria-hidden="true">
                                <span className="w-6 h-6 rounded-full bg-[#BCE3D7] border-[1.75px] border-[#1C1917] flex items-center justify-center">
                                  <Mic className="w-3 h-3" />
                                </span>
                                <span className="w-6 h-6 rounded-full bg-[#FF6B4A] border-[1.75px] border-[#1C1917] flex items-center justify-center text-white">
                                  <PhoneOff className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          </div>

                          <SpotifyPill onOpenCabinetCassette={openSpotifyInCabinet} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Outer Folder (visible on xl desktop margin!) */}
              <div className="hidden xl:flex flex-col gap-5 pt-8 shrink-0">
                <a href="#act-04">
                  <DesktopFolderIcon label="spotify_mix" tint="#FDE047" />
                </a>
                <a href="#act-04">
                  <DesktopFolderIcon label="stickers" tint="#FFB4C6" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 02 — COMPUTER ENGINEERING WORK (BUNDLED SKETCH WINDOWS)      */}
        {/* ================================================================ */}
        <section id="act-02" className="scroll-mt-32">
          <div className="site-container py-10 sm:py-14 space-y-8">
            <div className="biscord-wobble bg-[#FFFDF5] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-hand text-base text-[#2D5BFF] font-bold">
                  Act 02 · #engineering-work
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1C1917]">
                  Stuff I build when I&apos;m writing code.
                </h2>
                <p className="text-sm text-[#3F3F46] max-w-[65ch] mt-1">
                  Quick rundown of <strong className="text-[#1C1917]">what I wanted to solve</strong> and{" "}
                  <strong className="text-[#1C1917]">how I built it</strong>—with diagrams &amp; repos right here.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  href="/work"
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#FDF8DA] px-4 py-1.5 font-hand text-base font-bold text-[#1C1917]"
                >
                  <span>All Work</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/research"
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#C8F27A] px-4 py-1.5 font-hand text-base font-bold text-[#1C1917]"
                >
                  <span>Research Hub</span>
                </Link>
              </div>
            </div>

            {/* 3 Flagship Feature Browser Windows */}
            <div className="space-y-6">
              {featuredEntries.map((entry, idx) => {
                const study = studyMap.get(entry.slug);
                if (!study) return null;
                const externalLinks = study.links.filter((l) => l.kind !== "internal");

                return (
                  <motion.article
                    key={study.slug}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.22 }}
                    className="biscord-window overflow-hidden"
                  >
                    <WindowTitleBar
                      title={`${entry.channelName} — ${study.title}`}
                      rightLabel={study.timeframe}
                      bg={idx === 1 ? "#BCE3D7" : idx === 2 ? "#FFE2D4" : "#E4ECFF"}
                    />

                    <div className="p-5 sm:p-6 bg-[#FDF8DA] grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)] gap-6 items-center">
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="rounded-lg bg-[#FFFDF8] border-[2px] border-[#1C1917]/20 p-3.5">
                            <p className="font-hand text-lg font-bold text-[#FF6B4A]">
                              What it solves
                            </p>
                            <p className="text-sm text-[#3F3F46] leading-relaxed mt-1">
                              <RichText text={entry.whatItSolves} />
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#FFFDF8] border-[2px] border-[#1C1917]/20 p-3.5">
                            <p className="font-hand text-lg font-bold text-[#2D5BFF]">
                              How I built it
                            </p>
                            <p className="text-sm text-[#1C1917] leading-relaxed mt-1">
                              <RichText text={entry.howIBuiltIt} />
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap gap-1.5">
                            {entry.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded-md bg-[#FFFDF5] border-[1.75px] border-[#1C1917]/60 font-mono-tabular text-[11px] font-semibold text-[#1C1917]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <Link
                              href={`/work/${study.slug}`}
                              className="biscord-pill whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 bg-[#1C1917] text-[#FDF8DA] px-4 py-1.5 font-hand text-base font-bold"
                            >
                              <span>Open Case Study</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                            {externalLinks.slice(0, 1).map((ext) => (
                              <a
                                key={ext.href}
                                href={ext.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="biscord-pill inline-flex items-center gap-1 bg-[#FFFDF5] text-[#1C1917] px-3.5 py-1.5 font-hand text-base font-bold"
                              >
                                <span>{ext.kind === "live" ? "Live" : "GitHub"}</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Real Preview Frame */}
                      <div>
                        {entry.previewImage ? (
                          <div className="biscord-wobble bg-[#FFFDF8] p-2.5">
                            <img
                              src={resolveAssetUrl(entry.previewImage)}
                              alt={entry.previewAlt || study.title}
                              className="w-full h-44 object-contain rounded bg-white border border-[#1C1917]/15"
                            />
                            <p className="mt-1.5 text-center font-hand text-sm text-[#52525B]">
                              {entry.previewCaption}
                            </p>
                          </div>
                        ) : (
                          <div className="biscord-wobble bg-[#FFFDF8] p-4 space-y-2">
                            <p className="font-hand text-base font-bold text-[#1C1917]">
                              mcp-permission-tiers (8 tools)
                            </p>
                            <div className="space-y-1.5 text-xs font-mono-tabular">
                              <div className="flex justify-between px-2.5 py-1.5 rounded bg-[#E9F8EE] border border-[#1C1917]">
                                <span>READ_ONLY</span>
                                <span className="font-bold">Allowed</span>
                              </div>
                              <div className="flex justify-between px-2.5 py-1.5 rounded bg-[#E4ECFF] border border-[#1C1917]">
                                <span>SAFE_WRITE</span>
                                <span className="font-bold">SHA-256 Logged</span>
                              </div>
                              <div className="flex justify-between px-2.5 py-1.5 rounded bg-[#FFE2D4] border border-[#1C1917]">
                                <span>HIGH_RISK</span>
                                <span className="font-bold">Blocked</span>
                              </div>
                            </div>
                            <p className="text-center font-hand text-sm text-[#52525B]">
                              215 JSONL audit entries · 96/96 pytest pass
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* 5 Secondary Builds in Cozy Illustrated App Windows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {gridEntries.map((entry, idx) => {
                const study = studyMap.get(entry.slug);
                if (!study) return null;
                const externalLinks = study.links.filter((l) => l.kind !== "internal");
                const isLastOdd = idx === gridEntries.length - 1 && gridEntries.length % 2 === 1;

                return (
                  <motion.article
                    key={study.slug}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.15 }}
                    className={`biscord-window overflow-hidden flex flex-col justify-between ${
                      isLastOdd ? "md:col-span-2" : ""
                    }`}
                  >
                    <WindowTitleBar
                      title={`${entry.channelName} · ${study.title}`}
                      rightLabel={entry.tag}
                      bg={entry.accent}
                    />

                    <div className="p-5 bg-[#FFFDF8] flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        {entry.previewImage && (
                          <div className="rounded-lg border-[2px] border-[#1C1917] bg-white p-2">
                            <img
                              src={resolveAssetUrl(entry.previewImage)}
                              alt={entry.previewAlt || study.title}
                              className="w-full h-32 object-contain"
                            />
                          </div>
                        )}

                        <p className="text-sm text-[#3F3F46] leading-relaxed">
                          <span className="font-hand text-base font-bold text-[#FF6B4A] mr-1.5">
                            Solves:
                          </span>
                          <RichText text={entry.whatItSolves} />
                        </p>
                        <p className="text-sm text-[#1C1917] leading-relaxed">
                          <span className="font-hand text-base font-bold text-[#2D5BFF] mr-1.5">
                            Built:
                          </span>
                          <RichText text={entry.howIBuiltIt} />
                        </p>
                      </div>

                      <div className="pt-3 border-t border-dashed border-[#1C1917]/20 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {entry.stack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-[#FDF8DA] border border-[#1C1917]/40 font-mono-tabular text-[10px] text-[#1C1917]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <Link
                            href={`/work/${study.slug}`}
                            className="biscord-pill inline-flex items-center gap-1 bg-[#1C1917] text-[#FDF8DA] px-3 py-1 font-hand text-sm font-bold"
                          >
                            <span>Case Study →</span>
                          </Link>
                          {externalLinks.slice(0, 1).map((ext) => (
                            <a
                              key={ext.href}
                              href={ext.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="biscord-pill inline-flex items-center gap-1 bg-[#FDF8DA] text-[#1C1917] px-3 py-1 font-hand text-sm font-bold"
                            >
                              <span>{ext.kind === "live" ? "Live" : "Repo"}</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 03 — REAL-WORLD & HANDS-ON (~20% FOCUSED SPOTLIGHT)          */}
        {/* ================================================================ */}
        <section id="act-03" className="scroll-mt-32">
          <div className="site-container py-10 sm:py-14 space-y-6">
            <div className="biscord-wobble bg-[#FFFDF5] px-5 py-4">
              <p className="font-hand text-base text-[#FF6B4A] font-bold">
                Act 03 · #real-world &amp; #crafts
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1C1917]">
                Beyond screens—building under race deadlines and making things by hand.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-6 items-stretch">
              {/* Formula Student Biscord Cam Tile */}
              <div className="biscord-window overflow-hidden flex flex-col justify-between">
                <WindowTitleBar
                  title="team-fateh.ev — pit 04"
                  rightLabel="Oct 2023 – Present"
                  bg="#FFE2D4"
                />

                <div className="p-5 sm:p-6 bg-[#FDF8DA] flex-1 flex flex-col justify-between gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_185px] gap-4 items-center">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1C1917]">
                        STM32 / ESP32 DAQ to Team Manager
                      </h3>
                      <p className="text-sm text-[#3F3F46] leading-relaxed">
                        I started out wiring Hall-effect speed, steering, and suspension sensors on{" "}
                        <strong className="text-[#1C1917]">TUFF 17–19</strong>, worked on our{" "}
                        <strong className="text-[#1C1917]">FB &apos;26 ISA-95 Cost Real Case (23.00/25)</strong>{" "}
                        and <strong className="text-[#1C1917]">BPP (ReDrive / Trackverse)</strong>, and now I help manage{" "}
                        <strong className="text-[#1C1917]">40–50 engineers</strong> alongside our{" "}
                        <strong className="text-[#1C1917]">INR 45L</strong> season budget.
                      </p>
                    </div>

                    <div className="biscord-wobble bg-[#FFFDF8] p-1.5 rotate-1">
                      <img
                        src={resolveAssetUrl("assets/team-fateh/action_1.jpg")}
                        alt="Team Fateh racecar action in paddock"
                        className="w-full h-32 object-cover rounded"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-hand font-bold">
                    {[
                      "SUPRA '26 EV P3",
                      "Cost Event P1",
                      "EDR & BPP P2",
                      "Brake Test Stop",
                    ].map((badge) => (
                      <span
                        key={badge}
                        className="px-3 py-0.5 rounded-full bg-[#FFFDF5] border-[1.75px] border-[#1C1917] text-[#1C1917]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href="/work/formula-student-ev"
                      className="biscord-pill inline-flex items-center gap-1.5 bg-[#1C1917] text-[#FDF8DA] px-4 py-1.5 font-hand text-base font-bold"
                    >
                      <span>Read Team Fateh Case Study →</span>
                    </Link>
                    <Link
                      href="/leadership"
                      className="biscord-pill inline-flex items-center gap-1.5 bg-[#FFFDF5] text-[#1C1917] px-4 py-1.5 font-hand text-base font-bold"
                    >
                      <span>Leadership Record</span>
                    </Link>
                  </div>
                </div>
              </div>

                    {/* Crafts Bridge — Warm Reference-Heavy Note */}
              <div className="biscord-window overflow-hidden flex flex-col justify-between">
                <WindowTitleBar
                  title="crafts-and-references.note"
                  rightLabel="double espresso · 3am tabs"
                  bg="#FAD4C0"
                />

                <div className="p-5 sm:p-6 bg-[#FFF9ED] flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#3D2820]">
                        Why making stuff by hand helps me debug
                      </h3>
                      <CraftToolsIllustration className="w-24 h-14 shrink-0 hidden sm:block" />
                    </div>

                    <p className="text-sm text-[#5C463B] leading-relaxed">
                      {CRAFTS_BRIDGE_NOTES.summary}
                    </p>

                    <ul className="space-y-2 text-xs text-[#3D2820]">
                      {CRAFTS_BRIDGE_NOTES.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-lg border-[1.75px] border-[#3D2820]/20 bg-[#FDF7DC] px-3 py-2"
                        >
                          <span className="text-[#FF6B4A] font-bold" aria-hidden="true">
                            ✦
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {[
                        "Project Hail Mary",
                        "Harry Potter",
                        "Ryan Gosling",
                        "Robert Pattinson",
                        "Spider-Man",
                        "Harry Styles",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#FFFDF8] border border-[#3D2820]/25 font-hand text-xs text-[#3D2820]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={CRAFTS_BRIDGE_NOTES.pinterestUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="biscord-pill inline-flex items-center gap-1.5 bg-[#FF6B4A] text-[#FFFDF9] px-4 py-1.5 font-hand text-base font-bold"
                    >
                      <span>Pinterest Craft Board</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setRequestedCubby("marvel");
                        document
                          .getElementById("act-04")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="biscord-pill bg-[#FDF7DC] text-[#3D2820] px-3.5 py-1.5 font-hand text-base font-bold cursor-pointer"
                    >
                      Marvel &amp; Stickers ↓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 04 — CURIOSITY CABINET + RETRO OS BOTTOM DOCK              */}
        {/* ================================================================ */}
        <section id="act-04" className="scroll-mt-32">
          <div className="site-container py-10 sm:py-14 space-y-8">
            <div className="biscord-wobble bg-[#FFFDF5] px-5 py-4">
              <p className="font-hand text-base text-[#FF6B4A] font-bold">
                Act 04 · #curiosity-cabinet
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1C1917]">
                Made it this far? Pull open a drawer.
              </h2>
            </div>

            <CuriosityCabinet
              externalOpenCubby={requestedCubby}
              onExternalCubbyHandled={() => setRequestedCubby(null)}
            />

            {/* Retro Illustrated OS Bottom App Dock */}
            <div className="flex flex-col items-center gap-4 pt-4">
              <p className="font-hand text-xl text-[#1C1917] text-center">
                June 2027 grad · Open to Jan–Jun 2027 internships · Say hi anytime!
              </p>

              <div className="biscord-wobble bg-[#FDF8DA] px-4 py-3 inline-flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#C8F27A] px-3.5 py-1.5 font-hand text-base font-bold text-[#1C1917]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>email</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#FFFDF5] px-3.5 py-1.5 font-hand text-base font-bold text-[#1C1917]"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>github</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#BCE3D7] px-3.5 py-1.5 font-hand text-base font-bold text-[#1C1917]"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>linkedin</span>
                </a>
                <Link
                  href="/sandbox"
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#FF6B4A] text-[#FFFDF9] px-3.5 py-1.5 font-hand text-base font-bold"
                >
                  <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                  <span>3d-car.app</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
