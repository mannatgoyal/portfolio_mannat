"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, LayoutGrid, List, Search } from "lucide-react";
import {
  CASE_STUDIES,
  CATEGORY_META,
  getWorkCounts,
} from "@/data/portfolioData";
import type { AttributionType, ProjectCategory } from "@/types/portfolio";
import { AttributionBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";

function WorkIndexInner() {
  const searchParams = useSearchParams();
  const initialCategory = useMemo(() => {
    const cat = searchParams.get("category");
    if (cat && cat in CATEGORY_META) return cat as ProjectCategory;
    return "all";
  }, [searchParams]);

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "all">(initialCategory);
  const [selectedAttribution, setSelectedAttribution] = useState<AttributionType | "all">("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const counts = useMemo(() => getWorkCounts(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CASE_STUDIES.filter((cs) => {
      if (selectedCategory !== "all" && cs.category !== selectedCategory) return false;
      if (
        selectedAttribution !== "all" &&
        !Object.keys(cs.attributionBreakdown).includes(selectedAttribution)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        cs.title.toLowerCase().includes(q) ||
        cs.subtitle.toLowerCase().includes(q) ||
        cs.summary.toLowerCase().includes(q) ||
        cs.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, selectedAttribution, query]);

  return (
    <div className="site-container py-8 sm:py-12 space-y-8">
      <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
        <div className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#c2410c]">
          WORKSPACE INDEX // CASE STUDIES &amp; PROJECTS
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
          Engineering &amp; Product Work
        </h1>
        <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
          Browse projects by discipline—every entry is backed by actual repositories, data tables, and engineering writeups.
        </p>
      </header>

      {/* Filter & Search Toolbar */}
      <section aria-label="Filter projects" className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#5c5c66] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <label htmlFor="work-search" className="sr-only">
              Filter projects by name, technology, or dataset
            </label>
            <input
              id="work-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title, MCP, Verilog, BioBERT, STM32, ResNet18..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#ddd6ca] rounded-md focus:border-[#16161a]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="attribution-filter" className="font-mono-tabular text-xs text-[#4a4a52]">
              Attribution:
            </label>
            <select
              id="attribution-filter"
              value={selectedAttribution}
              onChange={(e) => setSelectedAttribution(e.target.value as AttributionType | "all")}
              className="px-2.5 py-1.5 text-xs font-mono-tabular bg-white border border-[#ddd6ca] rounded-md"
            >
              <option value="all">All roles</option>
              <option value="personally-implemented">Personally Implemented</option>
              <option value="personally-contributed">Personally Contributed</option>
              <option value="team-achievement">Team Achievement</option>
              <option value="proposed-conceptual">Proposed / Conceptual</option>
            </select>

            <div role="group" aria-label="Layout view" className="inline-flex rounded-md border border-[#ddd6ca] bg-white p-0.5">
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono-tabular cursor-pointer ${
                  viewMode === "grid" ? "bg-[#16161a] text-white" : "text-[#4a4a52]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "table"}
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono-tabular cursor-pointer ${
                  viewMode === "table" ? "bg-[#16161a] text-white" : "text-[#4a4a52]"
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-3 py-1.5 rounded-md text-xs font-mono-tabular font-semibold border cursor-pointer transition-colors ${
              selectedCategory === "all"
                ? "bg-[#16161a] text-white border-[#16161a]"
                : "bg-white text-[#4a4a52] border-[#ddd6ca] hover:border-[#16161a]"
            }`}
          >
            All
          </button>
          {(Object.keys(CATEGORY_META) as ProjectCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono-tabular font-semibold border cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? "bg-[#16161a] text-white border-[#16161a]"
                  : "bg-white text-[#4a4a52] border-[#ddd6ca] hover:border-[#16161a]"
              }`}
            >
              {CATEGORY_META[cat].shortLabel}
            </button>
          ))}
        </div>
      </section>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="pub-card p-10 text-center space-y-3">
          <p className="text-sm text-[#4a4a52]">No projects matched the current filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSelectedAttribution("all");
              setQuery("");
            }}
            className="pub-btn text-xs"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cs) => {
            const primaryAttr = Object.keys(cs.attributionBreakdown)[0] as AttributionType | undefined;
            return (
              <article key={cs.slug} className="pub-card pub-card-interactive p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono-tabular text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#efece4] text-[#4a4a52] font-semibold">
                      {cs.tier}
                    </span>
                    {primaryAttr && <AttributionBadge type={primaryAttr} />}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#16161a]">
                      <Link href={`/work/${cs.slug}`} className="hover:text-[#c2410c]">
                        {cs.title}
                      </Link>
                    </h2>
                    <p className="font-mono-tabular text-xs text-[#5c5c66] mt-0.5"><RichText text={cs.subtitle} /></p>
                  </div>
                  <p className="text-xs text-[#4a4a52] leading-relaxed"><RichText text={cs.summary} /></p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#ddd6ca]">
                  <div className="flex flex-wrap gap-1.5">
                    {cs.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tabular text-[10px] px-1.5 py-0.5 rounded bg-[#f7f4ee] border border-[#ddd6ca] text-[#4a4a52]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/work/${cs.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-mono-tabular font-semibold text-[#c2410c] hover:underline"
                  >
                    <span>Open case study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="pub-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#efece4] border-b border-[#ddd6ca] font-mono-tabular text-[#4a4a52]">
                <th className="p-3">Project</th>
                <th className="p-3">Domain</th>
                <th className="p-3">Tier</th>
                <th className="p-3">Role</th>
                <th className="p-3">Primary Outcome / Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ddd6ca]">
              {filtered.map((cs) => {
                const rowAttr = Object.keys(cs.attributionBreakdown)[0] as AttributionType | undefined;
                return (
                <tr key={cs.slug} className="hover:bg-[#f7f4ee]">
                  <td className="p-3 font-semibold text-[#16161a]">
                    <Link href={`/work/${cs.slug}`} className="hover:text-[#c2410c] hover:underline">
                      {cs.title}
                    </Link>
                  </td>
                  <td className="p-3 text-[#4a4a52]">{CATEGORY_META[cs.category].shortLabel}</td>
                  <td className="p-3 font-mono-tabular uppercase text-[#5c5c66]">{cs.tier}</td>
                  <td className="p-3">
                    {rowAttr && <AttributionBadge type={rowAttr} />}
                  </td>
                  <td className="p-3 font-mono-tabular text-[#4a4a52]">
                    {cs.headlineStat ? `${cs.headlineStat.value} (${cs.headlineStat.scope})` : "Architecture / Overview"}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


export default function WorkPage() {
  return (
    <Suspense fallback={<div className="site-container py-12 font-mono-tabular text-xs">Loading work index...</div>}>
      <WorkIndexInner />
    </Suspense>
  );
}
