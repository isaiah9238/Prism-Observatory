import {GoogleGenAI} from '@google/genai';
import {
  PrismStructuredPayload,
  RecombineMode,
  ResearchStepItem,
} from './prism-types';

let cachedClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please verify your API key in Settings > Secrets.'
    );
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {'User-Agent': 'aistudio-build'},
      },
    });
  }
  return cachedClient;
}

// Server-side session ownership registry for previous_interaction_id isolation
const globalForSessions = globalThis as unknown as {
  __prismSessionInteractions?: Map<string, Set<string>>;
};

const sessionInteractions =
  globalForSessions.__prismSessionInteractions ??
  (globalForSessions.__prismSessionInteractions = new Map<string, Set<string>>());

export function registerInteractionOwner(
  sessionToken: string,
  interactionId: string
): void {
  if (!sessionToken || !interactionId) return;
  let owned = sessionInteractions.get(sessionToken);
  if (!owned) {
    owned = new Set<string>();
    sessionInteractions.set(sessionToken, owned);
  }
  owned.add(interactionId);
}

export function verifyInteractionOwner(
  sessionToken: string,
  interactionId: string
): boolean {
  if (!sessionToken || !interactionId) return false;
  const owned = sessionInteractions.get(sessionToken);
  return Boolean(owned && owned.has(interactionId));
}

export function formatApiError(err: unknown): {message: string; status: number} {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      message:
        'Gemini API permission or key error. Please check your billing-enabled API key in the Settings > Secrets panel.',
      status: 403,
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      message:
        'Quota or rate limit reached (429). Deep Research and Gemini 4 models require a paid-tier API key in Settings > Secrets.',
      status: 429,
    };
  }
  return {
    message: raw || 'Unexpected Gemini API error.',
    status: 500,
  };
}

export function getConvergenceSchemaInstructions(mode: RecombineMode): string {
  switch (mode) {
    case 'unified-architecture':
      return `Emit the converged deliverable strictly in **unified-architecture** mode with these exact 4 top-level Markdown sections:
## 1. System Overview & Core Invariants
Single-paragraph synthesis + numbered list of preserved mathematical/physical invariants (I1..In) with LaTeX equations ($...$ inline, $$...$$ block).
## 2. Layered Component Topology
ASCII structural diagram inside a fenced code block plus module-by-module / physical-layer responsibilities.
## 3. Resolved Interference Decisions
How each Step 3 destructive tension (-) and coupled dependency (~) is structurally absorbed without violating physics or thermodynamic bounds.
## 4. End-to-End Execution Flow
Ordered step-by-step lifecycle from physical substrate / boundary conditions to emergent state or epistemic output.`;

    case 'tradeoff-matrix':
      return `Emit the converged deliverable strictly in **tradeoff-matrix** mode with these exact 4 top-level Markdown sections:
## 1. Evaluation Axes
Summary of the 4 canonical Prism facets and weighting criteria.
## 2. Multi-Facet Comparison Table
GitHub-Flavored Markdown table with exact columns: \`Option | Geometry & Invariants | System Architecture | Energetic Cost | Human & Open Access | Net Interference Risk\`.
## 3. Pareto Frontier & Dominance Analysis
Which candidate theories or formalisms are strictly dominated (and why, with physical bounds) and which lie on the Pareto frontier.
## 4. Recommended Selection & Guardrails
Chosen synthesis path plus concrete formal mitigations for its weakest facet.`;

    case 'executable-spec':
      return `Emit the converged deliverable strictly in **executable-spec** mode with these exact 4 top-level Markdown sections:
## 1. Interface & Data Contracts
Exact TypeScript interfaces, mathematical tensor/manifold signatures, and state definitions.
## 2. Deterministic Execution Pipeline
Ordered preconditions, mathematical state transitions (with LaTeX equations), and postconditions.
## 3. Invariant Assertions & Error Handling
Explicit conservation checks, decoherence/free-energy bound assertions, fallback triggers, and failure codes.
## 4. Verification Checklist
Concrete acceptance criteria mapped 1-to-1 to the 4 canonical Prism facets (Geometry, System Architecture, Energetic Cost, Human Access).`;
  }
}

