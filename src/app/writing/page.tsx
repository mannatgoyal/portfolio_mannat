"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { WRITING_ENTRIES } from "@/data/portfolioData";
import { RichText } from "@/components/RichText";
import { playClickSound } from "@/lib/audio";

type WritingFilter = "all" | "engineering-essay" | "research-note";

export default function WritingPage() {
  const [filter, setFilter] = useState<WritingFilter>("all");

  const visibleEntries = WRITING_ENTRIES.filter((entry) =>
    filter === "all" ? true : entry.kind === filter,
  );

  return (
    <div className="site-container py-8 sm:py-12 space-y-8">
      <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
        <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
          WRITING, ESSAYS &amp; METHODOLOGY NOTES
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
          Engineering Culture, Research Perspectives &amp; Technical Notes
        </h1>
        <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
          Long-form essays from Team Fateh alongside methodology and leakage-audit perspectives distilled from ML research repositories.
        </p>

        <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Filter writing by category">
          {(
            [
              { id: "all", label: "All Writing" },
              { id: "engineering-essay", label: "Team Fateh Essays" },
              { id: "research-note", label: "Research Perspectives" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playClickSound();
                  setFilter(tab.id);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-[#f6f3ec]"
                    : "bg-[#efece4] text-[#4a4a52] hover:text-[#16161a]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="writing-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#16161a] -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="space-y-4">
        {visibleEntries.map((entry) => (
          <article key={entry.id} className="pub-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[11px] text-[#5c5c66]">
                <span className="uppercase font-semibold text-[#c2410c]">
                  {entry.kind.replace("-", " ")}
                </span>
                <span>·</span>
                <span>{entry.date}</span>
                <span>·</span>
                <span>{entry.sourceLabel}</span>
              </div>
              <h2 className="font-display font-bold text-xl text-[#16161a]">{entry.title}</h2>
              <p className="text-sm text-[#4a4a52] leading-relaxed"><RichText text={entry.summary} /></p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {entry.tags.map((t) => (
                  <span key={t} className="font-mono-tabular text-[10px] px-2 py-0.5 rounded bg-[#efece4] text-[#4a4a52]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {entry.relatedSlug && (
                <Link href={`/work/${entry.relatedSlug}`} className="pub-btn py-1.5 px-3 text-xs">
                  <span>Related Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
              {entry.href && (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pub-btn py-1.5 px-3 text-xs"
                >
                  <span>Source</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
