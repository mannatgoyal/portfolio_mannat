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
    hardware: "Host CPU / Python + PyTorch + PennyLane",
    spec: "Extracts ΔQ(V) & physics features (10.53 ms CPU inference). 4-qubit MIT LFP: 86.78 cyc RMSE; CALCE early warning: 96.30% bal acc / 20-cycle median lead.",
    linkLabel: "USB Serial (115,200 baud)",
  },
  {
    id: "t2",
    tier: "TIER 2",
    name: "ESP32 Gateway",
    hardware: "ESP32-WROOM-32 (Radios Disabled)",
    spec: "Maintains NVS-persisted monotonic counter seq = (boot << 20) | count, packs 128-bit frame, signs with NIST SP 800-38B AES-128-CMAC.",
    linkLabel: "SPI Mode 0 (1 MHz, 34B)",
  },
  {
    id: "t3",
    tier: "TIER 3",
    name: "Hardware Root-of-Trust",
    hardware: "Sipeed Tang Nano 20K (GW2AR-18C)",
    spec: "1,847 LUT4s (8.91%), 1,485 DFFs, 20 BSRAMs, 75.12 MHz F_max. Recomputes CMAC in 0.44 µs (12 cycles @ 27 MHz); 64-slot replay guard; 83/83 Verilog checks.",
    linkLabel: "Status Byte + 6 LEDs",
  },
  {
    id: "t4",
    tier: "TIER 4",
    name: "Operator Annunciation",
    hardware: "16×2 I²C LCD + FPGA LEDs",
    spec: "Displays TRUST:<class> ACCEPTED or REJ:BAD TAG / REJ:REPLAY. Bench HIL verified 100% rejection of tamper & replay injections (uses public NIST test key).",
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
