"use client";

import React, { useState } from "react";

interface DiagramNode {
  id: string;
  step: string;
  name: string;
  badge: string;
  component: string;
  detail: string;
}

function InteractiveNodeDiagram({
  figureLabel,
  sourceNote,
  groupLabel,
  nodes,
  defaultSelectedId,
}: {
  figureLabel: string;
  sourceNote: string;
  groupLabel: string;
  nodes: DiagramNode[];
  defaultSelectedId: string;
}) {
  const [selectedId, setSelectedId] = useState<string>(defaultSelectedId);
  const active = nodes.find((n) => n.id === selectedId) || nodes[0];

  return (
    <div className="bg-[#f7f4ee] border border-[#ddd6ca] rounded-lg p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tabular text-[11px] font-semibold text-[#4a4a52] uppercase">
          {figureLabel}
        </span>
        <span className="font-mono-tabular text-[10px] text-[#5c5c66]">
          {sourceNote}
        </span>
      </div>

      <div
        role="group"
        aria-label={groupLabel}
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
      >
        {nodes.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(node.id)}
              className={`text-left p-2.5 rounded-md border transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#111317] text-[#ffffff] border-[#16161a] shadow-[2px_2px_0px_#c2410c]"
                  : "bg-white text-[#16161a] border-[#ddd6ca] hover:border-[#16161a]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-tabular text-[10px] font-bold ${
                    isSelected ? "text-[#fb923c]" : "text-[#c2410c]"
                  }`}
                >
                  {node.step}
                </span>
                <span
                  className={`font-mono-tabular text-[10px] truncate ${
                    isSelected ? "text-[#a1a1aa]" : "text-[#5c5c66]"
                  }`}
                >
                  {node.badge}
                </span>
              </div>
              <div className="font-display font-bold text-xs mt-1">{node.name}</div>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="p-3 rounded-md bg-white border border-[#ddd6ca] text-xs space-y-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tabular font-bold text-[#16161a]">
            {active.step}: {active.name}
          </span>
          <span className="font-mono-tabular text-[11px] text-[#0f766e] font-semibold">
            {active.component}
          </span>
        </div>
        <p className="text-[#4a4a52] leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
}

export function AutonomousMlArchitectureDiagram() {
  return (
    <InteractiveNodeDiagram
      figureLabel="FIG 2.1 // BOUNDED ORCHESTRATOR -> MCP -> MLFLOW ARCHITECTURE"
      sourceNote="Source: Research Helper/docs/architecture.md"
      groupLabel="Autonomous ML Research Lab architecture layers"
      defaultSelectedId="mcp"
      nodes={[
        {
          id: "orch",
          step: "LAYER 1",
          name: "Bounded Orchestrator",
          badge: "15 calls / 10 iters / 3 errs",
          component: "ResearchPlanner + EvidenceComparator",
          detail:
            "Rule-based planner parses comparative research questions into ResearchPlan steps. BudgetConfig enforces hard loop/error caps. EvidenceComparator extracts numbers strictly from ToolCallRecord outputs (marking missing metrics UNAVAILABLE).",
        },
        {
          id: "mcp",
          step: "LAYER 2",
          name: "MCP Security Boundary",
          badge: "8 typed tools · No HIGH_RISK",
          component: "MCPServer('autonomous-ml-lab')",
          detail:
            "Official Python MCP SDK over stdio validates extra='forbid' Pydantic schemas, blocks '..' path traversal, enforces READ_ONLY vs SAFE_WRITE permission tiers, and writes secret-redacted AuditRecord entries to logs/mcp_audit.jsonl.",
        },
        {
          id: "ml",
          step: "LAYER 3",
          name: "Deterministic ML Engine",
          badge: "Zero LLM / Leakage Guarded",
          component: "ml/ (LR, RF, XGBoost, Torch MLP)",
          detail:
            "Computes SHA-256 dataset & split fingerprints (train/val/test), fits ColumnTransformer strictly on train_df, locks n_jobs=1 for deterministic runs, and benchmarks p50/p90/p95/p99 latency via time.perf_counter_ns() with GC paused.",
        },
        {
          id: "serve",
          step: "LAYER 4",
          name: "Parent/Child Lineage & Serving",
          badge: "FastAPI · HTTP 422 checks",
          component: "MLflowTracker + ModelLoader",
          detail:
            "Parent MLflow run stores preprocessing/pipeline.joblib, hashes, and git_commit; child runs store per-model weights. FastAPI ModelLoader resolves parent_run_id at inference time so serving uses the exact training transform.",
        },
      ]}
    />
  );
}

export function AIbiomedPipelineDiagram() {
  return (
    <InteractiveNodeDiagram
      figureLabel="FIG 3.1 // MULTIMODAL CLINICAL + BIOBERT FUSION & AUDIT"
      sourceNote="Source: AIbiomed/docs/ARCHITECTURE.md & METHODOLOGY.md"
      groupLabel="AIbiomed multimodal pipeline stages"
      defaultSelectedId="fusion"
      nodes={[
        {
          id: "clin",
          step: "STAGE 1",
          name: "Clinical Feature Flow",
          badge: "1,659 rows -> 37 features",
          component: "KNN (k=5) + MinMax + ANOVA",
          detail:
            "Drops non-predictive IDs from Chronic_Kidney_Dsease_data.csv (54 raw columns), selects top 37 variables (Serum Creatinine, eGFR, BUN, Proteinuria, BP), imputes missingness via KNN k=5, and scales to [0, 1] inside train splits.",
        },
        {
          id: "nlp",
          step: "STAGE 2",
          name: "BioBERT v1.1 Text Encoder",
          badge: "768-dim -> 16 PCA (89.4% var)",
          component: "dmis-lab/biobert-v1.1",
          detail:
            "Encodes patient clinical vignettes and drug monograph text using attention-weighted mean pooling over 128 WordPiece tokens, caches 768-dim embeddings, and compresses to 16 PCA dimensions to prevent small-N overfitting.",
        },
        {
          id: "fusion",
          step: "STAGE 3",
          name: "53-Dim Fusion & Classifiers",
          badge: "5-Fold AUC 0.8227 ± 0.0411",
          component: "LogReg vs RF vs XGBoost + SHAP",
          detail:
            "Concatenates 37 clinical + 16 BioBERT PCA dims (53 dims). On clean Seed-42 80/20, BioBERT lifts XGBoost AUC from 0.7576 -> 0.7828, though class-weighted Logistic Regression achieves higher Balanced Accuracy (76.59% vs 58.77%).",
        },
        {
          id: "audit",
          step: "STAGE 4",
          name: "Leakage Reconciliation Audit",
          badge: "Explains 0.9982 & 100% flags",
          component: "historical_verification_table.csv",
          detail:
            "Proves prior 96.00% / 0.9982 AUC figures stemmed from pre-split SMOTE leakage across the 91.86% positive cohort, and flags Cohort 2 (1,500 rows) 100.0% binary nephrotoxicity as drug-monograph target leakage.",
        },
      ]}
    />
  );
}

export function TeamFatehSystemDiagram() {
  return (
    <InteractiveNodeDiagram
      figureLabel="FIG 4.1 // TEAM FATEH EV PROGRESSION & ROLE BOUNDARIES"
      sourceNote="Source: team_current.json & cars/page.tsx"
      groupLabel="Team Fateh vehicles and organizational streams"
      defaultSelectedId="mgr"
      nodes={[
        {
          id: "tuff17",
          step: "2024–25",
          name: "TUFF 17 (First EV Platform)",
          badge: "SUPRA SAE '25 2nd Runner-Up EV",
          component: "Emrax 228 · 285.6V Accumulator",
          detail:
            "Marked Team Fateh's electric transition after 15+ IC seasons. Team earned Pi-EV 2024 Best Procurement Strategy Winner, Formula Bharat 2025 Top 10 Overall & Design Finalist, and SUPRA SAE 2025 2nd Runner-Up (EV Overall).",
        },
        {
          id: "tuff18",
          step: "2025–26",
          name: "TUFF 18 & DAQ Engineering",
          badge: "Accum. & Mech. TI Cleared",
          component: "STM32 / ESP32 DAQ & Integration",
          detail:
            "Served as Electronics & DAQ Engineer working on STM32/ESP32 sensor integration and vehicle telemetry. Team cleared Accumulator TI & Mechanical TI at Formula Bharat 2026 & SUPRA SAE 2026, and scored 23.00 / 25 in the FB26 Cost Real Case.",
        },
        {
          id: "mgr",
          step: "2026–27",
          name: "Team Manager & TUFF 19",
          badge: "40–50 Engineers · INR 45L",
          component: "Mannat Goyal · Team Manager",
          detail:
            "Stepped into executive Team Manager role for Season 2026–27 alongside Captain Niladri Chakraborty, Vice Captain Anirudh Tanikella, and Technical Directors Dravin Chawla & Aditya Sood—leading 40–50 engineers against an INR 45L budget.",
        },
        {
          id: "digital",
          step: "BPP & COST",
          name: "Cost Real Case, BPP & BMS R&D",
          badge: "FB26 23/25 · ReDrive & Web",
          component: "ISA-95 · ReDrive · teamfateh.com",
          detail:
            "Designed the ISA-95/Infor/Python-Edge Cost Real Case (23.00/25 score), framed BPP commercialization (ReDrive Motion/Stride/Fusion & Trackverse), explored initial Custom BMS R&D (halted right now), and shipped teamfateh.com.",
        },
      ]}
    />
  );
}
