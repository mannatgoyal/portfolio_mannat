import React, { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { HERO_TOPOLOGY_NODES } from "@/data/portfolioData";
import { PixelChipIcon, PixelLabIcon, PixelChassisIcon } from "@/components/PixelIcons";

export function ArchitectureLens() {
  const [activeId, setActiveId] = useState<string>(HERO_TOPOLOGY_NODES[0].id);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  const activeNode =
    HERO_TOPOLOGY_NODES.find((n) => n.id === activeId) || HERO_TOPOLOGY_NODES[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPointerPos({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const renderIcon = (id: string) => {
    if (id === "hardware-edge") return <PixelChipIcon className="w-4 h-4 shrink-0" />;
    if (id === "ml-research") return <PixelLabIcon className="w-4 h-4 shrink-0" />;
    return <PixelChassisIcon className="w-4 h-4 shrink-0" />;
  };

  return (
    <section
      aria-label="Interactive Engineering Topology"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerPos(null)}
      className="relative pub-card bg-white overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle cursor-tracked thermal/coordinate wash (hidden for reduced-motion via CSS) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pub-grid-bg opacity-70"
        style={
          pointerPos
            ? {
                backgroundImage: `radial-gradient(240px circle at ${pointerPos.x}% ${pointerPos.y}%, rgba(194, 65, 12, 0.08), transparent 70%), radial-gradient(rgba(22, 22, 26, 0.09) 1px, transparent 1px)`,
                backgroundSize: "100% 100%, 20px 20px",
              }
            : undefined
        }
      />

      <div className="relative z-10 p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#ddd6ca] pb-2.5">
          <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[#4a4a52]">
            FIG 0.1 // SYSTEMS TOPOLOGY
          </span>
          <span className="font-mono-tabular text-[11px] text-[#0f766e] font-semibold">
            Select layer to inspect
          </span>
        </div>

        {/* Keyboard & Touch Accessible Layer Buttons */}
        <div role="group" aria-label="Architecture layers" className="space-y-2">
          {HERO_TOPOLOGY_NODES.map((node, index) => {
            const isSelected = node.id === activeId;
            return (
              <div key={node.id} className="relative">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveId(node.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? "bg-[#f7f4ee] border-[#16161a] shadow-[2px_2px_0px_#16161a]"
                      : "bg-white/90 border-[#ddd6ca] hover:border-[#16161a]"
                  }`}
                >
                  <div className="mt-0.5">{renderIcon(node.id)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-[#16161a]">
                        {node.step}. {node.title}
                      </span>
                      <span className="font-mono-tabular text-[10px] px-1.5 py-0.5 rounded bg-[#efece4] text-[#4a4a52] border border-[#ddd6ca] shrink-0">
                        {node.statusLabel}
                      </span>
                    </div>
                    <p className="font-mono-tabular text-[11px] text-[#5c5c66] mt-0.5 truncate">
                      {node.subtitle}
                    </p>
                  </div>
                </button>
                {index < HERO_TOPOLOGY_NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="ml-5 h-2.5 w-px bg-[#16161a]/30"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Node Readout */}
        <div
          aria-live="polite"
          className="p-3.5 rounded-lg bg-[#111317] text-[#f4f4f5] border border-[#16161a] space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tabular text-[11px] font-semibold text-[#fb923c]">
              ACTIVE LAYER // {activeNode.step}
            </span>
            <Link
              href={activeNode.href}
              className="inline-flex items-center gap-1 font-mono-tabular text-[11px] font-semibold text-[#5eead4] hover:underline"
            >
              <span>Inspect domain</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-xs leading-relaxed text-[#d4d4d8]">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </section>
  );
}
