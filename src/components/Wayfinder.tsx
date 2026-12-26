"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Wifi, BatteryCharging, Sparkles } from "lucide-react";

export interface WayfinderAct {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  accent: string;
}

export const WAYFINDER_ACTS: WayfinderAct[] = [
  { id: "act-01", number: "01", label: "#hello", shortLabel: "Intro", accent: "#FF6B4A" },
  { id: "act-02", number: "02", label: "#engineering", shortLabel: "Work", accent: "#2D5BFF" },
  { id: "act-03", number: "03", label: "#hands-on", shortLabel: "FS & Art", accent: "#C8F27A" },
  { id: "act-04", number: "04", label: "#cabinet", shortLabel: "Cabinet", accent: "#FF6B4A" },
];

export function Wayfinder() {
  const [activeAct, setActiveAct] = useState<string>("act-01");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));

      const triggerY = window.scrollY + 180;
      let current = "act-01";
      for (const act of WAYFINDER_ACTS) {
        const el = document.getElementById(act.id);
        if (el && el.offsetTop <= triggerY) {
          current = act.id;
        }
      }
      setActiveAct(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="4-act story menu bar"
      className="sticky top-14 z-30 border-b-[2.5px] border-[#1C1917] bg-[#FDF8DA]/95 backdrop-blur-sm"
    >
      <div className="site-container py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="hidden lg:inline-flex items-center gap-1.5 pr-3 border-r-[2px] border-[#3D2820]/20 font-hand text-base font-bold text-[#3D2820] shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B4A]" aria-hidden="true" />
            in my build era
          </span>

          <nav className="flex items-center justify-between sm:justify-start gap-1 sm:gap-2 w-full">
            {WAYFINDER_ACTS.map((act) => {
              const isActive = activeAct === act.id;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => jumpTo(act.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-hand text-sm sm:text-base transition-all cursor-pointer border-[2px] ${
                    isActive
                      ? "bg-[#3D2820] text-[#FDF7DC] border-[#3D2820] shadow-[2px_2px_0_#FF6B4A]"
                      : "bg-[#FFFDF5] text-[#3D2820] border-[#3D2820]/30 hover:border-[#3D2820] hover:bg-[#BCE3D7]/60"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full border border-[#1C1917]"
                    style={{ backgroundColor: act.accent }}
                    aria-hidden="true"
                  />
                  <span className="sm:hidden">{act.shortLabel}</span>
                  <span className="hidden sm:inline">{act.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Cute retro menu bar status doodles */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0 font-hand text-sm text-[#3D2820]">
          <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
          <BatteryCharging className="w-4 h-4 text-[#0f766e]" aria-hidden="true" />
          <span className="px-2 py-0.5 rounded bg-[#FAD4C0] border-[1.75px] border-[#3D2820] leading-none">
            ☕ {Math.round(scrollProgress * 100)}%
          </span>
        </div>
      </div>

      {/* Progress pen stroke */}
      <div className="h-[3px] w-full bg-[#1C1917]/10 overflow-hidden">
        <motion.div
          className="h-full bg-[#FF6B4A] origin-left"
          style={{ scaleX: scrollProgress }}
          transition={{ duration: 0.08 }}
        />
      </div>
    </aside>
  );
}
