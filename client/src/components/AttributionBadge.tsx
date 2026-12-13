import React from "react";
import type { AttributionType, EvidenceConfidence } from "@/types/portfolio";

const ATTRIBUTION_STYLES: Record<
  AttributionType,
  { label: string; className: string }
> = {
  "personally-implemented": {
    label: "Personally Implemented",
    className: "bg-[#ecfdf5] text-[#065f46] border-[#0f766e]/40",
  },
  "personally-contributed": {
    label: "Personally Contributed",
    className: "bg-[#eff6ff] text-[#1e40af] border-[#1d4ed8]/40",
  },
  "team-achievement": {
    label: "Team Achievement",
    className: "bg-[#fff3eb] text-[#9a3412] border-[#c2410c]/40",
  },
  "proposed-conceptual": {
    label: "Proposed / Conceptual",
    className: "bg-[#efece4] text-[#4a4a52] border-[#16161a]/25",
  },
  "future-work": {
    label: "Future Work",
    className: "bg-[#f4f4f5] text-[#52525b] border-[#52525b]/30",
  },
};

export function AttributionBadge({ type }: { type: AttributionType }) {
  const style = ATTRIBUTION_STYLES[type];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono-tabular font-semibold border ${style.className}`}
    >
      {style.label}
    </span>
  );
}

export function EvidenceStatusBadge({
  status,
  confidence,
}: {
  status?: "verified" | "partial-gated" | "gated";
  confidence?: EvidenceConfidence;
}) {
  if (confidence === "conflict-flagged") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-tabular font-semibold bg-[#fff3eb] text-[#9a3412] border border-[#c2410c]/40">
        <span aria-hidden="true">!</span> Multi-Track Note
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono-tabular font-semibold bg-[#ecfdf5] text-[#065f46] border border-[#0f766e]/40">
      <span aria-hidden="true">✓</span> {status === "verified" ? "Verified" : "Documented"}
    </span>
  );
}