export function buildDeepResearchPrompt(params: {
  incidentInput: string;
  hardConstraints: string[];
  recombineMode: RecombineMode;
  domainPillar: string;
}): string {
  const constraintsBlock =
    params.hardConstraints.length > 0
      ? params.hardConstraints.map((c, idx) => `${idx + 1}. ${c}`).join('\n')
      : '1. Preserve mathematical rigor, dimensional consistency, and empirical falsifiability.';

  return `You are conducting deep theoretical physics, applied mathematics, and computational neuroscience research inside the **Prism Deep Research Observatory** (Domain Pillar: ${params.domainPillar}).

### Incident Research Subject (\`incidentInput\`)
${params.incidentInput}

### Hard Constraints (No Dropped Couplings)
${constraintsBlock}

### Mandatory Prism Operational Protocol
Follow the 4-step Prism methodology rigorously:
1. **Orthogonal Refraction Across 4 Spectral Lenses**: Before converging, investigate the literature, formal equations, and empirical bounds independently across:
   - **Geometry & Invariants (\`geometry\`)**: Hilbert spaces, Riemannian/Fisher-Rao manifolds, tensor networks (MERA / Ryu-Takayanagi), symmetries, and conserved invariants ($I_1 \\dots I_n$).
   - **System & Formal Architecture (\`system_arch\`)**: Observer-environment splits, Quantum Darwinism pointer states, statistical Markov blankets, and operator interfaces.
   - **Energetic & Operational Cost (\`energetic_cost\`)**: Thermal decoherence timescales (e.g., Tegmark 310 K bounds), Landauer erasure limits ($k_B T \\ln 2$), Variational Free Energy budgets, and computational complexity.
   - **Human & Epistemic Access (\`human_access\`)**: Experimental testability, phenomenological inspectability, counterfactual agency, and open reproducibility.
2. **Cross-Facet Interference Check**: Explicitly identify Constructive Reinforcements (\`+\`), Destructive Tensions (\`-\` with Conflicting Facets, Root Mechanism, and Resolution Strategy), and Coupled Dependencies (\`~\`). Never claim unexecuted benchmarks or conflate quantum-like cognitive math with unverified room-temperature biological qubits.
3. **Deterministic Convergence Mode (\`${params.recombineMode}\`)**:
Include dedicated preliminary sections for **Refracted Facet Findings** and **Cross-Facet Interference Matrix**, followed by the converged deliverable formatted strictly according to:

${getConvergenceSchemaInstructions(params.recombineMode)}

Use clear LaTeX math notation ($...$ and $$...$$) for equations and cite primary scientific literature.`;
}

export const PRISM_STRUCTURED_JSON_SCHEMA = {
  type: 'object',
  properties: {
    incidentSubject: {
      type: 'string',
      description: 'Concise formal restatement of the core incident subject.',
    },
    hardConstraints: {
      type: 'array',
      items: {type: 'string'},
      description: 'Preserved hard constraints mapped into the analysis.',
    },
    invariants: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: {type: 'string', description: 'Identifier such as I1, I2, I3.'},
          statement: {type: 'string', description: 'Physical or mathematical invariant statement.'},
          formalExpression: {
            type: 'string',
            description: 'Raw LaTeX equation expression without surrounding dollar signs.',
          },
        },
        required: ['id', 'statement', 'formalExpression'],
      },
    },
    facets: {
      type: 'object',
      properties: {
        geometry: {
          type: 'object',
          properties: {
            structuralRepresentation: {type: 'string'},
            invariantsOrBounds: {type: 'array', items: {type: 'string'}},
            boundaryConditions: {type: 'string'},
            detailedAnalysis: {type: 'string'},
          },
          required: [
            'structuralRepresentation',
            'invariantsOrBounds',
            'boundaryConditions',
            'detailedAnalysis',
          ],
        },
        system_arch: {
          type: 'object',
          properties: {
            structuralRepresentation: {type: 'string'},
            invariantsOrBounds: {type: 'array', items: {type: 'string'}},
            boundaryConditions: {type: 'string'},
            detailedAnalysis: {type: 'string'},
          },
          required: [
            'structuralRepresentation',
            'invariantsOrBounds',
            'boundaryConditions',
            'detailedAnalysis',
          ],
        },
        energetic_cost: {
          type: 'object',
          properties: {
            structuralRepresentation: {type: 'string'},
            invariantsOrBounds: {type: 'array', items: {type: 'string'}},
            boundaryConditions: {type: 'string'},
            detailedAnalysis: {type: 'string'},
          },
          required: [
            'structuralRepresentation',
            'invariantsOrBounds',
            'boundaryConditions',
            'detailedAnalysis',
          ],
        },
        human_access: {
          type: 'object',
          properties: {
            structuralRepresentation: {type: 'string'},
            invariantsOrBounds: {type: 'array', items: {type: 'string'}},
            boundaryConditions: {type: 'string'},
            detailedAnalysis: {type: 'string'},
          },
          required: [
            'structuralRepresentation',
            'invariantsOrBounds',
            'boundaryConditions',
            'detailedAnalysis',
          ],
        },
      },
      required: ['geometry', 'system_arch', 'energetic_cost', 'human_access'],
    },
    interferences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: {type: 'string', description: 'INT-1, INT-2, etc.'},
          kind: {
            type: 'string',
            enum: ['+', '-', '~'],
            description: '+ Constructive, - Destructive Tension, ~ Coupled Dependency',
          },
          facetA: {
            type: 'string',
            enum: ['geometry', 'system_arch', 'energetic_cost', 'human_access'],
          },
          facetB: {
            type: 'string',
            enum: ['geometry', 'system_arch', 'energetic_cost', 'human_access'],
          },
          summary: {type: 'string'},
          rootMechanism: {type: 'string'},
          resolutionStrategy: {type: 'string'},
        },
        required: [
          'id',
          'kind',
          'facetA',
          'facetB',
          'summary',
          'rootMechanism',
          'resolutionStrategy',
        ],
      },
    },
    convergedMarkdown: {
      type: 'string',
      description:
        'Complete Markdown report strictly following the 4 required sections of the selected recombineMode, with LaTeX math ($...$ and $$...$$).',
    },
  },
  required: [
    'incidentSubject',
    'hardConstraints',
    'invariants',
    'facets',
    'interferences',
    'convergedMarkdown',
  ],
};

