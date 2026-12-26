"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileCode2,
  Maximize2,
  Wrench,
  X,
} from "lucide-react";
import { CASE_STUDIES, CATEGORY_META } from "@/data/portfolioData";
import type { AttributionType, VisualAsset } from "@/types/portfolio";
import { AttributionBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";
import { VoltQuantHldDiagram } from "@/components/VoltQuantHldDiagram";
import {
  AutonomousMlArchitectureDiagram,
  AIbiomedPipelineDiagram,
  TeamFatehSystemDiagram,
} from "@/components/FlagshipInteractiveDiagrams";

import { resolveAssetUrl } from "@/lib/assets";

const SLUG_ALIASES: Record<string, string> = {
  "hql-quantum-algo": "voltquant",
  "fateh-daq": "formula-student-ev",
  "custom-bms": "formula-student-ev",
  "cost-manufacturing-fb26": "formula-student-ev",
  "formula-bharat-bpp": "formula-student-ev",
};

export function CaseStudyClient() {
  const params = useParams<{ slug?: string }>();
  const rawSlug = params?.slug;
  const slug = rawSlug ? (SLUG_ALIASES[rawSlug] ?? rawSlug) : undefined;
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  const [zoomedAsset, setZoomedAsset] = useState<VisualAsset | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeLightboxRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (study) {
      document.title = `${study.title} — Engineering Case Study | Mannat Goyal`;
    }
  }, [study]);

  useEffect(() => {
    if (!zoomedAsset) return;
    closeLightboxRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setZoomedAsset(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomedAsset]);

  if (!study) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#16161a]">Case study not found</h1>
        <p className="text-sm text-[#4a4a52]">
          No project matched slug &ldquo;{slug}&rdquo;.
        </p>
        <Link href="/work" className="pub-btn text-xs">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Work Index</span>
        </Link>
      </div>
    );
  }

  const related = CASE_STUDIES.filter((c) => study.relatedSlugs.includes(c.slug));
  const architectureAssets = study.assets.filter((a) => a.kind === "architecture-diagram");
  const evidenceAssets = study.assets.filter((a) => a.kind !== "architecture-diagram");

  const hasArchitectureSection =
    Boolean(study.interactiveDiagramId) ||
    architectureAssets.length > 0 ||
    Boolean(study.architectureNodes?.length) ||
    Boolean(study.engineeringDecisions?.length);

  const hasImplementationSection =
    Boolean(study.implementationModules?.length) || Boolean(study.codeOrProtocolSnippet);

  const hasFutureOrArtifacts =
    Boolean(study.futureDevelopment?.length) || Boolean(study.supportingArtifacts?.length);

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "attribution", label: "Role & Contributions" },
    ...(hasArchitectureSection ? [{ id: "architecture", label: "Architecture" }] : []),
    ...(hasImplementationSection ? [{ id: "implementation", label: "Implementation" }] : []),
    { id: "evidence", label: "Outcomes & Visuals" },
    { id: "limitations", label: "Takeaways" },
    ...(study.futureDevelopment?.length ? [{ id: "future", label: "Next Steps" }] : []),
    ...(related.length > 0 ? [{ id: "related", label: "Related Work" }] : []),
  ].map((s, idx) => ({
    ...s,
    numberedLabel: `${String(idx + 1).padStart(2, "0")} ${s.label}`,
    numPrefix: String(idx + 1).padStart(2, "0"),
  }));

  const sectionNum = (id: string) =>
    sections.find((s) => s.id === id)?.numPrefix || "--";

  const openLightbox = (asset: VisualAsset, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setZoomedAsset(asset);
  };

  const closeLightbox = () => {
    setZoomedAsset(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <div className="site-container py-8 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold text-[#4a4a52] hover:text-[#16161a]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Work / {CATEGORY_META[study.category].shortLabel}</span>
        </Link>

        <span className="font-mono-tabular text-[11px] uppercase px-2 py-0.5 rounded bg-[#efece4] border border-[#ddd6ca] text-[#4a4a52]">
          {study.tier} dossier
        </span>
      </div>

      {/* Concept C Documentation-Style 3-Column Spine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Docs TOC */}
        <aside aria-label="On this page" className="lg:col-span-2 lg:sticky lg:top-20 space-y-3">
          <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#5c5c66]">
            On This Page
          </div>
          <nav aria-label="Case study sections" className="flex lg:flex-col flex-wrap gap-1.5">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-2.5 py-1 rounded text-xs font-mono-tabular text-[#4a4a52] hover:text-[#16161a] hover:bg-[#efece4] border border-transparent hover:border-[#ddd6ca] transition-colors"
              >
                {s.numberedLabel}
              </a>
            ))}
          </nav>
        </aside>

        {/* Center Main Content */}
        <article className="lg:col-span-7 space-y-10 min-w-0 [overflow-wrap:anywhere]">
          {/* 01 Problem & Context */}
          <header id="overview" className="space-y-4 border-b border-[#ddd6ca] pb-6 scroll-mt-24">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tabular text-[11px] uppercase px-2 py-0.5 rounded bg-[#efece4] text-[#16161a] font-semibold">
                {study.template}
              </span>
              <span className="font-mono-tabular text-xs text-[#5c5c66]">{study.timeframe}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a] tracking-tight">
              {study.title}
            </h1>
            <p className="font-editorial text-lg sm:text-xl text-[#4a4a52] leading-snug">
              <RichText text={study.subtitle} />
            </p>
            <p className="text-sm sm:text-base text-[#16161a] leading-relaxed">
              <RichText text={study.summary} />
            </p>

            {study.projectAtAGlance && (
              <section
                aria-label="Project at a Glance"
                className="pub-card bg-white p-4 sm:p-5 space-y-3 border-2 border-[#16161a]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ddd6ca] pb-2">
                  <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#c2410c]">
                    Project Snapshot
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[#5c5c66]">
                    Role &amp; Headline Outcomes
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-2.5 rounded bg-[#f7f4ee] border border-[#ddd6ca]">
                    <dt className="font-mono-tabular text-[10px] font-bold uppercase text-[#5c5c66]">
                      Problem
                    </dt>
                    <dd className="mt-1 text-[#16161a] leading-relaxed">
                      <RichText text={study.projectAtAGlance.problem} />
                    </dd>
                  </div>
                  <div className="p-2.5 rounded bg-[#f7f4ee] border border-[#ddd6ca]">
                    <dt className="font-mono-tabular text-[10px] font-bold uppercase text-[#0f766e]">
                      My Role
                    </dt>
                    <dd className="mt-1 text-[#16161a] leading-relaxed">
                      <RichText text={study.projectAtAGlance.myRole} />
                    </dd>
                  </div>
                  <div className="p-2.5 rounded bg-[#f7f4ee] border border-[#ddd6ca]">
                    <dt className="font-mono-tabular text-[10px] font-bold uppercase text-[#5c5c66]">
                      Collaborators
                    </dt>
                    <dd className="mt-1 text-[#16161a] leading-relaxed">
                      <RichText text={study.projectAtAGlance.collaborators} />
                    </dd>
                  </div>
                </dl>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="space-y-1">
                    <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#0f766e]">
                      My Contributions
                    </div>
                    <ul className="list-disc pl-4 text-[#4a4a52] space-y-1">
                      {study.projectAtAGlance.personalContributions.map((item, idx) => (
                        <li key={idx} className="leading-snug">
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#1d4ed8]">
                      Key Outcomes
                    </div>
                    <ul className="list-disc pl-4 text-[#4a4a52] space-y-1">
                      {study.projectAtAGlance.validatedOutcomes.map((item, idx) => (
                        <li key={idx} className="leading-snug">
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {study.problemStatement && (
              <div className="pub-card bg-[#f7f4ee] p-4 sm:p-5 space-y-3 mt-4">
                <div className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#c2410c]">
                  {sectionNum("overview")} // Problem Framing &amp; Engineering Stakes
                </div>
                <p className="text-sm text-[#16161a] leading-relaxed font-medium">
                  <RichText text={study.problemStatement.context} />
                </p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-[#4a4a52] space-y-1.5">
                  {study.problemStatement.whyItMatters.map((point, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <RichText text={point} />
                    </li>
                  ))}
                </ul>
                {study.problemStatement.threatOrScopeNote && (
                  <p className="pt-2 border-t border-[#ddd6ca] font-mono-tabular text-[11px] text-[#4a4a52] leading-relaxed">
                    <RichText text={study.problemStatement.threatOrScopeNote} />
                  </p>
                )}
              </div>
            )}
          </header>

          {/* 02 Role, Collaborators & Attribution Breakdown */}
          <section id="attribution" className="space-y-4 scroll-mt-24">
            <h2 className="font-display text-xl font-bold text-[#16161a]">
              {sectionNum("attribution")} // Role, Responsibilities &amp; Team Attribution
            </h2>
            <p className="text-sm text-[#4a4a52] leading-relaxed">
              <RichText text={study.roleSummary} />
            </p>

            {study.collaboratorDetails && study.collaboratorDetails.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {study.collaboratorDetails.map((collab) => (
                  <div key={collab.name} className="pub-card bg-[#f7f4ee] p-3.5 space-y-1">
                    <div className="font-display text-sm font-bold text-[#16161a]">
                      {collab.name}
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[#0f766e] font-semibold">
                      {collab.affiliation}
                    </div>
                    <p className="text-xs text-[#4a4a52] leading-relaxed">
                      <RichText text={collab.role} />
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {(Object.keys(study.attributionBreakdown) as AttributionType[]).map((attrType) => {
                const items = study.attributionBreakdown[attrType];
                if (!items || items.length === 0) return null;
                return (
                  <div key={attrType} className="pub-card p-4 space-y-2">
                    <AttributionBadge type={attrType} />
                    <ul className="list-disc pl-5 text-sm text-[#4a4a52] space-y-1.5">
                      {items.map((line, i) => (
                        <li key={i} className="leading-relaxed">
                          <RichText text={line} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 03 Architecture & Engineering Decisions */}
          {hasArchitectureSection && (
            <section id="architecture" className="space-y-5 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#16161a]">
                {sectionNum("architecture")} // System Architecture &amp; Technical Decisions
              </h2>

              {study.interactiveDiagramId === "voltquant-hld" && (
                <div className="space-y-2">
                  <VoltQuantHldDiagram />
                  <p className="font-mono-tabular text-[11px] text-[#5c5c66]">
                    Interactive tier inspector: select any tier button to review verified hardware/software boundaries (note: ESP32 firmware &amp; FPGA RTL validation are team/hardware-lead outcomes).
                  </p>
                </div>
              )}

              {study.interactiveDiagramId === "autonomous-ml-mcp" && (
                <div className="space-y-2">
                  <AutonomousMlArchitectureDiagram />
                  <p className="font-mono-tabular text-[11px] text-[#5c5c66]">
                    Interactive boundary inspector: click any architectural layer to inspect its determinism, MCP permission, or MLflow lineage contract.
                  </p>
                </div>
              )}

              {study.interactiveDiagramId === "aibiomed-fusion" && (
                <div className="space-y-2">
                  <AIbiomedPipelineDiagram />
                  <p className="font-mono-tabular text-[11px] text-[#5c5c66]">
                    Interactive pipeline &amp; audit inspector: explore clinical preprocessing, BioBERT PCA compression, clean vs. leaked metrics, and SHAP interpretation.
                  </p>
                </div>
              )}

              {study.interactiveDiagramId === "team-fateh-org" && (
                <div className="space-y-2">
                  <TeamFatehSystemDiagram />
                  <p className="font-mono-tabular text-[11px] text-[#5c5c66]">
                    Interactive season and role breakdown across vehicle builds, STM32/ESP32 DAQ, Cost Real Case &amp; BPP, and team leadership.
                  </p>
                </div>
              )}

              {architectureAssets.map((asset) => (
                <figure key={asset.id} className="pub-card overflow-hidden bg-white">
                  <div className="relative bg-[#f7f4ee] p-2 sm:p-3">
                    <img
                      src={resolveAssetUrl(asset.src)}
                      alt={asset.alt}
                      className="w-full h-auto rounded border border-[#ddd6ca] object-contain"
                      decoding="async"
                    />
                    <button
                      type="button"
                      onClick={(e) => openLightbox(asset, e.currentTarget)}
                      aria-label={`Inspect full size: ${asset.caption}`}
                      className="mt-2 inline-flex items-center gap-1.5 rounded border border-[#ddd6ca] bg-white px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#16161a] hover:border-[#16161a] cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3 text-[#c2410c]" aria-hidden="true" />
                      <span>Expand Schematic</span>
                    </button>
                  </div>
                  <figcaption className="p-3.5 text-xs text-[#4a4a52] border-t border-[#ddd6ca] space-y-1">
                    <div>
                      <RichText text={asset.caption} />
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[#5c5c66]">
                      Source artifact: {asset.sourceRepo}
                    </div>
                  </figcaption>
                </figure>
              ))}

              {study.architectureNodes && study.architectureNodes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {study.architectureNodes.map((node) => (
                    <div key={node.id} className="pub-card p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-[11px] font-bold text-[#c2410c]">
                          {node.step}
                        </span>
                        <span className="font-mono-tabular text-[10px] px-1.5 py-0.5 rounded bg-[#efece4] border border-[#ddd6ca] text-[#4a4a52] uppercase">
                          {node.status}
                        </span>
                      </div>
                      <h3 className="font-display text-sm font-bold text-[#16161a]">
                        {node.label}
                      </h3>
                      <div className="font-mono-tabular text-[11px] text-[#0f766e]">
                        {node.protocolOrTech}
                      </div>
                      <p className="text-xs text-[#4a4a52] leading-relaxed">{node.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {study.engineeringDecisions && study.engineeringDecisions.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold text-[#16161a]">
                    Key Trade-offs &amp; Architectural Decisions
                  </h3>
                  {study.engineeringDecisions.map((dec) => (
                    <div key={dec.id} className="pub-card p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#16161a]">
                          {dec.topic}
                        </span>
                        <AttributionBadge type={dec.attribution} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="p-2.5 rounded bg-[#ecfdf5] border border-[#0f766e]/25">
                          <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#0f766e] mb-0.5">
                            Chosen Approach
                          </div>
                          <div className="text-[#16161a] font-medium">
                            <RichText text={dec.chosen} />
                          </div>
                        </div>
                        <div className="p-2.5 rounded bg-[#f7f4ee] border border-[#ddd6ca]">
                          <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#5c5c66] mb-0.5">
                            Rejected Alternative
                          </div>
                          <div className="text-[#4a4a52]">
                            <RichText text={dec.alternativeRejected} />
                          </div>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed">
                        <RichText text={dec.rationale} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 04 Implementation Details */}
          {hasImplementationSection && (
            <section id="implementation" className="space-y-4 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#16161a]">
                {sectionNum("implementation")} // Implementation Details
              </h2>

              {study.implementationModules && study.implementationModules.length > 0 && (
                <div className="space-y-3">
                  {study.implementationModules.map((mod) => (
                    <div key={mod.id} className="pub-card p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-mono-tabular text-[11px] uppercase text-[#c2410c] font-semibold">
                            {mod.layer}
                          </div>
                          <h3 className="font-display text-base font-bold text-[#16161a]">
                            {mod.name}
                          </h3>
                        </div>
                        <AttributionBadge type={mod.attribution} />
                      </div>
                      <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#4a4a52] bg-[#f7f4ee] border border-[#ddd6ca] rounded px-2 py-0.5 max-w-full overflow-x-auto">
                        <FileCode2 className="w-3.5 h-3.5 text-[#0f766e] shrink-0" aria-hidden="true" />
                        <span>{mod.fileOrModule}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4a4a52] leading-relaxed">
                        <RichText text={mod.summary} />
                      </p>
                      <ul className="list-disc pl-5 text-xs text-[#16161a] space-y-1 font-mono-tabular">
                        {mod.keySpecs.map((spec, idx) => (
                          <li key={idx}>
                            <RichText text={spec} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {study.codeOrProtocolSnippet && (
                <div className="pub-card overflow-hidden bg-[#111317] text-[#f7f4ee] border-[#16161a]">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#1b1f26] border-b border-[#2c313c]">
                    <span className="font-mono-tabular text-xs font-semibold text-[#f7f4ee]">
                      {study.codeOrProtocolSnippet.title.replace(/`/g, "")}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#ddd6ca]">
                      {study.codeOrProtocolSnippet.sourceFile}
                    </span>
                  </div>
                  <div className="overflow-x-auto p-4" tabIndex={0} aria-label={study.codeOrProtocolSnippet.title}>
                    <pre className="font-mono-tabular text-[11px] sm:text-xs leading-relaxed text-[#efeae0] whitespace-pre">
                      <code>{study.codeOrProtocolSnippet.code}</code>
                    </pre>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 05 Outcomes & Visual Proof */}
          <section id="evidence" className="space-y-5 scroll-mt-24">
            <h2 className="font-display text-xl font-bold text-[#16161a]">
              {sectionNum("evidence")} // Outcomes &amp; Visual Proof
            </h2>

            {study.headlineStat && (
              <div className="pub-card bg-[#f7f4ee] p-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-xs uppercase text-[#5c5c66]">
                  {study.headlineStat.label}
                </span>
                <span className="font-display text-lg font-bold text-[#16161a]">
                  {study.headlineStat.value}
                </span>
              </div>
            )}

            {evidenceAssets.length > 0 && (() => {
              const useTwoColGrid =
                evidenceAssets.length > 1 &&
                evidenceAssets.every(
                  (a) => a.kind === "photo" || a.kind === "hardware-ui"
                );
              return (
              <div
                className={`grid gap-4 ${
                  useTwoColGrid ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {evidenceAssets.map((asset) => {
                  const isPhoto = asset.kind === "photo";
                  const isHardwareUi = asset.kind === "hardware-ui";
                  const imgSizeClass = isPhoto
                    ? "h-52 object-cover"
                    : isHardwareUi && useTwoColGrid
                      ? "h-52 object-contain bg-[#0e1014]"
                      : "h-auto object-contain";
                  const expandLabel = isPhoto
                    ? "Expand Photo"
                    : isHardwareUi
                      ? "Expand Interface"
                      : "Expand Figure";
                  return (
                    <figure key={asset.id} className="pub-card overflow-hidden bg-white flex flex-col">
                      <div className="bg-[#f7f4ee] p-2 sm:p-3 flex-1 flex flex-col justify-between">
                        <img
                          src={resolveAssetUrl(asset.src)}
                          alt={asset.alt}
                          className={`w-full rounded border border-[#ddd6ca] ${imgSizeClass}`}
                          decoding="async"
                        />
                        <button
                          type="button"
                          onClick={(e) => openLightbox(asset, e.currentTarget)}
                          aria-label={`Inspect full size: ${asset.caption}`}
                          className="mt-2 self-start inline-flex items-center gap-1.5 rounded border border-[#ddd6ca] bg-white px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-[#16161a] hover:border-[#16161a] cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3 text-[#c2410c]" aria-hidden="true" />
                          <span>{expandLabel}</span>
                        </button>
                      </div>
                      <figcaption className="p-3.5 text-xs text-[#4a4a52] border-t border-[#ddd6ca]">
                        <RichText text={asset.caption} />
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
              );
            })()}

            <div className="pub-card bg-[#f7f4ee] p-4 text-xs text-[#4a4a52] leading-relaxed">
              Full experimental sweeps, configuration scripts, and detailed internal documentation are kept private on purpose and shared selectively during interviews.
            </div>
          </section>

          {/* 06 Takeaways & Scope */}
          <section id="limitations" className="space-y-4 scroll-mt-24">
            <h2 className="font-display text-xl font-bold text-[#16161a]">
              {sectionNum("limitations")} // Key Takeaways &amp; Scope
            </h2>

            {study.lessonsLearned && study.lessonsLearned.length > 0 && (
              <div className="pub-card bg-[#f7f4ee] p-4 space-y-2">
                <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#0f766e]">
                  Key Takeaways
                </div>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#16161a]">
                  {study.lessonsLearned.map((lesson, i) => (
                    <li key={i} className="leading-relaxed">
                      <RichText text={lesson} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 07 Next Steps */}
          {study.futureDevelopment && study.futureDevelopment.length > 0 && (
            <section id="future" className="space-y-4 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#16161a]">
                {sectionNum("future")} // Next Steps
              </h2>
              <div className="pub-card p-4 space-y-2">
                <AttributionBadge type="future-work" />
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4a4a52]">
                  {study.futureDevelopment.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Related */}
          {related.length > 0 && (
            <section id="related" className="space-y-3 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#16161a]">
                {sectionNum("related")} // Related Case Studies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/work/${r.slug}`}
                    className="pub-card pub-card-interactive p-4 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-display font-bold text-sm text-[#16161a]">{r.title}</div>
                      <div className="text-xs text-[#5c5c66]">{r.subtitle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#c2410c] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Right Metadata Rail */}
        <aside aria-label="Project metadata" className="lg:col-span-3 lg:sticky lg:top-20 space-y-4">
          {study.headlineStat && (
            <div className="pub-card p-4 space-y-1.5 bg-[#f7f4ee]">
              <div className="font-mono-tabular text-[11px] uppercase text-[#5c5c66]">
                {study.headlineStat.label}
              </div>
              <div className="font-mono-tabular text-xl font-bold text-[#16161a]">
                {study.headlineStat.value}
              </div>
              <div className="text-xs text-[#4a4a52]">{study.headlineStat.scope}</div>
              <div className="pt-1">
                <AttributionBadge type={study.headlineStat.attribution} />
              </div>
            </div>
          )}

          {study.collaborators && study.collaborators.length > 0 && (
            <div className="pub-card p-4 space-y-2">
              <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#5c5c66]">
                Team &amp; Co-Authors
              </div>
              <ul className="text-xs text-[#4a4a52] space-y-1">
                {study.collaborators.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pub-card p-4 space-y-2">
            <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#5c5c66]">
              Technologies &amp; Tags
            </div>
            <div className="flex flex-wrap gap-1.5">
              {study.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono-tabular text-[11px] px-2 py-0.5 rounded bg-[#f7f4ee] border border-[#ddd6ca] text-[#16161a]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {study.links.length > 0 && (
            <div className="pub-card p-4 space-y-2">
              <div className="font-mono-tabular text-[11px] font-bold uppercase text-[#5c5c66]">
                Artifacts &amp; Links
              </div>
              <div className="flex flex-col gap-2">
                {study.links.map((l) =>
                  l.kind === "internal" ? (
                    <Link
                      key={l.label}
                      href={l.href}
                      className="pub-btn py-1.5 px-3 text-xs justify-between"
                    >
                      <span>{l.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pub-btn py-1.5 px-3 text-xs justify-between"
                    >
                      <span>{l.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Accessible Full-Resolution Figure Lightbox */}
      {zoomedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16161a]/75 backdrop-blur-xs"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-white border-2 border-[#16161a] rounded-xl shadow-[6px_6px_0px_#16161a] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#f7f4ee] border-b border-[#ddd6ca]">
              <p id="lightbox-caption" className="font-mono-tabular text-xs text-[#16161a] font-semibold">
                {zoomedAsset.caption}
              </p>
              <button
                ref={closeLightboxRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close figure preview"
                className="p-1.5 rounded border border-[#ddd6ca] bg-white text-[#16161a] hover:border-[#16161a] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto p-3 sm:p-5 bg-[#f7f4ee] flex-1">
              <img
                src={resolveAssetUrl(zoomedAsset.src)}
                alt={zoomedAsset.alt}
                className="w-full h-auto max-h-[72vh] object-contain mx-auto rounded border border-[#ddd6ca] bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
