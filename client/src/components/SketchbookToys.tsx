import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock, RotateCcw, ShieldAlert } from "lucide-react";
import { Link } from "wouter";
import boyHiBody from "@/images/boyHiBody.png";
import boyYay from "@/images/boyYay.png";
import boyShrugging from "@/images/boyShrugging.png";
import { playClickSound } from "@/lib/audio";

interface StoryBeat {
  id: string;
  label: string;
  sticker: string;
  stickerAlt: string;
  quote: string;
  note: string;
  href: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: "voltquant",
    label: "Battery cliff",
    sticker: boyShrugging,
    stickerAlt: "Shrugging mascot illustration",
    quote:
      "I led integration and hybrid QML modeling for VoltQuant while teammates handled the data pipeline, evaluation, and FPGA RTL. Classical Ridge still beat our quantum circuit on single-seed m05, so we left both numbers in.",
    note: "VoltQuant capstone",
    href: "/work/voltquant",
  },
  {
    id: "fateh",
    label: "Pit 04",
    sticker: boyYay,
    stickerAlt: "Cheering mascot illustration",
    quote:
      "Most of what I know about real deadlines comes from sitting on Formula Bharat pit floors with six engineering divisions trying to get an electric car through tech inspection.",
    note: "Team Fateh Electric",
    href: "/work/formula-student-ev",
  },
  {
    id: "mcp",
    label: "MCP guardrails",
    sticker: boyHiBody,
    stickerAlt: "Waving mascot illustration",
    quote:
      "Solo project: a rule-based planner that passes jobs through 8 typed MCP tools (READ_ONLY / SAFE_WRITE, SHA-256 lineage) and refuses unlogged numbers—all 96 CI tests pass.",
    note: "Autonomous ML Lab",
    href: "/work/autonomous-ml-lab",
  },
  {
    id: "evoquant",
    label: "EvoQuant OOS",
    sticker: boyShrugging,
    stickerAlt: "Skeptical mascot illustration",
    quote:
      "Solo quant study: GA (4.53s) and PSO (17.26s) searched SPY faster than Grid Search (230.51s), yet all three hit negative validation Sharpe (-0.29 to -0.22). Fast optimizers don't rescue overfit signals.",
    note: "EvoQuant quant audit",
    href: "/work/evoquant",
  },
  {
    id: "smote",
    label: "0.9982 AUC",
    sticker: boyShrugging,
    stickerAlt: "Curious mascot illustration",
    quote:
      "Independent audit: earlier CKD runs looked nearly perfect (0.9982 AUC) only because SMOTE ran before the train/test split. Fixing the boundary dropped 5-fold CV to an honest 0.8227.",
    note: "AIbiomed CKD audit",
    href: "/work/aibiomed-ckd",
  },
];

