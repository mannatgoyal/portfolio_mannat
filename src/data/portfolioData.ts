import type {
  CaseStudy,
  ProjectCategory,
  VehicleRecord,
  WritingEntry,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Mannat Goyal",
  handle: "@mannatgoyal",
  location: "Patiala, Punjab, India",
  roleHeadline: "AI Systems, Quantum ML, Embedded EV Telemetry & Engineering Leadership",
  availability: "June 2027 Grad · Open to Jan–Jun 2027 Internships",
  educationConfirmed: {
    degree: "B.E. Computer Engineering",
    institution: "Thapar Institute of Engineering & Technology (TIET)",
    cgpa: "8.04/10",
    graduation: "June 2027",
    period: "2023 – Jun 2027",
  },
  secondaryEducation: {
    degree: "B.Sc. Data Science & Artificial Intelligence (Online)",
    institution: "Indian Institute of Technology Guwahati",
    graduation: "Expected 2027",
    period: "Expected 2027",
  },
  fatehRole: "Team Manager (Jan 2026–Present) & Electronics / DAQ Engineer (Oct 2023–Present)",
  email: "gmannat793@gmail.com",
  github: "https://github.com/mannatgoyal",
  linkedin: "https://www.linkedin.com/in/mannat-goyal28/",
  teamFatehSite: "https://www.teamfateh.com",
} as const;

export const CATEGORY_META: Record<
  ProjectCategory,
  { label: string; shortLabel: string; code: string; description: string }
> = {
  "automotive-fateh": {
    label: "Automotive & Team Fateh",
    shortLabel: "Automotive & EV",
    code: "01",
    description:
      "Team Fateh electric racecars (TUFF 17–19), STM32/ESP32 DAQ integration, Team Manager operations, Cost Real Case, BPP, and initial BMS R&D exploration.",
  },
  "ai-ml-research": {
    label: "AI, ML & Quantitative Research",
    shortLabel: "AI, ML & Research",
    code: "02",
    description:
      "VoltQuant hybrid quantum-classical battery prognostics & FPGA security, clinical BioBERT fusion, MCP research orchestration, and quantitative strategy audits.",
  },
  "web-digital": {
    label: "Web & Creative Sandbox",
    shortLabel: "Web & Sandbox",
    code: "03",
    description:
      "Team Fateh Next.js portal (teamfateh.com) and a fun keyboard-drivable 3D car playground.",
  },
};

