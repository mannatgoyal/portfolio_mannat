"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FileText, FolderKanban, Search, Sparkles, X } from "lucide-react";
import { CASE_STUDIES, CATEGORY_META, WRITING_ENTRIES } from "@/data/portfolioData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  group: "Pages" | "Case Studies" | "Writing";
  href: string;
  keywords: string;
  badge?: string;
}

const BASE_PAGES: PaletteItem[] = [
  {
    id: "page-home",
    title: "Home — Technical Publication",
    subtitle: "Introduction, architecture lens, flagship work, Team Fateh",
    group: "Pages",
    href: "/",
    keywords: "home overview landing systems",
  },
  {
    id: "page-work",
    title: "Work — Complete Project Index",
    subtitle: "Searchable directory across all categories & attribution",
    group: "Pages",
    href: "/work",
    keywords: "projects index archive filter",
  },
  {
    id: "page-research",
    title: "Research & Canonical Evidence",
    subtitle: "VoltQuant 4q vs 8q table, AIbiomed, Autonomous ML Lab, EvoQuant",
    group: "Pages",
    href: "/research",
    keywords: "research papers benchmarks leakage audit",
  },
  {
    id: "page-leadership",
    title: "Team Fateh Leadership & EV Fleet",
    subtitle: "Team Manager, TUFF 17/18/19, Formula Student milestones",
    group: "Pages",
    href: "/leadership",
    keywords: "team fateh management formula student tuff",
  },
  {
    id: "page-writing",
    title: "Writing & Engineering Logs",
    subtitle: "Team Fateh essays, research notes, publications",
    group: "Pages",
    href: "/writing",
    keywords: "writing blog articles essays",
  },
  {
    id: "page-about",
    title: "About & Verified Background",
    subtitle: "TIET B.E. Computer Engineering '27, capabilities, contact",
    group: "Pages",
    href: "/about",
    keywords: "about bio education thapar skills",
  },
  {
    id: "page-resume",
    title: "Resume",
    subtitle: "Structured engineering resume & contact links",
    group: "Pages",
    href: "/resume",
    keywords: "resume cv hiring",
  },
  {
    id: "page-sandbox",
    title: "3D Keyboard Car Playground",
    subtitle: "Fun Three.js + Cannon.js car you drive with keyboard keys",
    group: "Pages",
    href: "/sandbox",
    keywords: "3d webgl car sandbox keyboard game fun",
  },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const allItems = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = CASE_STUDIES.map((cs) => ({
      id: `cs-${cs.slug}`,
      title: cs.title,
      subtitle: `${CATEGORY_META[cs.category].shortLabel} · ${cs.subtitle}`,
      group: "Case Studies",
      href: `/work/${cs.slug}`,
      keywords: `${cs.title} ${cs.subtitle} ${cs.tags.join(" ")} ${cs.summary}`,
      badge: cs.tier === "flagship" ? "Flagship" : undefined,
    }));

    const writingItems: PaletteItem[] = WRITING_ENTRIES.map((w) => ({
      id: `wr-${w.id}`,
      title: w.title,
      subtitle: `${w.date} · ${w.sourceLabel}`,
      group: "Writing",
      href: w.relatedSlug ? `/work/${w.relatedSlug}` : "/writing",
      keywords: `${w.title} ${w.summary} ${w.tags.join(" ")}`,
    }));

    return [...BASE_PAGES, ...projectItems, ...writingItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(filtered.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filtered[activeIndex];
      if (selected) navigateTo(selected.href);
    }
  };

  if (!open) return null;

  const activeItem = filtered[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cmdk-title"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:pt-20"
      onKeyDown={handleKeyDown}
    >
      <div
        className="fixed inset-0 bg-[#16161a]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#ffffff] border-2 border-[#16161a] rounded-xl shadow-[6px_6px_0px_#16161a] overflow-hidden flex flex-col max-h-[78vh]">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#ddd6ca] bg-[#f7f4ee]">
          <Search className="w-4 h-4 text-[#5c5c66] shrink-0" aria-hidden="true" />
          <label htmlFor="cmdk-input" id="cmdk-title" className="sr-only">
            Search projects, research, pages, and specs
          </label>
          <input
            id="cmdk-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, FPGA, BioBERT, L9963E, MCP, EvoQuant..."
            aria-autocomplete="list"
            aria-controls="cmdk-listbox"
            aria-activedescendant={activeItem ? activeItem.id : undefined}
            className="w-full bg-transparent text-sm text-[#16161a] placeholder:text-[#6b6b73] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="p-1.5 rounded border border-[#ddd6ca] bg-white text-[#4a4a52] hover:text-[#16161a] hover:border-[#16161a] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul
          id="cmdk-listbox"
          role="listbox"
          aria-label="Search results"
          className="overflow-y-auto p-2 space-y-1 flex-1"
        >
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[#5c5c66]">
              No matching projects or pages for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => navigateTo(item.href)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[#efece4] border border-[#16161a]"
                      : "border border-transparent hover:bg-[#f7f4ee]"
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-0.5 text-[#5c5c66] shrink-0" aria-hidden="true">
                      {item.group === "Case Studies" ? (
                        <FolderKanban className="w-4 h-4" />
                      ) : item.group === "Writing" ? (
                        <FileText className="w-4 h-4" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-[#16161a] truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-mono-tabular font-semibold border bg-[#ecfdf5] text-[#065f46] border-[#0f766e]/40">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5c5c66] truncate">{item.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline font-mono-tabular text-[10px] uppercase text-[#5c5c66]">
                      {item.group}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5c5c66]" aria-hidden="true" />
                  </div>
                </li>
              );
            })
          )}
        </ul>

        <div className="px-4 py-2 border-t border-[#ddd6ca] bg-[#f7f4ee] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular text-[#5c5c66]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span>{filtered.length} entries</span>
        </div>
      </div>
    </div>
  );
}
