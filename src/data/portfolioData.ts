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
      "Team Fateh electric racecars (TUFF 17–19), STM32/ESP32 DAQ integration, Team Manager operations, Cost & Manufacturing Real Case (ISA-95), BPP, and initial Custom BMS R&D (halted).",
  },
  "ai-ml-research": {
    label: "AI, ML & Quantitative Research",
    shortLabel: "AI, ML & Research",
    code: "02",
    description:
      "VoltQuant hybrid quantum-classical battery prognostics & FPGA security, clinical BioBERT fusion, MCP research orchestration, and quantitative overfitting audits.",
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
    subtitle: "STM32/ESP32 DAQ · Custom BMS R&D (Halted) · Tang Nano 20K FPGA",
    detail:
      "Sensor integration & data acquisition across Formula Student EV platforms (TUFF 17–19) and hardware Root-of-Trust telemetry verification on Gowin GW2AR-18C (1,847 LUT4s, 0.44 µs AES-128-CMAC).",
    statusLabel: "Hardware + EV",
    href: "/work/voltquant",
  },
  {
    id: "ml-research",
    step: "L2",
    title: "AI/ML, Quantum & Reproducibility",
    subtitle: "PyTorch · PennyLane · BioBERT · XGBoost · MCP · MLflow",
    detail:
      "Leak-free modeling and agentic orchestration: VoltQuant PG-HQML, AIbiomed CKD fusion (0.8227 5-fold CV AUC), Autonomous ML Research Lab (96/96 tests, 8 MCP tools), and EvoQuant walk-forward audits.",
    statusLabel: "Verified Codebases",
    href: "/research",
  },
  {
    id: "product-leadership",
    step: "L3",
    title: "Leadership, Cost Case & BPP",
    subtitle: "Team Manager (40–50 Engineers) · ISA-95 Cost Case · BPP",
    detail:
      "Cross-functional Formula Student EV execution (Team Manager, Season 2026-27, INR 45L budget) alongside Team Fateh BPP and ISA-95 Cost & Manufacturing Real Case work.",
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
        "Led the project and integrated the ML prognostics pipeline with ESP32/FPGA alert framing across `mannatgoyal/Voltquant` and `Gunika19/voltquant.capstone`.",
        "Developed hybrid quantum-classical V1–V3 encoding ablations (earlier HQL study) and PG-HQML residual models (`VQC`/`LSTM`/`RF`), plus CI split across `.venv-data`, `.venv-classical`, and `.venv-quantum`.",
        "Revised IEEE manuscript schematics and Severson baseline parity tables (0.13 cyc parity; 19.05% vs 107.20 cyc ElasticNet; 37.06% vs 137.87 cyc Variance).",
      ],
      validatedOutcomes: [
        "23-Cell NASA `exp_hqml_final` Track: VQC reached **96.30% balanced accuracy** & **95.50% macro F1** (100% warning detection, 20-cycle median lead, 0% false alarms) vs. LSTM **81.20% balanced accuracy** (16.7% premature false alarm) and RF **72.31%**.",
        "MIT-Stanford LFP (124 cells) `m04` 3-seed ensemble reached 86.78 cyc RMSE (classical Ridge baseline: 88.25 cyc), and CALCE LOCO achieved up to 10.0–15.0 min advance voltage buffer with 0.00% healthy false alarms (`K=3`).",
        "Completed FPGA Bench Prototype: Gowin GW2AR-18C CMAC RTL verified at 0.44 µs (1,847 LUT4s, 83/83 Verilog + 15/15 HIL bench checks).",
      ],
      remainingLimitations: [
        "23-cell NASA cohort mixes operating protocols and has 0 warning/runaway samples in `val` (`B0029–B0031`), so strict LOCO testing moved to CALCE & MIT-Stanford; quantum circuits run on PennyLane classical simulator, and Ridge/LogReg match or beat VQC on m05 and CALCE LOCO.",
        "Hardware integration distinction: ESP32 + Tang Nano 20K FPGA verification is complete on 1 MHz SPI bench hardware with a public NIST test key, whereas readback-disabled eFuses, CAN-FD/100BASE-T1 bus migration, and 500 ms ISO 26262 watchdog timers remain planned hardware work.",
      ],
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
        "Subject/Cell Identity Leakage: Pooled random 80/20 splits on NASA PCoE let an unregularized Random Forest identify exact battery IDs with 95.7% accuracy from ambient temperature regimes (4°C/24°C/44°C), collapsing to 0.00% LOCO recall on unseen cells.",
        "Terminal-Only Observability: Mass-produced EV packs cannot instrument every cell with surface thermocouples (dT/dt), restricting viable BMS predictors to terminal voltage V(t), current I(t), and time t.",
        "Unauthenticated Telemetry Buses: Without cryptographic message authentication, a bus adversary with write/replay access could mask a DEGRADED (0x02) alert as SAFE (0x00) or replay an earlier healthy packet.",
      ],
      threatOrScopeNote:
        "Verification vs. Certification Boundary: Hardware security claims apply strictly to the implemented AES-128-CMAC, 32-bit monotonic seq, and 46-bit zero guard tested on 1 MHz SPI bench hardware with a public NIST test key—not automotive ISO 26262 or GB 38031 certification.",
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Project lead & integration across software/hardware subteams, plus hybrid quantum-classical model development (`V1–V3` 4-qubit HQL encoding studies + `PG-HQML` V2/V3 scaffolding).",
        "Configured CI dependency isolation across `.venv-data`, `.venv-classical`, and `.venv-quantum` and revised late-Nov IEEE manuscript tables (0.13-cycle Severson parity).",
      ],
      "personally-contributed": [
        "Co-author #2 (CSED) contributing to data-leakage governance, classical baseline parity benchmarking, and hardware integration alongside Drishti Mittal.",
      ],
      "team-achievement": [
        "Hardware RTL Design & Verification (Jeeya Ahuja & Mehak Chohan) + Evaluation & Hardware Integration (Drishti Mittal): ESP32 AES-128-CMAC gateway + Gowin Tang Nano 20K FPGA Verilog RTL (1,847 LUT4s = 8.91%, 75.12 MHz Fmax, 0.44 µs CMAC, 83/83 Verilog + 15/15 HIL tests).",
        "Data Pipeline & Overall Architecture (Gunika Sohal): MIT-Stanford LFP 124-cell `m04` 3-seed PG-HQML ensemble (86.78 cyc Primary RMSE, `R² = 0.951`) vs 88.25 cyc Ridge, CALCE CS2 10–15 min buffer, and 23-cell NASA `exp_hqml_final` track (VQC 96.30% Bal Acc / 95.50% Macro F1 vs LSTM 81.20%).",
      ],
      "future-work": [
        "Replace the public NIST test key (`2b7e1516...`) with readback-disabled FPGA eFuse provisioning, add a 500 ms SPI watchdog heartbeat, and migrate from SPI to isolated CAN-FD.",
        "Complete full 4-fold 4-qubit hybrid LOCO validation across all 4 CALCE CS2 cells.",
      ],
    },
    interactiveDiagramId: "voltquant-hld",
    engineeringDecisions: [
      {
        id: "dec-separate-ml-fpga",
        topic: "ML Inference on Host vs. Cryptographic Gatekeeper on FPGA",
        chosen: "Run PG-HQML on host CPU; isolate FPGA strictly as a fixed-function AES-128-CMAC + replay verifier",
        alternativeRejected: "Synthesizing floating-point neural/quantum inference directly onto the low-cost GW2AR-18C FPGA",
        rationale:
          "Safety-critical EV architectures decouple complex non-deterministic perception from deterministic actuator interlocks. Keeping the FPGA fixed-function avoids timing closure risk, holds utilization at 8.91% LUT4s, and lets every verification rule be exhausted in 83 unit tests.",
        attribution: "team-achievement",
      },
      {
        id: "dec-drop-nasa",
        topic: "Dataset Governance: Discarding NASA PCoE Under LOCO",
        chosen: "Transition to homogeneous CALCE CS2 (900+ cycles) + fleet-scale MIT-Stanford LFP (124 cells)",
        alternativeRejected: "Publishing 86%–95.7% pooled 80/20 accuracy numbers on NASA PCoE (4 cells, 132–168 cycles)",
        rationale:
          "An unregularized Random Forest predicted NASA battery cell ID with 95.7% accuracy from background temperature noise (4°C/24°C/44°C). Under strict Leave-One-Cell-Out testing, standalone 4-qubit VQC suffered 0.00% warning recall.",
        attribution: "team-achievement",
      },
      {
        id: "dec-ridge-prior",
        topic: "Electrochemical Linear Prior + Quantum Residual vs. Standalone VQC",
        chosen: "RidgeCV linear baseline + 4-qubit PennyLane TorchLayer residual (prior_log + 0.35 * q_res)",
        alternativeRejected: "End-to-end standalone 4-qubit Variational Quantum Classifier without a classical prior",
        rationale:
          "On 41 training cells, unconstrained VQCs exhibit barren plateaus and drop to 0.350 balanced accuracy on CALCE LOCO. Anchoring predictions on a Ridge prior over log10(Var(ΔQ)) (r = -0.927 correlation) stabilizes gradient flow while letting the 4-qubit circuit capture non-linear residuals.",
        attribution: "team-achievement",
      },
      {
        id: "dec-128bit-frame",
        topic: "Fixed 128-Bit Alert Frame (Final ESP32-FPGA Interface) vs. 24-Byte Payload",
        chosen: "Single-block 128-bit (16 B) frame + 16 B CMAC tag + 2 dummy bytes over 1 MHz SPI Mode 0",
        alternativeRejected: "Early k16 24-byte multi-block struct with 5 padding bytes",
        rationale:
          "Aligning the telemetry struct to exactly 128 bits ([seq(32) | cell_id(8) | class(2) | SOH(8) | ts(32) | reserved(46)]) eliminates dynamic CBC/CMAC padding hardware and reduces tag recomputation in aes128_cmac.v to 12 clock cycles (0.44 µs @ 27 MHz).",
        attribution: "team-achievement",
      },
    ],
    architectureNodes: [
      {
        id: "tier-1",
        step: "TIER 1",
        label: "Software Prognostics & K=3 Filter",
        protocolOrTech: "Python / PyTorch / PennyLane -> USB Serial (115,200 baud)",
        detail:
          "Extracts ΔQ(V) variance & 6 physics features (10.53 ms CPU inference), filters transients across K=3 consecutive cycles, and emits <class>,<cell_id>,<soh_percent> ASCII alerts.",
        status: "verified",
      },
      {
        id: "tier-2",
        step: "TIER 2",
        label: "ESP32 Cryptographic Gateway",
        protocolOrTech: "ESP32-WROOM-32 (Radios Off) -> SPI Mode 0 (1 MHz, 34 B)",
        detail:
          "Increments NVS-backed monotonic sequence seq = (boot_counter << 20) | frame_count, packs 16B frame, signs via mbedtls AES-128-CMAC, and drives 16x2 I2C LCD.",
        status: "verified",
      },
      {
        id: "tier-3",
        step: "TIER 3",
        label: "Tang Nano 20K FPGA Root-of-Trust",
        protocolOrTech: "Gowin GW2AR-18C RTL Verilog @ 27 MHz (75.12 MHz Fmax)",
        detail:
          "Validates 46 reserved zero-bits and legal class <= 2, recomputes CMAC in 0.44 µs (20 BSRAMs), checks 64-slot sequence counter, and returns an 8-bit status byte during the 2 dummy bytes (8 µs buffer).",
        status: "verified",
      },
      {
        id: "tier-4",
        step: "TIER 4",
        label: "Annunciation & Benchtop Interlock",
        protocolOrTech: "6 On-Board Silicon LEDs + PCF8574 16x2 I2C LCD",
        detail:
          "Latches LED0 (SAFE steady), LED1 (WARN 1 Hz), LED2 (DEGRADED 4 Hz), LED3 (1.5s BAD_TAG), LED4 (1.5s REPLAY), and prints TRUST:<class> / REJ:<reason>.",
        status: "verified",
      },
    ],
    implementationModules: [
      {
        id: "mod-data-audit",
        name: "Leakage Audit & Feature Extraction",
        layer: "Data Pipeline (trial_01 / 02 / 03)",
        fileOrModule: "k03_build_features.py, k12_early_timing_features.py, m02_reproduce_severson_baselines.py",
        summary:
          "Reproduces Severson et al. ΔQ100-10(V) log-variance and 6 discharge features within 0.13 cycles parity (137.87 vs 138.00 cyc) on MIT-Stanford LFP, plus 74 sliding-window (W=50, S=25) terminal electrical signals on CALCE CS2.",
        keySpecs: [
          "MIT LFP Split: 41 Train / 43 Primary Test / 40 Secondary Test",
          "CALCE Features: 66 rolling stats + 8 physics signals (ΔV_ohmic, R_dyn, E_partial, κ_V, plateau slope)",
          "Zero internal cell thermocouples required",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-pg-hqml",
        name: "Dual-Horizon PG-HQML & VQC Residual Block",
        layer: "Quantum-Classical ML (m04 / k13)",
        fileOrModule: "trial_03_mit_lfp/src/m04_hybrid_pg_hqml.py",
        summary:
          "Combines a regularized RidgeCV electrochemical linear prior with a 4-qubit PennyLane default.qubit circuit (L=2 Strongly Entangling Layers, circular CNOT ring, Pauli-Z expectations) and monotonic ReLU(Var(ΔQ)) regularization.",
        keySpecs: [
          "4-Qubit Pre-Encoder: LayerNorm + SiLU -> Sigmoid * pi angles on Ry(z_j)",
          "3-Seed Ensemble (42, 101, 2024): prior_log + 0.35 * q_res",
          "Avg CPU inference: 10.53 ms (median 9.25 ms on x86 host)",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-debounce",
        name: "ISO 26262-Inspired K=3 Fault Qualification",
        layer: "Temporal Filter & Bridge (k16 / vq_send.py)",
        fileOrModule: "k16_robust_warning_system.py & vq_send.py",
        summary:
          "Finite-state debouncer (SAFE -> PENDING -> CONFIRMING -> COMMITTED) requiring K=3 consecutive anomalous windows before latching DEGRADED, eliminating nuisance trips from transient diffusion capacity regeneration spikes.",
        keySpecs: [
          "False-Alarm Rate: 0.00% across 841 continuous healthy CALCE cycles",
          "Python Bridge: VoltQuantLink('COM3', 115200) emits <class>,<cell_id>,<soh>",
        ],
        attribution: "team-achievement",
      },
      {
        id: "mod-esp32-fpga",
        name: "ESP32 CMAC Gateway & Tang Nano 20K RTL",
        layer: "Embedded Hardware Root-of-Trust",
        fileOrModule: "voltquant_esp32_lcd.ino, voltquant_spi_top.v, aes128_cmac.v, seq_counter_guard.v",
        summary:
          "ESP32 (Wi-Fi/BT disabled) persists boot_counter in NVS flash, signs the 128-bit frame with mbedtls AES-ECB subkey K1, and shifts 34 bytes at 1 MHz SPI to Gowin GW2AR-18C RTL for parallel structural, CMAC, and 64-slot replay verification.",
        keySpecs: [
          "Strict Precedence: Structure (0x9C/0xA4) -> Bad Tag (0x94) -> Replay (0x8C) -> Accept (0xC0/0xC2/0xC4)",
          "Pin Map: ESP32 GPIO 5/18/23/19 -> FPGA Pins 25/27/28/26; LCD on GPIO 21/22",
        ],
        attribution: "team-achievement",
      },
    ],
    codeOrProtocolSnippet: {
      title: "Verified 128-Bit Single-AES-Block Alert Frame & FPGA Precedence Pipeline",
      language: "text / verilog spec",
      sourceFile: "docs/VoltQuant_Hardware_Report.md & voltquant_spi_top.v",
      code: `Bit Range  | Width | Field     | Enforcement Rule
-----------+-------+-----------+----------------------------------------------
[127 : 96] | 32 b  | seq       | (boot_counter << 20) | frame_count (NVS)
[ 95 : 88] |  8 b  | cell_id   | 0..63 mapped to 64-slot hardware replay table
[ 87 : 86] |  2 b  | class     | 00=SAFE, 01=WARNING, 10=DEGRADED, 11=ILLEGAL
[ 85 : 78] |  8 b  | soh       | Scaled 0..100% mapped to 0..255 (~0.39% step)
[ 77 : 46] | 32 b  | timestamp | MCU millis(); authenticated inside CMAC block
[ 45 :  0] | 46 b  | reserved  | Must be strictly 0 -> else REJ_RESERVED (0x9C)

// Gowin GW2AR-18C SPI Top Return Byte:
assign status = { res_valid, res_acc, res_code, latched_class, res_drop };
// Verifies in 12 cycles @ 27 MHz (0.44 us) inside 2 dummy SPI bytes (8 us buffer)`,
    },
    experimentNonComparabilityNote:
      "The rows below represent five distinct evaluation tracks (NASA 23-cell `exp_hqml_final`, NASA 4-cell LOCO negative control, CALCE 8-qubit Compendium, CALCE 4-qubit IEEE Fold-0, MIT-Stanford m04 3-seed ensemble, and MIT-Stanford m05 single-seed ablation) plus V1–V3 HQL exploration with different cohort sizes, feature sets, seeds, and split scopes. Do not merge or treat percentages across tracks as directly comparable. Crucially, classical baselines match or outperform quantum variants on CALCE LOCO (LogReg 79.1% recall / 0.867 BalAcc; XGBoost 0.863 Macro F1 vs. standalone VQC 32.1% / 0.350 BalAcc and Fold-0 HQML 67.4%) and on MIT-Stanford m05 single-seed Primary RMSE (Ridge 88.25 cyc vs. PG-HQML 97.36 cyc).",
    experimentComparisonTable: [
      {
        trackId: "trial-1-23cell-hqml",
        architecture: "VQC vs. LSTM & RF Baselines (NASA 23-Cell Multi-Cell Suite)",
        qubits: "VQC (8 feat.)",
        dataset: "NASA PCoE (23 cells: 14 Tr / 3 Val / 6 Test)",
        splitProtocol: "Battery-Held-Out (480 test seqs, Seed 42)",
        reportedMetrics: [
          { label: "VQC Balanced Acc / Macro F1", value: "96.30% / 95.50% (0% FA)" },
          { label: "LSTM Baseline Balanced Acc", value: "81.20% (81.55% F1, 16.7% FA)" },
          { label: "RF Baseline Balanced Acc", value: "72.31% (11.5 cyc median lead)" },
          { label: "Early Warning Detection", value: "100% @ 20-cycle median lead (VQC)" },
        ],
        sourceFile: "trial_01_nasa_pcoe/experiments/results/exp_hqml_final/",
        attribution: "team-achievement",
        discrepancyFlag:
          "Kept strictly separate from 4-cell NASA LOCO & CALCE/MIT tracks: validation cells (B0029–B0031) contain 0 warning/runaway rows and NASA cells combine mixed cycling regimes.",
      },
      {
        trackId: "trial-1-nasa",
        architecture: "Classical Baselines + Standalone VQC (Discarded Control)",
        qubits: "4–8q (VQC)",
        dataset: "NASA PCoE (4 cells, 132–168 cyc)",
        splitProtocol: "Pooled 80/20 vs. Strict LOCO",
        reportedMetrics: [
          { label: "Cell ID Leakage (Pooled)", value: "86%–95.7%" },
          { label: "XGBoost F1 (Pool -> LOCO)", value: "0.9105 -> 0.4506" },
          { label: "VQC LOCO Warning Recall", value: "0.00% (Collapsed)" },
        ],
        sourceFile: "Capstone/README.md & voltquant_ieee_paper.tex",
        attribution: "team-achievement",
      },
      {
        trackId: "trial-2-calce-compendium",
        architecture: "8-Qubit PG-HQML + Focal Loss + GBDT Stacking",
        qubits: "8 qubits (L=2)",
        dataset: "CALCE CS2 (4 cells, 900+ cyc)",
        splitProtocol: "4-Fold LOCO + K=3 Filter",
        reportedMetrics: [
          { label: "LOCO Warning Recall", value: "77.83%–78.14%" },
          { label: "Balanced Acc / Macro F1", value: "86.63% / 83.28%" },
          { label: "False Alarms (841 cyc)", value: "0.00%" },
        ],
        sourceFile: "Compendium.md & k13_hybrid_pg_hqml.py",
        attribution: "team-achievement",
        discrepancyFlag:
          "Kept separate from IEEE paper (.tex), which reports classical LOCO 47.5%–79.6% and narrows hybrid quantum claim to exploratory single-fold CS2_35.",
      },
      {
        trackId: "trial-2-calce-ieee",
        architecture: "Classical LOCO + Exploratory 4-Qubit Hybrid PG-HQML",
        qubits: "4 qubits (Fold 0)",
        dataset: "CALCE CS2 (CS2_35–38)",
        splitProtocol: "LOCO + 72.8s Cliff Audit",
        reportedMetrics: [
          { label: "LogReg LOCO Recall (Prop 12%)", value: "79.1% (BalAcc 0.867)" },
          { label: "Standalone 4q VQC Recall", value: "32.1% (BalAcc 0.350)" },
          { label: "Exploratory HQML (CS2_35)", value: "67.4% Prop / 100% Fixed" },
          { label: "Advance Buffer Prior Cutoff", value: "10.0–15.0 min" },
        ],
        sourceFile: "research_paper/voltquant_ieee_paper.tex (Table III)",
        attribution: "team-achievement",
        discrepancyFlag:
          "Canonical late-Nov IEEE manuscript flags Fold 0 CS2_35 (67.4%) as exploratory and leaves full 4-fold 4q hybrid LOCO to future work.",
      },
      {
        trackId: "trial-3-mit-lfp-m04",
        architecture: "Ridge Prior + 4-Qubit Quantum Residual (3-Seed Ensemble)",
        qubits: "4 qubits (L=2)",
        dataset: "MIT-Stanford LFP (124 cells)",
        splitProtocol: "Severson Split (41 / 43 / 40)",
        reportedMetrics: [
          { label: "Primary RMSE (PG-HQML)", value: "86.78 cycles (R²=0.951)" },
          { label: "Secondary RMSE", value: "163.66 cycles" },
          { label: "vs ElasticNet (107.20 cyc)", value: "-19.05% error" },
          { label: "vs Variance (137.87 cyc)", value: "-37.06% error" },
        ],
        sourceFile: "m04_hybrid_pg_hqml.py & voltquant_ieee_paper.tex",
        attribution: "team-achievement",
      },
      {
        trackId: "trial-3-mit-lfp-m05",
        architecture: "Single-Seed Classical vs. Quantum Ablation Panel",
        qubits: "4 qubits (L=2)",
        dataset: "MIT-Stanford LFP (124 cells)",
        splitProtocol: "Identical 41 / 43 / 40 Split",
        reportedMetrics: [
          { label: "Ridge Classical Only", value: "88.25 Pri / 168.70 Sec" },
          { label: "Classical MLP (No Phys)", value: "106.42 Pri / 193.43 Sec" },
          { label: "PG-HQML Single-Seed Table", value: "97.36 Pri / 150.39 Sec" },
        ],
        sourceFile: "trial_03_mit_lfp/reports/m05_ablation_study_report.md",
        attribution: "team-achievement",
        discrepancyFlag:
          "Raw CSV table in m05 records 97.36 cyc single-seed Primary RMSE (150.39 cyc best Secondary), whereas prose/m04 ensemble reports 86.78 cyc.",
      },
      {
        trackId: "hardware-rot",
        architecture: "ESP32-WROOM-32 + Tang Nano 20K (GW2AR-18C)",
        qubits: "N/A (RTL Verilog)",
        dataset: "NIST FIPS 197 & RFC 4493 KAT + HIL",
        splitProtocol: "Benchtop SPI (1 MHz) + Testbench",
        reportedMetrics: [
          { label: "FPGA Logic / DFF", value: "1,847 LUT4 (8.91%) · 1,485 DFF (9.55%)" },
          { label: "BSRAM / F_max / Slack", value: "20/54 BSRAM · 75.12 MHz (+23.72 ns)" },
          { label: "CMAC Latency", value: "0.44 µs (12 cycles @ 27 MHz)" },
          { label: "Verification Suite", value: "83/83 Verilog · 15/15 HIL" },
        ],
        sourceFile: "docs/VoltQuant_Hardware_Report.md",
        attribution: "team-achievement",
      },
    ],
    dataTables: [
      {
        id: "classical-vs-quantum-audit",
        title: "Honest Baseline Comparison: Where Classical Models Match or Beat Quantum",
        caption:
          "Directly extracted from voltquant_ieee_paper.tex Table III (CALCE CS2 LOCO) and m05_ablation_study_report.md (MIT-Stanford 124 LFP single-seed run).",
        headers: ["Benchmark Track", "Model Variant", "Primary Metric", "Comparison vs. Quantum"],
        rows: [
          [
            "CALCE CS2 LOCO (4 cells)",
            "Logistic Regression (Classical)",
            "79.1% Prop Rec · 0.867 BalAcc · 0.820 F1",
            "Beats Standalone 4q VQC (32.1% / 0.350) & Fold-0 HQML (67.4% / 0.803)",
          ],
          [
            "CALCE CS2 LOCO (4 cells)",
            "XGBoost (Classical)",
            "60.2% Prop Rec · 0.852 BalAcc · 0.863 F1",
            "Highest Macro F1 in IEEE Table III; exceeds Fold-0 HQML (0.789 F1)",
          ],
          [
            "CALCE CS2 LOCO (4 cells)",
            "Standalone 4-Qubit VQC",
            "32.1% Prop Rec · 0.350 BalAcc · 0.308 F1",
            "Underperforms classical baselines without a classical Ridge/linear anchor",
          ],
          [
            "MIT LFP m05 (Single Seed)",
            "Ridge Regression (Linear Prior)",
            "88.25 Pri / 168.70 Sec RMSE (R²=0.949)",
            "Beats single-seed Full PG-HQML (97.36 Pri) & Quantum-only VQC (91.79 Pri)",
          ],
          [
            "MIT LFP m05 (Single Seed)",
            "Classical MLP (No Phys)",
            "106.42 Pri · 60.78 Clean Cohort RMSE",
            "Lowest clean-cohort RMSE (excluding b1c0 outlier), though 193.43 Sec RMSE",
          ],
          [
            "MIT LFP m04 (3-Seed Ens.)",
            "Ridge + 4q PG-HQML Ensemble",
            "86.78 Pri / 163.66 Sec RMSE (R²=0.951)",
            "1.47-cycle (1.7%) gain over Ridge (88.25 cyc) on Primary test",
          ],
        ],
        sourceFile: "voltquant_ieee_paper.tex Table III & m05_ablation_study_report.md",
      },
      {
        id: "fpga-synthesis",
        title: "Gowin GW2AR-18C Resource Utilization & Timing Closure (Team Outcome)",
        caption: "Synthesized in Gowin EDA V1.9.11.03 Education targeting the 27.000 MHz board clock.",
        headers: ["Resource / Parameter", "Used", "Available", "Utilization / Margin"],
        rows: [
          ["Logic Elements (LUT4)", "1,847", "20,736", "8.91%"],
          ["Registers (DFF)", "1,485", "15,552", "9.55%"],
          ["Block SRAM (AES S-Boxes)", "20", "54", "37.04%"],
          ["I/O Pins (SPI + 6 LEDs + Clk)", "11", "140", "7.86%"],
          ["Timing Closure (F_max / WNS)", "75.120 MHz", "27.000 MHz req.", "+23.72 ns slack (>2.7x)"],
        ],
        sourceFile: "docs/VoltQuant_Hardware_Report.md §6 (Jeeya Ahuja & Mehak Chohan RTL)",
      },
      {
        id: "hil-attack-matrix",
        title: "Benchtop HIL Attack Injection & LCD/LED Verification Sequence (Team Outcome)",
        caption: "Live 6-step evaluation stream via voltquant_panel_demo.py across ESP32 + Tang Nano 20K.",
        headers: ["Command / Attack", "FPGA Verdict", "Status Byte", "16x2 LCD", "FPGA Silicon LEDs"],
        rows: [
          ["safe,5,98", "ACCEPTED", "0xC0", "TRUST:SAFE / ACCEPTED", "LED0 Green ON · LED5 Pulse"],
          ["warning,5,87", "ACCEPTED", "0xC2", "TRUST:WARNING / ACCEPTED", "LED1 Amber 1 Hz · LED5 Pulse"],
          ["degraded,5,71", "ACCEPTED", "0xC4", "TRUST:DEGRADED / ACCEPTED", "LED2 Red 4 Hz · LED5 Pulse"],
          ["REPLAY (captured SAFE)", "REJECTED", "0x8C", "TRUST:DEGRADED / REJ:REPLAY", "LED2 stays flashing · LED4 1.5s"],
          ["degraded,5,70", "ACCEPTED", "0xC4", "TRUST:DEGRADED / ACCEPTED", "LED2 Red 4 Hz · LED5 Pulse"],
          ["TAMPER (flip -> safe,5,98)", "REJECTED", "0x94", "TRUST:DEGRADED / REJ:BAD TAG", "LED2 stays flashing · LED3 1.5s"],
        ],
        sourceFile: "docs/VoltQuant_Hardware_Report.md §5 (Drishti Mittal & RTL team)",
      },
      {
        id: "hql-classical-table",
        title: "Earlier V1–V3 4-Qubit Exploration (HQL Precursor) vs. Classical Models",
        caption: "Consolidated from the earlier HQL 4-qubit exploratory track (75-sample split): V2 HQNN matched classical accuracy while costing ~460x more compute.",
        headers: ["Model", "Accuracy", "F1-Score", "ROC-AUC", "Runtime (350 train)"],
        rows: [
          ["Logistic Regression", "0.9200", "0.9388", "0.9784", "0.0040 s"],
          ["Random Forest", "0.8800", "0.9072", "0.9584", "0.2069 s"],
          ["XGBoost (Best Classical Acc)", "0.9467", "0.9600", "0.9880", "0.2044 s"],
          ["MLP", "0.9200", "0.9375", "0.9896", "0.5441 s"],
          ["V2 HQNN (Simulated 4-Qubit)", "0.9200", "0.9362", "0.9960", "94.0250 s"],
        ],
        sourceFile: "VoltQuant V1–V3 Exploration (FINAL_HQML.md §3.B)",
      },
    ],
    evidenceMatrix: [
      {
        id: "vq-mit",
        claim: "MIT LFP 4-qubit PG-HQML 3-seed ensemble achieves 86.78 cycles RMSE (19.05% below ElasticNet 107.20 cyc)",
        metricValue: "86.78 cyc RMSE",
        datasetOrScope: "124 commercial LFP cells (41/43/40)",
        evidenceSource: "m04_hybrid_pg_hqml.py & voltquant_ieee_paper.tex",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "vq-classical-parity",
        claim: "Pure classical Ridge baseline reaches 88.25 cyc on MIT LFP; LogReg hits 79.1% recall on CALCE LOCO",
        metricValue: "88.25 cyc / 79.1% Rec",
        datasetOrScope: "Ablation & LOCO comparison tables",
        evidenceSource: "m05_ablation_study_report.md & IEEE Table III",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "vq-calce-track",
        claim: "NASA 23-cell exp_hqml_final track: VQC reached 96.30% Bal Acc / 95.50% Macro F1 (0% FA) vs. LSTM 81.20% Bal Acc and RF 72.31% (kept separate from CALCE 4-cell LOCO)",
        metricValue: "96.30% vs 81.20% LSTM",
        datasetOrScope: "NASA 23 cells (14 Tr / 3 Val / 6 Test; Seed 42)",
        evidenceSource: "trial_01_nasa_pcoe/experiments/results/exp_hqml_final/",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "vq-fpga",
        claim: "Tang Nano 20K FPGA verifies AES-128-CMAC frames in 0.44 µs at 8.91% LUT4 utilization and rejects 100% of tamper/replay injections",
        metricValue: "0.44 µs / 1,847 LUT4",
        datasetOrScope: "Gowin GW2AR-18C benchtop HIL",
        evidenceSource: "docs/VoltQuant_Hardware_Report.md",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "vq-git-mannat",
        claim: "Mannat Goyal led integration & hybrid QML development (`V1–V3` ablations, CI split, IEEE parity tables)",
        metricValue: "Lead & QML Model Dev",
        datasetOrScope: "Gunika19/voltquant.capstone & IEEE .tex",
        evidenceSource: "Team confirmation & capstone repo",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "chg-nasa-leak",
        challenge: "NASA PCoE pooled models showed >95% accuracy yet scored 0.00% recall on unseen cells",
        rootCause: "Cells cycled under heterogeneous temperatures (4°C, 24°C, 44°C) allowed Random Forest to fingerprint cell identity with 95.7% accuracy.",
        resolutionOrLesson: "Enforced strict Leave-One-Cell-Out (LOCO) validation across homogeneous CALCE CS2 and 124-cell MIT-Stanford LFP cohorts.",
      },
      {
        id: "chg-lcd-corruption",
        challenge: "16x2 I2C LCD showed scrambled glyphs or solid line-1 blocks during benchtop bring-up",
        rootCause: "USB-powered Tang Nano 5V rail sagged below HD44780 4.7V minimum, mixed PCF8574T (0x27) vs AT (0x3F) addresses, and missing 50 ms post-POR init wait.",
        resolutionOrLesson: "Powered LCD off ESP32 VIN/external 5V rail with common GND, ran I2C address scan, added delay(100) before lcd.init(), and kept FPGA silicon LEDs as ground truth.",
      },
      {
        id: "chg-classical-barren",
        challenge: "Standalone 4-qubit VQC collapsed to 32.1% recall (0.350 BalAcc) on CALCE LOCO & struggled on raw tabular inputs",
        rootCause: "Small training cohorts + barren plateau optimization landscape in standalone parameterized quantum circuits.",
        resolutionOrLesson: "Replaced standalone VQC with RidgeCV prior + compressed latent quantum residual + monotonic physics guidance; still candidly benchmarked against LogReg/Ridge.",
      },
    ],
    limitations: [
      "Not certified: bench testing verifies AES-128-CMAC, monotonic seq, and bit-mask rules against an SPI bench harness and ISO 26262-inspired K=3 logic—zero automotive ISO 26262, UN ECE R100, or GB 38031 certification has been performed.",
      "Completed vs. planned hardware: ESP32 gateway + Gowin GW2AR-18C FPGA CMAC RTL + 16x2 I2C LCD are built and verified over 1 MHz SPI using the public NIST test key (2b7e151628aed2a6abf7158809cf4f3c); readback-disabled eFuse provisioning, 500 ms SPI watchdog, and CAN-FD / 100BASE-T1 migration remain planned work.",
      "23-cell NASA caveat: while VQC achieved 96.30% balanced accuracy (vs. LSTM 81.20% and RF 72.31%) on the 6-cell test split of `exp_hqml_final`, validation split `B0029–B0031` held 0 warning/runaway rows and NASA data mixes operating temperatures—which drove our move to CALCE & MIT-Stanford.",
      "Team authorship split: Mannat Goyal (Project lead, integration, hybrid QML), Gunika Sohal (Data pipeline & architecture), Drishti Mittal (Evaluation & HW integration), Jeeya Ahuja & Mehak Chohan (Hardware RTL design & verification).",
      "Classical baselines match or outperform quantum tracks on CALCE LOCO (LogReg 79.1% recall vs. standalone 4q VQC 32.1% and Fold-0 HQML 67.4%), single-seed MIT m05 Primary RMSE (Ridge 88.25 vs. PG-HQML 97.36), and earlier V1–V3 4-qubit HQL runs (94.025s vs XGBoost 0.2044s).",
      "Quantum circuits execute on PennyLane classical simulator (default.qubit), and CALCE 10.0–15.0 min advance buffers reflect terminal voltage cutoff onset rather than internal thermal-runaway calorimetry.",
    ],
    lessonsLearned: [
      "Always test for entity/subject leakage before trusting >90% accuracy on multi-unit time-series benchmarks.",
      "A well-regularized linear electrochemical prior (Ridge over log Var(ΔQ)) is a surprisingly tough baseline—hybrid quantum models only earn credibility when benchmarked honestly against Ridge, Logistic Regression, and capacity-matched MLPs.",
      "Decoupling untrusted/complex ML inference from a minimal, exhaustively tested fixed-function Verilog gatekeeper keeps safety state machines auditable and fast (1,847 LUT4s).",
    ],
    futureDevelopment: [
      "Provision per-device 128-bit secret keys into FPGA non-volatile eFuses with JTAG readback permanently disabled.",
      "Implement an ISO 26262-compliant 500 ms SPI watchdog timer inside alert_fsm.v to force a safe derate/limp-home state if wires are severed.",
      "Migrate bench SPI interconnect to isolated CAN-FD (TJA1051) or Automotive Ethernet (100BASE-T1) and complete 4-fold hybrid 4-qubit LOCO cross-validation on CALCE CS2.",
    ],
    supportingArtifacts: [
      {
        label: "IEEE Working Manuscript (LaTeX Source — Pre-Submission)",
        pathOrUrl: "Capstone/research_paper/voltquant_ieee_paper.tex",
        kind: "paper",
        note: "Updated Nov 24, 2026 · 'VoltQuant: Synthesizing Hybrid Quantum Machine Learning and Hardware Root-of-Trust for Electric Vehicle Battery Safety' (Sohal*, Goyal, Chohan, Mittal, Ahuja, Jindal) — completed capstone manuscript, not yet peer-reviewed.",
      },
      {
        label: "VoltQuant Hardware Report",
        pathOrUrl: "Capstone/docs/VoltQuant_Hardware_Report.md",
        kind: "report",
        note: "Nov 20, 2026 · Gowin GW2AR-18C synthesis, pinout, 128-bit frame, HIL sequence",
      },
      {
        label: "HW/SW Integration Manual & Firmware/RTL",
        pathOrUrl: "Capstone/hardware/ (voltquant_spi_top.v, aes128_cmac.v, voltquant_esp32_lcd.ino)",
        kind: "rtl",
        note: "9 Verilog RTL modules + 2 testbenches (83/83 checks) + ESP32 LCD bridge",
      },
      {
        label: "MIT-Stanford & CALCE ML Pipelines",
        pathOrUrl: "Capstone/trial_03_mit_lfp/src/ & trial_02_calce_cs2/src/",
        kind: "code",
        note: "m04_hybrid_pg_hqml.py, m05_quantum_classical_ablation_study.py, k13, k16",
      },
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
        caption: "FIG 3 // MIT-Stanford LFP Cycle-Life Parity Benchmark (N=124) — Primary (green) and Secondary (red) test splits from m04 / voltquant_ieee_paper.tex.",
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
        "Built `ResearchPlanner`, `BudgetConfig` loop caps (`15` calls / `10` iters / `3` errors), and `EvidenceComparator` enforcing `ToolCallRecord` provenance.",
        "Implemented `MCPServer('autonomous-ml-lab')` over stdio with `READ_ONLY` / `SAFE_WRITE` tiers, `extra='forbid'` Pydantic validation, `..` traversal rejection, and redacted JSONL audit logs.",
        "Engineered deterministic `ml/` runner (`n_jobs=1`, SHA-256 dataset/split hashes, nanosecond latency profiler) and parent/child MLflow lineage resolved by FastAPI `ModelLoader`.",
      ],
      validatedOutcomes: [
        "All `96/96` unit and integration tests pass across 24 test files (`tests/unit/` 19 files + `tests/integration/` 5 files).",
        "Real logged JSONL audit entries (`logs/mcp_audit.jsonl`) verify blocked `READ_ONLY` writes (`PERMISSION_DENIED`), rejected `../../sensitive_system_file` traversal, and rejected Python code-injection attempts.",
        "Deterministic benchmark JSONs (`tabular_model_comparison_1789840974.json`) log 4-model UCI Breast Cancer parity with nanosecond p50/p95/p99 latency percentiles.",
      ],
      remainingLimitations: [
        "Heuristic keyword/regex `ResearchPlanner` only (no LLM client connected yet); `BudgetConfig.timeout_seconds` is declared (`300.0`) but not enforced in `is_budget_exceeded()`.",
        "`ResearchPlanner`, `/predict`, and MCP `predict` tool are coupled to the 30-feature UCI Breast Cancer binary classification schema.",
        "`torch_mlp` Strategy A state-dict loader expects a different layer key (`net.0` vs `network.0`), falling back to Strategy B `mlflow.pytorch.load_model`.",
      ],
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
      threatOrScopeNote:
        "Core Architectural Invariant: 'Agents decide what to investigate. Deterministic systems decide what the numbers are.' High-risk/shell/arbitrary execution tools are structurally disabled (`has_high_risk_tools() == False`).",
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Orchestrator (`orchestrator/`): `ResearchPlanner`, `ResearchState`, `BudgetConfig` guardrails, `MCPToolClient`, and `EvidenceComparator` attaching `ProvenanceRef` (`tool_name`, `call_id`, `run_id`, `property_path`) to every metric or marking gaps `UNAVAILABLE`.",
        "MCP Boundary (`mcp_servers/`): Official Python MCP SDK server (`autonomous-ml-lab`) exposing 8 typed Pydantic tools across `READ_ONLY` and `SAFE_WRITE` permission tiers with `..` path blocking and secret-redacted `AuditLogger` (`logs/mcp_audit.jsonl`).",
        "Deterministic ML (`ml/`): SHA-256 dataset fingerprinting, zero-overlap sorted split hashes (`train_sha256`, `val_sha256`, `test_sha256`), `ColumnTransformer` fitted solely on `train_df`, 4 binary classifiers (`LR`, `RF`, `XGBoost`, `Torch MLP`), and `time.perf_counter_ns()` latency profiling.",
        "Lineage & Serving (`ml/tracking/`, `api/`): Parent/child MLflow run architecture (`pipeline.joblib` + `git_commit` on parent; model binaries on children) consumed by FastAPI `/health`, `/v1/models/current`, and `/predict` with finite-number (`NaN`/`Inf`) HTTP `422` validation.",
      ],
      "future-work": [
        "Wire an LLM planner bounded by the same `EvidenceComparator` and `BudgetConfig` state machine.",
        "Enforce wall-clock `timeout_seconds` inside `ResearchState.is_budget_exceeded()`, align `TorchMLPModel` Strategy A state-dict keys, and generalize `/predict` schemas beyond the 30-feature UCI Breast Cancer dataset.",
      ],
    },
    interactiveDiagramId: "autonomous-ml-mcp",
    engineeringDecisions: [
      {
        id: "aml-dec-mcp",
        topic: "Typed MCP Boundary vs. Direct Python / `exec()` Tooling",
        chosen: "Official Python MCP SDK (`stdio`) + `PermissionRegistry` + Pydantic `extra='forbid'` schemas",
        alternativeRejected: "Letting an orchestrator import training functions directly or run generated Python scripts",
        rationale:
          "Enforces machine-checked input/output contracts, structural `READ_ONLY` vs `SAFE_WRITE` gates, zero `HIGH_RISK` surface, and uniform secret-redacted JSONL audit logging per call.",
        attribution: "personally-implemented",
      },
      {
        id: "aml-dec-parent-child",
        topic: "Parent/Child MLflow Runs vs. Bundling Preprocessors in Every Model",
        chosen: "One parent MLflow run owns `preprocessing/pipeline.joblib` + split hashes; candidate models log lightweight child runs with `parent_run_id`",
        alternativeRejected: "Duplicating fitted scikit-learn transformers inside every candidate run or re-coding transforms in FastAPI",
        rationale:
          "Prevents training/serving skew (FastAPI `ModelLoader` resolves `parent_run_id` automatically) while ensuring every candidate model (`LR`, `RF`, `XGB`, `MLP`) is compared on byte-identical splits.",
        attribution: "personally-implemented",
      },
      {
        id: "aml-dec-execution-split",
        topic: "Separating Live Estimators in `ExperimentExecution` vs. Returning Raw Models",
        chosen: "Pure JSON-safe `ExperimentResult` Pydantic records returned to MCP/orchestrator; live objects isolated in `ExperimentExecution`",
        alternativeRejected: "Embedding live `sklearn`/`torch`/`xgb` instances inside shared state dicts",
        rationale:
          "Eliminates JSON serialization crashes across MCP stdio transport, avoids memory retention in orchestrator state, and guarantees tools only exchange verified numeric metrics and artifact IDs.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "aml-mod-orch",
        name: "Bounded Planner & Zero-Hallucination Comparator",
        layer: "orchestrator/",
        fileOrModule: "planner.py, orchestrator.py, comparator.py, state.py",
        summary:
          "Translates supported comparative prompts into ordered `ExperimentStep` DAGs, executes within `BudgetConfig` caps (`max_tool_calls=15`, `max_iterations=10`, `max_failed_tool_calls=3`), and computes pairwise deltas (`value_b - value_a`) exclusively from recorded `ToolCallRecord` payloads.",
        keySpecs: [
          "Marks missing tool metrics explicitly as UNAVAILABLE",
          "Attaches ProvenanceRef (call_id, run_id, property_path, timestamp) per claim",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-mcp",
        name: "Permission-Scoped 8-Tool MCP Server & Audit Trail",
        layer: "mcp_servers/",
        fileOrModule: "mcp_servers/ml_server/tools.py, common/permissions.py, common/audit.py",
        summary:
          "Exposes `inspect_dataset`, `create_split`, `train_model`, `evaluate_model`, `measure_inference_latency`, `get_experiment_result`, `get_model_lineage`, and `predict`. Validates inputs strictly (`extra='forbid'`), redacts keys (`token`/`secret`/`password`/`key`/`auth`), and persists `AuditRecord` rows to `logs/mcp_audit.jsonl`.",
        keySpecs: [
          "READ_ONLY: 6 tools | SAFE_WRITE: create_split, train_model | HIGH_RISK: 0 tools",
          "Placeholder research_server currently exposes ping_research only",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-ml",
        name: "Deterministic ML & Nanosecond Latency Engine",
        layer: "ml/",
        fileOrModule: "runner.py, datasets/loader.py, preprocessing/splitters.py, evaluation/latency.py",
        summary:
          "Hashes dataset content into `fingerprint_sha256`, enforces sorted zero-overlap partitions, fits imputers/scalers strictly on `train_df`, locks `n_jobs=1`, handles single-sample `TorchMLPModel` (`len % batch_size == 1` guard against `BatchNorm1d` crash), and benchmarks p50/p90/p95/p99 latency with GC paused.",
        keySpecs: [
          "Stratified 70/10/20 UCI Breast Cancer (569 rows, 30 features) verified in logged JSON results",
          "Standalone pytest suite: 96/96 passing across 19 unit & 5 integration files",
        ],
        attribution: "personally-implemented",
      },
      {
        id: "aml-mod-api",
        name: "Lineage-Aware FastAPI Serving",
        layer: "api/",
        fileOrModule: "api/server.py, api/loader.py, api/schemas.py, api/service.py",
        summary:
          "Loads target child `run_id` from `configs/serving_config.yaml`, traverses `parent_run_id` in MLflow to restore the exact training `ColumnTransformer`, rejects missing/extra/`NaN`/`Inf` JSON fields with HTTP `422`, and degrades gracefully with HTTP `503` if unloaded.",
        keySpecs: [
          "Endpoints: GET /health, GET /v1/models/current, POST /predict",
        ],
        attribution: "personally-implemented",
      },
    ],
    codeOrProtocolSnippet: {
      title: "Actual Redacted Security & Permission Audit Events (`logs/mcp_audit.jsonl`)",
      language: "json",
      sourceFile: "Research Helper/logs/mcp_audit.jsonl (lines 1, 12, 13)",
      code: `// 1. Caller tier enforcement blocks unauthorized write:
{"tool_name": "train_model", "permission_tier": "SAFE_WRITE", "success": false,
 "error": {"code": "PERMISSION_DENIED", "message": "Caller tier 'READ_ONLY' cannot execute tool 'train_model'"}}

// 2. Path traversal guard blocks escaping workspace root:
{"tool_name": "inspect_dataset", "sanitized_input": {"dataset_name": "../../sensitive_system_file"},
 "success": false, "error": {"code": "VALIDATION_ERROR", "message": "Directory traversal '..' is strictly forbidden."}}

// 3. Literal enum Pydantic schema blocks Python code injection:
{"tool_name": "train_model", "sanitized_input": {"model_name": "__import__('os').system('echo pwned')"},
 "success": false, "error": {"code": "VALIDATION_ERROR", "message": "Input should be 'logistic_regression', 'random_forest', 'xgboost' or 'torch_mlp'"}}`,
    },
    dataTables: [
      {
        id: "aml-mcp-tools",
        title: "MCP Tool Boundary Inventory & Permission Tiers",
        caption: "Eight deterministic tools registered on MCPServer('autonomous-ml-lab'); HIGH_RISK tools disabled.",
        headers: ["MCP Tool Name", "Permission Tier", "Delegated Deterministic Target"],
        rows: [
          ["inspect_dataset", "READ_ONLY", "ml.inspect_dataset_profile() + SHA-256 fingerprint"],
          ["create_split", "SAFE_WRITE", "ml.create_splits() + train/val/test SHA-256 checksums"],
          ["train_model", "SAFE_WRITE", "ml.train_model() + parent/child MLflow run logging"],
          ["evaluate_model", "READ_ONLY", "ml.evaluate_predictions() from run_id or arrays"],
          ["measure_inference_latency", "READ_ONLY", "ml.benchmark_inference_latency() p50/p90/p95/p99"],
          ["get_experiment_result", "READ_ONLY", "Disk / MLflow ExperimentResult JSON loader"],
          ["get_model_lineage", "READ_ONLY", "Resolves parent_run_id, config_hash, git_commit"],
          ["predict", "READ_ONLY", "api.InferenceService.predict() via ModelLoader"],
        ],
        sourceFile: "Research Helper/docs/architecture.md §3",
      },
      {
        id: "aml-logged-benchmark",
        title: "Logged 4-Model Benchmark Run (UCI Breast Cancer, 70/10/20 Split, Seed 42)",
        caption: "Exact metrics & batch-size-1 CPU latency microbenchmark recorded in experiments/results/tabular_model_comparison_1789840974.json.",
        headers: ["Model", "Test Acc", "Balanced Acc", "ROC-AUC", "Batch-1 p95 (ms)", "Throughput (QPS)"],
        rows: [
          ["logistic_regression", "97.37%", "96.93%", "0.9947", "0.1712 ms", "8,023.49"],
          ["random_forest (d=6)", "94.74%", "94.35%", "0.9921", "12.3750 ms", "130.42"],
          ["xgboost (d=4)", "94.74%", "94.35%", "0.9934", "0.5374 ms", "3,358.04"],
          ["torch_mlp (64->32)", "94.74%", "95.34%", "0.9967", "0.1942 ms", "6,577.74"],
        ],
        sourceFile: "experiments/results/tabular_model_comparison_1789840974.json",
      },
    ],
    evidenceMatrix: [
      {
        id: "aml-tests",
        claim: "All 96 unit and integration tests pass across 24 test files",
        metricValue: "96/96 passed",
        datasetOrScope: "19 unit files + 5 integration files (README-verified)",
        evidenceSource: "Research Helper/README.md & tests/",
        attribution: "personally-implemented",
        confidence: "verified",
      },
      {
        id: "aml-mcp",
        claim: "8 typed MCP tools enforce READ_ONLY / SAFE_WRITE permissions, reject '..' traversal & extra fields, and log redacted JSONL events",
        metricValue: "8 tools · 0 HIGH_RISK",
        datasetOrScope: "mcp_servers/ml_server/ & logs/mcp_audit.jsonl",
        evidenceSource: "logs/mcp_audit.jsonl & architecture.md",
        attribution: "personally-implemented",
        confidence: "verified",
      },
      {
        id: "aml-bench-json",
        claim: "Deterministic 4-model suite logs Test Acc (97.37% LR) and CPU p95 latencies (0.171 ms–12.375 ms)",
        metricValue: "97.37% / 0.171 ms",
        datasetOrScope: "UCI Breast Cancer (569 rows, Seed 42)",
        evidenceSource: "tabular_model_comparison_1789840974.json",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "aml-chg-batchnorm",
        challenge: "PyTorch `BatchNorm1d` fails on trailing 1-sample batches during small-dataset training",
        rootCause: "With 569 rows split 70/10/20, the final mini-batch can have size `1`, crashing variance computation in `BatchNorm1d`.",
        resolutionOrLesson: "Implemented explicit single-sample inference path and dropped trailing size-1 training batches (`len % batch_size == 1`) inside `TorchMLPModel`.",
      },
      {
        id: "aml-chg-torch-loader",
        challenge: "FastAPI `ModelLoader` Strategy A state-dict mismatch for `torch_mlp`",
        rootCause: "`api/loader.py` Strategy A expects `net.0.weight` (1-logit output) while `ml/models/torch_mlp.py` saves `network.0.weight` (2 classes).",
        resolutionOrLesson: "Documented explicitly; Strategy B safely falls back to `mlflow.pytorch.load_model`, and integration tests validate serving end-to-end on `logistic_regression`. Full key alignment queued for next release.",
      },
    ],
    limitations: [
      "`ResearchPlanner` is heuristic keyword/regex matching rather than a live LLM client.",
      "`BudgetConfig.timeout_seconds` (300.0s) is declared in config schema but not yet checked inside `ResearchState.is_budget_exceeded()`.",
      "Binary classification & 30-feature UCI Breast Cancer schema coupling in `ResearchPlanner`, `api/schemas.py`, and MCP `predict` tool.",
      "`EvidenceComparator.compare_models()` currently performs pairwise comparisons (`candidate_models[0]` vs `[1]`) on single-seed runs without multi-seed p-values.",
      "`mcp_servers/research_server` is a placeholder (`ping_research` only); `pytest` and `--help` CLIs ran, whereas standalone daemon processes rely on integration suite coverage.",
    ],
    lessonsLearned: [
      "Strict separation between agent reasoning and numeric computation eliminates metric hallucination cleanly.",
      "Persisting the preprocessing `ColumnTransformer` on parent MLflow runs rather than duplicating per child model makes lineage-locked FastAPI serving trivial to audit.",
    ],
    futureDevelopment: [
      "Connect an LLM planner constrained by `BudgetConfig` and `EvidenceComparator` provenance contracts.",
      "Enforce `timeout_seconds`, unify `TorchMLPModel` Strategy A keys, add multi-seed confidence intervals, and decouple serving schemas from Breast Cancer defaults.",
    ],
    supportingArtifacts: [
      {
        label: "Architecture & Design Rationale Docs",
        pathOrUrl: "Research Helper/docs/architecture.md & design-decisions.md",
        kind: "report",
        note: "6 core engineering trade-offs, parent/child MLflow schema, MCP tool contracts",
      },
      {
        label: "Redacted MCP Security Audit Trail",
        pathOrUrl: "Research Helper/logs/mcp_audit.jsonl",
        kind: "code",
        note: "215 real JSONL audit entries verifying PERMISSION_DENIED and validation blocks",
      },
      {
        label: "Logged 4-Model Experiment JSON",
        pathOrUrl: "Research Helper/experiments/results/tabular_model_comparison_1789840974.json",
        kind: "code",
        note: "Exact SHA-256 config hash, confusion matrices, and nanosecond latency benchmarks",
      },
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
    subtitle: "BioBERT v1.1 + Clinical Biomarkers + XGBoost with SMOTE & Target Leakage Audit",
    category: "ai-ml-research",
    template: "ai-ml-research",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "2026 · Biomedical ML Research",
    summary:
      "Multimodal chronic kidney disease (CKD) risk stratification pairing 37 ANOVA-selected clinical variables with BioBERT v1.1 (768->16 PCA) embeddings and SHAP attribution—paired with an empirical audit exposing how pre-split SMOTE leakage inflated earlier 0.9982 AUC claims.",
    roleSummary:
      "Sole author & researcher (Mannat Goyal — `AI_Biomed` repository, `ai_biomed/` package, `docs/METHODOLOGY.md`, `tests/`).",
    projectAtAGlance: {
      problem:
        "Standard CKD models ignore unstructured medication/nephrotoxicity context, while published benchmarks (~96% acc / 0.9982 AUC) often mask severe class imbalance (91.86% positive) and pre-split SMOTE leakage.",
      myRole:
        "Sole author & researcher (data engineering, BioBERT v1.1 pipeline, SHAP explainer, reproduction audit, 11–12 pytest tests).",
      collaborators:
        "Independent repository (`mannatgoyal/AI_Biomed`).",
      personalContributions: [
        "Built end-to-end multimodal pipeline (`KNN k=5`, MinMax `[0,1]`, `SelectKBest k=37` + `dmis-lab/biobert-v1.1` mean pooling `768 -> 16` PCA preserving `89.4%` variance -> `53`-dim fusion).",
        "Identified and empirically reproduced the pre-split SMOTE leakage mechanism explaining historical `96.00%` / `0.9982` AUC inflation, establishing clean 5-fold CV (`0.8227 ± 0.0411` ROC-AUC).",
        "Flagged Cohort 2 binary nephrotoxicity (`100.0%` acc / `1.000` AUC) honestly as monograph target leakage and implemented `shap.TreeExplainer` clinical verification.",
      ],
      validatedOutcomes: [
        "Clean 5-fold stratified CV XGBoost: `93.19% ± 0.41%` Accuracy, `0.9116 ± 0.0079` F1, **`0.8227 ± 0.0411` ROC-AUC**.",
        "Clean Seed-42 80/20 ablation: BioBERT fusion lifted XGBoost ROC-AUC from `0.7576` (clinical) to `0.7828` (fused), though Logistic Regression achieved higher Balanced Acc (`76.59%` vs `58.77%`) & AUC (`0.8080`).",
        "SHAP ranking confirmed clinically grounded drivers (`SerumCreatinine 0.7674`, `GFR 0.5633`, `Itching 0.3511`, `SystolicBP 0.3472`, `biobert_pca_10 0.2646`).",
      ],
      remainingLimitations: [
        "Severe positive-class skew (1,524 CKD vs. 135 non-CKD = 91.86%); XGBoost achieves `92.47%` raw accuracy partly by predicting majority class (`5/27` TN specificity on test heatmap).",
        "Drug-text vignettes and Cohort 2 nephrotoxicity records are semi-synthetic; binary nephrotoxicity suffers from monograph target leakage.",
        "Research & explainability benchmark only—not cleared for clinical or diagnostic use.",
      ],
    },
    headlineStat: {
      label: "Clean 5-Fold CV ROC-AUC",
      value: "0.8227 ± 0.0411",
      scope: "Seed-42 80/20: 0.7828 fused vs 0.7576 clinical",
      attribution: "personally-implemented",
    },
    problemStatement: {
      context:
        "Evaluating CKD progression requires fusing tabular lab panels with medication exposure context, yet standard imbalanced biomedical benchmarks frequently collapse when scrutinized for data leakage.",
      whyItMatters: [
        "Majority-Class Trap (91.86% Positive): With 1,524 CKD cases and only 135 non-CKD controls, a naive constant majority baseline already scores 91.86% accuracy—rendering raw accuracy misleading.",
        "Pre-Split SMOTE Inflation: Applying synthetic oversampling across all 1,659 rows *before* train/test splitting leaks synthetic nearest-neighbor samples across the evaluation boundary, inflating metrics to 94.92%–96.00% acc and 0.9902–0.9982 ROC-AUC.",
        "Monograph Target Leakage: On Cohort 2 (`N=1,500`), drug monographs literally name classic nephrotoxins (e.g., Cisplatin causes acute tubular necrosis), producing artificial 100.0% binary scores that must be flagged rather than published as generalizable biomarkers.",
      ],
      threatOrScopeNote:
        "Clinical Scope Disclaimer: AI_Biomed is an open methodological research benchmark and explainability study (`MIT License`)—explicitly NOT cleared for clinical diagnosis or autonomous treatment decisions.",
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Preprocessing & Fusion (`ai_biomed/`): `SelectKBest(f_classif, k=37)`, `KNNImputer(k=5)`, `MinMaxScaler([0,1])` fitted inside training splits + `dmis-lab/biobert-v1.1` (128 WordPiece tokens, mean-pooled 768 dims -> PCA 16 preserving 89.4% variance = 53-dim fused input).",
        "Clean Reproducibility & Ablation Audits: Reconciled Seed-42 80/20 splits (`0.7828` BioBERT-fused XGBoost vs `0.7576` clinical-only) and 5-fold stratified CV (`0.8227 ± 0.0411` ROC-AUC).",
        "Empirical Leakage Forensic Proofs: Diagnosed & proved pre-split SMOTE leakage (`0.9902–0.9982` AUC inflation) and quarantined Cohort 2 (`1,500` encounters) `100.0%` binary nephrotoxicity as drug-text target leakage.",
        "Explainability & Testing: `shap.TreeExplainer` clinical attribution + pytest verification (`tests/`, 6 test files; 11–12 passing checks).",
      ],
      "future-work": [
        "Evaluate external multi-center EHR validation with prospective drug-exposure timelines instead of semi-synthetic drug vignettes.",
      ],
    },
    interactiveDiagramId: "aibiomed-fusion",
    engineeringDecisions: [
      {
        id: "ckd-dec-pca16",
        topic: "PCA Projection (768 -> 16 dims) vs. Raw 805-Dim Concatenation",
        chosen: "Project 768-dim BioBERT vectors to `d=16` (`89.4%` variance) -> compact `53`-dim multimodal space (`37 + 16`)",
        alternativeRejected: "Concatenating raw 768-dim transformer embeddings directly onto 37 clinical columns (`805` dims)",
        rationale:
          "Over only `1,659` samples (~1,327 train rows), 768 sparse NLP dimensions overwhelm 37 structured labs and accelerate overfitting; 16 PCA components keep clinical labs dominant while still injecting drug/symptom semantics (`biobert_pca_10` ranked #8 SHAP driver).",
        attribution: "personally-implemented",
      },
      {
        id: "ckd-dec-expose-leakage",
        topic: "Publishing Discrepancy Audit Alongside Historical Abstract Figures",
        chosen: "Retain historical targets in verification table while spotlighting clean Seed-42 (`0.7828` / `0.7576`) & 5-fold CV (`0.8227 ± 0.0411`) results and BALANCED accuracy",
        alternativeRejected: "Hiding the reconciliation delta or showcasing SMOTE-leaked `0.9982` AUC / `100%` nephrotoxicity scores",
        rationale:
          "Technical reviewers immediately spot 0.998+ and 1.000 binary scores on small/imbalanced tabular EHR cohorts as leakage red flags. Exposing the root cause turns an irreproducible artifact into a rigorous scientific audit.",
        attribution: "personally-implemented",
      },
    ],
    implementationModules: [
      {
        id: "ckd-mod-data",
        name: "Cohort Ingestion & Train-Only Clinical Preprocessing",
        layer: "ai_biomed/data/",
        fileOrModule: "loader.py, preprocessor.py",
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
        fileOrModule: "biobert_embedder.py, feature_fusion.py",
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
        name: "Classifiers, Leakage Scripts & SHAP TreeExplainer",
        layer: "ai_biomed/models/, explainability/ & scripts/",
        fileOrModule: "run_biobert_fusion.py, run_historical_benchmark.py, generate_figures.py",
        summary:
          "Evaluates class-weighted Logistic Regression, Random Forest, Gradient Boosting, XGBoost (`max_depth=5`, `lr=0.03`, `subsample=0.85`), and a deep multimodal MLP under both clean split isolation and historical SMOTE reproduction, generating SHAP & calibration figures.",
        keySpecs: [
          "Note on scripts/generate_figures.py: fits preprocessor/PCA on full cohort prior to split (yielding fig1 plot AUC 0.7943 LR / 0.7934 RF / 0.7666 XGB), documented transparently alongside strict run_biobert_fusion.py numbers.",
        ],
        attribution: "personally-implemented",
      },
    ],
    dataTables: [
      {
        id: "ckd-clean-ablation",
        title: "Clean 80/20 Seed-42 Multimodal Feature Fusion Ablation (Zero Pre-Split Leakage)",
        caption:
          "From README.md §4.2 (`run_biobert_fusion.py`). Note that class-weighted Logistic Regression achieves higher Balanced Accuracy (`76.59%`) and ROC-AUC (`0.8080`) than tree models under the `91.86%` positive class imbalance.",
        headers: ["Model Architecture", "Input Modality", "Accuracy", "Balanced Acc", "Weighted F1", "ROC-AUC"],
        rows: [
          ["Logistic Regression", "Clinical Only (37 dims)", "75.60%", "76.59%", "0.8089", "0.8080"],
          ["Logistic Regression", "BioBERT Fused (53 dims)", "75.60%", "76.59%", "0.8089", "0.8080"],
          ["Random Forest", "Clinical Only (37 dims)", "91.87%", "50.00%", "0.8797", "0.7481"],
          ["Random Forest", "BioBERT Fused (53 dims)", "91.87%", "50.00%", "0.8797", "0.7934"],
          ["Gradient Boosting", "Clinical Only (37 dims)", "91.27%", "52.12%", "0.8878", "0.7412"],
          ["Gradient Boosting", "BioBERT Fused (53 dims)", "92.17%", "54.30%", "0.8974", "0.7621"],
          ["XGBoost Classifier", "Clinical Only (37 dims)", "92.47%", "58.77%", "0.9054", "0.7576"],
          ["XGBoost Classifier", "BioBERT Fused (53 dims)", "92.47%", "58.77%", "0.9054", "0.7828"],
          ["Deep Multimodal MLP", "BioBERT Fused (53 dims)", "91.87%", "50.00%", "0.8797", "0.7410"],
        ],
        sourceFile: "AIbiomed/README.md §4.2 & historical_reproduction_metrics.csv",
      },
      {
        id: "ckd-leakage-reconciliation",
        title: "Historical Abstract vs. Clean Isolation Reconciliation",
        caption: "Demonstrates exact empirical gap between pre-split SMOTE leakage and clean out-of-sample generalization.",
        headers: ["Evaluation Regime", "Accuracy", "Weighted F1", "ROC-AUC", "Audit Verdict"],
        rows: [
          ["Published Abstract (Historical)", "96.00%", "0.9498", "0.9982", "Unreproduced cleanly"],
          ["Diagnostic Pre-Split SMOTE", "94.92%", "0.9494", "0.9902", "Confirmed leakage reproduction"],
          ["Clean 5-Fold Stratified CV", "93.19% ± 0.41%", "0.9116 ± 0.0079", "0.8227 ± 0.0411", "Canonical CV metric"],
          ["Clean 80/20 Split (Seed 42)", "92.47%", "0.9054", "0.7576 clin / 0.7828 fused", "Zero-leakage test split"],
          ["Cohort 2 Binary Nephrotoxicity", "100.00%", "1.0000 Macro", "1.0000", "Quarantined (Monograph leakage)"],
        ],
        sourceFile: "AIbiomed/README.md §4.1–4.3 & METHODOLOGY.md §8",
      },
      {
        id: "ckd-shap-top",
        title: "Top Multimodal Feature Drivers (`shap.TreeExplainer` Mean |SHAP|)",
        caption: "Confirmed renal clinical markers lead attribution while `biobert_pca_10` contributes multimodal NLP signal.",
        headers: ["Rank", "Feature Name", "Mean |SHAP|", "Clinical / Multimodal Relevance"],
        rows: [
          ["1", "SerumCreatinine", "0.7674", "Primary renal filtration biomarker"],
          ["2", "GFR", "0.5633", "Glomerular filtration rate (KDIGO staging)"],
          ["3", "Itching", "0.3511", "Uremic pruritus symptom"],
          ["4", "SystolicBP", "0.3472", "Hypertensive glomerular load"],
          ["5", "BUNLevels", "0.3433", "Blood urea nitrogen retention"],
          ["6", "ProteinInUrine", "0.3126", "Glomerular barrier permeability"],
          ["8", "biobert_pca_10", "0.2646", "BioBERT v1.1 semantic NLP component"],
        ],
        sourceFile: "AIbiomed/README.md §5 & top_shap_features.csv",
      },
    ],
    evidenceMatrix: [
      {
        id: "ckd-cv",
        claim: "Clean 5-fold stratified CV XGBoost achieves 93.19% ± 0.41% accuracy and 0.8227 ± 0.0411 ROC-AUC",
        metricValue: "0.8227 ± 0.0411 AUC",
        datasetOrScope: "1,659 patients (91.86% positive)",
        evidenceSource: "AIbiomed/README.md & docs/METHODOLOGY.md",
        attribution: "personally-implemented",
        confidence: "verified",
      },
      {
        id: "ckd-split",
        claim: "Clean Seed-42 80/20 XGBoost ROC-AUC improves from 0.7576 (37 clin) to 0.7828 (53 BioBERT fused), while LogReg leads Balanced Acc (76.59%)",
        metricValue: "0.7828 vs 0.7576",
        datasetOrScope: "Seed-42 80/20 split",
        evidenceSource: "AIbiomed/README.md §4.2 & historical_reproduction_metrics.csv",
        attribution: "personally-implemented",
        confidence: "verified",
      },
      {
        id: "ckd-leakage-audit",
        claim: "Historical 96.00%/0.9982 AUC claims trace to pre-split SMOTE leakage; Cohort 2 100% score traces to monograph label leakage",
        metricValue: "Audit Confirmed",
        datasetOrScope: "Cohort 1 (1,659) & Cohort 2 (1,500)",
        evidenceSource: "README.md §4 & METHODOLOGY.md §8",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "ckd-chg-smote",
        challenge: "Reproduced codebase failed to hit the published 96.00% / 0.9982 AUC numbers under strict isolation",
        rootCause: "91.86% class imbalance plus pre-split SMOTE resampling leaks synthetic test-neighbor samples into training folds.",
        resolutionOrLesson: "Separated SMOTE audit scripts from clean CV/80-20 pipelines and documented both tables side-by-side.",
      },
      {
        id: "ckd-chg-fig-script",
        challenge: "`fig1_roc_curves.png` prints XGBoost AUC `0.7666` vs. `run_biobert_fusion.py` (`0.7828`)",
        rootCause: "Inspecting `scripts/generate_figures.py` lines 51–65 shows `transform_full()` and `fusion.fuse()` run before `train_test_split()` and omit `subsample=0.85`.",
        resolutionOrLesson: "Disclosed this script parameter difference explicitly under figure captions rather than smoothing over discrepancies.",
      },
    ],
    limitations: [
      "Cohort 1 exhibits 91.86% positive class imbalance (1,524 CKD vs. 135 non-CKD); raw accuracy (~92%) overstates minority-class discrimination (XGBoost confusion matrix fig3 shows 302/305 CKD true positives vs. only 5/27 non-CKD specificity).",
      "Under clean Seed-42 testing, class-weighted Logistic Regression achieved higher Balanced Accuracy (76.59% vs. 58.77%) and higher ROC-AUC (0.8080 vs. 0.7828) than XGBoost.",
      "Drug-text vignettes and Cohort 2 encounters (`N=1,500`) are synthetic/semi-synthetic; 100.0% binary nephrotoxicity is quarantined due to monograph target leakage.",
      "Research benchmark only—not clinically validated or FDA/regulatory cleared.",
    ],
    lessonsLearned: [
      "Under severe class imbalance (>90% majority class), Balanced Accuracy, PR-AUC, and confusion matrix specificity are mandatory alongside ROC-AUC.",
      "Documenting why an irreproducible headline metric happened—and publishing clean 5-fold CV honesty alongside it—adds far more scientific credibility than chasing inflated numbers.",
    ],
    futureDevelopment: [
      "Refactor `scripts/generate_figures.py` to fit scalers/PCA strictly inside training folds so plotted ROC/PR curves match `run_biobert_fusion.py` identically.",
      "Validate multimodal fusion on external prospective polypharmacy EHR cohorts without synthetic monograph templates.",
    ],
    supportingArtifacts: [
      {
        label: "Methodology & Leakage Formulation",
        pathOrUrl: "AIbiomed/docs/METHODOLOGY.md & DATASET_CARD.md",
        kind: "paper",
        note: "Mathematical BioBERT mean pooling, ANOVA k=37, SMOTE & Cohort 2 audits",
      },
      {
        label: "Model Card & Clinical Boundaries",
        pathOrUrl: "AIbiomed/docs/MODEL_CARD.md",
        kind: "report",
        note: "Intended use vs out-of-scope clinical disclaimers & hyperparameters",
      },
      {
        label: "Abaltion & Historical CSV Logs",
        pathOrUrl: "AIbiomed/results/historical_reproduction_metrics.csv & scripts/run_biobert_fusion.py",
        kind: "code",
        note: "Exact reproducible tables (Seed 42 + 5-Fold Stratified CV) & 6 pytest modules",
      },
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
    subtitle: "STM32/ESP32 DAQ, Team Manager (40–50 Engineers), Cost Real Case, BPP & Halted BMS R&D",
    category: "automotive-fateh",
    template: "product-leadership",
    tier: "flagship",
    evidenceStatus: "verified",
    timeframe: "Oct 2023 – Present · TIET Formula Student",
    summary:
      "Multi-season Formula Student Electric work across TUFF 17, TUFF 18, and TUFF 19 at Thapar Institute of Engineering & Technology—spanning STM32/ESP32 sensor & DAQ integration, executive Team Manager leadership (40–50 members, INR 45L budget), Formula Bharat 2026 ISA-95 Cost & Manufacturing Real Case (23.00/25 score), BPP (ReDrive & Trackverse), initial Custom BMS R&D (halted right now), and the teamfateh.com web platform.",
    roleSummary:
      "Team Manager (Jan 2026 – Present) & Electronics / Data Acquisition Engineer (Oct 2023 – Present), plus contributor to FB 2026 Cost & Manufacturing Real Case (23.00/25), Formula Student BPP (EV 19 ReDrive & SUPRA '25 Trackverse), initial Custom BMS R&D (halted right now), and teamfateh.com.",
    projectAtAGlance: {
      problem:
        "Taking a collegiate Formula Student program from IC cars into an Electric Vehicle racecar requires integrating embedded telemetry, accumulator safety, Cost & Manufacturing scalability (5,000 vehicles/month digital ecosystem), BPP venture strategy, and 6-division coordination.",
      myRole:
        "Team Manager (Jan 2026–Present) · Electronics / DAQ Engineer (Oct 2023–Present) · Cost Real Case (23.00/25) & BPP (ReDrive / Trackverse) · Initial Custom BMS R&D (Halted).",
      collaborators:
        "Season '26-27: Niladri Chakraborty (Captain), Anirudh Tanikella (Vice Captain), Dravin Chawla & Aditya Sood (Tech Directors), plus subteam leads. Season '25-26: Pranav Gupta (Captain), Sanidhiya Gupta (VC), Raghav Garg (TM), Tejas Kothiyal (Elec Lead), Pratham Sharma (DAQ Lead).",
      personalContributions: [
        "Worked at the hardware–software boundary on STM32/ESP32 sensor integration, data acquisition (DAQ), and real-time EV telemetry across mechanical, electrical, and software sub-teams during the IC-to-EV transition.",
        "Led a 40–50 member cross-functional EV team against an INR 45L budget as Team Manager (from Jan 2026), overseeing sponsor engagement, industry relations, procurement, alumni coordination, design reviews, and competition operations.",
        "Led the FB 2026 Cost & Manufacturing Real Case (23.00/25 Real Case score): designed the ISA-95 + Infor CloudSuite + Python Edge Gateway (Ignition SCADA/MQTT) architecture and cost/ROI model for scaling from 1 prototype/yr to 5,000 units/month.",
        "Contributed to Formula Student BPP (`ReDrive Motion/Stride/Fusion` BPEFS for EV 19 & `Trackverse` BPP for SUPRA '25), initial Custom BMS R&D (halted right now), and `teamfateh.com`.",
      ],
      validatedOutcomes: [
        "SUPRA SAE 2026 (Team Outcome, TUFF 18): **Overall EV P3**, **Cost P1**, **Engineering Design Report P2**, **Business Plan Presentation (EV) P2**; cleared Accumulator TI & Mechanical TI (halted at brake test; did not progress to dynamic events).",
        "Formula Bharat 2026 (Team Outcome, Car E04): Cleared Accumulator & Mechanical TI; Cost Event **`75.30 / 100`** with **`23.00 / 25`** on the Cost Real Case Scenario.",
        "TUFF 17 (2024–25 Inaugural EV after 16 IC Seasons): SUPRA SAE 2025 **2nd Runner-Up EV** & **1st Engineering Design**, Formula Bharat 2025 **Top 10 Overall** & **Design Finalist**, Pi-EV 2024 **Procurement Winner**.",
      ],
      remainingLimitations: [
        "Private Team Fateh DAQ repo stays internal to the organization; initial Custom BMS R&D is halted prior to hardware fabrication.",
        "FB 2026 ISA-95 Cost Real Case (`5,000 units/mo`, `~₹3 Cr` roadmap) and BPP (`ReDrive` ₹2 Cr SAFE model / `Trackverse`) are competition engineering & business strategy cases rather than deployed factories or operating revenue.",
      ],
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
      scope: "INR 45L Budget · SUPRA '25 P1 Design · FB '26 23/25",
      attribution: "team-achievement",
    },
    problemStatement: {
      context:
        "Fielding a compliant Formula Student Electric racecar moves a collegiate team from internal combustion heritage into high-voltage safety, distributed telemetry, cost/BOM traceability, and strict scrutineering.",
      whyItMatters: [
        "EV Technical Inspection Gatekeeping: Formula Bharat and SUPRA SAE require passing mechanical scrutiny alongside rigorous Accumulator Technical Inspection before high-voltage testing or track dynamic events.",
        "Cross-Functional Integration: Failures at interfaces—HV/GLV harnessing, STM32/ESP32 DAQ sensor wiring, suspension kinematics, and procurement schedules—cascade across subsystems.",
        "Cost, Business & R&D Continuity: Static events (Cost & Manufacturing Real Case, BPP) and early component R&D (initial Custom BMS exploration, halted right now) sit alongside the physical vehicle builds (`TUFF 17 -> TUFF 18 -> TUFF 19`).",
      ],
      threatOrScopeNote:
        "Disclosure Boundary: Private Team Fateh DAQ firmware/schematics stay team-confidential. Cost Real Case (ISA-95 workflow) and BPP are static competition cases, and initial Custom BMS R&D is halted prior to fabrication.",
    },
    attributionBreakdown: {
      "personally-implemented": [
        "Authored Team Fateh web technical essay ('Precision Engineering on the Web', `2026-02-22`) & contributed portal features documented in `Team-Fateh-Website-2026`.",
      ],
      "personally-contributed": [
        "Electronics / Data Acquisition Engineer (Oct 2023 – Present): STM32/ESP32 sensor integration, DAQ, real-time EV telemetry, and IC-to-EV integration.",
        "Team Manager (Jan 2026 – Present): Leading a 40–50 member cross-functional team against an INR 45L budget; coordinating timelines, documentation, and design reviews.",
        "Static Events & Initial BMS R&D: Led the ISA-95 Formula Bharat Cost Real Case (`SolidWorks, Infor PLM/ERP/MES, AWS edge`), contributed to Formula Student BPP, and worked on initial Custom BMS R&D (halted right now).",
      ],
      "team-achievement": [
        "TUFF 17 (2024–25): Team Fateh's first electric racecar (`Emrax 228`, `285.6V`) following 16 IC seasons (`TUFF 01–16`), earning SUPRA SAE 2025 2nd Runner-Up (EV Overall) & 1st Engineering Design, Formula Bharat 2025 Top 10 Overall & Design Finalist, Pi-EV 2024 Procurement Winner.",
        "TUFF 18 (2025–26): Cleared Accumulator TI & Mechanical TI at Formula Bharat 2026 (`75.30/100` Cost, `23.00/25` Real Case) and SUPRA SAE 2026 (**Overall EV P3**, **Cost P1**, **Engineering Design Report P2**, **BPP EV P2**; stopped at brake test prior to dynamic events).",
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
        name: "Executive Team Management (`TUFF 19`, 40–50 Members, INR 45L Budget)",
        layer: "Leadership & Operations",
        fileOrModule: "Team-Fateh-Website-2026/src/data/team_current.json & Resume",
        summary:
          "Team Manager (Jan 2026 – Present) leading 40–50 engineers across 6 divisions (`Vehicle Dynamics`, `Aerodynamics`, `Powertrain & Thermal`, `Electronics`, `Data Acquisition`, `Structures`) against an INR 45L annual budget—handling sponsor engagement, industry relations, procurement, alumni engagement (including alumni-backed portal work), documentation governance, and competition operations.",
        keySpecs: [
          "40–50 cross-functional engineers across 6 technical divisions",
          "INR 45L budget · sponsors, industry relations, procurement & alumni coordination",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-daq",
        name: "Embedded Electronics, DAQ (`STM32`, `ESP32`) & Initial BMS R&D (Halted)",
        layer: "Telemetry & Embedded Integration",
        fileOrModule: "Electronics & DAQ Division (Oct 2023 – Present)",
        summary:
          "Hardware–software sensor integration, DAQ, and vehicle telemetry on STM32/ESP32 platforms, troubleshooting harness and subsystem interfaces across mechanical, electrical, and software teams. Initial Custom BMS R&D was also explored and is halted right now.",
        keySpecs: [
          "STM32 / ESP32 embedded platforms (org firmware kept private)",
          "Initial Custom BMS R&D halted prior to fabrication",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-statics",
        name: "FB 2026 Cost Real Case (`23.00 / 25`) & BPP (`ReDrive` / `Trackverse`)",
        layer: "Industry 4.0 Architecture & Venture Strategy",
        fileOrModule: "FB 2027 Docs · Real Case PDF, E04_Cost_Feedback.pdf & BPEFS FINAL.pdf",
        summary:
          "Architected the ISA-95 digital thread (`Infor PLM + SolidWorks`, `Infor CloudSuite ERP`, `Infor MES`, `Hxgn EAM`, `Infor ION`, and a `Custom Python Edge Gateway` + `Ignition SCADA`/`MQTT` Digital Twin filtering ~2.5M data points/mo) for the 5,000 units/mo Cost Real Case (`23.00/25` score). Also contributed to BPP platforms `ReDrive` (`Motion` ₹21k, `Stride` ₹21k, `Fusion` ₹39k; 3,227 TAM / 1,160 SAM / 380 SOM; `₹2 Cr` SAFE note model) and `Trackverse`.",
        keySpecs: [
          "FB 2026 Cost Event Car E04: 23.00 / 25 Real Case Scenario (75.30 / 100 total Cost score)",
          "~₹3 Cr Year-1 digital core capex/opex model vs ~₹20 Cr/yr scrap-reduction ROI case",
          "ReDrive BPEFS: 3 modular rehab SKUs from FS chassis/steering/brake hardware",
        ],
        attribution: "personally-contributed",
      },
      {
        id: "tf-mod-web",
        name: "Team Fateh Digital Platform (`teamfateh.com`)",
        layer: "Web & Brand Engineering",
        fileOrModule: "building-the-new-team-fateh-experience.md & cars/page.tsx",
        summary:
          "Engineered and documented custom Next.js, React, TailwindCSS, and Framer Motion features including the 16-vehicle Evolution Wall (`TUFF 01` through `TUFF 18`), Endurance Simulator mini-game, and 5-light start reaction test.",
        keySpecs: [
          "Production deployment supporting recruitment & sponsor engagement",
        ],
        attribution: "personally-implemented",
      },
    ],
    dataTables: [
      {
        id: "tf-ev-progression",
        title: "Team Fateh Vehicle Transition & Competition Record (Team Achievements)",
        caption: "Extracted from Team-Fateh-Website-2026/src/app/cars/page.tsx and confirmed resume records.",
        headers: ["Season / Vehicle", "Core Architecture", "Verified Milestone / Outcome"],
        rows: [
          ["2024 · TUFF 16", "KTM 390 IC · 185 kg · 42 BHP · 5-axis uprights", "Final Combustion Evolution; FS Italy Competitor; FB '24 2nd Runner-Up"],
          ["2025 · TUFF 17", "First EV · Emrax 228 · 285.6V Accumulator", "Pi-EV '24 Procurement Winner; FB '25 Top 10 & Design Finalist; SUPRA '25 2nd Runner-Up EV & 1st Engineering Design"],
          ["2026 · TUFF 18", "Refined EV · Emrax 228 / DTI HV550 / Molicel P45B", "SUPRA SAE '26: Overall EV P3, Cost P1, EDR P2, BPP (EV) P2 (TI cleared; stopped at brake test); FB '26 Cost Real Case 23.00 / 25"],
          ["2026-27 · TUFF 19", "Active Season Build", "Mannat Goyal serving as Team Manager (40–50 members, INR 45L budget) · BPP ReDrive"],
        ],
        sourceFile: "Team-Fateh-Website-2026/src/app/cars/page.tsx, Resume & E04_Cost_Feedback.pdf",
      },
      {
        id: "tf-cost-real-case",
        title: "FB 2026 Cost & Manufacturing Real Case: ISA-95 Digital Architecture (Score: 23.00 / 25)",
        caption: "Verified from Cost Real Case PDF & official E04_Cost_Feedback.pdf scorecard (5,000 vehicles/month scenario).",
        headers: ["ISA-95 Layer", "AS-IS (1 Unit/Yr Prototype)", "TO-BE (5,000 Units/Mo Ecosystem)", "Selected Stack"],
        rows: [
          ["L4 · Design & PLM", "SolidWorks Student + WhatsApp/Notion", "Centralized CAD revision control + ECO-driven BOM sync", "Infor PLM Discrete, IDM, SolidWorks, AWS S3"],
          ["L4 · ERP & Analytics", "Manual Excel vendor lists", "BOM-triggered automated procurement & scrap dashboards", "Infor CloudSuite Automotive ERP, Infor Birst"],
          ["L3 · Factory MES / EAM", "Paper harnesses & reactive fixes", "Paperless work instructions + predictive maintenance", "Infor MES, Infor CPQ, Hxgn EAM"],
          ["L2 · Edge & Digital Twin", "Manual PCB Excel checks", "Local pass/fail filtering across ~2.5M pts/mo + defect lockout", "Custom Python Edge Gateway, Ignition SCADA, MQTT"],
          ["Middleware", "Verbal/email handoffs", "Event-driven message bus syncing PLM, ERP, MES & edge", "Infor ION (Intelligent Open Network)"],
        ],
        sourceFile: "FB 2027/FB-Supra Previous Statics/b71da728...Cost_Real_Case.pdf & E04_Cost_Feedback.pdf",
      },
      {
        id: "tf-bpp-redrive",
        title: "Formula Student BPP Platforms: ReDrive (EV 19) & Trackverse (SUPRA '25)",
        caption: "Verified from BPEFS FINAL.pdf & EXIT STRATEGIES.pdf (Formula Student competition business models).",
        headers: ["Platform / Track", "Hardware Lineage / Model", "Key Commercial Parameters (Competition Plan)"],
        rows: [
          ["ReDrive Motion", "FS Chassis + Steering -> Upper Limb Rehab", "₹21,000 unit price + AMC/training recurring revenue"],
          ["ReDrive Stride", "FS Chassis + Brake Pedal -> Lower Limb Rehab", "₹21,000 unit price (modular institutional clinic unit)"],
          ["ReDrive Fusion", "Chassis + Steering + Braking -> Full Body", "₹39,000 unit price + ₹53,000 expansion module"],
          ["EV 19 BPEFS Financials", "Bottom-up market: 3,227 TAM · 1,160 SAM · 380 SOM", "₹2 Cr ask (19.58% equity via SAFE, ₹12 Cr cap, 3-yr break-even)"],
          ["Trackverse (SUPRA '25)", "Testing-as-a-service track deployment", "TUFF testbeds, 3-mo exit notice, RTF buyback & telemetry lockout"],
        ],
        sourceFile: "FB 2027/BPEFS FINAL.pdf & BPP Supra 25/EXIT STRATEGIES.pdf",
      },
    ],
    evidenceMatrix: [
      {
        id: "fs-roles",
        claim: "Mannat Goyal served as Electronics / DAQ Engineer (Oct 2023–Present, STM32/ESP32) and Team Manager (Jan 2026–Present, 40–50 members, INR 45L)",
        evidenceSource: "team_current.json + Resume PDF",
        attribution: "personally-contributed",
        confidence: "verified",
      },
      {
        id: "fs-cost-score",
        claim: "FB 2026 Cost & Manufacturing Real Case scored 23.00 / 25 (75.30 / 100 total Cost score for Car E04)",
        evidenceSource: "E04_Cost_Feedback.pdf (Tina Karolin Riedrich rubric)",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "fs-bpp-docs",
        claim: "BPP commercialization models: ReDrive (Motion/Stride/Fusion BPEFS) and Trackverse (SUPRA '25 exit & deployment architecture)",
        evidenceSource: "BPEFS FINAL.pdf & EXIT STRATEGIES.pdf",
        attribution: "personally-contributed",
        confidence: "verified",
      },
      {
        id: "fs-tuff17",
        claim: "TUFF 17: First EV (Emrax 228, 285.6V); SUPRA SAE 2025 2nd Runner-Up EV & 1st Engineering Design; FB 2025 Top 10 & Design Finalist; Pi-EV 2024 Procurement Winner",
        evidenceSource: "cars/page.tsx + Resume PDF",
        attribution: "team-achievement",
        confidence: "verified",
      },
      {
        id: "fs-tuff18",
        claim: "TUFF 18: SUPRA SAE 2026 Overall EV P3, Cost P1, Engineering Design Report P2, BPP (EV) P2; Accumulator & Mech TI cleared at FB '26 & SUPRA '26 (halted at SUPRA '26 brake test before dynamics)",
        evidenceSource: "cars/page.tsx + Team Competition Record",
        attribution: "team-achievement",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "tf-chg-ti",
        challenge: "Transitioning a 16-year IC Formula Student program through high-voltage EV scrutineering",
        rootCause: "EV competitions require strict Accumulator TI & Mechanical TI compliance alongside cross-team Electronics/Powertrain coordination.",
        resolutionOrLesson: "Iterative platform stabilization from TUFF 17 to TUFF 18 enabled Team Fateh to clear both Accumulator TI and Mechanical TI at Formula Bharat 2026 & SUPRA SAE 2026.",
      },
    ],
    limitations: [
      "Private Team Fateh DAQ organization code/schematics remain confidential.",
      "SUPRA SAE 2026 EV P3 & static podiums reflect overall/static standings after passing Accumulator & Mechanical TI; the car did not clear the brake test to run dynamic events.",
      "Initial Custom BMS R&D is halted right now prior to hardware build; Cost Real Case and BPP are static competition cases rather than deployed factory software.",
    ],
    lessonsLearned: [
      "Managing a 40–50 member race team mirrors forward-deployed engineering: technical decisions fail unless procurement timelines, rules scrutiny, and cross-subteam ownership stay aligned.",
      "Platform continuity across seasons—and pausing unvalidated custom R&D when needed—beats chasing risky rewrites during competition crunch.",
    ],
    supportingArtifacts: [
      {
        label: "Team Fateh Roster & Vehicle Archive",
        pathOrUrl: "Team-Fateh-Website-2026/src/data/team_current.json & src/app/cars/page.tsx",
        kind: "code",
        note: "Season 2025-26 & 2026-27 rosters plus 16-car evolution specs (TUFF 01–18)",
      },
      {
        label: "Authored Engineering Blog Post",
        pathOrUrl: "Team-Fateh-Website-2026/src/content/blog/building-the-new-team-fateh-experience.md",
        kind: "paper",
        note: "Published Feb 22, 2026 · Authored by Mannat Goyal",
      },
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
        alt: "STM32-F446ZE Nucleo peripheral wiring schematic showing CAN transceiver, Nextion HMI, XBee wireless module, SDIO SD-card, IMU, wheel speed sensor, and linear pots",
        caption: "ARCH 02 // STM32F446ZE Central DAQ Wiring — Peripheral bus mapping across CAN 2.0B, UART (Nextion/XBee), SDIO logging, ADC channels, and LV buck regulation.",
        kind: "architecture-diagram",
        sourceRepo: "SUPRA SAEINDIA '26 — DAQ Engineering Design Report (p.9)",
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
      remainingLimitations: [
        "Single equity ETF (`SPY`) moving-average strategy cannot support live capital deployment; negative OOS Sharpe proves strategy overfitting.",
        "Continuous PSO velocity decay rounds to identical integer coordinates, causing stagnation termination on seeds 43, 44, and 46.",
      ],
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
        fileOrModule: "ingest.py (`download_ticker_data`, `load_and_split_data`)",
        summary:
          "Fetches daily `SPY` OHLCV + corporate actions via `yfinance`, enforces chronological train/validation/test cutoffs with indicator warm-up buffers, and serializes reproducibility manifests.",
        keySpecs: ["SPY 2015–2022 daily bars", "Raw OHLC + Adj Close split with JSON provenance"],
        attribution: "personally-implemented",
      },
      {
        id: "eq-mod-opt",
        name: "Grid Search, Genetic Algorithm & PSO Benchmarker",
        layer: "src/evoquant/optimization/ & backtesting/",
        fileOrModule: "grid_search.py, genetic_algorithm.py, particle_swarm.py, engine.py",
        summary:
          "Searches `8,498` MA-crossover parameter pairs using exhaustive grid evaluation (`230.51s`), tournament/crossover GA (`4.53s`), and velocity-bounded PSO (`17.26s`, pop/swarm `50`).",
        keySpecs: ["Seed 42–46 multi-run evaluation", "Secondary basin (7, 164) outperforming global train peak (21, 51) in OOS"],
        attribution: "personally-implemented",
      },
    ],
    dataTables: [
      {
        id: "evoquant-opt-table",
        title: "8,498-Config SPY Optimization Comparison (1,000-Eval Budget for GA/PSO)",
        caption: "From EvoQuant/reports/optimization_comparison_report.md (pop/swarm size 50, seeds 42–46).",
        headers: ["Method", "Unique Evals", "Cache-Hit Rate", "Train Sharpe", "Val Sharpe (OOS)", "Runtime"],
        rows: [
          ["Exhaustive Grid Search", "8,498", "0.00%", "1.0585", "-0.2862", "230.51 s"],
          ["Vanilla GA (Mean, 5 seeds)", "228.2", "99.09%", "1.0037", "-0.2152", "4.53 s"],
          ["Particle Swarm (Mean, 5 seeds)", "888.2", "84.72%", "1.0220", "-0.2520", "17.26 s"],
        ],
        sourceFile: "EvoQuant/reports/optimization_comparison_report.md",
      },
    ],
    evidenceMatrix: [
      {
        id: "eq-comp",
        claim: "Grid Search hit 1.0585 Train / -0.2862 Val Sharpe vs GA (1.0037 / -0.2152) and PSO (1.0220 / -0.2520)",
        metricValue: "-0.2862 to -0.2152 OOS",
        datasetOrScope: "SPY 2015–2022, 8,498 configs, 5 seeds",
        evidenceSource: "EvoQuant/reports/optimization_comparison_report.md",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "eq-chg-stagnation",
        challenge: "PSO terminated prematurely on 3 of 5 seeds (`43`, `44`, `46`)",
        rootCause: "As continuous PSO inertia velocities decayed, particle position updates rounded onto previously cached integer MA pairs for 50 consecutive generations.",
        resolutionOrLesson: "Added explicit termination-reason logging (`stagnation` vs `budget_reached`) and preserved negative-control metrics rather than retuning seeds after seeing validation scores.",
      },
    ],
    limitations: [
      "Negative validation Sharpe confirms single-asset Moving Average strategy overfitting; strictly a methodological negative-control study.",
      "Continuous PSO suffered coordinate-rounding stagnation on 3 of 5 seeds.",
    ],
    lessonsLearned: [
      "Faster optimizers (4.53s GA vs 230.51s Grid) do not fix weak alpha signals—in-sample Sharpe maximization reliably selects brittle optima unless out-of-sample validation constrains complexity.",
    ],
    supportingArtifacts: [
      {
        label: "Optimization Comparison Report",
        pathOrUrl: "EvoQuant/reports/optimization_comparison_report.md",
        kind: "report",
        note: "Full seed-by-seed table across Grid, GA, and PSO (seeds 42–46)",
      },
      {
        label: "Data Ingestion & Backtest Engine",
        pathOrUrl: "EvoQuant/src/evoquant/data/ingest.py",
        kind: "code",
        note: "yfinance SPY pipeline + JSON reproducibility metadata + 6 pytest suites",
      },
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
      remainingLimitations: [
        "1D exit-gap wake approximation (no 3D CFD), simplified tyre thermal slip (no full Pacejka curve), and historical batch FastF1 input—no live telemetry stream.",
      ],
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
        fileOrModule: "src/telemetry.py, tire_degradation.py, fuel_model.py, traffic.py, pit_stop.py",
        summary:
          "Normalizes historical FastF1 sector/DRS/gap streams into quadratic fuel timing penalties, compound thermal heating/wear-cliff drops, and sigmoidal dirty-air overtaking penalties.",
        keySpecs: ["Offline synthetic fallback generator for reproducible testing", "5 pytest suites under .github/workflows/ci.yml"],
        attribution: "personally-implemented",
      },
      {
        id: "ts-mod-solvers",
        name: "Monte Carlo, Game Theory, SLSQP & Q-Learning Strategy Engine",
        layer: "Decision & Confidence Layer",
        fileOrModule: "src/monte_carlo.py, trust_analysis.py, game_theory.py, differential_games.py, reinforcement_learning.py",
        summary:
          "Evaluates joint probability rollouts (`10,000` trials in `7.180 s`), Bayesian safety-car posteriors, mixed Nash/Stackelberg undercut responses, continuous `SLSQP` throttle pacing, and Q-learning pit policies.",
        keySpecs: ["~85 MB average RAM for 10k rollouts", "Streamlit cockpit in f1_ai_strategist.py"],
        attribution: "personally-implemented",
      },
    ],
    dataTables: [
      {
        id: "ts-gp-validation",
        title: "Historical Grand Prix Pit-Window Benchmark",
        caption: "From trust-strategy-motorsports/README.md §7 (batch historical telemetry).",
        headers: ["Grand Prix Event", "Driver Stint", "Actual Pit Lap", "AI Recommended Lap", "Offset"],
        rows: [
          ["Monza 2023", "HAM (Medium stint)", "Lap 19", "Lap 18", "-1 Lap"],
          ["Silverstone 2024", "VER (Medium stint)", "Lap 27", "Lap 26", "-1 Lap"],
          ["Bahrain 2024", "VER (Soft stint)", "Lap 17", "Lap 16", "-1 Lap"],
        ],
        sourceFile: "trust-strategy-motorsports/README.md §7",
      },
    ],
    evidenceMatrix: [
      {
        id: "ts-bench",
        claim: "10,000 Monte Carlo race trials execute in 7.180s; pit-lap audit within 1 lap on 3 historical GP sessions",
        metricValue: "7.180s / -1 Lap",
        datasetOrScope: "Historical batch FastF1 sessions",
        evidenceSource: "trust-strategy-motorsports/README.md",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    limitations: [
      "Explicitly non-CFD (`1D` wake), simplified tyre dynamics (`no Pacejka slip`), and batch-only (`no live F1 telemetry stream`).",
    ],
    lessonsLearned: [
      "Expressing pit-call robustness as confidence distributions over safety-car timing and undercut risk is far more informative to human strategists than a single deterministic lap recommendation.",
    ],
    supportingArtifacts: [
      {
        label: "API Reference & Equation Matrix",
        pathOrUrl: "trust-strategy-motorsports/README.md & docs/API.md",
        kind: "report",
        note: "10 mathematical equations mapped directly to Python classes and methods",
      },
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
      remainingLimitations: [
        "Evaluated on a 600-image CASIA 2.0 subset rather than cross-dataset benchmarks (Columbia, NIST); robust `Q=20..50` training lowers clean accuracy by `10.84` points (`78.33%` vs `89.17%`).",
        "Grad-CAM produces coarse weak-localization heatmaps rather than pixel-accurate segmentation masks.",
      ],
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
        fileOrModule: "src/dataset.py, src/train.py, scripts/create_subset.py",
        summary:
          "Extracts balanced 600-image subset (`300` authentic / `300` tampered), builds leak-proof source-ID connected components, applies on-the-fly in-memory JPEG (`Q=20..50`) compression, and feeds `[RGB, SRM]` 6-channel tensors through modified `ResNet18`.",
        keySpecs: ["3 frozen SRM filters (H, V, Laplacian)", "6 JPEG evaluation tiers (Clean -> Q=10)"],
        attribution: "personally-implemented",
      },
      {
        id: "if-mod-gradcam",
        name: "Grad-CAM Weak Localization (`src/gradcam.py`)",
        layer: "Explainability",
        fileOrModule: "src/gradcam.py",
        summary:
          "Generates class-discriminative Grad-CAM overlay heatmaps highlighting manipulated regions behind binary authenticity predictions.",
        keySpecs: ["Image-level binary tamper localization overlay"],
        attribution: "personally-implemented",
      },
    ],
    dataTables: [
      {
        id: "if-jpeg-table",
        title: "CASIA 2.0 600-Image Subset Benchmark Across 6 JPEG Quality Levels",
        caption: "Baseline wins clean/light compression; dynamic JPEG augmentation (`Q=20..50`) takes lead only under severe JPEG 10 degradation.",
        headers: ["Quality Level", "Baseline Acc / AUC", "Compression-Robust Acc / AUC", "AUC Delta"],
        rows: [
          ["Clean (Uncompressed)", "89.17% / 0.8943", "78.33% / 0.8719", "-0.0224"],
          ["JPEG 90", "89.17% / 0.8875", "79.17% / 0.8685", "-0.0190"],
          ["JPEG 70", "88.33% / 0.9022", "83.33% / 0.8753", "-0.0269"],
          ["JPEG 50", "88.33% / 0.9102", "80.83% / 0.8822", "-0.0280"],
          ["JPEG 30", "85.83% / 0.8984", "84.17% / 0.8795", "-0.0189"],
          ["JPEG 10 (Heavy)", "80.83% / 0.8636", "80.83% / 0.8837", "+0.0201"],
        ],
        sourceFile: "image-forensics/README.md",
      },
    ],
    evidenceMatrix: [
      {
        id: "if-auc",
        claim: "Clean RGB-N ResNet18 reaches 89.17% Acc / 0.8943 AUC (0.9102 at JPEG 50); dynamic JPEG model beats baseline at JPEG 10 (0.8837 vs 0.8636 AUC)",
        metricValue: "89.17% / 0.8837 AUC",
        datasetOrScope: "600-image CASIA 2.0 subset (0% source overlap)",
        evidenceSource: "image-forensics/README.md",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    challengesAndDebugging: [
      {
        id: "if-chg-tradeoff",
        challenge: "Dynamic JPEG (`Q=20..50`) training improved `JPEG 10` AUC (`+0.0201`) but lowered uncompressed accuracy (`78.33%` vs `89.17%`)",
        rootCause: "Heavy training-time quantization teaches the network to ignore subtle uncompressed high-frequency residuals that the clean baseline exploits.",
        resolutionOrLesson: "Reported the full 6-tier table rather than cherry-picking `JPEG 10`, showing an ensemble or compression-estimator router is needed for production use.",
      },
    ],
    limitations: [
      "Evaluated on a 600-image CASIA 2.0 subset rather than full cross-dataset benchmarks; compression resilience trades off `-10.84%` accuracy on clean uncompressed images (`78.33%` vs `89.17%`).",
      "Grad-CAM provides image-level weak localization only, not pixel-level ground-truth forgery segmentation.",
    ],
    lessonsLearned: [
      "On forensic benchmarks like CASIA 2.0, regex + connected-components source grouping is as critical as model architecture—without it, models memorize background textures across train/val splits.",
    ],
    supportingArtifacts: [
      {
        label: "RGB-N Network, SRM Layer & Group Split Script",
        pathOrUrl: "image-forensics/src/train.py & src/dataset.py",
        kind: "code",
        note: "6-channel ResNet18 + SRM high-pass filters + dynamic JPEG compression loader",
      },
      {
        label: "Benchmarking & Grad-CAM Suite",
        pathOrUrl: "image-forensics/README.md & src/gradcam.py",
        kind: "report",
        note: "Full Clean -> JPEG 10 benchmark tables and heatmap inference CLI",
      },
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
      remainingLimitations: [
        "Mitigation actions execute inside a simulated Gymnasium `host_health` environment rather than live switches/firewalls; raw CICIDS2017 CSVs are gitignored, so the live fallback demo runs on `dummy.csv` synthetic distributions.",
      ],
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
    evidenceMatrix: [
      {
        id: "cad-scope",
        claim: "Saved XGBoost/RF weights cover 12 CICIDS2017 classes across 78 flow features (`Bwd Packet Length Min` 0.1623, `Bwd Packet Length Std` 0.1251, `act_data_pkt_fwd` 0.1042)",
        metricValue: "78 cols · 12 classes",
        datasetOrScope: "Inspected models/xgb_model.pkl & label_encoder_target.pkl",
        evidenceSource: "cyberattack_detect/models/*.pkl",
        attribution: "personally-implemented",
        confidence: "verified",
      },
      {
        id: "cad-dqn-tests",
        claim: "PyTorch DQN (79 -> 64 -> 64 -> 4) & split-before-scale pipeline pass 3/3 automated unittest checks and complete 100-step dummy.csv MDP simulation",
        metricValue: "3/3 tests OK",
        datasetOrScope: "tests/test_pipeline.py + models/dqn_model.pth",
        evidenceSource: "cyberattack_detect/tests/test_pipeline.py & src/response.py",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    limitations: [
      "Mitigation actions run against a simulated Gymnasium `host_health` environment rather than live switches/firewalls.",
      "Raw CICIDS2017 CSVs are excluded from git; repository offline fallback (`dummy.csv`) generates uniform synthetic values rather than authentic packet manifolds (classifier outputs 100% BENIGN on uniform dummy rows, while trained weights hold real 12-class splits).",
    ],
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
    evidenceMatrix: [
      {
        id: "tfw-build",
        claim: "Production Next.js portal documenting 16 Team Fateh vehicles (2008–2026) and interactive simulators",
        evidenceSource: "Team-Fateh-Website-2026/src/content/blog/building-the-new-team-fateh-experience.md",
        attribution: "personally-contributed",
        confidence: "verified",
      },
    ],
    limitations: [
      "Interactive simulator tools (`EnduranceSimulator`, 5-light start test) run client-side for web visitors rather than live trackside streams.",
    ],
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
    evidenceMatrix: [
      {
        id: "sb-iso",
        claim: "WebGL + Cannon.js 3D car playground split cleanly (`SandboxPage` lazy chunk) with full renderer/listener cleanup on exit",
        evidenceSource: "portfolio_mannat/client/src/pages/SandboxPage.tsx",
        attribution: "personally-implemented",
        confidence: "verified",
      },
    ],
    limitations: ["Just a fun 3D browser driving toy (not vehicle telemetry), adapted from open-source Three.js world physics."],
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
    title: "Auditing Pre-Split SMOTE & Monograph Target Leakage in Clinical ML",
    date: "2026-11-08",
    kind: "research-note",
    summary:
      "Why naive SMOTE before train/test splitting inflated CKD XGBoost ROC-AUC from 0.7828 to 0.9902, why clean 5-fold CV (0.8227 ± 0.0411) matters, and how drug monograph wording caused 100% Cohort 2 leakage.",
    sourceLabel: "AIbiomed METHODOLOGY.md",
    relatedSlug: "aibiomed-ckd",
    tags: ["Data Leakage", "BioBERT", "Clinical ML", "Methodology"],
  },
  {
    id: "voltquant-dataset-governance",
    title: "Why Pooled Splits Fail Battery ML: NASA 23-Cell vs. CALCE LOCO & MIT LFP",
    date: "2026-11-24",
    kind: "research-note",
    summary:
      "Tracing why 23-cell NASA tests (`96.30%` VQC vs `81.20%` LSTM) still hide mixed-temperature protocol effects under LOCO, why CALCE CS2 & 124 MIT-Stanford LFP cells were added, and where Ridge beats quantum circuits.",
    sourceLabel: "VoltQuant IEEE Manuscript & Audit Reports",
    relatedSlug: "voltquant",
    tags: ["Battery Prognostics", "LOCO Validation", "Quantum ML"],
  },
  {
    id: "evoquant-overfitting-note",
    title: "Negative-Control Study: Why GA and PSO Still Overfit SPY Moving Averages",
    date: "2026-08-16",
    kind: "research-note",
    summary:
      "Even with 99.09% cache reuse and 50x speedup over Grid Search (`4.53s` vs `230.51s`), GA (`-0.2152`) and PSO (`-0.2520`) yielded negative out-of-sample Validation Sharpe—showing optimizer speed cannot replace edge.",
    sourceLabel: "EvoQuant Optimization Comparison Report",
    relatedSlug: "evoquant",
    tags: ["Quantitative Research", "Overfitting", "GA / PSO"],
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
      "Refined Emrax 228 EV clearing Accumulator & Mechanical TI at Formula Bharat 2026 and SUPRA SAE 2026 (halted at SUPRA '26 brake test before dynamics).",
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