export function normalizePrismPayload(raw: Record<string, unknown>): PrismStructuredPayload {
  const facetsRaw = (raw.facets ?? {}) as Record<string, Record<string, unknown>>;
  const buildFacet = (
    id: 'geometry' | 'system_arch' | 'energetic_cost' | 'human_access',
    title: string,
    spectralBand: string
  ) => {
    const f = facetsRaw[id] ?? {};
    return {
      facetId: id,
      title,
      spectralBand,
      structuralRepresentation: String(f.structuralRepresentation ?? ''),
      invariantsOrBounds: Array.isArray(f.invariantsOrBounds)
        ? f.invariantsOrBounds.map(String)
        : [],
      boundaryConditions: String(f.boundaryConditions ?? ''),
      detailedAnalysis: String(f.detailedAnalysis ?? ''),
    };
  };

  return {
    incidentSubject: String(raw.incidentSubject ?? ''),
    hardConstraints: Array.isArray(raw.hardConstraints)
      ? raw.hardConstraints.map(String)
      : [],
    invariants: Array.isArray(raw.invariants)
      ? raw.invariants.map((inv: Record<string, unknown>, idx: number) => ({
          id: String(inv.id ?? `I${idx + 1}`),
          statement: String(inv.statement ?? ''),
          formalExpression: String(inv.formalExpression ?? ''),
        }))
      : [],
    facets: {
      geometry: buildFacet('geometry', 'Geometry and Invariants', 'Violet Band · 405 nm'),
      system_arch: buildFacet(
        'system_arch',
        'System and Formal Architecture',
        'Blue Band · 470 nm'
      ),
      energetic_cost: buildFacet(
        'energetic_cost',
        'Energetic and Operational Cost',
        'Green Band · 532 nm'
      ),
      human_access: buildFacet('human_access', 'Human and Open Access', 'Amber Band · 590 nm'),
    },
    interferences: Array.isArray(raw.interferences)
      ? raw.interferences.map((item: Record<string, unknown>, idx: number) => {
          const kindRaw = String(item.kind ?? '~');
          const kind = (kindRaw === '+' || kindRaw === '-' || kindRaw === '~'
            ? kindRaw
            : '~') as '+' | '-' | '~';
          const validFacets = ['geometry', 'system_arch', 'energetic_cost', 'human_access'];
          const facetA = (validFacets.includes(String(item.facetA))
            ? String(item.facetA)
            : 'geometry') as 'geometry' | 'system_arch' | 'energetic_cost' | 'human_access';
          const facetB = (validFacets.includes(String(item.facetB))
            ? String(item.facetB)
            : 'energetic_cost') as 'geometry' | 'system_arch' | 'energetic_cost' | 'human_access';
          return {
            id: String(item.id ?? `INT-${idx + 1}`),
            kind,
            facetA,
            facetB,
            summary: String(item.summary ?? ''),
            rootMechanism: String(item.rootMechanism ?? ''),
            resolutionStrategy: String(item.resolutionStrategy ?? ''),
          };
        })
      : [],
    convergedMarkdown: String(raw.convergedMarkdown ?? ''),
  };
}

