import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import boyHiBody from "@/images/boyHiBody.png";
import boyYay from "@/images/boyYay.png";
import boyShrugging from "@/images/boyShrugging.png";
import { playClickSound } from "@/lib/audio";

const SKILL_GROUPS = [
  {
    domain: "ML & Research Tooling",
    skills: ["PyTorch", "XGBoost", "LightGBM", "scikit-learn", "BioBERT / HuggingFace", "SHAP", "PennyLane", "MLflow", "FastAPI", "MCP Python SDK"],
    evidenceHref: "/research",
    note: "Used in VoltQuant, AIbiomed, Autonomous ML Lab & EvoQuant",
  },
  {
    domain: "Embedded & Hardware",
    skills: ["Formula Student EV Integration", "STM32 / ESP32 (DAQ)", "Gowin Tang Nano 20K FPGA (VoltQuant)", "SPI / I²C / CAN Concepts", "Hardware-in-the-Loop Testing"],
    evidenceHref: "/work/voltquant",
    note: "Team Fateh EV builds & VoltQuant capstone hardware bench",
  },
  {
    domain: "Languages & Web",
    skills: ["Python", "TypeScript", "C / C++", "Verilog", "React", "Next.js", "TailwindCSS", "Vite"],
    evidenceHref: "/work/team-fateh-portal",
    note: "Team Fateh Next.js portal (teamfateh.com) & this site",
  },
];

const CURIOSITY_CARDS = [
  {
    id: "origin",
    label: "How I work",
    sticker: boyHiBody,
    headline: "Start with what broke in the real world.",
    body: "Whether it is a wiring loom issue at Formula Bharat or a suspicious 0.9982 AUC score in a notebook, I usually find the interesting work by tracing down why something didn't behave the way the textbook promised.",
  },
  {
    id: "honesty",
    label: "Keeping losses visible",
    sticker: boyShrugging,
    headline: "When simple baselines win, say so.",
    body: "On VoltQuant m05, Classical Ridge beat our hybrid quantum network. On EvoQuant, GA and PSO both posted negative validation Sharpe. Leaving those results in the writeups makes the wins worth reading.",
  },
  {
    id: "offclock",
    label: "Outside engineering",
    sticker: boyYay,
    headline: "Pit testing, Easter eggs & a 3D keyboard car.",
    body: "Besides ML pipelines and Formula Student racecars, I sneaked F1 Easter eggs and reaction games into teamfateh.com, and built a fun keyboard-drivable 3D car over on /sandbox.",
  },
];

export function AboutPage() {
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
              Thapar Institute &apos;27 · Patiala
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#18181b] leading-tight">
              {PROFILE.name}
            </h1>
            <p className="text-base sm:text-lg text-[#3f3f46] max-w-2xl leading-relaxed">
              I&apos;m in my final year of {PROFILE.educationConfirmed.degree} at{" "}
              <strong className="text-[#18181b]">{PROFILE.educationConfirmed.institution}</strong> ({PROFILE.educationConfirmed.cgpa} CGPA, graduating {PROFILE.educationConfirmed.graduation}) alongside an online{" "}
              <strong className="text-[#18181b]">{PROFILE.secondaryEducation.degree}</strong> at{" "}
              <strong className="text-[#18181b]">{PROFILE.secondaryEducation.institution}</strong>. Most of my time goes into STM32/ESP32 telemetry, ML pipelines, and managing Team Fateh Electric.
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
            <p className="text-base text-[#3f3f46]">{PROFILE.fatehRole}</p>
            <Link href="/leadership" className="inline-flex items-center gap-1 font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline pt-1">
              <span>Team &amp; vehicles (40–50 engineers)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="border-b border-black/10">
        <div className="site-container py-12 space-y-6">
          <h2 id="skills-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]">
            Tools I&apos;ve actually shipped things with
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SKILL_GROUPS.map((g) => (
              <div key={g.domain} className="space-y-3 border-t border-black/15 pt-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#18181b]">{g.domain}</h3>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono-tabular text-xs sm:text-sm text-[#3f3f46]">
                    {g.skills.map((s) => (
                      <span key={s}>· {s}</span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#52525b]">{g.note}</p>
                </div>
                <Link href={g.evidenceHref} className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1 pt-2">
                  <span>Related work</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Contact links">
        <div className="site-container py-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#18181b]">Say hello</h2>
            <p className="text-sm text-[#52525b]">Happy to chat about engineering projects, internships, or graduate roles.</p>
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
