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
      sourceNote="High-level system architecture"
      groupLabel="Autonomous ML Research Lab architecture layers"
      defaultSelectedId="mcp"
      nodes={[
        {
          id: "orch",
          step: "LAYER 1",
          name: "Bounded Orchestrator",
          badge: "Hard Call & Retry Caps",
          component: "ResearchPlanner + EvidenceComparator",
          detail:
            "Rule-based planner parses natural-language hypotheses into structured experiment steps, enforces bounded loop budgets, and grounds metrics strictly in verified tool outputs.",
        },
        {
          id: "mcp",
          step: "LAYER 2",
          name: "MCP Security Boundary",
          badge: "8 Typed Tools · Tiered Access",
          component: "MCPServer('autonomous-ml-lab')",
          detail:
            "Uses strict Pydantic validation, path-traversal blocking, separated READ_ONLY vs SAFE_WRITE permission tiers, and secret-redacted audit logging.",
        },
        {
          id: "ml",
          step: "LAYER 3",
          name: "Deterministic ML Engine",
          badge: "Split-Isolated Pipelines",
          component: "LR, RF, XGBoost & Torch MLP",
          detail:
            "Fingerprints dataset/split lineage, fits preprocessing strictly inside training splits, and captures reproducible latency & evaluation statistics.",
        },
        {
          id: "serve",
          step: "LAYER 4",
          name: "Parent/Child Lineage & Serving",
          badge: "MLflow + FastAPI",
          component: "MLflowTracker + ModelLoader",
          detail:
            "Links preprocessing artifacts and model weights via parent/child MLflow runs so inference serving stays consistent with training transforms.",
        },
      ]}
    />
  );
}

export function AIbiomedPipelineDiagram() {
  return (
    <InteractiveNodeDiagram
      figureLabel="FIG 3.1 // MULTIMODAL CLINICAL + BIOBERT FUSION"
      sourceNote="High-level clinical NLP + biomarker pipeline"
      groupLabel="AIbiomed multimodal pipeline stages"
      defaultSelectedId="fusion"
      nodes={[
        {
          id: "clin",
          step: "STAGE 1",
          name: "Clinical Biomarker Flow",
          badge: "37 Selected Features",
          component: "KNN Imputation + Scaling + ANOVA",
          detail:
            "Processes structured renal and metabolic clinical indicators inside leak-free per-fold preprocessing pipelines.",
        },
        {
          id: "nlp",
          step: "STAGE 2",
          name: "BioBERT v1.1 Text Encoder",
          badge: "Dimensionality-Reduced Embeddings",
          component: "dmis-lab/biobert-v1.1",
          detail:
            "Encodes unstructured drug-label and clinical context using BioBERT v1.1 embeddings compressed with PCA to fit tabular cohorts cleanly.",
        },
        {
          id: "fusion",
          step: "STAGE 3",
          name: "Multimodal Fusion & XGBoost",
          badge: "5-Fold CV AUC 0.8227 ± 0.0411",
          component: "XGBoost + SHAP Interpretability",
          detail:
            "Combines clinical biomarkers with BioBERT representations and explains predictions with SHAP feature attribution.",
        },
        {
          id: "audit",
          step: "STAGE 4",
          name: "Out-of-Fold Validation Discipline",
          badge: "Leak-Free Evaluation",
          component: "Stratified Cross-Validation",
          detail:
            "Maintains strict train/validation fold separation for resampling, encoding, and scaling so reported ROC-AUC reflects out-of-sample generalization.",
        },
      ]}
    />
  );
}

export function TeamFatehSystemDiagram() {
  return (
    <InteractiveNodeDiagram
      figureLabel="FIG 4.1 // TEAM FATEH EV PROGRESSION & ROLE OVERVIEW"
      sourceNote="Formula Student EV program milestones"
      groupLabel="Team Fateh vehicles and organizational streams"
      defaultSelectedId="mgr"
      nodes={[
        {
          id: "tuff17",
          step: "2024–25",
          name: "TUFF 17 (First EV Platform)",
          badge: "SUPRA SAE '25 EV P3",
          component: "Emrax 228 · EV Transition",
          detail:
            "Marked Team Fateh's electric transition after 15+ IC seasons. Team earned Pi-EV 2024 Best Procurement Strategy Winner, FB '25 Top 10 & Design Finalist, and SUPRA SAE 2025 EV P3.",
        },
        {
          id: "tuff18",
          step: "2025–26",
          name: "TUFF 18 & DAQ Engineering",
          badge: "SUPRA '26 EV P3 · Cost P1",
          component: "STM32 / ESP32 DAQ & Integration",
          detail:
            "Worked on Electronics & DAQ sensor integration and vehicle telemetry. Team earned SUPRA SAE '26 Overall EV P3, Cost P1, EDR P2 & BPP P2, plus FB '26 Cost Real Case 23.00/25.",
        },
        {
          id: "mgr",
          step: "2026–27",
          name: "Team Manager & Operations",
          badge: "40–50 Engineers · 6 Divisions",
          component: "Mannat Goyal · Team Manager",
          detail:
            "Managing cross-functional operations across six technical and management divisions—coordinating schedules, sponsors, alumni engagement, and competition readiness.",
        },
        {
          id: "digital",
          step: "COST & BPP",
          name: "Cost Case, BPP & Web Portal",
          badge: "FB '26 23/25 · teamfateh.com",
          component: "Cost Event · BPP · Next.js Portal",
          detail:
            "Contributed to the Formula Bharat Cost & Manufacturing Real Case, Business Plan presentations, early BMS architecture exploration, and co-built teamfateh.com.",
        },
      ]}
    />
  );
}
