"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolioData";
import { AttributionBadge, EvidenceStatusBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";

const RESEARCH_MANUSCRIPTS = [
  {
    id: "vq-ieee-draft",
    status: "Working IEEE Manuscript (Pre-Submission · Nov 2026)",
    title:
      "VoltQuant: Synthesizing Hybrid Quantum Machine Learning and Hardware Root-of-Trust for Electric Vehicle Battery Safety",
    authors:
      "Gunika Sohal*, Mannat Goyal (Dept. of CSED, TIET), Mehak Chohan, Drishti Mittal, Jeeya Ahuja, Dr. Neeru Jindal",
    summary:
      "Pairs physics-guided ΔQ(V) prognostics with a Gowin GW2AR-18C FPGA AES-128-CMAC verifier. Software circuits run on PennyLane classical simulator; completed bench prototype uses SPI Mode 0 + NIST test key, while eFuse provisioning, 500 ms watchdog, CAN-FD migration, and 4-fold 4q hybrid LOCO remain planned future work.",
    href: "https://github.com/Gunika19/voltquant.capstone",
    hrefLabel: "Gunika19/voltquant.capstone",
    caseHref: "/work/voltquant",
  },
  {
    id: "aibiomed-ticsr",
    status: "TICSR 2026 Research Presentation (Apr 2026) + Leakage Audit",
    title:
      "Multimodal CKD Risk Stratification: Fusing BioBERT-Encoded Drug Labels with Clinical Biomarkers using XGBoost",
    authors: "Mannat Goyal (Sole Repository Author & Auditor)",
    summary:
      "Fuses 37 ANOVA clinical variables with PCA-16 BioBERT v1.1 drug-text vectors (53 dims). Clean 5-fold stratified CV yields 0.8227 ± 0.0411 ROC-AUC; audit isolates how pre-split SMOTE inflated earlier runs to 0.9982 AUC and quarantines Cohort 2 (100%) as monograph target leakage.",
    href: "https://github.com/mannatgoyal",
    hrefLabel: "mannatgoyal GitHub",
    caseHref: "/work/aibiomed-ckd",
  },
  {
    id: "evoquant-note",
    status: "Quantitative Negative-Control Empirical Study (2026)",
    title: "Overfitting & Stagnation Audit: Grid Search vs. GA vs. PSO on SPY (2015–2022)",
    authors: "Mannat Goyal (Sole Author)",
    summary:
      "Audits 8,498 MA-crossover configurations over yfinance SPY data with strict train/validation/test isolation. GA (4.53s) and PSO (17.26s) accelerate search over Grid Search (230.51s) yet all post negative OOS Validation Sharpe (-0.2862 to -0.2152).",
    href: "https://github.com/mannatgoyal/EvoQuant",
    hrefLabel: "mannatgoyal/EvoQuant",
    caseHref: "/work/evoquant",
  },
];

export default function ResearchPage() {
  const voltquant = CASE_STUDIES.find((c) => c.slug === "voltquant");
  const classicalVsQuantumTable = voltquant?.dataTables?.find(
    (t) => t.id === "classical-vs-quantum-audit",
  );
  const researchStudies = CASE_STUDIES.filter(
    (c) => c.category === "ai-ml-research" && c.slug !== "voltquant",
  );

  return (
    <div className="site-container py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside aria-label="Research sections" className="lg:col-span-3 lg:sticky lg:top-20 space-y-3">
          <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#5c5c66]">
            Research Index
          </div>
          <nav className="flex lg:flex-col flex-wrap gap-1.5">
            <a href="#manuscripts" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              01 Manuscripts &amp; Status
            </a>
            <a href="#voltquant-evidence" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              02 VoltQuant Canonical Table
            </a>
            <a href="#quantum-vs-classical" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              03 Classical vs Quantum
            </a>
            <a href="#research-studies" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              04 AI/ML &amp; Audit Studies
            </a>
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-10 min-w-0">
          <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
            <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              RESEARCH, MANUSCRIPTS &amp; EMPIRICAL AUDITS
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
              Research, Reproducibility &amp; Leakage Audits
            </h1>
            <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
              Research studies separated from software engineering builds—covering hybrid quantum-classical battery prognostics, biomedical multimodal NLP, and quantitative overfitting audits. Completed work, dataset limitations, negative controls, and planned extensions are explicitly separated.
            </p>
          </header>

          <section id="manuscripts" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#16161a]">
              01 // Manuscripts, Presentations &amp; Research Status
            </h2>
            <div className="space-y-4">
              {RESEARCH_MANUSCRIPTS.map((item) => (
                <article key={item.id} className="pub-card p-5 space-y-2.5">
                  <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    {item.status}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#16161a] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono-tabular text-xs text-[#5c5c66]">{item.authors}</p>
                  <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed">{item.summary}</p>
                  <div className="flex flex-wrap gap-3 pt-1 font-mono-tabular text-xs">
                    <Link href={item.caseHref} className="font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1">
                      <span>Case study &amp; limitations</span>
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

          {voltquant?.experimentComparisonTable && (
            <section id="voltquant-evidence" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#16161a]">
                  02 // VoltQuant Canonical Evidence Table (Tracks Kept Separate)
                </h2>
                <Link href="/work/voltquant" className="font-mono-tabular text-xs font-semibold text-[#c2410c] hover:underline">
                  Full VoltQuant Page -&gt;
                </Link>
              </div>
              {voltquant.experimentNonComparabilityNote && (
                <div className="p-3 rounded-lg bg-[#fff3eb] border border-[#c2410c]/35 text-xs text-[#9a3412] leading-relaxed">
                  <strong className="font-semibold">Non-Comparability Notice:</strong>{" "}
                  {voltquant.experimentNonComparabilityNote}
                </div>
              )}
              <div className="pub-card overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#efece4] border-b border-[#ddd6ca] font-mono-tabular text-[#4a4a52]">
                      <th className="p-3">Experiment Track</th>
                      <th className="p-3">Qubits</th>
                      <th className="p-3">Dataset &amp; Split</th>
                      <th className="p-3">Metrics</th>
                      <th className="p-3">Attribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ddd6ca]">
                    {voltquant.experimentComparisonTable.map((row) => (
                      <tr key={row.trackId} className="align-top">
                        <td className="p-3 space-y-1">
                          <div className="font-semibold text-[#16161a]">{row.architecture}</div>
                          <div className="font-mono-tabular text-[11px] text-[#5c5c66]">{row.sourceFile}</div>
                          {row.discrepancyFlag && (
                            <p className="text-[11px] text-[#9a3412] bg-[#fff3eb] p-1.5 rounded border border-[#c2410c]/30">
                              {row.discrepancyFlag}
                            </p>
                          )}
                        </td>
                        <td className="p-3 font-mono-tabular whitespace-nowrap">{row.qubits}</td>
                        <td className="p-3 text-[#4a4a52]">
                          <div>{row.dataset}</div>
                          <div className="font-mono-tabular text-[11px] text-[#5c5c66]">{row.splitProtocol}</div>
                        </td>
                        <td className="p-3 font-mono-tabular space-y-1">
                          {row.reportedMetrics.map((m) => (
                            <div key={m.label}>
                              <span className="text-[#5c5c66]">{m.label}: </span>
                              <span className="font-bold text-[#16161a]">{m.value}</span>
                            </div>
                          ))}
                        </td>
                        <td className="p-3">
                          <AttributionBadge type={row.attribution} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {classicalVsQuantumTable && (
            <section id="quantum-vs-classical" className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#16161a]">
                03 // Quantum vs. Classical Baselines &amp; Honest Limits
              </h2>
              <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed">
                Every quantum track executes on a classical PennyLane state-vector simulator (<code className="font-mono-tabular">default.qubit</code>). While VQC outperformed LSTM (<code className="font-mono-tabular">96.30%</code> vs <code className="font-mono-tabular">81.20%</code> Bal Acc) on the 23-cell NASA test split and matched/edged Ridge slightly on MIT m04 ensemble (<code className="font-mono-tabular">86.78</code> vs <code className="font-mono-tabular">88.25</code> cyc), strong classical baselines match or win on CALCE LOCO and single-seed m05.
              </p>
              <div className="pub-card overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#efece4] border-b border-[#ddd6ca] font-mono-tabular text-[#4a4a52]">
                      {classicalVsQuantumTable.headers.map((h) => (
                        <th key={h} className="p-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ddd6ca]">
                    {classicalVsQuantumTable.rows.map((r, i) => (
                      <tr key={i} className="align-top">
                        {r.map((cell, ci) => (
                          <td key={ci} className={`p-3 ${ci === 2 ? "font-mono-tabular font-semibold text-[#16161a]" : "text-[#4a4a52]"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section id="research-studies" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#16161a]">
              04 // AI, ML &amp; Quantitative Research Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {researchStudies.map((study) => (
                <article key={study.slug} className="pub-card pub-card-interactive p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <EvidenceStatusBadge status={study.evidenceStatus} />
                      {study.headlineStat && <AttributionBadge type={study.headlineStat.attribution} />}
                    </div>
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
                    <span>Inspect study &amp; limitations</span>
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
