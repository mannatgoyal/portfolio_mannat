import React from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolioData";
import { AttributionBadge, EvidenceStatusBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";

export function ResearchPage() {
  const voltquant = CASE_STUDIES.find((c) => c.slug === "voltquant");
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
            <a href="#voltquant-evidence" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              01 VoltQuant Canonical Table
            </a>
            <a href="#research-studies" className="px-2.5 py-1.5 rounded text-xs font-mono-tabular text-[#4a4a52] hover:bg-[#efece4] hover:text-[#16161a]">
              02 AI/ML &amp; Audit Studies
            </a>
          </nav>
        </aside>

        <div className="lg:col-span-9 space-y-10 min-w-0">
          <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
            <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              RESEARCH &amp; CANONICAL EVIDENCE
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
              Research, Reproducibility &amp; Leakage Audits
            </h1>
            <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
              Consolidated empirical evidence across battery prognostics, clinical multimodal NLP, bounded MCP research automation, and quantitative overfitting audits. Discrepancies and negative controls are preserved explicitly.
            </p>
          </header>

          {voltquant?.experimentComparisonTable && (
            <section id="voltquant-evidence" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#16161a]">
                  01 // VoltQuant Canonical Evidence Table (4-Qubit vs 8-Qubit Unmerged)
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

          <section id="research-studies" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#16161a]">
              02 // AI, ML &amp; Quantitative Research Studies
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
