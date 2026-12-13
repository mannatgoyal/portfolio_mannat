import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, FileText, Gamepad2, Github, Linkedin, Mail } from "lucide-react";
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

export function HomePage() {
  const webAndFunItems = CASE_STUDIES.filter((c) =>
    ["team-fateh-portal", "portfolio-3d-sandbox", "cyberattack-detection"].includes(c.slug)
  );
  const archiveMiniProjects = CASE_STUDIES.filter((c) =>
    ["evoquant", "trust-strategy-motorsports", "image-forensics"].includes(c.slug)
  );

  return (
    <div className="w-full bg-[#f6f3ec] text-[#18181b]">
      {/* 1. PERSONAL INTRO + REAL PHOTO + MASCOT */}
      <section aria-labelledby="hero-heading" className="border-b border-black/10">
        <div className="site-container py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <p className="text-xs sm:text-sm font-mono-tabular text-[#52525b] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>TIET B.E. CSE (8.04 CGPA · Jun &apos;27)</span>
              <span aria-hidden="true">·</span>
              <span>IITG B.Sc. DS &amp; AI</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0f766e] font-semibold">Open to Jan–Jun &apos;27 Internships</span>
            </p>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] xl:text-[3.05rem] font-extrabold tracking-tight text-[#18181b] leading-[1.06]"
            >
              Hey, I&apos;m Mannat. I build{" "}
              <span className="font-editorial italic font-normal text-[#c2410c]">
                AI systems, research infrastructure, quant studies &amp; EV telemetry.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#3f3f46] leading-relaxed max-w-xl">
              I combine hands-on systems implementation, leak-proof ML &amp; hybrid quantum research, and engineering leadership—building MCP experiment tooling and quantitative optimizers while managing a <strong className="text-[#18181b]">40–50 engineer Formula Student EV team</strong> (<strong className="text-[#18181b]">₹45L budget</strong>) at Team Fateh alongside STM32/ESP32 DAQ integration.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link href="/work" className="pub-btn pub-btn-primary py-2 px-4 text-xs sm:text-sm">
                <span>Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/resume" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </Link>
              <Link href="/about" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                <span>About</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5 text-xs sm:text-sm font-mono-tabular text-[#52525b]">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#18181b] inline-flex items-center gap-1.5">
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>github.com/mannatgoyal</span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#18181b] inline-flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>in/mannat-goyal28</span>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#18181b] inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Candid Testing Photo + Interactive Mascot Asides */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="relative group overflow-hidden rounded-xl">
              <img
                src="./assets/team-fateh/testing_1.jpg"
                alt="Team Fateh EV testing on Hoosier slicks on campus with a dog watching nearby"
                className="w-full h-48 sm:h-56 lg:h-[235px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <span className="px-2.5 py-0.5 rounded-full bg-[#18181b]/80 text-[#f6f3ec] backdrop-blur-xs font-mono-tabular text-[11px]">
                  Campus test run · Hoosier slicks (yes, the dog supervised)
                </span>
              </div>
            </div>
            <MascotStoryGuide />
          </motion.div>
        </div>
      </section>

      {/* 2. VOLTQUANT — Warm Dark Slate Lab Band */}
      <section aria-labelledby="chapter-voltquant" className="bg-[#1c1d21] text-[#f6f3ec]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="site-container py-10 lg:py-12 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 pb-3">
            <h2
              id="chapter-voltquant"
              className="font-display text-2xl sm:text-3xl font-bold text-[#f6f3ec]"
            >
              VoltQuant: catching battery dropoffs early
            </h2>
            <span className="font-mono-tabular text-xs sm:text-sm text-[#a1a1aa]">
              Project Lead · Team Capstone
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#e4e4e7] leading-relaxed">
                Aged lithium cells plunge from <strong className="text-[#f59e0b]">3.00V to 2.75V in 13.2–72.8 seconds</strong> on CALCE tests. Together with teammates Gunika Sohal, Drishti Mittal, Jeeya Ahuja, and Mehak Chohan, we paired battery prognostics with an ESP32 and Gowin Tang Nano 20K FPGA alert authenticator.
              </p>
              <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
                As project lead, I handled integration and hybrid QML modeling alongside teammates Gunika Sohal (pipeline/architecture), Drishti Mittal (eval/HW), and Jeeya Ahuja &amp; Mehak Chohan (0.44 µs FPGA RTL). Across separate tracks, VQC hit <code className="text-[#f59e0b]">96.30%</code> Bal Acc on our 23-cell NASA run (LSTM: <code className="text-[#f59e0b]">81.20%</code>), MIT LFP hit <code className="text-[#f59e0b]">86.78</code> cyc RMSE, and we kept <code className="text-[#f59e0b]">m05</code> where Classical Ridge (<code className="text-[#f59e0b]">88.25 cyc</code>) beat PG-HQML.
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

      {/* 3. TEAM FATEH — Paddock Photography & Divisions */}
      <section aria-labelledby="chapter-fateh" className="bg-[#ede8dd] border-y border-black/10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="site-container py-10 lg:py-12 space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/15 pb-3">
            <h2
              id="chapter-fateh"
              className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]"
            >
              Team Fateh &amp; building electric racecars
            </h2>
            <span className="font-mono-tabular text-xs sm:text-sm text-[#52525b]">
              Oct 2023 – Present · Electronics &amp; DAQ -&gt; Team Manager
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.figure
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="lg:col-span-7 space-y-2"
            >
              <img
                src="./assets/team-fateh/action_1.jpg"
                alt="Team Fateh engineers troubleshooting laptops in Pit 04 paddock bay at Formula Bharat"
                className="w-full h-56 sm:h-64 lg:h-[270px] object-cover rounded-xl"
                loading="lazy"
              />
              <figcaption className="text-xs sm:text-sm text-[#52525b]">
                Formula Bharat Pit 04 — debugging harnesses, firmware, and inspection prep on the paddock floor.
              </figcaption>
            </motion.figure>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#3f3f46] leading-relaxed">
                Started in Electronics &amp; DAQ on STM32/ESP32 telemetry through the IC-to-EV shift (TUFF 16 to TUFF 17), and now serve as Team Manager (Jan 2026–Present) for 40–50 engineers across a ₹45L budget—handling sponsors, procurement, alumni coordination, Cost Real Case (23.00/25), BPP (ReDrive &amp; Trackverse), halted BMS R&amp;D, and teamfateh.com.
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
                  <span>EV case study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/leadership" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                  <span>Fleet &amp; team</span>
                </Link>
                <a href={PROFILE.teamFatehSite} target="_blank" rel="noopener noreferrer" className="pub-btn py-2 px-4 text-xs sm:text-sm">
                  <span>teamfateh.com</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs text-[#52525b]">
                Team-private DAQ repo stays confidential; TUFF 18 cleared Accumulator &amp; Mech TI at FB/SUPRA &apos;26 (stopped at brake test before dynamics).
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. AUTONOMOUS ML LAB & AIBIOMED — Open Side-by-Side Workspace */}
      <section aria-labelledby="chapters-ml-heading" className="border-b border-black/10">
        <div className="site-container py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38 }}
            className="space-y-4"
          >
            <h2 id="chapters-ml-heading" className="font-display text-2xl lg:text-[1.75rem] font-bold text-[#18181b]">
              <Link href="/work/autonomous-ml-lab" className="hover:text-[#c2410c] transition-colors">
                Autonomous ML Research Lab -&gt;
              </Link>
            </h2>
            <p className="text-base text-[#3f3f46] leading-relaxed">
              Built solo around a simple constraint: an orchestration loop should never guess or hallucinate metrics. Every run goes through 8 typed Python MCP tools with MLflow parent/child lineage.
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
            <h2 className="font-display text-2xl lg:text-[1.75rem] font-bold text-[#18181b]">
              <Link href="/work/aibiomed-ckd" className="hover:text-[#c2410c] transition-colors">
                CKD Risk &amp; BioBERT Leakage Audit -&gt;
              </Link>
            </h2>
            <p className="text-base text-[#3f3f46] leading-relaxed">
              Independent project pairing 37 clinical labs with BioBERT v1.1 embeddings and SHAP, plus an audit tracing why naive SMOTE oversampling produced inflated 0.99+ scores:
            </p>
            <SmoteLeakageToy />
          </motion.article>
        </div>
      </section>

      {/* 5. MORE PROJECTS & WEB / CREATIVE SANDBOX */}
      <section aria-labelledby="pockets-heading" className="border-b border-black/10">
        <div className="site-container py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-black/15 pb-3">
              <h2 id="pockets-heading" className="font-display text-xl sm:text-2xl font-bold text-[#18181b]">
                Vision, Strategy &amp; Quant
              </h2>
              <Link href="/work" className="text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline">
                See everything -&gt;
              </Link>
            </div>

            <div className="divide-y divide-black/10">
              {archiveMiniProjects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="block py-3.5 group">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-base sm:text-lg text-[#18181b] group-hover:text-[#c2410c] transition-colors">
                      {p.title}
                    </span>
                    {p.headlineStat && (
                      <div className="text-right shrink-0">
                        <span className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#0f766e] block">
                          {p.headlineStat.value}
                        </span>
                        <span className="font-mono-tabular text-[10px] text-[#71717a] block">
                          Solo · {p.headlineStat.label}
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-[#52525b] mt-1 line-clamp-2">
                    <RichText text={p.summary} />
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

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-black/15 pb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181b]">
                Security &amp; Creative Side Projects
              </h2>
              <Link href="/sandbox" className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#0f766e] hover:underline">
                Drive 3D Car -&gt;
              </Link>
            </div>

            <ul className="divide-y divide-black/10 border-b border-black/10">
              {webAndFunItems.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`} className="py-3 flex items-center justify-between gap-3 group">
                    <div className="min-w-0">
                      <div className="font-display font-bold text-base text-[#18181b] group-hover:text-[#c2410c] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#52525b] truncate">
                        <RichText text={item.subtitle} />
                      </div>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#c2410c] shrink-0">
                      Read -&gt;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. WRITING & /SANDBOX */}
      <section aria-labelledby="writing-heading" className="bg-[#ede8dd]">
        <div className="site-container py-10 lg:py-12 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-black/15 pb-4">
            <h2 id="writing-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#18181b]">
              Notes &amp; Writing
            </h2>
            <div className="flex flex-wrap gap-6 font-mono-tabular text-xs sm:text-sm font-semibold">
              <Link href="/writing" className="text-[#c2410c] hover:underline">
                All writing &amp; research notes -&gt;
              </Link>
              <Link href="/sandbox" className="inline-flex items-center gap-1.5 text-[#0f766e] hover:underline">
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                <span>Fun 3D Keyboard Car (/sandbox)</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WRITING_ENTRIES.slice(0, 3).map((entry) => (
              <article key={entry.id} className="space-y-2 border-l border-black/15 pl-4">
                <div className="flex justify-between font-mono-tabular text-xs text-[#52525b]">
                  <span className="uppercase">{entry.kind.replace("-", " ")}</span>
                  <span>{entry.date}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#18181b] leading-snug">
                  {entry.title}
                </h3>
                <p className="text-sm text-[#3f3f46] leading-relaxed">{entry.summary}</p>
                {entry.relatedSlug && (
                  <Link href={`/work/${entry.relatedSlug}`} className="inline-block font-mono-tabular text-xs sm:text-sm font-semibold text-[#c2410c] hover:underline pt-1">
                    Related project -&gt;
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
