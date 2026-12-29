export type PrismFacetId =
  | 'geometry'
  | 'system_arch'
  | 'energetic_cost'
  | 'human_access';

export type RecombineMode =
  | 'unified-architecture'
  | 'tradeoff-matrix'
  | 'executable-spec';

export type InterferenceKind = '+' | '-' | '~';

export type ResearchDomainPillar =
  | 'multiple-realities'
  | 'entanglement'
  | 'physics-of-imagination'
  | 'triad-synthesis';

export type ResearchEngineMode =
  | 'deep-research-preview-04-2026'
  | 'deep-research-max-preview-04-2026'
  | 'prism-rapid-carbon';

export interface PrismInvariant {
  id: string; // e.g., "I1", "I2"
  statement: string;
  formalExpression: string;
}

export interface PrismFacetAnalysis {
  facetId: PrismFacetId;
  title: string;
  spectralBand: string;
  structuralRepresentation: string;
  invariantsOrBounds: string[];
  boundaryConditions: string;
  detailedAnalysis: string;
}

export interface PrismInterference {
  id: string;
  kind: InterferenceKind;
  facetA: PrismFacetId;
  facetB: PrismFacetId;
  summary: string;
  rootMechanism: string;
  resolutionStrategy: string;
}

export interface ResearchStepItem {
  index: number;
  type:
    | 'thought'
    | 'google_search_call'
    | 'google_search_result'
    | 'url_context_call'
    | 'url_context_result'
    | 'code_execution_call'
    | 'code_execution_result'
    | 'model_output'
    | 'other';
  label: string;
  detail: string;
  imageBase64?: string;
  imageMimeType?: string;
}

export interface FollowUpTurn {
  id: string;
  question: string;
  answer: string;
  interactionId?: string;
  createdAt: string;
}

export interface PrismStructuredPayload {
  incidentSubject: string;
  hardConstraints: string[];
  invariants: PrismInvariant[];
  facets: Record<PrismFacetId, PrismFacetAnalysis>;
  interferences: PrismInterference[];
  convergedMarkdown: string;
}

export type InvestigationStatus =
  | 'planning'
  | 'awaiting_plan_approval'
  | 'researching'
  | 'completed'
  | 'failed';

export interface ResearchInvestigation {
  id: string;
  title: string;
  incidentInput: string;
  hardConstraints: string[];
  domainPillar: ResearchDomainPillar;
  recombineMode: RecombineMode;
  engineMode: ResearchEngineMode;
  collaborativePlanning: boolean;
  enableVisualization: boolean;
  status: InvestigationStatus;
  interactionId?: string;
  planMarkdown?: string;
  reportMarkdown: string;
  structuredPrism?: PrismStructuredPayload;
  steps: ResearchStepItem[];
  generatedImages: Array<{data: string; mimeType: string; caption?: string}>;
  followUps: FollowUpTurn[];
  errorMessage?: string;
  isReferenceStudy?: boolean;
  createdAt: string;
  updatedAt: string;
}

export const CANONICAL_FACETS: Array<{
  id: PrismFacetId;
  name: string;
  bandLabel: string;
  wavelengthNm: string;
  scope: string;
}> = [
  {
    id: 'geometry',
    name: 'Geometry and Invariants',
    bandLabel: 'Violet Band',
    wavelengthNm: '405 nm',
    scope:
      'Spatial topology, Hilbert/phase-space manifolds, tensor shapes, symmetries, and hard conservation invariants (I1..In).',
  },
  {
    id: 'system_arch',
    name: 'System and Formal Architecture',
    bandLabel: 'Blue Band',
    wavelengthNm: '470 nm',
    scope:
      'Subsystem boundaries, observer-environment decomposition, Markov blankets, state flow, and operator contracts.',
  },
  {
    id: 'energetic_cost',
    name: 'Energetic and Operational Cost',
    bandLabel: 'Green Band',
    wavelengthNm: '532 nm',
    scope:
      'Thermodynamic Landauer bounds, Variational Free Energy budgets, decoherence timescales, and computational complexity.',
  },
  {
    id: 'human_access',
    name: 'Human and Open Access',
    bandLabel: 'Amber Band',
    wavelengthNm: '590 nm',
    scope:
      'Phenomenological ergonomics, epistemic inspectability, counterfactual agency, and portable open-format reproducibility.',
  },
];

export const RECOMBINE_MODES: Array<{
  id: RecombineMode;
  label: string;
  summary: string;
}> = [
  {
    id: 'unified-architecture',
    label: 'Unified Architecture',
    summary:
      'Synthesizes system overview, preserved invariants, layered topology, resolved interferences, and end-to-end execution flow.',
  },
  {
    id: 'tradeoff-matrix',
    label: 'Tradeoff Matrix',
    summary:
      'Compares candidate physical/mathematical theories across all 4 facets with Pareto dominance analysis and guardrails.',
  },
  {
    id: 'executable-spec',
    label: 'Executable Spec',
    summary:
      'Emits formal mathematical/TypeScript contracts, deterministic state pipeline, invariant assertions, and verification criteria.',
  },
];
