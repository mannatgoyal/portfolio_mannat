"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolioData";
import { AttributionBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";

const RESEARCH_HIGHLIGHTS = [
  {
    id: "vq-capstone",
    status: "Capstone Research",
    title: "VoltQuant: Hybrid Quantum-Classical Battery Safety & Hardware Auth",
    summary:
      "Pairs hybrid VQC/LSTM/RF cell-degradation prediction with an ESP32 + Gowin Tang Nano 20K FPGA AES-128-CMAC hardware verifier. Quantum models benchmarked in PennyLane simulator; hardware verification demonstrated at bench scale. Pre-publication manuscript details reserved prior to submission.",
    href: "https://github.com/Gunika19/voltquant.capstone",
    hrefLabel: "Gunika19/voltquant.capstone",
    caseHref: "/work/voltquant",
  },
  {
    id: "aibiomed-ticsr",
    status: "TICSR 2026 Presentation",
    title: "Multimodal CKD Risk Stratification (BioBERT + Clinical Biomarkers)",
    summary:
      "Fuses BioBERT v1.1 drug-label embeddings with clinical labs in XGBoost under strict 5-fold stratified cross-validation (0.8227 ± 0.0411 ROC-AUC). Additional ablation & validation scripts available on request.",
    href: "https://github.com/mannatgoyal",
    hrefLabel: "mannatgoyal GitHub",
    caseHref: "/work/aibiomed-ckd",
  },
  {
    id: "evoquant-study",
    status: "Quantitative ML Research",
    title: "EvoQuant: Walk-Forward Strategy Audit (Grid Search vs. GA vs. PSO)",
    summary:
      "Benchmarks Grid Search, Genetic Algorithms, and Particle Swarm Optimization across historical market regimes using strict train/validation/test separation to study out-of-sample generalization.",
    href: "https://github.com/mannatgoyal/EvoQuant",
    hrefLabel: "mannatgoyal/EvoQuant",
    caseHref: "/work/evoquant",
  },
];

export default function ResearchPage() {
  const researchStudies = CASE_STUDIES.filter(
    (c) => c.category === "ai-ml-research",
  );

  return (
    <div className="site-container py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside aria-label="Research sections" className="lg:col-span-3 lg:sticky lg:top-20 space-y-3">
          <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#5c5c66]">
            Research Index
          </div>
          <nav className="flex lg:flex-col flex-wrap gap-1.5 font-mono-tabular text-xs">
            <a href="#highlights" className="px-2.5 py-1.5 rounded bg-[#efece4] text-[#16161a] font-semibold">
              01 // Highlights
            </a>
            <a href="#studies" className="px-2.5 py-1.5 rounded text-[#4a4a52] hover:bg-[#efece4]">
              02 // Research Projects
            </a>
          </nav>

          <div className="p-3.5 rounded-lg bg-[#fff8ed] border border-[#ddd6ca] text-xs text-[#4a4a52] leading-relaxed">
            Pre-publication manuscripts, detailed ablation sweeps, and private notebooks are reserved intentionally and shared during interviews.
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-10 min-w-0">
          <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
            <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              RESEARCH HUB // OUTCOMES &amp; HIGH-LEVEL PROOF
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
              AI, Quantum ML &amp; Quantitative Research
            </h1>
            <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
              High-level methodologies, headline outcomes, and public repositories across battery safety, clinical NLP, bounded MCP tooling, and market strategy audits.
            </p>
          </header>

          <section id="highlights" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#16161a]">
              01 // Selected Research &amp; Presentations
            </h2>
            <div className="space-y-4">
              {RESEARCH_HIGHLIGHTS.map((item) => (
                <article key={item.id} className="pub-card p-5 space-y-2.5">
                  <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    {item.status}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#16161a] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed">{item.summary}</p>
                  <div className="flex flex-wrap gap-3 pt-1 font-mono-tabular text-xs">
                    <Link href={item.caseHref} className="font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1">
                      <span>High-level summary</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4a4a52] hover:text-[#16161a] inline-flex items-center gap-1"
                    >
                      <span>{item.hrefLabel}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="studies" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#16161a]">
              02 // AI, ML &amp; Systems Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {researchStudies.map((study) => (
                <article key={study.slug} className="pub-card pub-card-interactive p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    {study.headlineStat && <AttributionBadge type={study.headlineStat.attribution} />}
                    <h3 className="font-display font-bold text-lg text-[#16161a]">
                      <Link href={`/work/${study.slug}`} className="hover:text-[#c2410c]">
                        {study.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#4a4a52] leading-relaxed"><RichText text={study.summary} /></p>
                    {study.headlineStat && (
                      <div className="p-2.5 rounded bg-[#f7f4ee] border border-[#ddd6ca] font-mono-tabular text-xs">
                        <span className="text-[#5c5c66]">{study.headlineStat.label}: </span>
                        <span className="font-bold text-[#16161a]">{study.headlineStat.value}</span>
                      </div>
                    )}
                  </div>
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex items-center gap-1 font-mono-tabular text-xs font-semibold text-[#c2410c] hover:underline"
                  >
                    <span>Read overview</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