export function MascotStoryGuide() {
  const [beatIdx, setBeatIdx] = useState(0);
  const beat = STORY_BEATS[beatIdx];

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-black/10 pb-2.5"
        role="tablist"
        aria-label="Choose mascot story beat"
      >
        {STORY_BEATS.map((item, idx) => {
          const active = idx === beatIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playClickSound();
                setBeatIdx(idx);
              }}
              className={`relative text-xs sm:text-sm pb-1.5 transition-colors cursor-pointer ${
                active ? "text-[#18181b] font-semibold" : "text-[#71717a] hover:text-[#18181b]"
              }`}
            >
              <span>{item.label}</span>
              {active && (
                <motion.span
                  layoutId="mascot-tab-indicator"
                  className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#c2410c]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            setBeatIdx((prev) => (prev + 1) % STORY_BEATS.length);
          }}
          aria-label="Cycle engineering story beat"
          className="shrink-0 group cursor-pointer focus-visible:outline-none pt-1"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={`${beat.id}-${beatIdx}`}
              src={beat.sticker}
              alt={beat.stickerAlt}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              whileHover={{ scale: 1.08, rotate: -2 }}
              whileTap={{ scale: 0.94 }}
              className="w-14 h-14 lg:w-16 lg:h-16 object-contain"
            />
          </AnimatePresence>
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={beat.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="space-y-1.5 flex-1 min-w-0"
          >
            <p className="text-sm text-[#27272a] leading-relaxed">
              &ldquo;{beat.quote}&rdquo;
            </p>
            <Link
              href={beat.href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c2410c] hover:underline"
            >
              <span>Read more about {beat.note}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function BatteryCliffToy() {
  const [stressPct, setStressPct] = useState(42);
  const [revealed, setRevealed] = useState(false);

  const inCliff = stressPct >= 72;
  const voltage =
    stressPct < 72
      ? (4.15 - (stressPct / 72) * 1.15).toFixed(2)
      : Math.max(2.65, 3.0 - ((stressPct - 72) / 28) * 0.35).toFixed(2);

  const markerX = 20 + (stressPct / 100) * 260;
  const markerY =
    stressPct < 72
      ? 24 + (stressPct / 72) * 44
      : 68 + ((stressPct - 72) / 28) * 52;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#f59e0b]">
            {voltage} V
          </span>
          <span className={`text-xs sm:text-sm font-medium ${inCliff ? "text-[#fca5a5]" : "text-[#a1a1aa]"}`}>
            {inCliff ? "Dropoff zone (3.0V to 2.75V in 13.2–72.8 s)" : "Steady discharge"}
          </span>
        </div>
        <span className="font-mono-tabular text-xs sm:text-sm text-[#d4d4d8]">
          {inCliff ? "FPGA CMAC: 0.44 us (HW team)" : "Drag past 72%"}
        </span>
      </div>

      <svg viewBox="0 0 300 130" className="w-full h-32 sm:h-36" aria-label="Interactive battery voltage dropoff chart">
        <line x1="15" y1="68" x2="285" y2="68" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
        <text x="16" y="15" fill="#a1a1aa" fontSize="8.5" fontFamily="monospace">
          4.15V
        </text>
        <text x="16" y="84" fill="#e4e4e7" fontSize="9" fontFamily="monospace" opacity="0.85">
          3.00V cliff · 13.2–72.8 s drop
        </text>
        <rect x="207" y="12" width="78" height="108" fill="#ef4444" opacity="0.14" />
        <text x="246" y="25" textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontFamily="monospace">
          2.75V cutoff
        </text>
        <polyline
          points="20,24 100,40 175,56 207,68 245,98 280,118"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {inCliff && (
          <motion.circle
            cx={markerX}
            cy={markerY}
            r="11"
            fill="none"
            stroke="#f87171"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.45, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <circle
          cx={markerX}
          cy={markerY}
          r="5.5"
          fill={inCliff ? "#ef4444" : "#f6f3ec"}
          stroke="#1c1d21"
          strokeWidth="2"
        />
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-3">
        <label htmlFor="cliff-slider" className="font-mono-tabular text-xs sm:text-sm text-[#d4d4d8] flex items-center gap-3 flex-1 min-w-[200px]">
          <span className="shrink-0">Cell wear: {stressPct}%</span>
          <input
            id="cliff-slider"
            type="range"
            min="0"
            max="100"
            value={stressPct}
            onChange={(e) => setStressPct(Number(e.target.value))}
            className="w-full accent-[#f59e0b] cursor-pointer"
          />
        </label>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            setRevealed((prev) => !prev);
          }}
          aria-expanded={revealed}
          className="text-xs sm:text-sm font-semibold text-[#f59e0b] hover:underline cursor-pointer shrink-0"
        >
          {revealed ? "Hide baseline note" : "Did Quantum actually win?"}
        </button>
      </div>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-3 border-l-2 border-[#f59e0b] pl-4 text-xs text-[#e4e4e7]"
          >
            <img src={boyShrugging} alt="Mascot shrug" className="w-8 h-8 object-contain shrink-0" />
            <p className="opacity-90 leading-relaxed">
              On MIT-Stanford m04, the 3-seed PG-HQML ensemble hit 86.78 cyc vs Classical Ridge at 88.25 cyc; on NASA 23-cell, VQC hit 96.30% Bal Acc vs LSTM 81.20%. Yet on single-seed m05, Ridge (88.25) beat PG-HQML (97.36), and on CALCE LOCO, LogReg (79.1%) beat 4Q VQC (32.1%).
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SmoteLeakageToy() {
  const [cleanSplit, setCleanSplit] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-2.5">
        <span className="text-xs text-[#52525b]">
          1,659 CKD rows (semi-synthetic vignettes; research only)
        </span>
        <button
          type="button"
          onClick={() => {
            playClickSound();
            setCleanSplit((prev) => !prev);
          }}
          aria-pressed={cleanSplit}
          className={`px-3 py-1 rounded-full text-xs font-mono-tabular font-semibold cursor-pointer transition-colors ${
            cleanSplit ? "bg-[#0f766e] text-white" : "bg-[#c2410c] text-white"
          }`}
        >
          {cleanSplit ? "Split-first CV" : "Pre-split SMOTE"}
        </button>
      </div>

      <div className="grid grid-cols-11 gap-2 items-center py-2 text-center">
        <div className="col-span-5 space-y-2">
          <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#52525b]">Train</div>
          <div className="flex justify-center items-center gap-2 min-h-[20px]">
            <span className="w-3 h-3 rounded-full bg-[#18181b]" title="Real train patient" />
            <span className="w-3 h-3 rounded-full bg-[#18181b]" />
            <span className="w-3 h-3 rounded-full bg-[#1d4ed8]" title="Train-only SMOTE row" />
            {cleanSplit && (
              <motion.span
                layoutId="smote-leaked-twin"
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="w-3 h-3 rounded-full bg-[#0f766e]"
                title="Synthetic sample quarantined inside training fold"
              />
            )}
          </div>
        </div>

        <div className="col-span-1 flex flex-col items-center">
          <motion.div
            animate={{ scaleY: cleanSplit ? 1 : 0.75 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`w-1 h-9 rounded-full ${
              cleanSplit ? "bg-[#0f766e]" : "bg-[#c2410c]/40 border border-dashed border-[#c2410c]"
            }`}
          />
          <span className="font-mono-tabular text-[9px] font-bold mt-1 text-[#18181b]">
            {cleanSplit ? "OK" : "LEAK"}
          </span>
        </div>

        <div className="col-span-5 space-y-2">
          <div className="font-mono-tabular text-[10px] font-bold uppercase text-[#52525b]">Validation</div>
          <div className="flex justify-center items-center gap-2 min-h-[20px]">
            <span className="w-3 h-3 rounded-full bg-[#18181b]" title="Real validation patient" />
            <span className="w-3 h-3 rounded-full bg-[#18181b]" />
            {!cleanSplit && (
              <motion.span
                layoutId="smote-leaked-twin"
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="w-3 h-3 rounded-full bg-[#c2410c] ring-2 ring-[#fbbf24]"
                title="Synthetic nearest-neighbor leaked into validation"
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-1">
        <AnimatePresence mode="wait">
          <motion.img
            key={cleanSplit ? "yay" : "shrug"}
            src={cleanSplit ? boyYay : boyShrugging}
            alt="Audit mascot reaction"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18 }}
            className="w-8 h-8 object-contain shrink-0"
          />
        </AnimatePresence>
        <div className="text-xs">
          <div className="font-mono-tabular font-bold text-[#18181b]">
            {cleanSplit ? "0.8227 ± 0.0411 ROC-AUC (clean 5-fold CV)" : "0.9902–0.9982 ROC-AUC (leaked)"}
          </div>
          <div className="text-[#52525b] text-[11px]">
            {cleanSplit
              ? "37 ANOVA markers + 16 BioBERT v1.1 PCA dims; Seed-42 80/20: 0.7828 vs 0.7576"
              : "Synthetic nearest neighbors crossed into validation before splitting"}
          </div>
        </div>
      </div>
    </div>
  );
}

export function McpGuardrailToy() {
  const [blockedCount, setBlockedCount] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-2.5">
        <span className="font-mono-tabular text-xs text-[#52525b]">
          8 MCP tools · 96/96 tests on the 30-feature UCI tabular harness
        </span>
        {blockedCount > 0 && (
          <button
            type="button"
            onClick={() => setBlockedCount(0)}
            aria-label="Reset MCP test state"
            className="text-xs font-mono-tabular text-[#52525b] hover:text-[#18181b] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            playClickSound();
            setBlockedCount((c) => c + 1);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18181b] text-[#f6f3ec] hover:bg-[#c2410c] font-mono-tabular text-xs font-semibold cursor-pointer transition-colors"
        >
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Try calling train_model() as READ_ONLY</span>
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {blockedCount > 0 ? (
          <motion.div
            key={blockedCount}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: [0, -4, 4, -2, 0] }}
            transition={{ duration: 0.28 }}
            className="border-l-2 border-[#c2410c] pl-3.5 font-mono-tabular text-xs space-y-0.5 text-[#18181b]"
          >
            <div className="font-bold text-[#c2410c] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PERMISSION_DENIED (#{blockedCount})</span>
            </div>
            <p className="text-[11px] text-[#52525b]">
              Blocked before training ran; logged to logs/mcp_audit.jsonl.
            </p>
          </motion.div>
        ) : (
          <div className="flex items-start gap-2 font-mono-tabular text-xs text-[#52525b]">
            <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Heuristic planner attaches ToolCallRecord IDs rather than reading numbers from plain text.
            </span>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
