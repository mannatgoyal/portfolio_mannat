"use client";

import React from "react";
import { Disc3, ArrowDownRight } from "lucide-react";
import { WashiTape } from "@/components/StudioDoodles";

interface SpotifyPillProps {
  onOpenCabinetCassette?: () => void;
}

export function SpotifyPill({ onOpenCabinetCassette }: SpotifyPillProps) {
  return (
    <div className="relative pt-2 inline-block">
      <WashiTape
        color="rgba(200, 242, 122, 0.72)"
        rotate="-4deg"
        className="mx-auto -mb-2 relative z-10 w-16"
      />
      <button
        type="button"
        onClick={() => {
          if (onOpenCabinetCassette) {
            onOpenCabinetCassette();
          } else {
            document.getElementById("act-04")?.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="group inline-flex items-center gap-3 text-left px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#18181B]/25 shadow-[0_6px_18px_-8px_rgba(24,24,27,0.22)] hover:-translate-y-0.5 hover:rotate-0 -rotate-1 transition-all max-w-full sm:max-w-[290px] cursor-pointer"
        title="Open embedded Spotify playlists in Act 04"
      >
        <span className="relative shrink-0 w-9 h-9 rounded-full border border-[#18181B]/30 bg-[#C8F27A] overflow-hidden flex items-center justify-center">
          <Disc3
            className="w-5 h-5 text-[#18181B] group-hover:rotate-90 transition-transform duration-300"
            aria-hidden="true"
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-wider text-[#2D5BFF]">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF6B4A]"
              aria-hidden="true"
            />
            desk mixtape
          </span>
          <span className="block truncate font-display text-xs font-bold text-[#18181B] leading-tight mt-0.5">
            Ready, Steady, Go!
          </span>
          <span className="block truncate text-[11px] text-[#52525B] leading-tight">
            Harry Styles · play inside drawer ↓
          </span>
        </span>

        <ArrowDownRight
          className="w-3.5 h-3.5 shrink-0 text-[#52525B] group-hover:text-[#FF6B4A] transition-colors"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