// Safely extract all model_output chunks, thought summaries, tool traces, and charts from an Interaction
export function extractInteractionArtifacts(interaction: unknown): {
  status: string;
  fullText: string;
  steps: ResearchStepItem[];
  generatedImages: Array<{data: string; mimeType: string}>;
  errorMessage?: string;
} {
  const inter = (interaction ?? {}) as Record<string, unknown>;
  const status = String(inter.status ?? 'completed');
  const rawSteps = Array.isArray(inter.steps)
    ? (inter.steps as Array<Record<string, unknown>>)
    : [];

  let fullText = '';
  const steps: ResearchStepItem[] = [];
  const generatedImages: Array<{data: string; mimeType: string}> = [];

  rawSteps.forEach((step, idx) => {
    const stepType = String(step.type ?? 'other');

    if (stepType === 'thought') {
      // CRITICAL: step.summary is Array<ImageContent | TextContent>, never render directly without filtering text!
      let thoughtText = '';
      if (Array.isArray(step.summary)) {
        thoughtText = (step.summary as Array<Record<string, unknown>>)
          .filter((part) => part && part.type === 'text' && typeof part.text === 'string')
          .map((part) => String(part.text))
          .join('\n')
          .trim();
      }
      if (thoughtText) {
        steps.push({
          index: idx + 1,
          type: 'thought',
          label: 'Reasoning Summary',
          detail: thoughtText,
        });
      }
    } else if (stepType === 'google_search_call') {
      const queries = Array.isArray(step.queries)
        ? step.queries.map(String).join(' · ')
        : typeof step.query === 'string'
        ? step.query
        : 'Executing literature & web search query';
      steps.push({
        index: idx + 1,
        type: 'google_search_call',
        label: 'Literature & Web Search',
        detail: queries,
      });
    } else if (stepType === 'url_context_call') {
      const urls = Array.isArray(step.urls)
        ? step.urls.map(String).join(', ')
        : 'Inspecting source document URL context';
      steps.push({
        index: idx + 1,
        type: 'url_context_call',
        label: 'Source URL Inspection',
        detail: urls,
      });
    } else if (stepType === 'code_execution_call') {
      const code =
        typeof step.code === 'string'
          ? step.code.slice(0, 280)
          : 'Running symbolic / numerical verification in sandbox';
      steps.push({
        index: idx + 1,
        type: 'code_execution_call',
        label: 'Sandbox Mathematical Execution',
        detail: code,
      });
    } else if (stepType === 'code_execution_result') {
      let resStr = '';
      if (typeof step.result === 'string') {
        resStr = step.result.slice(0, 280);
      } else if (Array.isArray(step.result)) {
        resStr = (step.result as Array<Record<string, unknown>>)
          .filter((c) => c && c.type === 'text' && typeof c.text === 'string')
          .map((c) => String(c.text))
          .join(' ')
          .slice(0, 280);
      }
      if (resStr) {
        steps.push({
          index: idx + 1,
          type: 'code_execution_result',
          label: 'Computation Result',
          detail: resStr,
        });
      }
    } else if (stepType === 'model_output') {
      const contentArr = Array.isArray(step.content)
        ? (step.content as Array<Record<string, unknown>>)
        : [];
      for (const item of contentArr) {
        if (item.type === 'text' && typeof item.text === 'string') {
          fullText += item.text;
        } else if (item.type === 'image' && typeof item.data === 'string') {
          generatedImages.push({
            data: item.data,
            mimeType: typeof item.mime_type === 'string' ? item.mime_type : 'image/png',
          });
        }
      }
    }
  });

  if (!fullText && typeof inter.output_text === 'string') {
    fullText = inter.output_text;
  }

  const errorMessage = inter.error ? String(inter.error) : undefined;

  return {
    status,
    fullText,
    steps,
    generatedImages,
    errorMessage,
  };
}
