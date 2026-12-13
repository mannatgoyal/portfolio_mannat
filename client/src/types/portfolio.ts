export type ProjectCategory =
  | "automotive-fateh"
  | "ai-ml-research"
  | "web-digital";

export type CaseStudyTemplate =
  | "embedded-hardware"
  | "ai-ml-research"
  | "product-leadership";

export type AttributionType =
  | "personally-implemented"
  | "personally-contributed"
  | "team-achievement"
  | "proposed-conceptual"
  | "future-work";

export type EvidenceConfidence = "verified" | "conflict-flagged" | "pending-docs";

export interface EvidenceRecord {
  id: string;
  claim: string;
  metricValue?: string;
  datasetOrScope?: string;
  evidenceSource: string;
  attribution: AttributionType;
  confidence: EvidenceConfidence;
  note?: string;
}

export interface ExperimentRunRow {
  trackId: string;
  architecture: string;
  qubits?: string;
  dataset: string;
  splitProtocol: string;
  reportedMetrics: { label: string; value: string }[];
  sourceFile: string;
  attribution: AttributionType;
  discrepancyFlag?: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  label: string;
  protocolOrTech: string;
  detail: string;
  status: "verified" | "gated";
  relatedSlug?: string;
}

export interface EngineeringDecision {
  id: string;
  topic: string;
  chosen: string;
  alternativeRejected: string;
  rationale: string;
  attribution: AttributionType;
}

export interface ImplementationModule {
  id: string;
  name: string;
  layer: string;
  fileOrModule: string;
  summary: string;
  keySpecs: string[];
  attribution: AttributionType;
}

export interface DataTableBlock {
  id: string;
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
  sourceFile: string;
}

export interface ChallengeLesson {
  id: string;
  challenge: string;
  rootCause: string;
  resolutionOrLesson: string;
}

export interface CollaboratorRecord {
  name: string;
  affiliation: string;
  role: string;
}

export interface SupportingArtifact {
  label: string;
  pathOrUrl: string;
  kind: "repo" | "paper" | "report" | "rtl" | "code";
  note: string;
  href?: string;
}

export interface VisualAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  kind: "photo" | "architecture-diagram" | "benchmark-chart" | "hardware-ui";
  sourceRepo: string;
}

export interface ProjectAtAGlance {
  problem: string;
  myRole: string;
  collaborators: string;
  personalContributions: string[];
  validatedOutcomes: string[];
  remainingLimitations: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  template: CaseStudyTemplate;
  tier: "flagship" | "supporting" | "lab-archive";
  evidenceStatus: "verified" | "partial-gated" | "gated";
  timeframe: string;
  summary: string;
  roleSummary: string;
  projectAtAGlance?: ProjectAtAGlance;
  collaborators?: string[];
  collaboratorDetails?: CollaboratorRecord[];
  headlineStat?: {
    label: string;
    value: string;
    scope: string;
    attribution: AttributionType;
  };
  problemStatement?: {
    context: string;
    whyItMatters: string[];
    threatOrScopeNote?: string;
  };
  attributionBreakdown: Partial<Record<AttributionType, string[]>>;
  architectureNodes?: ArchitectureNode[];
  engineeringDecisions?: EngineeringDecision[];
  interactiveDiagramId?:
    | "voltquant-hld"
    | "autonomous-ml-mcp"
    | "aibiomed-fusion"
    | "team-fateh-org";
  implementationModules?: ImplementationModule[];
  codeOrProtocolSnippet?: {
    title: string;
    language: string;
    sourceFile: string;
    code: string;
  };
  dataTables?: DataTableBlock[];
  evidenceMatrix: EvidenceRecord[];
  experimentComparisonTable?: ExperimentRunRow[];
  experimentNonComparabilityNote?: string;
  challengesAndDebugging?: ChallengeLesson[];
  limitations: string[];
  lessonsLearned?: string[];
  futureDevelopment?: string[];
  supportingArtifacts?: SupportingArtifact[];
  assets: VisualAsset[];
  links: {
    label: string;
    href: string;
    kind: "repo" | "paper" | "live" | "internal";
  }[];
  relatedSlugs: string[];
  tags: string[];
}

export interface WritingEntry {
  id: string;
  title: string;
  date: string;
  kind: "engineering-essay" | "research-note" | "publication";
  summary: string;
  sourceLabel: string;
  href?: string;
  relatedSlug?: string;
  tags: string[];
}

export interface VehicleRecord {
  id: string;
  season: string;
  status: string;
  summary: string;
  specs: { label: string; value: string; status: "verified" | "planned" }[];
  image?: string;
  teamAchievements: string[];
}