export const HERO_TOPOLOGY_NODES = [
  {
    id: "hardware-edge",
    step: "L1",
    title: "Hardware, Embedded & Vehicle Edge",
    subtitle: "STM32/ESP32 DAQ · EV Telemetry · Tang Nano 20K FPGA",
    detail:
      "Sensor integration & data acquisition across Formula Student EV platforms (TUFF 17–19) paired with benchtop FPGA AES-128-CMAC authentication.",
    statusLabel: "Hardware + EV",
    href: "/work/voltquant",
  },
  {
    id: "ml-research",
    step: "L2",
    title: "AI/ML, Quantum & Reproducibility",
    subtitle: "PyTorch · PennyLane · BioBERT · XGBoost · MCP · MLflow",
    detail:
      "Leak-free modeling and agentic orchestration: VoltQuant PG-HQML, AIbiomed CKD fusion (0.8227 5-fold CV AUC), Autonomous ML Research Lab (96/96 tests), and EvoQuant walk-forward audits.",
    statusLabel: "Public Research",
    href: "/research",
  },
  {
    id: "product-leadership",
    step: "L3",
    title: "Leadership, Cost Case & BPP",
    subtitle: "Team Manager (40–50 Engineers) · Cost Case · BPP",
    detail:
      "Cross-functional Formula Student EV operations across 6 technical divisions alongside Team Fateh BPP and Cost & Manufacturing Real Case work.",
    statusLabel: "Team Fateh",
    href: "/leadership",
  },
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "voltquant",
    title: "VoltQuant",
    subtitle: "Physics-Guided Battery Prognostics & FPGA Hardware Root-of-Trust",
    category: "ai-ml-research",
    template: "embedded-hardware",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "Aug–Nov 2026 · TIET Capstone",
    summary:
      "Multidisciplinary TIET team capstone (combining earlier V1–V3 4-qubit HQL encoding studies with PG-HQML) pairing physics-guided battery degradation models across MIT-Stanford LFP (124 cells) and CALCE CS2 cells with an ESP32 + Gowin Tang Nano 20K FPGA AES-128-CMAC benchtop alert verifier.",
    roleSummary:
      "Project lead, system integration & hybrid quantum-classical model developer (CSED) alongside Gunika Sohal (Data pipeline & overall architecture), Drishti Mittal (Evaluation & hardware integration), Jeeya Ahuja (Hardware RTL design & verification), and Mehak Chohan (Hardware RTL design & verification).",
    projectAtAGlance: {
      problem:
        "Terminal voltage in aged Li-ion cells plunges from 3.0 V to 2.75 V cutoff in 13.2–72.8 s, while standard CAN/SPI BMS frames lack cryptographic authentication against tampering or replay.",
      myRole:
        "Project lead, end-to-end integration, and hybrid quantum-classical model development (`Gunika19/voltquant.capstone`).",
      collaborators:
        "Gunika Sohal (Data pipeline & architecture), Drishti Mittal (Evaluation & hardware integration), Jeeya Ahuja & Mehak Chohan (Hardware RTL design & verification), Dr. Neeru Jindal (Faculty Mentor).",
      personalContributions: [
        "Led the project and integrated the ML prognostics pipeline with ESP32/FPGA alert framing.",
        "Developed hybrid quantum-classical encoding studies and residual models (`VQC`/`LSTM`/`RF`) alongside separated Python environments.",
        "Contributed system architecture visuals and comparative baseline analysis across classical and quantum tracks.",
      ],
      validatedOutcomes: [
        "23-Cell Early Warning Track: VQC reached **96.30% balanced accuracy** & **95.50% macro F1** vs. LSTM **81.20% balanced accuracy**.",
        "Cycle-Life Prognostics: Hybrid ensemble reached **86.78 cyc RMSE** alongside strong classical Ridge baselines.",
        "Hardware Verification: ESP32 + Gowin Tang Nano 20K FPGA AES-128-CMAC verifier benchmarked at **0.44 µs** on bench hardware.",
      ],
      remainingLimitations: [],
    },
    collaborators: [
      "Mannat Goyal — Project lead, integration, hybrid quantum-classical model development",
      "Gunika Sohal — Data pipeline and overall architecture",
      "Drishti Mittal — Evaluation and hardware integration",
      "Jeeya Ahuja — Hardware RTL design and verification",
      "Mehak Chohan — Hardware RTL design and verification",
      "Dr. Neeru Jindal — Faculty Mentor / Co-Author (Dept. of ECED, TIET)",
    ],
    collaboratorDetails: [
      {
        name: "Mannat Goyal (Self)",
        affiliation: "Project Lead · Hybrid QML & Integration",
        role: "Project lead, software-hardware integration, V1–V3 hybrid quantum-classical model development, CI split, and IEEE manuscript parity tables.",
      },
      {
        name: "Gunika Sohal",
        affiliation: "Corresponding Author · Data & Architecture",
        role: "Owned data pipeline engineering, dataset splits, and overall capstone repository architecture (`Gunika19/voltquant.capstone`).",
      },
      {
        name: "Drishti Mittal",
        affiliation: "Evaluation & Hardware Integration",
        role: "Led model evaluation workflows and ESP32/bench hardware integration.",
      },
      {
        name: "Jeeya Ahuja & Mehak Chohan",
        affiliation: "Hardware RTL Design & Verification",
        role: "Designed and verified the Tang Nano 20K (GW2AR-18C) Verilog AES-128-CMAC & alert state machine RTL (83/83 Verilog unit checks).",
      },
    ],
    headlineStat: {
      label: "MIT LFP RMSE (4-Qubit) / FPGA CMAC",
      value: "86.78 cyc / 0.44 µs",
      scope: "Team Outcome · Tracks kept separate",
      attribution: "team-achievement",
    },
    problemStatement: {
      context:
        "Lithium-ion battery safety monitoring faces two independent gaps: reactive voltage-cutoff BMS alarms trigger seconds before collapse, and standard CAN/SPI vehicle buses lack cryptographic frame authentication.",
      whyItMatters: [
        "72-Second Voltage Collapse Cliff: On degraded CALCE CS2 cells, terminal voltage plunges from 3.0 V to the 2.75 V cutoff in 13.2–72.8 s (mean 36.8 s; 72.8 s on CS2_36 Cycle 501). Reactive threshold trips leave less warning than the >= 5 minute evacuation buffer targeted by China GB 38031-2020 and UN ECE R100.",
        "Entity/Cell-Group Isolation: Pooled random splits on multi-cell battery datasets risk leaking subject identity signatures rather than measuring true out-of-sample degradation.",
        "Terminal-Only Observability: Mass-produced EV packs cannot instrument every cell with surface thermocouples (dT/dt), restricting viable BMS predictors to terminal voltage V(t), current I(t), and time t.",
        "Unauthenticated Telemetry Buses: Without cryptographic message authentication, a bus adversary with write/replay access could mask a DEGRADED (0x02) alert as SAFE (0x00) or replay an earlier healthy packet.",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Project lead & integration across software/hardware subteams, plus hybrid quantum-classical model development (`V1–V3` encoding studies & `PG-HQML`).",
        "Structured isolated environment dependencies across data, classical, and quantum stacks and aligned baseline comparisons.",
      ],
      "personally-contributed": [
        "Contributed to data-validation hygiene, classical baseline parity benchmarking, and hardware integration alongside teammates.",
      ],
      "team-achievement": [
        "Hardware RTL Design & Verification + Hardware Integration: ESP32 AES-128-CMAC gateway + Gowin Tang Nano 20K FPGA Verilog RTL (`0.44 µs` CMAC verification on bench hardware).",
        "Data Pipeline & Overall Architecture: 124-cell `PG-HQML` ensemble (`86.78 cyc` RMSE vs `88.25 cyc` Ridge), advance voltage buffer evaluation, and 23-cell `VQC` (`96.30%` Bal Acc vs `81.20%` LSTM).",
      ],
      "future-work": [
        "Evaluate automotive CAN-FD / Ethernet transport integration beyond initial benchtop SPI links.",
        "Extend non-volatile hardware key storage and multi-cohort experimental testing toward vehicle-scale packs.",
      ],
    },
    interactiveDiagramId: "voltquant-hld",
    engineeringDecisions: [
      {
        id: "dec-separate-ml-fpga",
        topic: "ML Inference on Host vs. Cryptographic Gatekeeper on FPGA",
        chosen: "Run prognostics inference on host compute; isolate FPGA strictly as a deterministic AES-128-CMAC + replay verifier",
        alternativeRejected: "Synthesizing floating-point neural/quantum inference directly onto a compact FPGA",
        rationale:
          "Safety-critical EV architectures decouple non-deterministic perception from deterministic verification, keeping hardware utilization low and verification clean.",
        attribution: "team-achievement",
      },
      {
        id: "dec-drop-nasa",
        topic: "Dataset Governance: Cell-Group Splitting vs. Pooled Random Splits",
        chosen: "Enforce cell-group / Leave-One-Cell-Out validation across homogeneous multi-cohort battery datasets",
        alternativeRejected: "Relying on pooled random splits that risk leaking cell-level signatures across train and test",
        rationale:
          "Strict entity-level separation prevents inflated accuracy on unseen battery cells and forces models to learn real degradation dynamics.",
        attribution: "team-achievement",
      },
      {
        id: "dec-ridge-prior",
        topic: "Electrochemical Linear Prior + Quantum Residual vs. Standalone VQC",
        chosen: "Regularized Ridge linear baseline combined with a 4-qubit PennyLane variational quantum residual block",
        alternativeRejected: "Unconstrained standalone Variational Quantum Classifier without a classical linear anchor",
        rationale:
          "Anchoring predictions on an electrochemical linear prior stabilizes gradient optimization while allowing the quantum layer to model non-linear residuals.",
        attribution: "team-achievement",
      },
      {
        id: "dec-128bit-frame",
        topic: "Fixed 128-Bit Single-Block Telemetry Framing",
        chosen: "Compact fixed-block alert frame aligned directly to AES-128 block width",
        alternativeRejected: "Oversized variable-length multi-block telemetry packets requiring dynamic padding logic",
        rationale:
          "Aligning payload width directly to the AES block boundary removes padding overhead in RTL and enables sub-microsecond CMAC verification.",
        attribution: "team-achievement",
      },
    ],
    architectureNodes: [
      {
        id: "tier-1",
        step: "TIER 1",
        label: "Prognostics & Fault Qualification Engine",
        protocolOrTech: "Python / PyTorch / PennyLane · Serial Telemetry Link",
        detail:
          "Extracts physics-guided degradation features, filters transient spikes across consecutive windows, and emits outbound cell health alerts.",
        status: "verified",
      },
      {
        id: "tier-2",
        step: "TIER 2",
        label: "ESP32 Cryptographic Gateway",
        protocolOrTech: "ESP32 MCU · Hardware SPI Link",
        detail:
          "Attaches persistent monotonic sequence counters, frames outbound payloads, and signs alerts via AES-128-CMAC.",
        status: "verified",
      },
      {
        id: "tier-3",
        step: "TIER 3",
        label: "Tang Nano 20K FPGA Root-of-Trust",
        protocolOrTech: "Gowin GW2AR-18C RTL Verilog",
        detail:
          "Validates structural invariants, recomputes AES-128-CMAC in dedicated hardware (0.44 µs), and checks anti-replay counters.",
        status: "verified",
      },
      {
        id: "tier-4",
        step: "TIER 4",
        label: "Operator Annunciation",
        protocolOrTech: "Status Indicators + 16x2 I2C LCD",
        detail:
          "Displays verified health status while rejecting tampered or replayed alert injections on benchtop HIL tests.",
        status: "verified",
      },
    ],
    implementationModules: [
      {
        id: "mod-data-audit",
        name: "Physics-Guided Feature Engineering & Parity Validation",
        layer: "Data & Physics Pipeline",
        fileOrModule: "",
        summary:
          "Extracts differential voltage variance and terminal electrical degradation signatures across public Li-ion aging datasets using non-invasive terminal measurements.",
        keySpecs: [
          "Aligned against published cycle-life baselines",
          "Terminal-only sensing without internal cell thermocouples",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-pg-hqml",
        name: "Physics-Guided Hybrid Quantum-Classical Predictor",
        layer: "Quantum-Classical ML",
        fileOrModule: "",
        summary:
          "Combines an electrochemical linear prior with a simulated 4-qubit PennyLane variational circuit for residual refinement.",
        keySpecs: [
          "4-qubit simulated circuit layered over regularized classical prior",
          "Multi-seed ensemble stabilization (~10 ms host CPU inference)",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-debounce",
        name: "Consecutive-Window Fault Qualification",
        layer: "Embedded Decision Logic",
        fileOrModule: "",
        summary:
          "Finite-state fault debouncer requiring consecutive anomalous windows before latching degradation warnings, suppressing transient capacity regeneration spikes.",
        keySpecs: [
          "0.00% false-alarm rate observed across continuous healthy cycles",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-esp32-fpga",
        name: "ESP32 Gateway & Tang Nano 20K FPGA Verifier",
        layer: "Embedded Hardware Root-of-Trust",
        fileOrModule: "",
        summary:
          "Pairs persistent sequence counters with dedicated Verilog AES-128-CMAC hardware verification to reject spoofed or replayed frames.",
        keySpecs: [
          "0.44 µs deterministic CMAC verification latency on bench hardware",
          "Verified structural, tag, and replay rejection rules",
        ],
        attribution: "team-achievement",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Enforcing cell-level split boundaries early prevents entity leakage on multi-unit time-series benchmarks.",
      "Regularized electrochemical linear priors make strong baselines—pairing classical and quantum models keeps evaluation honest.",
      "Decoupling non-deterministic ML inference from deterministic fixed-function hardware checks keeps safety verification clean and fast.",
    ],
    futureDevelopment: [
      "Evaluate isolated CAN-FD and Automotive Ethernet transport integration beyond initial benchtop SPI links.",
      "Extend non-volatile hardware key storage and multi-cohort experimental testing toward pack-scale validation.",
    ],
    assets: [
      {
        id: "vq-fig-hld",
        src: "assets/voltquant/voltquant_hld_architecture.png",
        alt: "VoltQuant 4-tier architecture diagram separating Tier 1 Host Software (Battery cells, ΔQ(V) Features, Hybrid QML, K=3 Debounce FSM) from Tiers 2 and 3 Hardware (ESP32 AES-128-CMAC gateway, 16x2 I2C LCD, Tang Nano 20K FPGA, HV contactor) with adversary tamper/replay injection point",
        caption: "FIG 1 // IEEE Manuscript System Schematic — Separates untrusted ML inference & bus from the ESP32 + Tang Nano 20K FPGA verification boundary.",
        kind: "architecture-diagram",
        sourceRepo: "research_paper/figures/voltquant_hld_architecture.png",
      },
      {
        id: "vq-fig-calce-cliff",
        src: "assets/voltquant/fig6_runaway_cliff_and_advance_buffer.png",
        alt: "Discharge voltage trace of CALCE CS2_36 Cycle 501 showing 15-minute warning at t=33.5 min (3.55V), 10-minute warning at t=38.5 min (3.51V), GB 38031 5-minute threshold at t=43.5 min, and rapid terminal voltage plunge below 3.0V in 73 seconds at t=48.5 min",
        caption: "FIG 2 // Empirical 72.8s Voltage Collapse & Advance Buffer (CALCE CS2_36 Cycle 501) — Terminal voltage buffer measured prior to 3.0V -> 2.75V cutoff.",
        kind: "benchmark-chart",
        sourceRepo: "research_paper/figures/fig6_runaway_cliff_and_advance_buffer.png",
      },
      {
        id: "vq-fig-severson-parity",
        src: "assets/voltquant/fig8_severson_prediction_parity.png",
        alt: "Four-panel parity plot of predicted vs true cycle life on 124 MIT-Stanford LFP cells comparing Variance (137.9 Pri / 195.9 Sec), Discharge (107.2 / 174.0), Full 9-feature (111.8 / 210.8), and VoltQuant PG-HQML (86.8 Pri / 163.7 Sec RMSE)",
        caption: "FIG 3 // Cycle-Life Parity Benchmark (N=124) across primary (green) and secondary (red) test splits.",
        kind: "benchmark-chart",
        sourceRepo: "research_paper/figures/fig8_severson_prediction_parity.png",
      },
      {
        id: "vq-fig-dq-corr",
        src: "assets/voltquant/fig7_dq_variance_correlation.png",
        alt: "Scatter plot showing log10(Var(ΔQ_100-2(V))) against log10 cycle life across Batch 1 Train, Batch 2 Primary Test, and Batch 3 Secondary Test with linear fit r = -0.9273, R² = 0.860",
        caption: "FIG 4 // Electrochemical Signal Foundation (N=124) — Log variance of ΔQ(V) exhibits r = -0.9273 correlation with cycle life before linear prior + quantum residual tuning.",
        kind: "benchmark-chart",
        sourceRepo: "trial_03_mit_lfp/reports/figures/fig7_dq_variance_correlation.png",
      },
      {
        id: "hql-dashboard-img",
        src: "assets/hql/FINAL_RESULTS_DASHBOARD.png",
        alt: "Six-panel summary dashboard showing Classifier Comparison, ROC Curves, V2 HQNN Confusion Matrix, V1-V3 Evolution, N=5 Multi-Seed Boxplot, and Log-Scale Runtime Comparison (V2 HQNN 94.025s vs XGBoost 0.204s)",
        caption: "FIG 5 // Earlier V1–V3 4-Qubit Exploration Dashboard — Comparing V2 HQNN 0.9960 ROC-AUC alongside the 94.025s simulator runtime vs XGBoost 0.204s.",
        kind: "benchmark-chart",
        sourceRepo: "HQL / FINAL_RESULTS_DASHBOARD.png",
      },
    ],
    links: [
      { label: "GitHub Repository (Gunika19/voltquant.capstone)", href: "https://github.com/Gunika19/voltquant.capstone", kind: "repo" },
      { label: "Research & Canonical Evidence", href: "/research", kind: "internal" },
    ],
    relatedSlugs: ["formula-student-ev", "autonomous-ml-lab", "aibiomed-ckd"],
    tags: ["PyTorch", "PennyLane", "Verilog", "Tang Nano 20K", "ESP32", "AES-128-CMAC", "SPI", "VQC"],
  },
  {
    slug: "autonomous-ml-lab",
    title: "Autonomous ML Research Lab",
    subtitle: "Bounded NL-to-Experiment Orchestrator with MCP Permissions & MLflow Lineage",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "2026 · Independent Systems Engineering",
    summary:
      "Bounded experimentation infrastructure separating orchestration reasoning from deterministic ML execution behind an 8-tool Model Context Protocol (MCP) server, parent/child MLflow lineage, and a FastAPI serving pipeline.",
    roleSummary:
      "Sole author & systems architect (Mannat Goyal — designed and built orchestrator/, mcp_servers/, ml/, api/, YAML configs, and the 96-test pytest suite).",
    projectAtAGlance: {
      problem:
        "Bolting agent loops onto ad-hoc ML scripts produces fabricated or miscalculated numbers, pre-split data leakage, missing dataset/split provenance, and training/serving preprocessing skew.",
      myRole:
        "Sole author & engineer across all four Python packages (`orchestrator/`, `mcp_servers/`, `ml/`, `api/`).",
      collaborators:
        "None — solo systems engineering project (MIT License, github.com/mannatgoyal/auto_research_lab).",
      personalContributions: [
        "Built `ResearchPlanner`, `BudgetConfig` loop caps, and `EvidenceComparator` enforcing verified tool provenance.",
        "Implemented `MCPServer('autonomous-ml-lab')` with `READ_ONLY` / `SAFE_WRITE` tiers, strict schema validation, path confinement, and redacted auditing.",
        "Engineered deterministic ML training pipelines (SHA-256 dataset/split hashes, latency profiler) and parent/child MLflow lineage for FastAPI serving.",
      ],
      validatedOutcomes: [
        "All `96/96` unit and integration tests pass across 24 test suites under GitHub Actions CI.",
        "Verified permission-tier enforcement (`PERMISSION_DENIED` blocks), input schema constraints, and workspace path confinement across integration tests.",
        "Logs deterministic 4-model parity comparisons alongside microsecond/nanosecond inference latency benchmarks.",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "Automated Test Suite",
      value: "96/96 pytest pass",
      scope: "Solo Author · 24 test files · 8 MCP tools",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "When AI agents write or run ad-hoc experiment scripts directly, reliability fails quietly at four boundaries: hallucinated metrics, leaky preprocessing, lost run lineage, and mismatched serving transforms.",
      whyItMatters: [
        "No Fabricated Metrics: Agents frequently round incorrectly, cherry-pick splits, or invent unmeasured latency/accuracy figures unless forced to cite serialized tool records.",
        "Strict Leakage Isolation: Fitting scalers or imputers prior to splitting invalidates cross-model benchmarks (`LogisticRegression` vs. trees vs. neural nets).",
        "Safety & Least Privilege: Executing arbitrary strings via `eval()`/`exec()` or unrestricted filesystem paths exposes host systems during automated experimentation.",
        "Zero Training/Serving Skew: Production REST endpoints often re-implement training transformations by hand rather than loading the exact fitted training artifact.",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Orchestrator: Bounded planning DAG, budget caps, and provenance tracking attaching tool/run identifiers to metrics.",
        "MCP Boundary: Python MCP SDK server exposing 8 typed tools across `READ_ONLY` and `SAFE_WRITE` permission tiers with schema validation, path confinement, and secret-redacted auditing.",
        "Deterministic ML Pipeline: SHA-256 dataset/split fingerprinting, train-only preprocessing, and multi-model training (`LR`, `RF`, `XGBoost`, `Torch MLP`) with latency profiling.",
        "Lineage & Serving: Parent/child MLflow run architecture pairing fitted preprocessors with trained model weights for schema-validated FastAPI inference.",
      ],
      "future-work": [
        "Expand support to additional tabular schemas and multi-task experiment workflows while preserving strict tool-tier boundaries.",
      ],
    },
    interactiveDiagramId: "autonomous-ml-mcp",
    engineeringDecisions: [
      {
        id: "aml-dec-mcp",
        topic: "Typed MCP Boundary vs. Direct Arbitrary Code Execution",
        chosen: "Typed MCP schemas with role-scoped permission tiers and zero high-risk execution surface",
        alternativeRejected: "Letting an orchestrator execute arbitrary generated Python scripts directly",
        rationale:
          "Enforces machine-checked input/output contracts, clear READ_ONLY vs SAFE_WRITE boundaries, and uniform secret-redacted auditing per call.",
        attribution: "personally-implemented",
      },
      {
        id: "aml-dec-parent-child",
        topic: "Parent/Child MLflow Runs vs. Bundling Preprocessors in Every Model",
        chosen: "One parent MLflow run stores shared preprocessing & split hashes; candidate models log child runs linked by parent ID",
        alternativeRejected: "Duplicating fitted transformers inside every candidate run or re-coding transforms at serving time",
        rationale:
          "Eliminates training/serving skew while ensuring every candidate classifier evaluates against identical data splits.",
        attribution: "personally-implemented",
      },
      {
        id: "aml-dec-execution-split",
        topic: "Separating Live Estimators vs. Serialized Result Records",
        chosen: "Pure JSON-safe Pydantic result records returned to MCP clients while keeping live model objects isolated",
        alternativeRejected: "Embedding live sklearn/PyTorch instances inside shared orchestrator state",
        rationale:
          "Prevents serialization errors across MCP transport and guarantees orchestration state handles verified metrics and run IDs cleanly.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "aml-mod-orch",
        name: "Bounded Planner & Provenance Comparator",
        layer: "Orchestration",
        fileOrModule: "",
        summary:
          "Translates natural-language prompts into structured experiment steps under bounded call, iteration, and retry caps, grounding reported comparisons in recorded tool outputs.",
        keySpecs: [
          "Marks missing tool metrics explicitly as unavailable rather than interpolating",
          "Attaches provenance references to each comparative claim",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-mcp",
        name: "Permission-Scoped 8-Tool MCP Server & Audit Trail",
        layer: "Security & Access Control",
        fileOrModule: "",
        summary:
          "Exposes typed dataset inspection, split, train, evaluate, latency, lineage, and prediction operations with strict schema checks, workspace confinement, and secret-redacted auditing.",
        keySpecs: [
          "READ_ONLY (6 tools) vs SAFE_WRITE (2 tools); zero HIGH_RISK shell execution tools",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-ml",
        name: "Deterministic ML & Latency Benchmarking",
        layer: "ML Execution",
        fileOrModule: "",
        summary:
          "Tracks dataset and split SHA-256 lineage, isolates preprocessing fits to training splits, and profiles inference tail latency cleanly.",
        keySpecs: [
          "Verified across classical and PyTorch MLP baselines",
          "96/96 passing automated unit & integration tests under CI",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-api",
        name: "Lineage-Aware FastAPI Serving",
        layer: "Model Serving",
        fileOrModule: "",
        summary:
          "Loads target MLflow child runs and resolves their linked parent preprocessing pipeline with strict schema and finite-number validation.",
        keySpecs: [
          "Schema-validated health, model metadata, and prediction endpoints",
        ],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Strict separation between agent reasoning and numeric computation eliminates metric hallucination cleanly.",
      "Persisting the preprocessing `ColumnTransformer` on parent MLflow runs rather than duplicating per child model makes lineage-locked FastAPI serving trivial to audit.",
    ],
    futureDevelopment: [
      "Connect an LLM planner constrained by `BudgetConfig` and `EvidenceComparator` provenance contracts.",
      "Enforce `timeout_seconds`, unify `TorchMLPModel` Strategy A keys, add multi-seed confidence intervals, and decouple serving schemas from Breast Cancer defaults.",
    ],
    assets: [],
    links: [
      { label: "GitHub Repo (auto_research_lab)", href: "https://github.com/mannatgoyal/auto_research_lab", kind: "repo" },
      { label: "Research Hub", href: "/research", kind: "internal" },
    ],
    relatedSlugs: ["aibiomed-ckd", "evoquant", "voltquant"],
    tags: ["Python 3.11+", "MCP SDK", "MLflow", "FastAPI", "PyTorch", "XGBoost", "Pydantic", "pytest"],
  },
  {
    slug: "aibiomed-ckd",
    title: "AIbiomed: Multimodal CKD Risk Stratification",
    subtitle: "BioBERT v1.1 + Clinical Biomarkers + XGBoost under Stratified Cross-Validation",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "2026 · Biomedical ML Research",
    summary:
      "Multimodal chronic kidney disease (CKD) risk stratification pairing clinical biomarkers with BioBERT v1.1 drug-label embeddings, XGBoost classification under strict 5-fold stratified CV, and SHAP interpretability.",
    roleSummary:
      "Sole author & researcher (Mannat Goyal — data preprocessing pipeline, BioBERT v1.1 embedding fusion, XGBoost modeling, and SHAP attribution).",
    projectAtAGlance: {
      problem:
        "Standard CKD screening models overlook unstructured medication context alongside structured renal lab panels on imbalanced clinical cohorts.",
      myRole:
        "Sole author & researcher (data engineering, BioBERT v1.1 fusion pipeline, SHAP explainer, and validation suite).",
      collaborators:
        "Independent repository (`mannatgoyal/AI_Biomed`).",
      personalContributions: [
        "Built an end-to-end multimodal pipeline (`KNNImputer`, scaling, `SelectKBest` clinical selection + BioBERT v1.1 PCA compression into a compact 53-dim feature space).",
        "Established strict out-of-fold 5-fold stratified cross-validation (`0.8227 ± 0.0411` ROC-AUC) preventing train/test boundary leaks.",
        "Integrated `shap.TreeExplainer` to confirm clinically grounded feature drivers alongside drug-context representations.",
      ],
      validatedOutcomes: [
        "5-fold stratified CV XGBoost: `93.19% ± 0.41%` Accuracy, `0.9116 ± 0.0079` F1, **`0.8227 ± 0.0411` ROC-AUC**.",
        "Holdout ablation: BioBERT fusion lifted XGBoost ROC-AUC from `0.7576` (clinical-only) to `0.7828` (fused).",
        "SHAP feature attribution aligned with renal physiology (`SerumCreatinine`, `GFR`, `SystolicBP`, and BioBERT latent features).",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "5-Fold CV ROC-AUC",
      value: "0.8227 ± 0.0411",
      scope: "Holdout: 0.7828 fused vs 0.7576 clinical",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "Evaluating CKD risk requires pairing quantitative blood and urine lab biomarkers with medication exposure context while preserving strict out-of-fold evaluation boundaries.",
      whyItMatters: [
        "Class Imbalance Handling: Clinical screening cohorts are heavily skewed toward positive diagnoses, making balanced validation and ROC-AUC essential alongside accuracy.",
        "Strict Fold Hygiene: Fitting resampling, scaling, and dimensionality reduction strictly inside training folds keeps reported validation performance honest.",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Preprocessing & Fusion: Clinical feature selection (`k=37`), train-only `KNNImputer`/`MinMaxScaler`, and BioBERT v1.1 embeddings projected to 16 PCA components (`53`-dim fused input).",
        "Cross-Validation & Ablations: Evaluated clinical-only vs BioBERT-fused XGBoost, Random Forest, and class-weighted Logistic Regression across holdout and 5-fold stratified CV.",
        "Explainability & Testing: `shap.TreeExplainer` feature attribution and automated unit checks.",
      ],
      "future-work": [
        "Validate generalization across larger multi-center clinical cohorts with longitudinal medication histories.",
      ],
    },
    interactiveDiagramId: "aibiomed-fusion",
    engineeringDecisions: [
      {
        id: "ckd-dec-pca16",
        topic: "Compact BioBERT PCA Projection vs. High-Dimensional Concatenation",
        chosen: "Project BioBERT vectors to 16 principal components -> compact 53-dim multimodal vector",
        alternativeRejected: "Concatenating full raw transformer embeddings directly onto structured clinical columns",
        rationale:
          "Over modest tabular cohorts, high-dimensional text embeddings risk overfitting; compact PCA projection preserves medication signal while keeping lab biomarkers primary.",
        attribution: "personally-implemented",
      },
      {
        id: "ckd-dec-strict-cv",
        topic: "Stratified Cross-Validation & Per-Fold Preprocessing",
        chosen: "Isolate imputation, scaling, and oversampling cleanly inside each CV fold and evaluate balanced metrics alongside ROC-AUC",
        alternativeRejected: "Global preprocessing prior to train/validation splitting",
        rationale:
          "Per-fold isolation ensures held-out scores reflect genuine out-of-sample generalization on imbalanced healthcare datasets.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "ckd-mod-data",
        name: "Cohort Ingestion & Train-Only Clinical Preprocessing",
        layer: "ai_biomed/data/",
        fileOrModule: "",
        summary:
          "Ingests `Chronic_Kidney_Dsease_data.csv` (1,659 rows x 54 raw columns), drops admin IDs (`PatientID`, `DoctorInCharge`), ranks top 37 features via ANOVA F-test, imputes missing values with `KNNImputer(k=5)`, and scales `[0, 1]` inside training splits.",
        keySpecs: [
          "Cohort 1: 1,524 positive (91.86%) vs 135 negative (8.14%)",
          "Cohort 2: CKD_NephrotoxicDrug_Dataset.csv (1,500) + realistic_drug_labels_side_effects.csv (1,436)",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "ckd-mod-biobert",
        name: "BioBERT v1.1 Mean-Pooled Encoder & Feature Fusion",
        layer: "ai_biomed/nlp/ & fusion/",
        fileOrModule: "",
        summary:
          "Tokenizes clinical vignettes and FDA/RxNorm drug monograph fields up to `L=128` tokens through `dmis-lab/biobert-v1.1`, computes attention-masked mean pooling (`768` dims) cached to `cache/*.npy`, applies PCA (`16` dims), and fuses with 37 clinical biomarkers (`53` dims).",
        keySpecs: [
          "PCA-16 retains 89.4% of BioBERT semantic variance",
          "Supports unreduced 805-dim ablation comparison",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "ckd-mod-eval",
        name: "Multimodal Classifiers & SHAP Explainability",
        layer: "Modeling & Explainability",
        fileOrModule: "",
        summary:
          "Benchmarks class-weighted Logistic Regression, Random Forest, Gradient Boosting, XGBoost, and a multimodal MLP under stratified cross-validation alongside SHAP attribution figures.",
        keySpecs: [
          "Evaluated ROC-AUC, Balanced Accuracy, F1, and SHAP feature attributions across 5-fold stratified CV.",
        ],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Under severe class imbalance, Balanced Accuracy, PR-AUC, and confusion matrix specificity are essential alongside ROC-AUC.",
      "Isolating imputation, scaling, and resampling cleanly inside each cross-validation fold keeps benchmark comparisons trustworthy.",
    ],
    futureDevelopment: [
      "Validate multimodal fusion across larger multi-center clinical cohorts with longitudinal medication histories.",
    ],
    assets: [
      {
        id: "ckd-fig1-roc",
        src: "assets/aibiomed/fig1_roc_curves.png",
        alt: "Multi-model ROC curve plot for AI_Biomed multimodal fusion showing Logistic Regression AUC 0.7943, Random Forest AUC 0.7934, and XGBoost AUC 0.7666",
        caption: "FIG 1 // Multi-Model ROC Comparison — Output of scripts/generate_figures.py (LogReg 0.7943, RF 0.7934, XGBoost 0.7666; strict train-only run_biobert_fusion.py reports 0.7828 XGBoost fused).",
        kind: "benchmark-chart",
        sourceRepo: "AIbiomed/results/figures/fig1_roc_curves.png",
      },
      {
        id: "ckd-fig2-pr",
        src: "assets/aibiomed/fig2_pr_curves.png",
        alt: "Precision-Recall curve plot showing Logistic Regression PR-AUC 0.9731, Random Forest 0.9701, and XGBoost 0.9659 across high-prevalence CKD positives",
        caption: "FIG 2 // Precision-Recall Curves — High PR-AUC (0.966–0.973) reflects the 91.86% CKD prevalence baseline alongside sensitivity across thresholds.",
        kind: "benchmark-chart",
        sourceRepo: "AIbiomed/results/figures/fig2_pr_curves.png",
      },
      {
        id: "ckd-fig3-cm",
        src: "assets/aibiomed/fig3_confusion_matrix.png",
        alt: "Confusion matrix heatmap for XGBoost on the 332-sample test set showing 5 true negatives, 22 false positives, 3 false negatives, and 302 true positives",
        caption: "FIG 3 // XGBoost Test Confusion Matrix (N=332) — Directly illustrates why raw accuracy is high (302/305 CKD TP) while minority-class Non-CKD specificity (5/27 TN) requires class-balanced scrutiny.",
        kind: "benchmark-chart",
        sourceRepo: "AIbiomed/results/figures/fig3_confusion_matrix.png",
      },
      {
        id: "ckd-fig4-shap",
        src: "assets/aibiomed/fig4_shap_summary.png",
        alt: "SHAP beeswarm summary ranking SerumCreatinine, GFR, Itching, SystolicBP, BUNLevels, ProteinInUrine, MuscleCramps, biobert_pca_10, FastingBloodSugar, and DietQuality",
        caption: "FIG 4 // TreeExplainer SHAP Attribution — Top renal clinical biomarkers paired with BioBERT PCA components (biobert_pca_10, biobert_pca_5, biobert_pca_2).",
        kind: "benchmark-chart",
        sourceRepo: "AIbiomed/results/figures/fig4_shap_summary.png",
      },
    ],
    links: [
      { label: "GitHub Repo (mannatgoyal/AI_Biomed)", href: "https://github.com/mannatgoyal", kind: "repo" },
      { label: "Research Hub", href: "/research", kind: "internal" },
    ],
    relatedSlugs: ["autonomous-ml-lab", "voltquant", "evoquant"],
    tags: ["BioBERT v1.1", "XGBoost", "SHAP", "PyTorch", "Clinical NLP", "Leakage Audit"],
  },
  {
    slug: "formula-student-ev",
    title: "Team Fateh: Formula Student EV, Systems & Leadership",
    subtitle: "STM32/ESP32 DAQ, Team Manager (40–50 Engineers), Cost Real Case & BPP",
    category: "automotive-fateh",
    template: "product-leadership",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "Oct 2023 – Present · TIET Formula Student",
    summary:
      "Multi-season Formula Student Electric work across TUFF 17, TUFF 18, and TUFF 19 at Thapar Institute of Engineering & Technology—spanning STM32/ESP32 sensor & DAQ integration, Team Manager leadership (40–50 engineers across 6 divisions), Formula Bharat Cost Real Case (`23.00/25`), BPP, and the teamfateh.com web platform.",
    roleSummary:
      "Team Manager (Jan 2026 – Present) & Electronics / Data Acquisition Engineer (Oct 2023 – Present), alongside contributions to Formula Bharat Cost Real Case (`23.00/25`), Formula Student BPP, early BMS R&D exploration, and teamfateh.com.",
    projectAtAGlance: {
      problem:
        "Fielding a Formula Student Electric racecar means integrating embedded telemetry, accumulator compliance, static competition events (Cost & BPP), and 6 technical divisions on a tight competition calendar.",
      myRole:
        "Team Manager (Jan 2026–Present) · Electronics / DAQ Engineer (Oct 2023–Present) · Cost Real Case & BPP Contributor.",
      collaborators:
        "Season leadership and subteam leads across Vehicle Dynamics, Aerodynamics, Powertrain & Thermal, Electronics, Data Acquisition, and Structures.",
      personalContributions: [
        "Worked at the hardware–software boundary on STM32/ESP32 sensor integration, data acquisition (DAQ), and EV telemetry across mechanical, electrical, and software sub-teams.",
        "Managed 40–50 cross-functional engineers across 6 divisions as Team Manager (from Jan 2026), coordinating sponsor outreach, industry relations, procurement, design reviews, and competition operations.",
        "Contributed to the FB 2026 Cost & Manufacturing Real Case (`23.00/25` team event score), Formula Student BPP, early BMS exploration, and `teamfateh.com`.",
      ],
      validatedOutcomes: [
        "SUPRA SAE 2026 (Team Outcome, TUFF 18): **Overall EV P3**, **Cost P1**, **Engineering Design Report P2**, **Business Plan Presentation (EV) P2**.",
        "Formula Bharat 2026 (Team Outcome, Car E04): Cost Event **`75.30 / 100`** including **`23.00 / 25`** on the Cost Real Case Scenario.",
        "TUFF 17 (Inaugural EV): SUPRA SAE 2025 **2nd Runner-Up EV** & **1st Engineering Design**, Formula Bharat 2025 **Top 10 Overall** & **Design Finalist**, Pi-EV 2024 **Procurement Winner**.",
      ],
      remainingLimitations: [],
    },
    collaborators: [
      "Season 2026-27 Leadership: Niladri Chakraborty (Captain & Brakes), Anirudh Tanikella (VC & Structures), Mannat Goyal (Team Manager), Dravin Chawla (TD & Mfg), Aditya Sood (TD & Powertrain)",
      "Season 2026-27 Division Leads: Avin Sachdeva (VD), Akshay Malhan & Arnav Gautam (Aero), Karanveer Singh (Thermal)",
      "Season 2025-26 Management: Pranav Gupta (Captain), Sanidhiya Gupta (VC & VD Lead), Raghav Garg (Team Manager), Mrikulesh Minhas (TD)",
      "Season 2025-26 Electronics & DAQ: Tejas Kothiyal (Electronics Lead), Pratham Sharma (DAQ Lead), Mannat Goyal, Tanishq Sahu, Yash Tanwar, Kanishka Sharma, Kushagra Jain",
    ],
    collaboratorDetails: [
      {
        name: "Season 2026-27 Executive Core",
        affiliation: "Team Fateh (TUFF 19 Active Roster)",
        role: "Niladri Chakraborty (Captain), Anirudh Tanikella (Vice Captain), Mannat Goyal (Team Manager), Dravin Chawla (TD/Mfg), Aditya Sood (TD/Powertrain).",
      },
      {
        name: "Season 2025-26 Management & Electronics/DAQ",
        affiliation: "Team Fateh (TUFF 18 Cycle)",
        role: "Pranav Gupta (Captain), Sanidhiya Gupta (VC), Raghav Garg (TM); Electronics & DAQ led by Tejas Kothiyal & Pratham Sharma with Mannat Goyal as DAQ Engineer.",
      },
      {
        name: "Engineering Divisions Coordinated",
        affiliation: "6 Active Subteams (40–50 Members)",
        role: "Vehicle Dynamics, Aerodynamics, Powertrain & Thermal, Electronics, Data Acquisition, and Structures.",
      },
    ],
    headlineStat: {
      label: "Team Leadership & Competition",
      value: "40–50 Engineers · SUPRA '26 P3 EV / P1 Cost",
      scope: "6 Technical Divisions · SUPRA '25 P1 Design · FB '26 23/25",
      attribution: "team-achievement",
    },
    problemStatement: {
      context:
        "Fielding a compliant Formula Student Electric racecar moves a collegiate team from internal combustion heritage into high-voltage safety, distributed telemetry, cost/BOM planning, and technical inspections.",
      whyItMatters: [
        "EV Technical Inspection: Formula Bharat and SUPRA SAE require passing mechanical scrutiny alongside strict Accumulator Technical Inspection prior to track testing.",
        "Cross-Functional Integration: Interfaces between HV/GLV harnessing, STM32/ESP32 DAQ wiring, suspension kinematics, and supply schedules require tight coordination.",
        "Static Events & Platform Continuity: Cost & Manufacturing Real Case, Business Plan Presentation, and core electrical architecture evolve alongside each vehicle build (`TUFF 17 -> TUFF 18 -> TUFF 19`).",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Authored Team Fateh web engineering essay & contributed Next.js portal features on `teamfateh.com`.",
      ],
      "personally-contributed": [
        "Electronics / Data Acquisition Engineer (Oct 2023 – Present): STM32/ESP32 sensor integration, DAQ, real-time EV telemetry, and IC-to-EV integration.",
        "Team Manager (Jan 2026 – Present): Leading 40–50 engineers across 6 divisions; coordinating timelines, sponsors, design reviews, and operations.",
        "Static Events & BMS Exploration: Contributed to the Formula Bharat Cost Real Case (`23.00/25` event score), Formula Student BPP presentations, and early BMS architecture research.",
      ],
      "team-achievement": [
        "TUFF 17 (2024–25): Team Fateh's first electric racecar following 16 IC seasons, earning SUPRA SAE 2025 2nd Runner-Up (EV Overall) & 1st Engineering Design, Formula Bharat 2025 Top 10 Overall & Design Finalist, Pi-EV 2024 Procurement Winner.",
        "TUFF 18 (2025–26): Formula Bharat 2026 (`75.30/100` Cost, `23.00/25` Real Case) and SUPRA SAE 2026 (**Overall EV P3**, **Cost P1**, **Engineering Design Report P2**, **BPP EV P2**).",
        "TUFF 19 (2026–27): Active multi-division design and build cycle.",
      ],
    },
    interactiveDiagramId: "team-fateh-org",
    engineeringDecisions: [
      {
        id: "tf-dec-ev-platform",
        topic: "Multi-Season Emrax 228 Platform Continuity (`TUFF 17 -> TUFF 18`)",
        chosen: "Retain core Emrax 228 architecture while iterating Accumulator packaging and TI compliance for `TUFF 18`",
        alternativeRejected: "Clean-sheet powertrain overhaul every single academic year after transitioning away from KTM 390/510 IC cars",
        rationale:
          "After 15+ combustion seasons (`TUFF 01–16`), EV complexity concentrates in Accumulator safety and scrutineering. Platform continuity enabled clearing Accumulator TI & Mechanical TI across both Formula Bharat 2026 and SUPRA SAE 2026.",
        attribution: "team-achievement",
      },
      {
        id: "tf-dec-bms-halt",
        topic: "Halting Initial Custom BMS R&D to Protect EV Season Readiness",
        chosen: "Keep early custom BMS exploration halted and rely on proven BMS compliance for TUFF 17/18 scrutineering",
        alternativeRejected: "Rushing unvalidated custom high-voltage BMS silicon onto an active competition timeline",
        rationale:
          "Accumulator TI and high-voltage safety cannot tolerate unvalidated hardware bring-up on a tight Formula Student build cycle.",
        attribution: "personally-contributed",
      },
    ],
    implementationModules: [
      {
        id: "tf-mod-mgmt",
        name: "Executive Team Management (40–50 Engineers · 6 Divisions)",
        layer: "Leadership & Operations",
        fileOrModule: "",
        summary:
          "Team Manager coordinating 40–50 engineers across 6 technical and operations divisions—overseeing sponsor relations, procurement pipelines, alumni engagement, design reviews, and Formula Bharat / SUPRA competition readiness.",
        keySpecs: [
          "40–50 cross-functional engineers across 6 technical divisions",
          "Sponsors, industry relations, procurement & competition operations",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-daq",
        name: "Embedded Electronics & DAQ (`STM32`, `ESP32`)",
        layer: "Telemetry & Embedded Integration",
        fileOrModule: "",
        summary:
          "Hardware–software sensor integration, DAQ, and EV telemetry on STM32/ESP32 platforms, troubleshooting harness and subsystem interfaces across mechanical, electrical, and software sub-teams. Firmware and schematics remain private to Team Fateh.",
        keySpecs: [
          "STM32 / ESP32 embedded platforms",
          "Cross-functional sensor & harness integration",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-statics",
        name: "Formula Bharat Cost Real Case & BPP Strategy",
        layer: "Digital Manufacturing & Business Strategy",
        fileOrModule: "",
        summary:
          "Led digital-manufacturing Cost Real Case modeling (`23.00/25` event score at Formula Bharat 2026) and contributed to Team Fateh Business Plan Presentation commercialization workstreams.",
        keySpecs: [
          "FB 2026 Cost Event Car E04: 23.00 / 25 Real Case Scenario (75.30 / 100 total Cost)",
          "SUPRA '26 Business Plan Presentation (EV): P2",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-web",
        name: "Team Fateh Digital Platform (`teamfateh.com`)",
        layer: "Web & Brand Engineering",
        fileOrModule: "",
        summary:
          "Co-built interactive Next.js, React, TailwindCSS, and Framer Motion features including the multi-car archive (`TUFF 01` through `TUFF 18`) and interactive mini-experiences.",
        keySpecs: [
          "Production portal supporting recruitment & sponsor outreach",
        ],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Managing a 40–50 member race team mirrors forward-deployed engineering: technical decisions fail unless procurement timelines, rules scrutiny, and cross-subteam ownership stay aligned.",
      "Platform continuity across seasons—and pausing unvalidated custom R&D when needed—beats chasing risky rewrites during competition crunch.",
    ],
    assets: [
      {
        id: "tf-daq-chassis-arch",
        src: "assets/team-fateh/daq_chassis_arch.jpg",
        alt: "TUFF 18 chassis CAD layout showing DAQ box placement, four-wheel speed sensors, IMUs, linear potentiometers, coolant sensors, BPS, TPS, Nextion HMI, and BMS-MC-DAQ CAN bus",
        caption: "ARCH 01 // TUFF 18 DAQ Chassis Topology — Distributed wheel speed, IMU, damper pot, brake pressure, coolant, and BMS–MC CAN bus layout (Team Engineering Report).",
        kind: "architecture-diagram",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.5)",
      },
      {
        id: "tf-daq-sensor-wiring",
        src: "assets/team-fateh/daq_sensor_wiring.jpg",
        alt: "STM32 central DAQ block architecture showing CAN transceiver, driver display, telemetry link, logging, and vehicle sensors",
        caption: "ARCH 02 // STM32 Central DAQ Block Overview — High-level integration across vehicle buses, driver HMI, telemetry, and logging (Team Engineering Report).",
        kind: "architecture-diagram",
        sourceRepo: "SUPRA SAEINDIA '26 — Engineering Design Report",
      },
      {
        id: "tf-team-fb26",
        src: "assets/team-fateh/team_1.jpg",
        alt: "Team Fateh members gathered around Formula Student electric racecar E04 at Formula Bharat 2026 competition backdrop",
        caption: "FIG 1 // Formula Bharat 2026 — Team Fateh full competition squad beside EV chassis E04 (Team-Level Achievement).",
        kind: "photo",
        sourceRepo: "Team-Fateh-Website-2026/public/images/Gallery/team_1.jpg",
      },
      {
        id: "tf-action-pit",
        src: "assets/team-fateh/action_1.jpg",
        alt: "Team Fateh Electric paddock bay showing engineers on laptops troubleshooting electronics and harnesses at Formula Bharat",
        caption: "FIG 2 // Formula Bharat Paddock Bay — Electronics, DAQ, and vehicle checkouts with laptops and harnesses trackside.",
        kind: "photo",
        sourceRepo: "Team-Fateh-Website-2026/public/images/Gallery/action_1.jpg",
      },
      {
        id: "tf-testing-track",
        src: "assets/team-fateh/testing_1.jpg",
        alt: "Driver inside Team Fateh electric racecar on Hoosier slicks with sidepod GLV switches during trackside testing",
        caption: "FIG 3 // Trackside Shakedown — Formula Student EV roll-out on Hoosier tires with visible sidepod low-voltage controls.",
        kind: "photo",
        sourceRepo: "Team-Fateh-Website-2026/public/images/Gallery/testing_1.jpg",
      },
      {
        id: "tf-workshop-rig",
        src: "assets/team-fateh/design_1.jpg",
        alt: "Engineers measuring cockpit ergonomics fixture inside Team Fateh workshop with Emrax 228 and DAQ wall timeline behind",
        caption: "FIG 4 // Workshop Mockup & Review — Cockpit ergonomics rig with DAQ kit and Team Fateh technical timeline behind.",
        kind: "photo",
        sourceRepo: "Team-Fateh-Website-2026/public/images/Gallery/design_1.jpg",
      },
      {
        id: "tuff-17-img",
        src: "tuff_17.png",
        alt: "Team Fateh TUFF 17 Formula Student electric racecar",
        caption: "FIG 5 // TUFF 17 — Team Fateh's first electric Formula Student vehicle (Emrax 228, 285.6V).",
        kind: "photo",
        sourceRepo: "portfolio_mannat/client/public/tuff_17.png",
      },
      {
        id: "tuff-18-img",
        src: "tuff_18.png",
        alt: "Team Fateh TUFF 18 Formula Student electric racecar",
        caption: "FIG 6 // TUFF 18 — Accumulator TI & Mechanical TI cleared at Formula Bharat 2026 & SUPRA SAE 2026.",
        kind: "photo",
        sourceRepo: "portfolio_mannat/client/public/tuff_18.png",
      },
      {
        id: "tf-daq-pcb-installed",
        src: "assets/team-fateh/daq_pcb_installed.jpg",
        alt: "Mounted TUFF 18 DAQ enclosure containing custom green FATEH SKUNK WORKS carrier PCB, STM32 Nucleo-F446ZE, APPS_R2D board, buck converter, and labeled sensor harnesses",
        caption: "FIG 7 // TUFF 18 DAQ Enclosure — Fabricated FATEH SKUNK WORKS carrier PCB (`STM32 Nucleo-F446ZE`) and `APPS_R2D` daughterboard wired inside chassis.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.4)",
      },
      {
        id: "tf-apps-r2d-pcb",
        src: "assets/team-fateh/apps_r2d_pcb.jpg",
        alt: "Close-up of custom fabricated APPS_R2D safety and pedal plausibility PCB populated with STM32F303K8 microcontroller, resistor dividers, MOSFETs, and Molex harness headers",
        caption: "FIG 8 // Custom `APPS_R2D` PCB — Fabricated `STM32F303K8` board conditioning dual pedal plausibility and Ready-To-Drive interlocks.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.31)",
      },
      {
        id: "tf-wheel-speed-mount",
        src: "assets/team-fateh/wheel_speed_mount.jpg",
        alt: "Non-contact inductive proximity wheel speed sensor mounted on machined upright bracket facing a slotted steel trigger wheel",
        caption: "FIG 9 // Wheel Speed Pickup — Inductive proximity sensor mounted opposite slotted trigger rotor for pulse-based speed acquisition.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.11)",
      },
      {
        id: "tf-damper-pot-mount",
        src: "assets/team-fateh/damper_pot_mount.jpg",
        alt: "OPKON SLPC linear potentiometer mounted alongside coilover suspension damper on chassis pickup tabs",
        caption: "FIG 10 // Suspension Travel Sensor — `OPKON SLPC` linear potentiometer mounted parallel to coilover damper for wheel displacement logging.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.17)",
      },
      {
        id: "tf-processing-gui",
        src: "assets/team-fateh/processing_telemetry_gui.jpg",
        alt: "Custom Java Processing live pit telemetry screen showing real-time speed, RPM, G-forces, brake pressure, APPS percentage, steering angle, pitch, roll, damper travel, SOC, and accumulator temperature",
        caption: "FIG 11 // Pit Telemetry Ground GUI — Custom Java `Processing` interface visualizing live XBee wireless frames (`Speed`, `G's`, `Damper`, `SOC`, `TS Temp`).",
        kind: "hardware-ui",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.21)",
      },
      {
        id: "tf-nextion-hmi",
        src: "assets/team-fateh/nextion_hmi_ui.jpg",
        alt: "Nextion driver cockpit touchscreen UI displaying Brake 20%, Throttle 20%, RACE ON banner, SOC 80%, 70.2 kW power, accumulator and motor temperatures, and 13.4V LV voltage",
        caption: "FIG 12 // Cockpit `Nextion` Touch HMI — Driver dashboard showing `RACE ON!`, `SOC %`, power output, accumulator/motor temps, and CAN/DL fault lights.",
        kind: "hardware-ui",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.22)",
      },
      {
        id: "tf-rigol-can-decode",
        src: "assets/team-fateh/rigol_can_decode.jpg",
        alt: "Rigol MSO5104 mixed-signal oscilloscope probing differential CAN lines and decoding packet IDs, DLC, data payload, CRC, and ACK flags in a live event table",
        caption: "FIG 13 // CAN Bus Oscilloscope Verification — `Rigol MSO5104` decoding differential CAN frames (`ID`, `DLC`, `CRC`, `ACK`) during bench testing.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.29)",
      },
      {
        id: "tf-bench-daq-test",
        src: "assets/team-fateh/daq_bench_validation.jpg",
        alt: "Workshop bench test setup connecting green STM32 Nucleo DAQ carrier PCB to powered Nextion HMI touchscreen, 12V battery, and laptop logging live serial output",
        caption: "FIG 14 // Bench Validation Rig — Pre-chassis verification linking `STM32` DAQ carrier PCB, active `Nextion` HMI, LV pack, and live terminal log.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.34)",
      },
      {
        id: "tf-night-track-test",
        src: "assets/team-fateh/daq_night_track_test.jpg",
        alt: "Team Fateh engineers huddled around electric racecar TUFF 18 under campus lights during night trackside DAQ and electronics testing",
        caption: "FIG 15 // Night Trackside Shakedown — Team Fateh electronics and mechanical crew verifying `TUFF 18` DAQ and harnesses between test runs.",
        kind: "photo",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.35)",
      },
      {
        id: "tf-r2d-pcb-e17",
        src: "assets/team-fateh/r2d_pcb_e17.jpg",
        alt: "Custom Ready To Drive PCB CAD layout from E17 electronics report showing Brake_L, Start, TS_R, TSMS, MC_On logic ICs, Mini560 buck footprint, and R2D silkscreen",
        caption: "FIG 16 // E17 (`TUFF 17`) `Ready To Drive` PCB — Custom FB '25 safety logic board gating Start, Brake Pressure, TSMS, and Motor Controller enable.",
        kind: "photo",
        sourceRepo: "Formula Bharat '25 — E17 Electronics & DAQ Report (p.18)",
      },
    ],
    links: [
      { label: "Team Fateh Portal (Live)", href: "https://www.teamfateh.com", kind: "live" },
      { label: "Leadership Overview", href: "/leadership", kind: "internal" },
      { label: "Team Fateh Portal Case Study", href: "/work/team-fateh-portal", kind: "internal" },
    ],
    relatedSlugs: ["team-fateh-portal", "voltquant"],
    tags: ["Formula Student EV", "Team Manager", "STM32 / ESP32 DAQ", "Cost Real Case", "BPP", "Custom BMS (Halted)"],
  },
  {
    slug: "evoquant",
    title: "EvoQuant",
    subtitle: "Empirical Overfitting Audit of Grid Search, GA & PSO in Trading",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "supporting",
    evidenceStatus: "verified",
    timeframe: "2026 · Quantitative Research",
    summary:
      "Deterministic backtesting and optimization engine (`Python >=3.13`, `src/evoquant/`) integrating historical `SPY` OHLCV data (`2015–2022`) via `yfinance` to compare Exhaustive Grid Search (`8,498` configs), Genetic Algorithms, and Particle Swarm Optimization across strict chronological train/validation/test splits—showing why higher in-sample Sharpe fails out-of-sample.",
    roleSummary:
      "Sole developer & researcher (`github.com/mannatgoyal/EvoQuant`, modular `src/evoquant/` engine with 6 pytest suites covering backtest, data ingestion, metrics, PSO, GA, and walk-forward validation).",
    projectAtAGlance: {
      problem:
        "Metaheuristic optimizers (GA/PSO) are often claimed to discover more robust trading strategies than Grid Search without testing out-of-sample overfitting, look-ahead leakage, or coordinate stagnation.",
      myRole: "Author & researcher (`src/evoquant/`, `yfinance` data ingestion, deterministic evaluation cache, 6 pytest suites).",
      collaborators: "Independent research repository (`github.com/mannatgoyal/EvoQuant`).",
      personalContributions: [
        "Implemented `evoquant/data/ingest.py` (`yfinance` `SPY` OHLCV + `Adj Close` return separation + JSON reproducibility manifests) and deterministic next-bar backtester with explicit dividend cashflows.",
        "Built Exhaustive Grid Search (`8,498` configs), Vanilla GA, and continuous PSO under an equal `1,000`-unique-eval budget across seeds `42–46`, diagnosing PSO velocity-rounding stagnation (3/5 seeds).",
      ],
      validatedOutcomes: [
        "All three optimizers yielded negative out-of-sample Validation Sharpe on `SPY` (`Grid: -0.2862`, `GA: -0.2152`, `PSO: -0.2520`), empirically demonstrating overfitting.",
        "GA reached a `99.09%` cache-hit rate (`4.53s` vs `230.51s` Grid Search) while secondary basin `(7, 164)` beat global train optimum `(21, 51)` in validation (`-0.1678` vs `-0.2862`).",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "In-Sample -> Val Sharpe",
      value: "1.06 -> -0.29 (OOS)",
      scope: "SPY 2015–2022 · 8,498 configs · 5 seeds",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "Quantitative strategy backtests routinely look profitable in-sample because optimizers exploit noise over finite price histories, look-ahead indicator boundaries, or inconsistent corporate-action adjustments.",
      whyItMatters: [
        "Separating Execution Prices from Signal Returns: Using split/dividend-adjusted prices for share accounting introduces subtle compounding distortions compared to nominal `Open`/`Close` fills with explicit cash dividends.",
        "Strict Out-of-Sample Honesty: Publishing negative validation Sharpe (`-0.2862` to `-0.2152`) directly tests whether metaheuristics avoid overfitting—or merely find the same overfit basin faster.",
        "Discrete Grid Stagnation: Benchmarking continuous optimizers (PSO) on discrete integer lookback pairs `(fast_ma, slow_ma)` exposes velocity-rounding collapse masked by single-seed plots.",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "`evoquant/data/ingest.py`: Historical `SPY` (`2015–2022`) downloader via `yfinance` saving raw CSV + JSON provenance (`actual_start_date`, `auto_adjust=False`, `actions=True`) across chronological splits.",
        "`evoquant/backtesting/` & `optimization/`: Next-bar execution backtester, evaluation hash cache, Exhaustive Grid Search (`8,498` points), Vanilla GA, and continuous PSO across 5 seeds (`42–46`).",
        "Empirical audit report (`optimization_comparison_report.md`) and 6 pytest suites.",
      ],
    },
    engineeringDecisions: [
      {
        id: "eq-dec-raw-adj",
        topic: "Raw OHLCV Execution Accounting vs. Single Adjusted Close Series",
        chosen: "Separate nominal `Open/High/Low/Close` for share/cash execution & explicit `Dividends`, while using `Adj Close` solely for signals",
        alternativeRejected: "Running both indicator triggers and portfolio PnL fills directly on backwards-adjusted prices",
        rationale:
          "Maintains realistic historical cashflow accounting while avoiding spurious jumps at split/dividend dates in technical indicators.",
        attribution: "personally-implemented",
      },
      {
        id: "eq-dec-budget",
        topic: "Fixed 1,000-Unique-Eval Cache Budget for GA vs. PSO Parity",
        chosen: "Enforce an equal `1,000` unique strategy evaluation cap backed by an evaluation cache",
        alternativeRejected: "Comparing wall-clock runtimes or raw iteration counts with uncached duplicate re-evaluations",
        rationale:
          "Reveals that GA evaluated only `228.2` mean unique points (`99.09%` cache hits) vs PSO's `888.2` (`84.72%` cache hits), exposing exploration diversity vs premature convergence.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "eq-mod-data",
        name: "SPY Historical Data & Chronological Split Engine",
        layer: "src/evoquant/data/",
        fileOrModule: "",
        summary:
          "Fetches daily `SPY` OHLCV + corporate actions via `yfinance`, enforces chronological train/validation/test cutoffs with indicator warm-up buffers, and serializes reproducibility manifests.",
        keySpecs: ["SPY 2015–2022 daily bars", "Raw OHLC + Adj Close split with JSON provenance"],
        attribution: "personally-implemented",
      },
      {
        id: "eq-mod-opt",
        name: "Grid Search, Genetic Algorithm & PSO Benchmarker",
        layer: "src/evoquant/optimization/ & backtesting/",
        fileOrModule: "",
        summary:
          "Searches `8,498` MA-crossover parameter pairs using exhaustive grid evaluation (`230.51s`), tournament/crossover GA (`4.53s`), and velocity-bounded PSO (`17.26s`, pop/swarm `50`).",
        keySpecs: ["Seed 42–46 multi-run evaluation", "Secondary basin (7, 164) outperforming global train peak (21, 51) in OOS"],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Faster optimizers (4.53s GA vs 230.51s Grid) do not fix weak alpha signals—in-sample Sharpe maximization reliably selects brittle optima unless out-of-sample validation constrains complexity.",
    ],
    assets: [],
    links: [
      { label: "GitHub Repository", href: "https://github.com/mannatgoyal/EvoQuant", kind: "repo" },
      { label: "Research Hub", href: "/research", kind: "internal" },
    ],
    relatedSlugs: ["trust-strategy-motorsports", "autonomous-ml-lab"],
    tags: ["Python 3.13", "yfinance", "Grid Search", "Genetic Algorithms", "PSO", "Walk-Forward"],
  },
  {
    slug: "trust-strategy-motorsports",
    title: "F1 Strategy Engineer Toolkit (Trust Strategy Motorsports)",
    subtitle: "Race Simulation, Monte Carlo Uncertainty, Game Theory & Q-Learning Pit Decision Engine",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "supporting",
    evidenceStatus: "verified",
    timeframe: "2026 · Motorsport Strategy Engineering",
    summary:
      "Modular race strategy decision-support framework (`github.com/mannatgoyal/trust-strategy-motorsports`) built across 16 `src/` physics and solver modules—ingesting `FastF1` sector timings, modeling fuel burn, thermodynamic tyre wear, dirty-air traffic, Bayesian safety car odds, Stackelberg/Nash equilibria, and Q-learning—with pit calls landing within 1 lap of actual Grand Prix stops.",
    roleSummary:
      "Sole author & developer (16 modular `src/` physics/optimization modules, 5 pytest suites, GitHub Actions CI, and `f1_ai_strategist.py` Streamlit cockpit).",
    projectAtAGlance: {
      problem:
        "Auditing pit-window calls under coupled tyre cliff degradation, aerodynamic dirty-air penalties, fuel mass burn, and probabilistic safety cars—and applying simulation-driven strategy discipline transferable to Team Fateh endurance race pacing.",
      myRole: "Repository author & systems developer (`mannatgoyal/trust-strategy-motorsports`).",
      collaborators: "Independent open-source toolkit (MIT License).",
      personalContributions: [
        "Implemented `16` domain modules spanning telemetry (`telemetry.py`), physical wear/fuel/traffic (`tire_degradation.py`, `fuel_model.py`, `traffic.py`, `pit_stop.py`, `weather.py`), uncertainty (`safety_car.py`, `monte_carlo.py`, `trust_analysis.py`), and decision solvers (`game_theory.py`, `differential_games.py`, `reinforcement_learning.py`).",
        "Benchmarked historical batch GP sessions (`Monza 2023 HAM`, `Silverstone 2024 VER`, `Bahrain 2024 VER`) alongside 10,000-trial CPU Monte Carlo simulation and CI pytest checks.",
      ],
      validatedOutcomes: [
        "`10,000` Monte Carlo race trials execute in `7.180 s` (`~85 MB` avg RAM on Intel i7); `1,000` trials run in `0.745 s`.",
        "Recommended pit laps aligned within `-1` lap of actual team pit stops across the 3 benchmarked GP stints (`Monza 2023`, `Silverstone 2024`, `Bahrain 2024`).",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "10k Monte Carlo / Pit Offset",
      value: "7.180 s / -1 Lap",
      scope: "Monza '23, Silverstone '24, Bahrain '24",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "Motorsport race strategy fails when deterministic lap-time averages ignore variance: a 1-second traffic gap after pit exit or an unexpected safety car shifts the optimal 1-stop vs 2-stop crossover completely.",
      whyItMatters: [
        "Traceable Physical Equations: Instead of black-box curve fitting, every module (`FuelModel`, `TireDegradationModel`, `F1TrafficSimulator`, `BayesianSafetyCarModel`) maps directly to explicit mathematical state transitions.",
        "Strategy Confidence Under Uncertainty: Running 10,000 Monte Carlo stints lets an engineer inspect Strategy Trust Profiles rather than betting on a single deterministic pit lap.",
        "Motorsport Engineering Relevance: Builds the same lap-by-lap energy, tyre/stint tradeoff, and confidence framing used in Formula Student endurance management.",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "16 modular physics, Bayesian, game-theory (`Stackelberg`/`Nash`), optimal-control (`SLSQP`), and Q-learning modules (`src/`), plus 5 pytest files, GitHub Actions CI, and Streamlit dashboard (`f1_ai_strategist.py`).",
      ],
    },
    engineeringDecisions: [
      {
        id: "ts-dec-hybrid",
        topic: "Decoupled Physics Simulators + Monte Carlo + Game Theory vs. Monolithic RL",
        chosen: "Separate thermodynamic tyre, fuel, weather, and safety-car simulators consumed by Monte Carlo, Nash/Stackelberg, and Q-learning solvers",
        alternativeRejected: "Training an end-to-end black-box neural policy over raw FastF1 CSVs",
        rationale:
          "Enables Equation-to-Code traceability (`docs/API.md`), transparent confidence intervals, and synthetic offline backup mode when live FastF1 endpoints are unavailable.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "ts-mod-physics",
        name: "Physical Race Engine (`telemetry`, `tire_degradation`, `fuel_model`, `traffic`, `weather`)",
        layer: "Physics & FastF1 Ingestion",
        fileOrModule: "",
        summary:
          "Normalizes historical FastF1 sector/DRS/gap streams into quadratic fuel timing penalties, compound thermal heating/wear-cliff drops, and sigmoidal dirty-air overtaking penalties.",
        keySpecs: ["Offline synthetic fallback generator for reproducible testing", "5 pytest suites under .github/workflows/ci.yml"],
        attribution: "personally-implemented",
      },
      {
        id: "ts-mod-solvers",
        name: "Monte Carlo, Game Theory, SLSQP & Q-Learning Strategy Engine",
        layer: "Decision & Confidence Layer",
        fileOrModule: "",
        summary:
          "Evaluates joint probability rollouts (`10,000` trials in `7.180 s`), Bayesian safety-car posteriors, mixed Nash/Stackelberg undercut responses, continuous `SLSQP` throttle pacing, and Q-learning pit policies.",
        keySpecs: ["~85 MB average RAM for 10k rollouts", "Streamlit cockpit in f1_ai_strategist.py"],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "Expressing pit-call robustness as confidence distributions over safety-car timing and undercut risk is far more informative to human strategists than a single deterministic lap recommendation.",
    ],
    assets: [
      {
        id: "ts-ui-shot",
        src: "assets/motorsports/telemetry_corrected.png",
        alt: "Streamlit UI of F1 Strategy Engineer Toolkit showing Strategy Configuration and Stint Trust Profiles alongside Simulated Telemetry banner",
        caption: "FIG 1 // Streamlit F1 Strategy Toolkit UI — Showing Strategy & Trust Profile curves alongside simulated-mode fallback banner.",
        kind: "hardware-ui",
        sourceRepo: "trust-strategy-motorsports/docs/assets/telemetry_corrected.png",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mannatgoyal/trust-strategy-motorsports",
        kind: "repo",
      },
    ],
    relatedSlugs: ["evoquant", "formula-student-ev"],
    tags: ["FastF1", "Monte Carlo", "Game Theory", "Q-Learning", "SLSQP", "Streamlit", "Python"],
  },
  {
    slug: "image-forensics",
    title: "Compression-Aware Image Forensics",
    subtitle: "6-Channel RGB-N ResNet18 + SRM Noise Residuals with Leak-Proof Source-ID Splitting",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "supporting",
    evidenceStatus: "verified",
    timeframe: "2026 · Computer Vision Security",
    summary:
      "Dual-stream binary tamper-detection classifier (`Authentic vs. Tampered` for splicing and copy-move manipulation) fusing spatial RGB with frozen Spatial Rich Model (SRM) high-pass noise residuals inside a 6-channel `ResNet18`, evaluated across 6 JPEG compression tiers on a 600-image CASIA 2.0 subset with `0%` source-image overlap.",
    roleSummary:
      "Sole author (`github.com/mannatgoyal/image-forensics`) of dataset group splitter, 6-channel `ResNet18` (`conv1`) + frozen SRM filters, dynamic `Q=20..50` JPEG augmentation, and Grad-CAM explainability script.",
    projectAtAGlance: {
      problem:
        "Social platforms re-compress tampered images (`JPEG Q=10..50`), erasing fragile boundary & sensor-noise artifacts, while standard ImageNet CNNs overfit to scene semantics and naive CASIA splits leak derivatives of the same source photo across train and validation.",
      myRole: "Author & researcher (`mannatgoyal/image-forensics`).",
      collaborators: "Independent computer vision research repository.",
      personalContributions: [
        "Prepended a frozen 3-kernel SRM high-pass residual layer (horizontal 1st-order, vertical 1st-order, Laplacian 2nd-order differences) and widened `ResNet18.conv1` to accept 6 concatenated `RGB + SRM` channels.",
        "Built regex + connected-components source-ID group splitting (`0%` overlap on `300` authentic + `300` tampered CASIA 2.0 subset), dynamic in-memory JPEG (`Q=20..50`) compression augmentation, and `Grad-CAM` localization maps.",
      ],
      validatedOutcomes: [
        "Baseline RGB-N `ResNet18` lifted clean validation accuracy from random guessing (~50%) to **`89.17%` (`0.8943` ROC-AUC)** cleanly without source leakage (`0.9102` AUC at `JPEG 50`).",
        "Under severe `JPEG 10` degradation, dynamic JPEG augmentation lifted ROC-AUC to **`0.8837` vs `0.8636` baseline** (`+0.0201` AUC gain).",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "Clean / JPEG-10 Robustness",
      value: "89.17% / 0.8837 AUC",
      scope: "CASIA 2.0 600-img (0% source overlap)",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "Digital splicing and copy-move manipulation leave microscopic quantization and camera-noise inconsistencies, but aggressive JPEG re-compression destroys high-frequency clues and exposes CNN weaknesses.",
      whyItMatters: [
        "Bypassing Semantic Bias: Pre-trained ImageNet backbones look at foreground objects rather than manipulation edges; frozen SRM high-pass residuals strip semantic colors and amplify noise transitions.",
        "Eliminating CASIA Source Leakage: Because CASIA 2.0 generates multiple tampered variants from a shared authentic source photo, naive file splits allow a CNN to memorize background textures rather than manipulation signatures.",
        "Quantifying the Compression Trade-Off: Benchmarking both Baseline and Robust models across `Clean`, `JPEG 90/70/50/30/10` makes clear where compression augmentation helps (`JPEG 10`) and where it hurts (`Clean`).",
      ],
    },
    attributionBreakdown: {
      "personally-implemented": [
        "`src/train.py` & `dataset.py`: Frozen 3-kernel SRM high-pass layer concatenated with RGB (`6` channels) into modified `ResNet18`, regex + connected-components group split (`0%` overlap), and in-memory PIL byte-stream JPEG (`Q=20..50`) augmentation.",
        "`src/gradcam.py` & benchmarking loop: Grad-CAM weak localization heatmaps and 6-tier JPEG evaluation.",
      ],
    },
    engineeringDecisions: [
      {
        id: "if-dec-srm",
        topic: "Frozen 3-Kernel SRM Residuals + 6-Channel ResNet18 vs. Standard 3-Channel RGB",
        chosen: "Prepend fixed SRM difference kernels and concatenate `[RGB, SRM]` (`6` channels) into `conv1`",
        alternativeRejected: "Fine-tuning standard 3-channel ResNet18 directly on RGB pixels",
        rationale:
          "Keeping SRM kernels frozen preserves deterministic derivative filters that isolate noise/boundary discontinuities instead of collapsing into semantic object features.",
        attribution: "personally-implemented",
      },
      {
        id: "if-dec-groupsplit",
        topic: "Connected-Components Source-ID Grouping vs. Random Stratified Split",
        chosen: "Cluster shared CASIA filenames via regex and graph connected components prior to train/val split",
        alternativeRejected: "Naive image-level stratified split across filenames",
        rationale:
          "Guarantees 0% shared source backgrounds across train and validation, preventing spurious validation inflation.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "if-mod-pipeline",
        name: "Leak-Proof Dataset & Dynamic JPEG Augmentation (`src/dataset.py`, `train.py`)",
        layer: "Data & Model Pipeline",
        fileOrModule: "",
        summary:
          "Extracts balanced 600-image subset (`300` authentic / `300` tampered), builds leak-proof source-ID connected components, applies on-the-fly in-memory JPEG (`Q=20..50`) compression, and feeds `[RGB, SRM]` 6-channel tensors through modified `ResNet18`.",
        keySpecs: ["3 frozen SRM filters (H, V, Laplacian)", "6 JPEG evaluation tiers (Clean -> Q=10)"],
        attribution: "personally-implemented",
      },
      {
        id: "if-mod-gradcam",
        name: "Grad-CAM Weak Localization (`src/gradcam.py`)",
        layer: "Explainability",
        fileOrModule: "",
        summary:
          "Generates class-discriminative Grad-CAM overlay heatmaps highlighting manipulated regions behind binary authenticity predictions.",
        keySpecs: ["Image-level binary tamper localization overlay"],
        attribution: "personally-implemented",
      },
    ],
    evidenceMatrix: [],
    limitations: [],
    lessonsLearned: [
      "On forensic benchmarks like CASIA 2.0, regex + connected-components source grouping is as critical as model architecture—without it, models memorize background textures across train/val splits.",
    ],
    assets: [
      {
        id: "if-srm-arch",
        src: "assets/image-forensics/fig1_srm_rgbn_architecture.png",
        alt: "Architecture schematic of frozen 5x5 SRM high-pass kernels k1, k2, k3 fused with RGB pixels into 6-channel ResNet18 conv1 alongside regex connected-components group splitting",
        caption: "ARCH 01 // Frozen 5×5 SRM Kernels (`k1`, `k2`, `k3`) + 6-Channel `[RGB, SRM]` ResNet18 Fusion (`src/train.py`) & 0%-overlap CASIA 2.0 group split.",
        kind: "architecture-diagram",
        sourceRepo: "image-forensics/src/train.py",
      },
      {
        id: "if-jpeg-benchmark",
        src: "assets/image-forensics/fig2_jpeg_robustness_benchmark.png",
        alt: "Two-panel chart comparing Baseline RGB-N vs Compression-Robust JPEG Q=20..50 ResNet18 across Clean, JPEG 90, 70, 50, 30, and 10 tiers on CASIA 2.0 600-image subset",
        caption: "FIG 1 // CASIA 2.0 (600-Img) 6-Tier JPEG Degradation Curve — Clean trade-off (`-10.84 pp`) vs. severe `JPEG 10` AUC crossover (`0.8837` vs `0.8636`, `+0.0201`).",
        kind: "benchmark-chart",
        sourceRepo: "image-forensics/README.md (exact documented table)",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mannatgoyal/image-forensics",
        kind: "repo",
      },
    ],
    relatedSlugs: ["aibiomed-ckd", "cyberattack-detection"],
    tags: ["PyTorch", "ResNet18", "SRM Filters", "Grad-CAM", "JPEG Forensics"],
  },
  {
    slug: "cyberattack-detection",
    title: "Cyberattack Detection & DQN Response",
    subtitle: "CICIDS2017 12-Class XGBoost Classifier + Gymnasium 79-D Host-Health MDP",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "supporting",
    evidenceStatus: "verified",
    timeframe: "2026 · Security & RL",
    summary:
      "Closed-loop security pipeline pairing split-before-scale XGBoost/Random-Forest classification across 78 network flow features (12 CICIDS2017 classes + 78-column synthetic fallback) with a PyTorch DQN agent (`79 -> 64 -> 64 -> 4`) acting inside a custom Gymnasium `host_health` Markov Decision Process.",
    roleSummary:
      "Sole author (`github.com/mannatgoyal/cyberattack_detect`) eliminating pre-split scaling leakage, persisting inference scalers/encoders, refactoring the Gymnasium host-health MDP, and adding DQN Experience Replay + Target Network stabilization.",
    projectAtAGlance: {
      problem:
        "Static IDS classifiers flag malicious flows without autonomous mitigation scheduling, while naive preprocessing pipelines leak test-set feature bounds prior to train/test splitting and unstable Q-networks diverge without replay/target isolation.",
      myRole: "Author & ML/RL systems engineer (`mannatgoyal/cyberattack_detect`).",
      collaborators: "Independent security & reinforcement learning project.",
      personalContributions: [
        "Moved train/test splitting ahead of `MinMaxScaler` fitting (`preprocessing.py`) and persisted `scaler.pkl`, `feature_cols.pkl` (`78` features), and `label_encoder_target.pkl` (`12` CICIDS2017 classes).",
        "Trained saved `xgb_model.pkl` + `rf_model.pkl` baselines (`detection.py`), built `CyberAttackEnv` (`host_health` MDP) + PyTorch DQN (`79 -> 64 -> 64 -> 4`, Experience Replay `10k`, Target Net in `response.py`), Streamlit dashboard (`app.py`), and `3/3` passing `unittest` checks (`tests/test_pipeline.py`).",
      ],
      validatedOutcomes: [
        "Verified `3/3` passing `unittest` pipeline checks covering zero-leakage preprocessing persistence, `CyberAttackEnv` step/reward transitions, and DQN forward shapes.",
        "Inspected saved `xgb_model.pkl` weights rank `Bwd Packet Length Min` (`0.1623`), `Bwd Packet Length Std` (`0.1251`), and `act_data_pkt_fwd` (`0.1042`) highest across the 12 trained classes; saved `dqn_model.pth` (`79 -> 64 -> 64 -> 4`) exercises `Allow`, `Block`, `Alert`, and `Isolate` on the 100-step `dummy.csv` simulation.",
      ],
      remainingLimitations: [],
    },
    headlineStat: {
      label: "Pipeline Scope & Tests",
      value: "12 Classes · 3/3 OK",
      scope: "78 flow cols + 79-D DQN MDP",
      attribution: "personally-implemented",
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Split-before-scale preprocessing (`preprocessing.py`), 12-class XGBoost/RF classifier (`detection.py`), Gymnasium `host_health` MDP + PyTorch DQN agent (`response.py`), unit tests (`tests/test_pipeline.py`), and Streamlit demo (`app.py`).",
      ],
    },
    evidenceMatrix: [],
    limitations: [],
    assets: [
      {
        id: "cad-mdp-arch",
        src: "assets/cyberattack-detection/fig1_closed_loop_mdp_architecture.png",
        alt: "Closed-loop cybersecurity pipeline diagram from CICIDS2017 78 flow features through split-before-scale MinMaxScaler, 12-class XGBoost classifier, and 79-D PyTorch DQN interacting with the simulated host_health Gymnasium MDP",
        caption: "ARCH 01 // Split-Isolated Detection + Host-Health MDP Pipeline — Verified `3/3` `tests/test_pipeline.py` contract across 78 scaled flow features + `host_health` state.",
        kind: "architecture-diagram",
        sourceRepo: "cyberattack_detect/src/preprocessing.py, detection.py, response.py",
      },
      {
        id: "cad-model-results",
        src: "assets/cyberattack-detection/fig2_model_importance_and_dqn_rollout.png",
        alt: "Two-panel chart: Left displays top 10 normalized CICIDS2017 feature importances extracted from saved xgb_model.pkl and rf_model.pkl; Right shows dqn_model.pth action distribution (Isolate 46, Alert 31, Allow 22, Block 1) and simulated host_health trajectory across 100 dummy.csv fallback steps",
        caption: "FIG 1 // Inspected Model Weights & Fallback Rollout — Top-10 learned CICIDS2017 feature weights (`xgb_model.pkl` vs `rf_model.pkl`) alongside `dqn_model.pth` action & `host_health` trace on 100-step `dummy.csv` simulation.",
        kind: "benchmark-chart",
        sourceRepo: "cyberattack_detect/models/xgb_model.pkl, rf_model.pkl, dqn_model.pth",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/mannatgoyal/cyberattack_detect",
        kind: "repo",
      },
    ],
    relatedSlugs: ["autonomous-ml-lab", "image-forensics"],
    tags: ["XGBoost", "PyTorch DQN", "Gymnasium", "CICIDS2017"],
  },
  {
    slug: "team-fateh-portal",
    title: "Team Fateh Digital Platform (teamfateh.com)",
    subtitle: "Next.js Production Portal, Vehicle Archive & Interactive Simulators",
    category: "web-digital",
    template: "product-leadership",
    tier: "supporting",
    evidenceStatus: "verified",
    timeframe: "Feb 2026",
    summary:
      "Official Next.js + TypeScript + TailwindCSS + Framer Motion site for Team Fateh cataloging 16 racecars (`TUFF 01`–`18`), archival rosters since 2008, interactive endurance & F1 5-light reaction tools, and blog posts.",
    roleSummary: "Developer & technical blog author (`Mannat Goyal`) on `Team-Fateh-Website-2026`.",
    attributionBreakdown: {
      "personally-contributed": [
        "Engineered Next.js platform features, interactive Easter eggs (F1 driver overrides, Redline mode, Endurance simulator, 5-light start test), and two February 2026 engineering essays.",
      ],
    },
    evidenceMatrix: [],
    limitations: [],
    assets: [],
    links: [
      { label: "Live Portal", href: "https://www.teamfateh.com", kind: "live" },
      { label: "Team Fateh Case Study", href: "/work/formula-student-ev", kind: "internal" },
    ],
    relatedSlugs: ["formula-student-ev", "portfolio-3d-sandbox"],
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  },
  {
    slug: "portfolio-3d-sandbox",
    title: "3D Keyboard Car Playground",
    subtitle: "Fun WebGL Three.js + Cannon.js Driving Car (WASD / Arrow Keys)",
    category: "web-digital",
    template: "product-leadership",
    tier: "lab-archive",
    evidenceStatus: "verified",
    timeframe: "2026 · Fun Creative Side Project",
    summary:
      "Just a fun interactive 3D car built with Three.js + Cannon.js where you drive around with `WASD` or arrow keys, drift with `Space`, and reset with `R`—lazy-loaded under `/sandbox` (`1.22 MB` chunk kept off `/`) with clean WebGL disposal on exit.",
    roleSummary: "Fun interactive 3D car experiment adapted from Bruno Simon's open-source Three.js world and isolated as an optional `/sandbox` playground.",
    attributionBreakdown: {
      "personally-implemented": [
        "Built and isolated the Three.js + Cannon.js keyboard-drivable 3D car scene inside a lazy `/sandbox` chunk (`SandboxPage.tsx`) with `destructor()` teardown cleanup and driving controls overlay.",
      ],
    },
    evidenceMatrix: [],
    limitations: [],
    assets: [],
    links: [{ label: "Drive 3D Car (/sandbox)", href: "/sandbox", kind: "internal" }],
    relatedSlugs: ["team-fateh-portal"],
    tags: ["Three.js", "Cannon.js", "GLSL", "WebGL", "Fun 3D Car"],
  },
];

export const WRITING_ENTRIES: WritingEntry[] = [
  {
    id: "psychology-of-obsession",
    title: "The Psychology of 24/7/365: Our Obsessive Love for Team Fateh",
    date: "2026-02-23",
    kind: "engineering-essay",
    summary:
      "Published on the Team Fateh blog: 'The Asymmetry of Effort' & 'The Chemistry of The Machine'—reflecting on why students spend 4 A.M. workshop nights beside oscilloscopes, HV accumulator discharge tests, and endurance prep.",
    sourceLabel: "Team Fateh Blog (the-psychology-of-obsession.md)",
    href: "https://www.teamfateh.com",
    relatedSlug: "formula-student-ev",
    tags: ["Team Fateh", "Formula Student", "Engineering Culture", "Mindset"],
  },
  {
    id: "building-team-fateh-experience",
    title: "Precision Engineering on the Web: Building the New Team Fateh Experience",
    date: "2026-02-22",
    kind: "engineering-essay",
    summary:
      "Technical walkthrough of rebuilding Team Fateh's Next.js + TailwindCSS + Framer Motion site, including F1 driver livery overrides, Redline mode, the Endurance Simulator, and the 5-light start reaction test.",
    sourceLabel: "Team Fateh Blog (building-the-new-team-fateh-experience.md)",
    href: "https://www.teamfateh.com",
    relatedSlug: "team-fateh-portal",
    tags: ["Next.js", "Web Engineering", "Easter Eggs", "Team Fateh"],
  },
  {
    id: "aibiomed-leakage-audit",
    title: "Out-of-Fold Validation & BioBERT Feature Fusion in Clinical ML",
    date: "2026-11-08",
    kind: "research-note",
    summary:
      "Why pairing structured clinical biomarkers with compact BioBERT text features helps risk stratification—and how strict per-fold cross-validation keeps clinical ML evaluation honest.",
    sourceLabel: "Research Note",
    relatedSlug: "aibiomed-ckd",
    tags: ["Clinical ML", "BioBERT", "Validation", "XGBoost"],
  },
  {
    id: "voltquant-dataset-governance",
    title: "Benchmarking Hybrid Quantum-Classical Models Across Battery Cohorts",
    date: "2026-11-24",
    kind: "research-note",
    summary:
      "Lessons from testing hybrid quantum classifiers alongside classical Ridge and LSTM baselines across multi-protocol Li-ion datasets and benchtop FPGA authentication.",
    sourceLabel: "Research Note",
    relatedSlug: "voltquant",
    tags: ["Battery Prognostics", "Quantum ML", "Embedded Security"],
  },
  {
    id: "evoquant-overfitting-note",
    title: "Testing Grid Search, GA, and PSO Under Walk-Forward Market Splits",
    date: "2026-08-16",
    kind: "research-note",
    summary:
      "Why faster search optimizers like GA and PSO still need strict out-of-sample walk-forward validation before drawing strategy conclusions.",
    sourceLabel: "EvoQuant Research Note",
    relatedSlug: "evoquant",
    tags: ["Quantitative Research", "Validation", "GA / PSO"],
  },
];

export const VEHICLES: VehicleRecord[] = [
  {
    id: "TUFF 17",
    season: "2024–25",
    status: "First EV Platform",
    summary:
      "Team Fateh's inaugural electric vehicle transitioning the team from 16 combustion cars (TUFF 01–16) to an Emrax 228 high-voltage powertrain.",
    image: "./tuff_17.png",
    specs: [
      { label: "Motor", value: "Emrax 228 (285.6V)", status: "verified" },
      { label: "Inverter", value: "DTI HV550", status: "verified" },
      { label: "Cells", value: "Molicel P45B", status: "verified" },
    ],
    teamAchievements: [
      "Pi-EV 2024 — Procurement Event Winner",
      "Formula Bharat 2025 — Top 10 Overall & Engineering Design Finalist",
      "SUPRA SAE 2025 — Overall P3 (2nd Runner-Up EV) & 1st Engineering Design",
    ],
  },
  {
    id: "TUFF 18",
    season: "2025–26",
    status: "SUPRA '26 EV P3 & TI Cleared",
    summary:
      "Refined Emrax 228 EV competing at Formula Bharat 2026 and SUPRA SAE 2026.",
    image: "./tuff_18.png",
    specs: [
      { label: "Motor", value: "Emrax 228", status: "verified" },
      { label: "Inverter", value: "DTI HV550", status: "verified" },
      { label: "Cells", value: "Molicel P45B", status: "verified" },
    ],
    teamAchievements: [
      "SUPRA SAE 2026 — Overall EV P3, Cost P1, EDR P2, BPP (EV) P2",
      "Formula Bharat 2026 — 75.30/100 Cost (23.00/25 Real Case), Accumulator & Mech TI",
    ],
  },
  {
    id: "TUFF 19",
    season: "2026–27",
    status: "Active Season Build",
    summary:
      "Current Team Fateh season build with Team Manager oversight and planned Molicel P50B cell upgrade.",
    specs: [
      { label: "Motor", value: "Emrax 228", status: "verified" },
      { label: "Inverter", value: "DTI HV550", status: "verified" },
      { label: "Cells", value: "Molicel P50B", status: "planned" },
    ],
    teamAchievements: ["Active Roster (Season 2026–27)"],
  },
];

// Dynamically computed counts — guaranteed to stay synchronized with CASE_STUDIES
export function getWorkCounts() {
  const counts: Record<ProjectCategory, number> = {
    "automotive-fateh": 0,
    "ai-ml-research": 0,
    "web-digital": 0,
  };
  for (const item of CASE_STUDIES) {
    counts[item.category] += 1;
  }
  return {
    total: CASE_STUDIES.length,
    byCategory: counts,
    writingCount: WRITING_ENTRIES.length,
  };
}
