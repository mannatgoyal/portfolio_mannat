"use client";

import React, { useState } from "react";

interface HldTier {
  id: string;
  tier: string;
  name: string;
  hardware: string;
  spec: string;
  linkLabel: string;
}

const VOLTQUANT_TIERS: HldTier[] = [
  {
    id: "t1",
    tier: "TIER 1",
    name: "Prognostics Engine",
    hardware: "Python + PyTorch + PennyLane",
    spec: "Extracts physics-guided degradation features for Li-ion early-warning classification (96.30% VQC bal acc) and cycle-life prediction (86.78 cyc ensemble RMSE).",
    linkLabel: "Serial Telemetry Frame",
  },
  {
    id: "t2",
    tier: "TIER 2",
    name: "ESP32 Gateway",
    hardware: "ESP32 MCU Node",
    spec: "Sequences monotonic frame counters and signs outbound alert payloads with AES-128-CMAC hardware authentication.",
    linkLabel: "SPI Hardware Link",
  },
  {
    id: "t3",
    tier: "TIER 3",
    name: "Hardware Root-of-Trust",
    hardware: "Gowin Tang Nano 20K FPGA",
    spec: "Low-footprint Verilog verifier computing AES-128-CMAC in 0.44 µs with replay-window enforcement on bench hardware.",
    linkLabel: "Status Flag + Indicators",
  },
  {
    id: "t4",
    tier: "TIER 4",
    name: "Operator Annunciation",
    hardware: "16×2 LCD + Bench Indicators",
    spec: "Surfaces authenticated trust status and rejects spoofed or replayed fault frames at bench level.",
    linkLabel: "Bench HIL Verified",
  },
];

export function VoltQuantHldDiagram() {
  const [selectedId, setSelectedId] = useState<string>("t3");
  const activeTier =
    VOLTQUANT_TIERS.find((t) => t.id === selectedId) || VOLTQUANT_TIERS[2];

  return (
    <div className="bg-[#f7f4ee] border border-[#ddd6ca] rounded-lg p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tabular text-[11px] font-semibold text-[#4a4a52] uppercase">
          FIG 1.1 // VOLTQUANT 4-TIER HARDWARE-SOFTWARE FLOW
        </span>
        <span className="font-mono-tabular text-[10px] text-[#5c5c66]">
          Source: VoltQuant_Hardware_Report.md
        </span>
      </div>

      {/* Responsive Interactive Tier Flow */}
      <div
        role="group"
        aria-label="VoltQuant architecture tiers"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2"
      >
        {VOLTQUANT_TIERS.map((tier) => {
          const isSelected = tier.id === selectedId;
          return (
            <button
              key={tier.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(tier.id)}
              className={`text-left p-2.5 rounded-md border transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#111317] text-[#ffffff] border-[#16161a] shadow-[2px_2px_0px_#c2410c]"
                  : "bg-white text-[#16161a] border-[#ddd6ca] hover:border-[#16161a]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono-tabular text-[10px] font-bold ${
                    isSelected ? "text-[#fb923c]" : "text-[#c2410c]"
                  }`}
                >
                  {tier.tier}
                </span>
                <span
                  className={`font-mono-tabular text-[9px] truncate ${
                    isSelected ? "text-[#a1a1aa]" : "text-[#5c5c66]"
                  }`}
                >
                  {tier.linkLabel}
                </span>
              </div>
              <div className="font-display font-bold text-xs mt-1">
                {tier.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Tier Details */}
      <div
        aria-live="polite"
        className="p-3 rounded-md bg-white border border-[#ddd6ca] text-xs space-y-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tabular font-bold text-[#16161a]">
            {activeTier.tier}: {activeTier.name}
          </span>
          <span className="font-mono-tabular text-[11px] text-[#0f766e] font-semibold">
            {activeTier.hardware}
          </span>
        </div>
        <p className="text-[#4a4a52] leading-relaxed">{activeTier.spec}</p>
      </div>
    </div>
  );
}
