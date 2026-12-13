import React from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";
import { WRITING_ENTRIES } from "@/data/portfolioData";
import { RichText } from "@/components/RichText";

export function WritingPage() {
  return (
    <div className="site-container py-8 sm:py-12 space-y-8">
      <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
        <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
          WRITING &amp; PUBLICATIONS ({WRITING_ENTRIES.length} VERIFIED ENTRIES)
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
          Engineering Logs, Research Notes &amp; Writing
        </h1>
        <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
          Engineering essays and machine learning methodology notes backed by repository documentation.
        </p>
      </header>

      <div className="space-y-4">
        {WRITING_ENTRIES.map((entry) => (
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
