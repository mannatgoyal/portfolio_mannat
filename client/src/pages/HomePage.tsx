import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  CASE_STUDIES,
  CATEGORY_META,
  PROFILE,
  VEHICLES,
  WRITING_ENTRIES,
} from "@/data/portfolioData";
import type { ProjectCategory } from "@/types/portfolio";
import {
  BatteryCliffToy,
  MascotStoryGuide,
  McpGuardrailToy,
  SmoteLeakageToy,
} from "@/components/SketchbookToys";
import { RichText } from "@/components/RichText";

const STACK_LANE_1 = [
  "PyTorch",
  "PennyLane",
  "XGBoost",
  "JAX",
  "BioBERT",
  "SHAP",
  "MCP SDK",
  "MLflow",
  "Scikit-Learn",
];

const STACK_LANE_2 = [
  "STM32F446ZE",
  "STM32F303K8",
  "ESP32",
  "CAN 2.0B",
  "Nextion HMI",
  "XBee Pro",
  "Orion BMS 2",
  "Rigol MSO5104",
  "Gowin FPGA",
];

function WarmMarqueeLane({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={reverse ? "animate-marquee-reverse gap-3" : "animate-marquee gap-3"}>
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="mx-1.5 inline-flex items-center px-3.5 py-1.5 rounded-full border border-black/12 bg-white font-mono-tabular text-xs sm:text-sm text-[#18181b] whitespace-nowrap shadow-[0_1px_0_rgba(0,0,0,0.03)]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const spineScaleY = useTransform(timelineProgress, [0, 1], [0.05, 1]);

  const sideProjects = CASE_STUDIES.filter((c) =>
    [
      "image-forensics",
      "cyberattack-detection",
      "evoquant",
      "trust-strategy-motorsports",
      "team-fateh-portal",
    ].includes(c.slug)
  );

  const scrollToStory = () => {
    const el = document.getElementById("story-hook");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#f6f3ec] text-[#18181b] overflow-x-clip">
      {/* ===================================================================== */}
      {/* ACT 0 // CALM INITIAL LANDING SCREEN — Same warm look, zero overload  */}
      {/* ===================================================================== */}
      <section
        aria-labelledby="hero-heading"
        className="relative h-[calc(100svh-3.5rem)] min-h-[540px] flex flex-col justify-between border-b border-black/10 pub-grid-bg"
      >
        {/* Subtle top editorial bar */}
        <div className="site-container pt-6 sm:pt-8 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tabular text-[#52525b]">
          <span>// in my build era · @mannatgoyal</span>
          <span className="inline-flex items-center gap-2 text-[#0f766e] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#0f766e]" aria-hidden="true" />
            <span>Open to Jan–Jun &apos;27 Internships</span>
          </span>
        </div>

        {/* Centered unhurried focal title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="site-container my-auto text-center max-w-4xl mx-auto space-y-5 sm:space-y-6 py-8"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-black/10 bg-white/80 font-mono-tabular text-xs text-[#52525b]">
            <span className="text-[#c2410c]" aria-hidden="true">
              /) - &apos;♡&apos; -
            </span>
            <span>Patiala · Team Fateh · TIET &amp; IITG</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-5xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] font-extrabold tracking-tight text-[#18181b] leading-[1.02]"
          >
            Mannat Goyal
          </h1>

          <p className="font-editorial italic text-2xl sm:text-4xl lg:text-[2.65rem] text-[#c2410c] font-normal leading-tight">
            AI Systems, Quantum ML &amp; Electric Racecars
          </p>

          <p className="font-mono-tabular text-xs sm:text-sm text-[#52525b] max-w-md mx-auto">
            double espresso, embedded signals &amp; late-night research tabs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={scrollToStory}
              className="pub-btn pub-btn-primary py-2.5 px-5 text-xs sm:text-sm cursor-pointer"
            >
              <span>Read the story</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link href="/work" className="pub-btn py-2.5 px-5 text-xs sm:text-sm">
              <span>Jump to Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Bottom quiet scroll cue */}
        <div className="site-container pb-5 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 font-mono-tabular text-[11px] text-[#52525b]">
          <button
            type="button"
            onClick={scrollToStory}
            className="inline-flex items-center gap-2 hover:text-[#18181b] cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#c2410c]" aria-hidden="true" />
            <span>Scroll to step through the build log</span>
          </button>
          <div className="hidden sm:flex items-center gap-4">
            <a href="#story-timeline" className="hover:text-[#18181b]">
              01 Path &amp; Story
            </a>
            <span aria-hidden="true">·</span>
            <a href="#chapter-fateh" className="hover:text-[#18181b]">
              02 Team Fateh
            </a>
            <span aria-hidden="true">·</span>
            <a href="#chapter-voltquant" className="hover:text-[#18181b]">
              03 VoltQuant
            </a>
            <span aria-hidden="true">·</span>
            <a href="#chapters-ml-heading" className="hover:text-[#18181b]">
              04 Audits &amp; Labs
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT I // THESIS HOOK + STACK MARQUEE + RESUME RIBBON                  */}
      {/* ===================================================================== */}
      <section
        id="story-hook"
        aria-label="Engineering thesis"
        className="bg-[#ede8dd] border-b border-black/10 scroll-mt-14"
      >
        <div className="site-container py-16 sm:py-24 max-w-5xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#18181b] leading-[1.08]">
              I train models to talk to{" "}
              <span className="font-editorial italic font-normal text-[#c2410c]">
                real hardware.
              </span>
            </h2>

            <div className="space-y-3.5 text-base sm:text-lg text-[#3f3f46] leading-relaxed max-w-3xl">
              <p>
                At <strong className="text-[#18181b]">Team Fateh</strong>, I went from chasing STM32 CAN signals on paddock concrete to managing 40–50 Formula Student EV engineers and a ₹45L budget.
              </p>
              <p>
                On <strong className="text-[#18181b]">VoltQuant</strong>, I led hybrid quantum-classical modeling and team integration across 23-cell NASA and MIT-Stanford tracks—keeping honest classical baselines right beside it.
              </p>
              <p>
                Solo, I built an <strong className="text-[#18181b]">8-tool MCP research lab</strong> (96/96 CI passing) and traced why pre-split SMOTE inflated CKD scores to 0.9982 before dropping to 0.8227 AUC.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono-tabular text-xs sm:text-sm text-[#52525b]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#18181b] inline-flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>github.com/mannatgoyal</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#18181b] inline-flex items-center gap-1.5"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>in/mannat-goyal28</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#18181b] inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-width clickable resume ribbon */}
        <Link
          href="/resume"
          aria-label="View interactive resume and academic credentials"
          className="block border-t border-black/15 bg-[#18181b] text-[#f6f3ec] py-3 overflow-hidden hover:bg-[#c2410c] transition-colors"
        >
          <div className="animate-marquee font-mono-tabular text-xs sm:text-sm tracking-[0.18em] uppercase">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="mx-6 whitespace-nowrap">
                VIEW RESUME ↗ &nbsp;·&nbsp; TIET B.E. CSE (8.04 CGPA · JUN &apos;27) &nbsp;·&nbsp; IITG B.SC. DS &amp; AI &nbsp;·&nbsp; OPEN TO JAN–JUN &apos;27 INTERNSHIPS
              </span>
            ))}
          </div>
        </Link>
      </section>

      {/* Moving Toolbox Strip */}
      <section aria-label="Technical toolbox" className="py-10 sm:py-12 border-b border-black/10 space-y-2.5 bg-[#f6f3ec]">
        <div className="site-container pb-1 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#52525b]">
          Tools &amp; hardware I ship with
        </div>
        <WarmMarqueeLane items={STACK_LANE_1} />
        <WarmMarqueeLane items={STACK_LANE_2} reverse />
      </section>

      {/* ===================================================================== */}
      {/* ACT II // PATH & STORY TIMELINE — Sticky title + drawn vertical rail  */}
      {/* ===================================================================== */}
      <section
        id="story-timeline"
        aria-labelledby="timeline-heading"
        className="py-16 sm:py-24 border-b border-black/10 scroll-mt-14"
      >
        <div
          ref={timelineRef}
          className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
              01 // Path &amp; Story
            </div>
            <h2
              id="timeline-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#18181b] leading-tight"
            >
              How pit floors, labs &amp; codebases converged.
            </h2>
            <p className="text-sm text-[#52525b] leading-relaxed">
              Tracing the timeline before diving into each build.
            </p>
          </div>

          <div className="lg:col-span-8 relative pl-7 sm:pl-10">
            <div aria-hidden="true" className="absolute left-2 top-2 bottom-2 w-[2px] bg-black/10" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY, transformOrigin: "top" }}
              className="absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#c2410c] via-[#0f766e] to-[#18181b]"
            />

            <div className="space-y-12">
              <div className="space-y-5">
                <div className="font-mono-tabular text-xs uppercase tracking-wider text-[#52525b]">
                  Academic Path
                </div>
                <div className="relative space-y-1">
                  <span aria-hidden="true" className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#c2410c] ring-4 ring-[#f6f3ec]" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181b]">
                    B.E., Computer Engineering · TIET Patiala
                  </h3>
                  <div className="font-mono-tabular text-xs text-[#0f766e] font-semibold">
                    8.04 CGPA · 2023 – June 2027
                  </div>
                </div>
                <div className="relative space-y-1">
                  <span aria-hidden="true" className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#0f766e] ring-4 ring-[#f6f3ec]" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181b]">
                    B.Sc. (Hons.), Data Science &amp; AI · IIT Guwahati
                  </h3>
                  <div className="font-mono-tabular text-xs text-[#52525b]">
                    Concurrent Degree Track
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="font-mono-tabular text-xs uppercase tracking-wider text-[#52525b]">
                  Engineering &amp; Leadership Story
                </div>

                <div className="relative space-y-1.5">
                  <span aria-hidden="true" className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#c2410c] ring-4 ring-[#f6f3ec]" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181b]">
                    Team Manager · Team Fateh Electric
                  </h3>
                  <div className="font-mono-tabular text-xs text-[#c2410c] font-semibold">
                    Jan 2026 – Present · 40–50 Engineers · ₹45L Budget
                  </div>
                  <p className="text-sm text-[#3f3f46] leading-relaxed">
                    Coordinating six engineering divisions, procurement, sponsor relations, Cost Real Case (23.00/25), and BPP (ReDrive &amp; Trackverse). Team results include SUPRA &apos;26 EV P3, Cost P1, EDR P2, and BPP P2.
                  </p>
                </div>

                <div className="relative space-y-1.5">
                  <span aria-hidden="true" className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#18181b] ring-4 ring-[#f6f3ec]" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181b]">
                    Electronics &amp; Data Acquisition Engineer · Team Fateh
                  </h3>
                  <div className="font-mono-tabular text-xs text-[#52525b]">
                    Oct 2023 – Dec 2025 · TUFF 16 (IC) → TUFF 17 &amp; TUFF 18 (EV)
                  </div>
                  <p className="text-sm text-[#3f3f46] leading-relaxed">
                    Integrated STM32/ESP32 CAN telemetry, wheel speed &amp; damper pots, Nextion driver HMI, XBee ground telemetry, and Rigol MSO5104 CAN decoding—alongside halted custom BMS R&amp;D and SUPRA &apos;25 P1 Design (team).
                  </p>
                </div>

                <div className="relative space-y-1.5">
                  <span aria-hidden="true" className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-[#0f766e] ring-4 ring-[#f6f3ec]" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181b]">
                    Project Lead · VoltQuant &amp; Independent AI Infrastructure
                  </h3>
                  <div className="font-mono-tabular text-xs text-[#52525b]">
                    2025 – 2026 · Hybrid Quantum ML, MCP Orchestration &amp; Leakage Audits
                  </div>
                  <p className="text-sm text-[#3f3f46] leading-relaxed">
                    Led VoltQuant integration alongside four teammates&apos; data &amp; FPGA CMAC hardware, built the 8-tool Autonomous ML Research Lab (96/96 tests), and audited clinical CKD SMOTE leakage down to 0.8227 AUC.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT III // TEAM FATEH CHAPTER — Warm Stone Band & Paddock Proof       */}
      {/* ===================================================================== */}
      <section aria-labelledby="chapter-fateh" className="bg-[#ede8dd] border-b border-black/10 scroll-mt-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="site-container py-14 lg:py-16 space-y-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/15 pb-3">
            <div>
              <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
                02 // Formula Student EV &amp; Hardware
              </div>
              <h2
                id="chapter-fateh"
                className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]"
              >
                Team Fateh &amp; building electric racecars
              </h2>
            </div>
            <span className="font-mono-tabular text-xs sm:text-sm text-[#52525b]">
              Oct 2023 – Present · Electronics &amp; DAQ -&gt; Team Manager
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <figure className="sm:col-span-2 space-y-1.5">
                <img
                  src="./assets/team-fateh/action_1.jpg"
                  alt="Team Fateh engineers troubleshooting laptops in Pit 04 paddock bay at Formula Bharat"
                  className="w-full h-52 sm:h-60 object-cover rounded-xl"
                  loading="lazy"
                />
                <figcaption className="text-xs text-[#52525b]">
                  Formula Bharat Pit 04 — debugging harnesses, firmware, and scrutineering prep on the paddock floor.
                </figcaption>
              </figure>
              <img
                src="./assets/team-fateh/daq_pcb_installed.jpg"
                alt="Mounted TUFF 18 DAQ enclosure showing custom FATEH SKUNK WORKS PCB and STM32 Nucleo"
                className="w-full h-40 object-cover rounded-xl border border-black/10"
                loading="lazy"
              />
              <img
                src="./assets/team-fateh/testing_1.jpg"
                alt="Team Fateh EV campus shakedown on Hoosier slicks"
                className="w-full h-40 object-cover rounded-xl border border-black/10"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#3f3f46] leading-relaxed">
                From campus night shakedowns and STM32 carrier boards to running Cost Real Case (23.00/25), BPP (ReDrive &amp; Trackverse), and six engineering divisions across TUFF 17, 18, and 19.
              </p>

              <div className="flex flex-wrap gap-2 font-mono-tabular text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#0f766e]/12 text-[#0f766e] font-semibold">
                  SUPRA &apos;26 (Team): EV P3 · Cost P1 · EDR P2 · BPP P2
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#c2410c]/12 text-[#c2410c] font-semibold">
                  SUPRA &apos;25: P1 Design · FB &apos;26 Real Case: 23/25
                </span>
              </div>

              <div className="divide-y divide-black/15 border-y border-black/15">
                {VEHICLES.map((v) => (
                  <div key={v.id} className="py-2 flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-display font-bold text-base text-[#18181b]">{v.id}</span>
                    <span className="font-mono-tabular text-[#52525b]">{v.season}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link href="/work/formula-student-ev" className="pub-btn pub-btn-primary py-2 px-4 text-xs sm:text-sm">
                  <span>EV case study (18 visuals)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/leadership" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                  <span>Fleet &amp; team</span>
                </Link>
                <a
                  href={PROFILE.teamFatehSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pub-btn py-2 px-4 text-xs sm:text-sm"
                >
                  <span>teamfateh.com</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs text-[#52525b]">
                Private DAQ repo stays confidential; TUFF 18 cleared Accumulator &amp; Mech TI at FB/SUPRA &apos;26 (stopped at brake test before dynamics).
              </p>
            </div>
          </div>

          {/* Interactive field-notes beat guide cleanly placed at end of Story */}
          <div className="pt-6 border-t border-black/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-1">
              <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#0f766e]">
                Unfiltered Field Notes
              </div>
              <p className="text-sm text-[#52525b]">
                Cycle through five quick behind-the-scenes beats across hardware, quant &amp; audits.
              </p>
            </div>
            <div className="lg:col-span-8 bg-[#f6f3ec] rounded-xl border border-black/10 p-4 sm:p-5">
              <MascotStoryGuide />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* ACT IV // VOLTQUANT — Warm Dark Slate Lab Band (Signature Contrast)   */}
      {/* ===================================================================== */}
      <section aria-labelledby="chapter-voltquant" className="bg-[#1c1d21] text-[#f6f3ec] scroll-mt-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="site-container py-14 lg:py-16 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 pb-3">
            <div>
              <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#f59e0b]">
                03 // Signal to Noise
              </div>
              <h2
                id="chapter-voltquant"
                className="font-display text-2xl sm:text-3xl font-bold text-[#f6f3ec]"
              >
                VoltQuant: catching battery dropoffs early
              </h2>
            </div>
            <span className="font-mono-tabular text-xs sm:text-sm text-[#a1a1aa]">
              Project Lead · Team Capstone
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#e4e4e7] leading-relaxed">
                Aged lithium cells plunge from <strong className="text-[#f59e0b]">3.00V to 2.75V in 13.2–72.8 seconds</strong> on CALCE tests. Together with Gunika Sohal, Drishti Mittal, Jeeya Ahuja, and Mehak Chohan, we paired battery prognostics with an ESP32 and Gowin Tang Nano 20K FPGA alert authenticator.
              </p>
              <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                I handled integration and hybrid QML modeling while teammates handled data pipelines, evaluation, and 0.44 µs FPGA RTL. Across separate tracks, VQC hit <code className="text-[#f59e0b]">96.30%</code> Bal Acc on 23 NASA cells (LSTM: <code className="text-[#f59e0b]">81.20%</code>), MIT LFP hit <code className="text-[#f59e0b]">86.78</code> cyc RMSE, and Classical Ridge (<code className="text-[#f59e0b]">88.25 cyc</code>) beat PG-HQML on <code className="text-[#f59e0b]">m05</code>.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/work/voltquant"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f59e0b] text-[#18181b] font-semibold text-xs sm:text-sm hover:bg-white transition-colors"
                >
                  <span>VoltQuant writeup</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/research#voltquant-evidence"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white text-xs sm:text-sm font-semibold hover:border-white transition-colors"
                >
                  <span>Track comparison table</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BatteryCliffToy />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* ACT V // AUTONOMOUS ML LAB & AIBIOMED AUDIT                           */}
      {/* ===================================================================== */}
      <section aria-labelledby="chapters-ml-heading" className="border-b border-black/10 scroll-mt-14">
        <div className="site-container py-14 lg:py-18 space-y-8">
          <div className="space-y-1">
            <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#0f766e]">
              04 // Guardrails &amp; Audits
            </div>
            <h2
              id="chapters-ml-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]"
            >
              Auditing the pipeline before trusting the score
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38 }}
              className="space-y-4"
            >
              <h3 className="font-display text-xl lg:text-2xl font-bold text-[#18181b]">
                <Link href="/work/autonomous-ml-lab" className="hover:text-[#c2410c] transition-colors">
                  Autonomous ML Research Lab -&gt;
                </Link>
              </h3>
              <p className="text-base text-[#3f3f46] leading-relaxed">
                Built solo around a simple constraint: an orchestration loop should never guess or hallucinate metrics. Every run goes through 8 typed Python MCP tools (96/96 CI tests) with MLflow parent/child lineage.
              </p>
              <McpGuardrailToy />
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: 0.08 }}
              className="space-y-4"
            >
              <h3 className="font-display text-xl lg:text-2xl font-bold text-[#18181b]">
                <Link href="/work/aibiomed-ckd" className="hover:text-[#c2410c] transition-colors">
                  CKD Risk &amp; BioBERT Leakage Audit -&gt;
                </Link>
              </h3>
              <p className="text-base text-[#3f3f46] leading-relaxed">
                Independent project pairing 37 clinical labs with BioBERT v1.1 embeddings and SHAP, plus an audit tracing why naive SMOTE oversampling produced inflated 0.9982 scores before honest 0.8227 CV:
              </p>
              <SmoteLeakageToy />
            </motion.article>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT VI // LATE-NIGHT TABS, WRITING & 3D CAR SANDBOX                   */}
      {/* ===================================================================== */}
      <section aria-labelledby="pockets-heading" className="bg-[#ede8dd]">
        <div className="site-container py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-black/15 pb-3">
              <h2 id="pockets-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181b]">
                Vision, Security, Strategy &amp; Quant
              </h2>
              <Link href="/work" className="text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline">
                Browse everything -&gt;
              </Link>
            </div>

            <div className="divide-y divide-black/10">
              {sideProjects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="block py-3 group">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-base text-[#18181b] group-hover:text-[#c2410c] transition-colors">
                      {p.title}
                    </span>
                    {p.headlineStat && (
                      <span className="font-mono-tabular text-xs font-semibold text-[#0f766e] shrink-0">
                        {p.headlineStat.value}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#52525b] mt-0.5 line-clamp-1">
                    <RichText text={p.subtitle} />
                  </p>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-mono-tabular">
              {(Object.keys(CATEGORY_META) as ProjectCategory[]).map((cat) => (
                <Link
                  key={cat}
                  href={`/work?category=${cat}`}
                  className="text-[#52525b] hover:text-[#c2410c] underline decoration-black/20 underline-offset-4"
                >
                  {CATEGORY_META[cat].shortLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-black/12 bg-[#f6f3ec] p-5 space-y-3">
              <div className="flex items-center justify-between font-mono-tabular text-xs text-[#0f766e] font-semibold">
                <span>SIDE BRANCH // 3D PLAYGROUND</span>
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#18181b]">
                Drive the 3D Keyboard Car
              </h3>
              <p className="text-sm text-[#52525b] leading-relaxed">
                Three.js + Cannon.js driving toy with WASD/arrow controls, isolated cleanly so it never slows down the portfolio.
              </p>
              <Link href="/sandbox" className="pub-btn py-2 px-4 text-xs font-semibold">
                <span>Open /sandbox</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-black/15 pb-2">
                <h3 className="font-display font-bold text-base text-[#18181b]">
                  Notes &amp; Writing
                </h3>
                <Link href="/writing" className="font-mono-tabular text-xs text-[#c2410c] font-semibold hover:underline">
                  All writing -&gt;
                </Link>
              </div>
              <div className="space-y-3">
                {WRITING_ENTRIES.slice(0, 2).map((entry) => (
                  <Link
                    key={entry.id}
                    href={entry.relatedSlug ? `/work/${entry.relatedSlug}` : "/writing"}
                    className="block group border-l-2 border-black/15 pl-3 hover:border-[#c2410c] transition-colors"
                  >
                    <div className="font-mono-tabular text-[11px] text-[#52525b]">
                      {entry.kind.replace("-", " ").toUpperCase()} · {entry.date}
                    </div>
                    <div className="font-display font-bold text-sm text-[#18181b] group-hover:text-[#c2410c]">
                      {entry.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link href="/resume" className="pub-btn pub-btn-primary py-2 px-4 text-xs sm:text-sm">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </Link>
              <Link href="/about" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                <span>About &amp; Skills</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
