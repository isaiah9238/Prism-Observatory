import {ResearchInvestigation} from './prism-types';

export interface CuratedPromptTemplate {
  id: string;
  title: string;
  domainPillar: ResearchInvestigation['domainPillar'];
  recommendedMode: ResearchInvestigation['recombineMode'];
  incidentInput: string;
  hardConstraints: string[];
}

export const CURATED_RESEARCH_PROMPTS: CuratedPromptTemplate[] = [
  {
    id: 'triad-er-epr-imagination',
    title: 'Entangled Branching & Counterfactual Imagination Manifolds',
    domainPillar: 'triad-synthesis',
    recommendedMode: 'unified-architecture',
    incidentInput:
      'Investigate how Everettian quantum branching (decoherent histories in Hilbert space), tensor-network entanglement geometry (MERA / Ryu-Takayanagi minimal surfaces), and the mathematics of human imagination (Karl Friston’s Variational Free Energy Principle and Fisher-Rao information geometry of counterfactual world models) share formal structural invariants and where quantum-to-classical decoherence forbids naive quantum-mind conflation.',
    hardConstraints: [
      'Maintain strict physical rigor: distinguish sub-femtosecond warm biological decoherence (Tegmark bounds) from structural isomorphism in tensor/Bayesian manifolds.',
      'Include explicit equations for Von Neumann entanglement entropy, decoherence pointer states, and Variational Free Energy.',
      'Resolve tensions between exponential Hilbert-space dimensionality and finite metabolic cortical energy (~20 W).',
    ],
  },
  {
    id: 'multiple-realities-measure',
    title: 'Competing Formalisms of Multiple Realities & Branch Measure',
    domainPillar: 'multiple-realities',
    recommendedMode: 'tradeoff-matrix',
    incidentInput:
      'Compare Everettian Many-Worlds (Wallace decision-theoretic Born rule), Consistent/Decoherent Histories (Gell-Mann & Hartle), Quantum Bayesianism (QBism agent-centered epistemic manifolds), and Eternal Inflation / String Landscape multiverses across geometric invariants, observer subsystem boundaries, thermodynamic cost, and empirical testability.',
    hardConstraints: [
      'Evaluate how each formalism derives or assumes the Born probability measure |c_i|^2.',
      'Identify strict Pareto dominance or non-overlapping explanatory regimes.',
      'Expose untestable metaphysical overhead versus operational quantum information predictions.',
    ],
  },
  {
    id: 'entanglement-emergent-spacetime',
    title: 'Entanglement Entropy, ER=EPR, and Emergent Bulk Geometry',
    domainPillar: 'entanglement',
    recommendedMode: 'unified-architecture',
    incidentInput:
      'Conduct deep technical research on how quantum entanglement builds macroscopic spacetime geometry: analyze Bell-CHSH non-locality up to the Tsirelson bound, Ryu-Takayanagi holographic entanglement entropy, HaPPY quantum error-correcting tensor codes, and Maldacena-Susskind ER=EPR conjectures.',
    hardConstraints: [
      'Preserve no-signaling causality invariants despite non-local Bell correlations.',
      'Detail quantum error correction redundancy in bulk-to-boundary operator reconstruction.',
      'Quantify tensor contraction complexity bounds for finite laboratory simulations.',
    ],
  },
  {
    id: 'imagination-free-energy-spec',
    title: 'Mathematics of Counterfactual Imagination & Mental Simulation',
    domainPillar: 'physics-of-imagination',
    recommendedMode: 'executable-spec',
    incidentInput:
      'Synthesize an executable mathematical and algorithmic specification for counterfactual imagination: combine predictive processing generative models, Markov blanket active inference, Expected Free Energy (epistemic value + pragmatic value), neural field attractor dynamics, and Riemannian Fisher information geodesics.',
    hardConstraints: [
      'Formulate imagination as offline counterfactual rollout detached from immediate motor actuation via precision-weighting gating.',
      'Bound computational horizon depth to satisfy real-time thermodynamic and latency budgets.',
      'Provide verifiable state contracts and invariant assertions for free-energy minimization.',
    ],
  },
];

export const INITIAL_REFERENCE_STUDIES: ResearchInvestigation[] = [
  {
    id: 'ref-triad-unified-01',
    title: 'Refracting Multiple Realities, Entanglement & Counterfactual Imagination',
    incidentInput:
      'Synthesize a unified mathematical and physical architecture connecting Everettian branching realities, quantum entanglement tensor geometry, and the thermodynamic/information-geometric physics of human imagination without violating cortical decoherence bounds.',
    hardConstraints: [
      'Preserve unitary quantum mechanics globally while respecting warm cortical decoherence (~10^-13 s).',
      'Map structural homomorphisms between MERA tensor renormalization and hierarchical predictive coding.',
      'Bound generative counterfactual rollouts within a ~20 W biological / local-compute thermodynamic budget.',
      'Ensure open, inspectable plain-text Markdown and JSON scientific reproducibility.',
    ],
    domainPillar: 'triad-synthesis',
    recombineMode: 'unified-architecture',
    engineMode: 'prism-rapid-carbon',
    collaborativePlanning: false,
    enableVisualization: true,
    status: 'completed',
    isReferenceStudy: true,
    createdAt: '2026-12-28T18:30:00.000Z',
    updatedAt: '2026-12-28T18:30:00.000Z',
    steps: [
      {
        index: 1,
        type: 'thought',
        label: 'Step 1 · Incident Isolation',
        detail:
          'Isolated three coupled physical regimes: (1) Hilbert-space Everettian branching via environmental entanglement, (2) holographic MERA tensor networks encoding geometry from entanglement entropy, and (3) cortical counterfactual generative manifolds governed by Variational Free Energy.',
      },
      {
        index: 2,
        type: 'thought',
        label: 'Step 2 · Orthogonal 4-Facet Refraction',
        detail:
          'Evaluated Geometry & Invariants (Hilbert tensor products vs. Fisher-Rao statistical manifolds), System Architecture (Zurek Quantum Darwinism & Friston Markov blankets), Energetic Cost (Tegmark thermal decoherence & Landauer erasure bounds), and Human Epistemic Access.',
      },
      {
        index: 3,
        type: 'thought',
        label: 'Step 3 · Pairwise Interference Resolution',
        detail:
          'Resolved Destructive Tension (-) between macroscopic quantum coherence demands in Geometry and 310 K thermal bath noise in Energetic Cost by decoupling physical substrate (classical stochastic neural fields) from renormalization-group tensor isomorphism.',
      },
    ],
    generatedImages: [],
    followUps: [],
    structuredPrism: {
      incidentSubject:
        'Coupled Structural Architecture of Quantum Branching, Entanglement Geometry, and Counterfactual Imagination Manifolds',
      hardConstraints: [
        'Respect Tegmark thermal decoherence timescale (10^-13 to 10^-20 s) in warm biological media.',
        'Enforce no-signaling causality across entangled subsystems.',
        'Bound counterfactual simulation within finite metabolic/compute free-energy budgets (~20 W cortical equivalent).',
        'Maintain zero-lock-in open Markdown/JSON inspectability.',
      ],
      invariants: [
        {
          id: 'I1',
          statement: 'Global Unitary Norm Conservation across Branching Histories',
          formalExpression: '\\langle \\Psi(t) | \\Psi(t) \\rangle = \\sum_{\\alpha} |c_{\\alpha}|^2 = 1',
        },
        {
          id: 'I2',
          statement: 'Subadditivity & Ryu-Takayanagi Holographic Entanglement Bound',
          formalExpression: 'S(\\rho_A) = -\\mathrm{Tr}(\\rho_A \\ln \\rho_A) \\le \\frac{\\mathrm{Area}(\\gamma_A)}{4 G_N \\hbar}',
        },
        {
          id: 'I3',
          statement: 'Variational Free Energy Upper Bound on Sensory Surprise',
          formalExpression: '\\mathcal{F}[q(\\vartheta)] = D_{\\mathrm{KL}}\\big(q(\\vartheta) \\,\\|\\, p(\\vartheta \\mid y)\\big) - \\ln p(y) \\ge -\\ln p(y)',
        },
        {
          id: 'I4',
          statement: 'No-Signaling Marginal Invariance under Local Operations',
          formalExpression: '\\rho_A = \\mathrm{Tr}_B(\\rho_{AB}) \\text{ invariant under } (I_A \\otimes U_B)',
        },
      ],
      facets: {
        geometry: {
          facetId: 'geometry',
          title: 'Geometry and Invariants',
          spectralBand: 'Violet Band · 405 nm',
          structuralRepresentation:
            'Product of a projective quantum Hilbert space P(H_S ⊗ H_E) for physical branching and a Riemannian statistical belief manifold (M, g_ij) equipped with the Fisher-Rao information metric for counterfactual imagination.',
          invariantsOrBounds: [
            'I1: Unitary trace preservation Tr(ρ) = 1 across Everettian decoherence branches.',
            'I2: Tsirelson non-local correlation bound |S_CHSH| ≤ 2√2 ≈ 2.8284.',
            'I3: Positive-semidefinite Fisher metric g_ij(θ) = E[∂_i ln p(x|θ) ∂_j ln p(x|θ)] governing geodesic mental trajectories.',
          ],
          boundaryConditions:
            'Degenerate limit occurs as environmental coupling Γ_d → 0 (pure superposition, no stable classical record) or precision π → ∞ (frozen dogmatic belief manifold incapable of counterfactual imagination).',
          detailedAnalysis:
            'Physical reality branches when entanglement with uncontrolled environmental degrees of freedom diagonalizes the reduced density matrix in a pointer basis. Remarkably, imagination constructs a dual internal branching tree—not by sustaining macroscopic quantum superpositions, but by traversing geodesics on a curved Fisher-Rao statistical manifold of counterfactual world states.',
        },
        system_arch: {
          facetId: 'system_arch',
          title: 'System and Formal Architecture',
          spectralBand: 'Blue Band · 470 nm',
          structuralRepresentation:
            'Tri-layer boundary architecture: (1) Quantum-Environment Pointer Interface (Quantum Darwinism), (2) Statistical Markov Blanket partitioning internal states μ from external states η via sensory (s) and active (a) boundaries, and (3) Counterfactual Gating Controller.',
          invariantsOrBounds: [
            'Conditional independence across the Markov blanket: μ ⊥ η | (s, a).',
            'Redundant classical information amplification in environmental photon/phonon fragments.',
          ],
          boundaryConditions:
            'During active imagination, proprioceptive motor precision Π_a is attenuated so internal rollouts simulate action consequences without triggering overt muscle execution.',
          detailedAnalysis:
            'Quantum Darwinism explains why observers agree on a single classical branch: only pointer states redundantly imprinted across thousands of environmental fragments survive decoherence. Inside a single branch, a cognitive agent encased in a Markov blanket runs hierarchical generative models whose coarse-graining mirrors Multi-scale Entanglement Renormalization Ansatz (MERA) networks.',
        },
        energetic_cost: {
          facetId: 'energetic_cost',
          title: 'Energetic and Operational Cost',
          spectralBand: 'Green Band · 532 nm',
          structuralRepresentation:
            'Stochastic thermodynamic budget governed by Landauer bit-erasure cost (k_B T ln 2 per irreversible update) and Expected Free Energy tree pruning.',
          invariantsOrBounds: [
            'Landauer dissipation bound: ΔQ ≥ k_B T ln 2 ≈ 2.97 × 10^-21 J/bit at T = 310 K.',
            'Hilbert tensor contraction scales as O(χ^k) with bond dimension χ; exact N-qubit simulation scales as O(2^N).',
            'Biological cortical power envelope fixed near ~20 W.',
          ],
          boundaryConditions:
            'Unpruned counterfactual branching explodes exponentially O(|A|^T) over horizon T, saturating metabolic ATP and working-memory buffers.',
          detailedAnalysis:
            'Maintaining coherent multi-qubit entanglement at 310 K incurs prohibitive error-correction energy because thermal collisions decohere superpositions in ~10^-13 s. Conversely, variational mean-field approximations factorize intractable posterior distributions q(ϑ) = ∏_i q_i(ϑ_i), collapsing exponential complexity into tractable O(N) local message passing.',
        },
        human_access: {
          facetId: 'human_access',
          title: 'Human and Open Access',
          spectralBand: 'Amber Band · 590 nm',
          structuralRepresentation:
            'Inspectable epistemic workspace exposing counterfactual trajectories, explicit invariant proofs, and portable Markdown/JSON artifacts.',
          invariantsOrBounds: [
            'Zero opaque black-box claims: every mathematical link distinguishes physical identity from structural isomorphism.',
            '100% client-owned portable research output (.md / .json).',
          ],
          boundaryConditions:
            'Cognitive overload occurs when high-dimensional Hilbert/Fisher tensors are presented without low-dimensional projective cross-sections.',
          detailedAnalysis:
            'Human imagination is our native epistemic instrument for probing unrealized branches of phase space. Providing interactive parameter controls for decoherence, entanglement mutual information, and free-energy precision turns abstract operator algebra into direct geometric intuition.',
        },
      },
      interferences: [
        {
          id: 'INT-1',
          kind: '-',
          facetA: 'geometry',
          facetB: 'energetic_cost',
          summary:
            'Exponential Hilbert-space & counterfactual tree geometry collides with 310 K thermal decoherence and 20 W metabolic bounds.',
          rootMechanism:
            'Exact representation of entangled N-body quantum states requires O(2^N) amplitudes and cryogenic isolation, whereas warm biological cortex operates in a noisy 310 K bath under strict metabolic caps.',
          resolutionStrategy:
            'Decouple substrate from structure: physical branching occurs via ultra-fast environmental decoherence into classical pointer branches, while cortical imagination implements a classical stochastic renormalization network (mean-field variational inference + Expected Free Energy pruning) that is mathematically homomorphic to MERA coarse-graining without requiring macroscopic biological qubits.',
        },
        {
          id: 'INT-2',
          kind: '+',
          facetA: 'system_arch',
          facetB: 'energetic_cost',
          summary:
            'Markov blanket locality and MERA hierarchical renormalization mutually reinforce O(N log N) sparse compute.',
          rootMechanism:
            'Factorizing interactions across local Markov blankets and scale-invariant MERA layers eliminates dense all-to-all coupling.',
          resolutionStrategy:
            'Preserve sparse hierarchical message passing across scales so long-range semantic correlations emerge through logarithmic depth.',
        },
        {
          id: 'INT-3',
          kind: '~',
          facetA: 'geometry',
          facetB: 'human_access',
          summary:
            'High-dimensional Hilbert and Fisher-Rao manifolds require low-dimensional projective embeddings for human inspection.',
          rootMechanism:
            'Operators in infinite- or 2^N-dimensional spaces cannot be directly visualized in 2D Euclidean screens without losing phase or curvature data.',
          resolutionStrategy:
            'Project state dynamics onto canonical observable invariants: Von Neumann entropy S(ρ_A), CHSH correlation S, and Variational Free Energy F = Accuracy - Complexity.',
        },
      ],
      convergedMarkdown: `## 1. System Overview & Core Invariants

Across modern theoretical physics and computational neuroscience, **multiple realities**, **quantum entanglement**, and **human imagination** represent three distinct regimes of branching state spaces connected by deep mathematical homomorphisms. At the fundamental physical layer, unitary evolution in Hilbert space $\\mathcal{H} = \\mathcal{H}_S \\otimes \\mathcal{H}_E$ continuously generates entangled superpositions; environmental decoherence (**Quantum Darwinism**) rapidly selects orthogonal classical pointer branches without collapsing the global wavefunction. At the emergent geometric layer, **MERA tensor networks** and the **Ryu-Takayanagi formula** reveal that spatial connectivity itself is woven from entanglement entropy. Within each classicalized branch, biological minds construct **counterfactual realities**—the physics of imagination—by descending **Expected Free Energy** gradients across a curved **Fisher-Rao information manifold** insulated by a statistical **Markov blanket**.

### Preserved Formal Invariants

1. **Global Unitary Conservation ($I_1$):** $\\langle \\Psi(t) \\mid \\Psi(t) \\rangle = \\sum_{\\alpha} |c_{\\alpha}|^2 = 1$ across all Everettian decoherent histories.
2. **Holographic Entanglement Entropy Bound ($I_2$):** $S(\\rho_A) = -\\mathrm{Tr}(\\rho_A \\ln \\rho_A) = \\frac{\\mathrm{Area}(\\gamma_A)}{4 G_N \\hbar}$ linking boundary quantum mutual information $I(A:B) = S(A) + S(B) - S(A \\cup B)$ to minimal bulk geodesic surfaces.
3. **Variational Free Energy Bound ($I_3$):** $\\mathcal{F}[q(\\vartheta)] = \\underbrace{D_{\\mathrm{KL}}[q(\\vartheta) \\parallel p(\\vartheta)]}_{\\text{Complexity}} - \\underbrace{\\mathbb{E}_{q}[\\ln p(y \\mid \\vartheta)]}_{\\text{Accuracy}} \\ge -\\ln p(y)$, ensuring imagination balances expressive world-simulation against Occam razor metabolic cost.
4. **Relativistic No-Signaling ($I_4$):** $\\rho_A = \\mathrm{Tr}_B(\\rho_{AB})$ remains strictly invariant under local unitary or measurement operations on subsystem $B$, preventing superluminal messaging despite $|S_{\\text{CHSH}}| \\le 2\\sqrt{2}$.

---

## 2. Layered Component Topology

\`\`\`
[ LAYER 0: QUANTUM SUBSTRATE & ENTANGLEMENT GEOMETRY ]
   Unitary State |Ψ⟩ ∈ H_S ⊗ H_E  ──►  MERA / Ryu-Takayanagi Tensor Bulk (ER=EPR)
                 │
                 ▼  Environmental Decoherence (Γ_d ~ 10^13 s^-1 in warm media)
[ LAYER 1: QUANTUM DARWINISM & EVERETTIAN POINTER BRANCHES ]
   Redundant Environmental Records  ──►  Quasi-Classical Branch History α (Born Weight |c_α|^2)
                 │
                 ▼  Sensory Boundary (s) & Action Attenuation Gate (Π_a → 0)
[ LAYER 2: MARKOV BLANKET & PREDICTIVE GENERATIVE HIERARCHY ]
   Internal Neural Field μ  ◄──►  Variational Density q(ϑ; μ) on Fisher-Rao Manifold (M, g_ij)
                 │
                 ▼  Expected Free Energy Rollout G(π)
[ LAYER 3: COUNTERFACTUAL IMAGINATION & EPISTEMIC SELECTION ]
   Simulated Future Branches {π_1 .. π_k}  ──►  Epistemic Foraging + Pragmatic Policy Collapse
\`\`\`

* **Quantum Entanglement & Decoherence Layer:** Governs physical branching. Subsystems entangle with ambient photon/phonon baths, driving off-diagonal interference terms $\\rho_{ij}(t) \\propto e^{-\\Gamma_d t} \\to 0$ and broadcasting classical pointer states.
* **Holographic Renormalization Bridge:** Maps multi-scale spatial correlations via disentanglers $u$ and isometries $w$ in MERA networks—mathematically isomorphic to precision-weighted hierarchical coarse-graining in cortical predictive coding.
* **Counterfactual Imagination Engine:** Attenuates motor precision ($\\Pi_a \\to 0$) so the brain’s generative world model detaches from immediate sensory-motor lock, rolling out unrealized trajectories $\\pi$ scored by **Expected Free Energy**:
  $$G(\\pi) = -\\underbrace{\\mathbb{E}_{\\tilde{q}}\\big[D_{\\mathrm{KL}}[q(\\vartheta \\mid y_{\\tau}, \\pi) \\parallel q(\\vartheta \\mid \\pi)]\\big]}_{\\text{Epistemic Value (Imagination / Curiosity)}} - \\underbrace{\\mathbb{E}_{\\tilde{q}}[\\ln p(y_{\\tau} \\mid C)]}_{\\text{Pragmatic Goal Value}}$$

---

## 3. Resolved Interference Decisions

* **Thermal Decoherence vs. Hilbert Complexity (\`geometry\` $\\leftrightarrow$ \`energetic_cost\`):** Rather than invoking fragile macroscopic quantum coherence in warm 310 K microtubules (which decoheres in $\\tau_d \\sim 10^{-13}\\text{ s}$, eleven orders of magnitude faster than millisecond spike dynamics), the unified architecture places physical quantum branching at the **decoherent history substrate** and implements imagination via **classical stochastic neural field Langevin dynamics** ($d\\mu = -\\nabla_\\mu \\mathcal{F}\\,dt + \\sqrt{2\\Gamma}\\,dW_t$). Both share renormalization-group tensor geometry without violating thermodynamic bounds.
* **Counterfactual Tree Explosion vs. 20 W Metabolic Envelope (\`system_arch\` $\\leftrightarrow$ \`energetic_cost\`):** Resolved by **mean-field variational factorization** and **precision-gated tree pruning**, discarding counterfactual branches whose Expected Free Energy exceeds the baseline policy by $\\Delta G > 3\\,\\text{nats}$.
* **Operator Dimensionality vs. Human Inspectability (\`geometry\` $\\leftrightarrow$ \`human_access\`):** High-dimensional density matrices and belief distributions are projected onto three invariant observables—Entanglement Entropy $S(\\rho_A)$, Bell-CHSH correlation $S$, and Variational Free Energy $\\mathcal{F}$—available for direct interactive manipulation in the Manifold Simulator.

---

## 4. End-to-End Execution Flow

1. **Entanglement Generation:** Interacting quantum fields establish non-local correlations bounded by $S(\\rho_A) = \\mathrm{Area}(\\gamma_A)/(4G_N\\hbar)$.
2. **Decoherent Branch Selection:** Environmental scattering diagonalizes pointer states within $\\tau_d$, spawning dynamically independent Everettian branches weighted by $|c_\\alpha|^2$.
3. **Markov Blanket Encapsulation:** Within a branch, an observer subsystem maintains structural integrity far from thermodynamic equilibrium by minimizing $\\mathcal{F}$ across sensory ($s$) and active ($a$) states.
4. **Counterfactual Detachment (Imagination):** Precision gating suppresses motor actuation while internal attractors traverse Fisher-Rao geodesics $g_{ij}(\\theta) = \\mathbb{E}[\\partial_i \\ln p \\,\\partial_j \\ln p]$ to synthesize novel, physically unexperienced state combinations.
5. **Action & Physical Imprint:** Selecting policy $\\pi^* = \\arg\\min_\\pi G(\\pi)$ restores active precision $\\Pi_a$, coupling imagined structure back into physical matter-energy states.`,
    },
    reportMarkdown: `## 1. System Overview & Core Invariants

Across modern theoretical physics and computational neuroscience, **multiple realities**, **quantum entanglement**, and **human imagination** represent three distinct regimes of branching state spaces connected by deep mathematical homomorphisms. At the fundamental physical layer, unitary evolution in Hilbert space $\\mathcal{H} = \\mathcal{H}_S \\otimes \\mathcal{H}_E$ continuously generates entangled superpositions; environmental decoherence (**Quantum Darwinism**) rapidly selects orthogonal classical pointer branches without collapsing the global wavefunction. At the emergent geometric layer, **MERA tensor networks** and the **Ryu-Takayanagi formula** reveal that spatial connectivity itself is woven from entanglement entropy. Within each classicalized branch, biological minds construct **counterfactual realities**—the physics of imagination—by descending **Expected Free Energy** gradients across a curved **Fisher-Rao information manifold** insulated by a statistical **Markov blanket**.

### Preserved Formal Invariants

1. **Global Unitary Conservation ($I_1$):** $\\langle \\Psi(t) \\mid \\Psi(t) \\rangle = \\sum_{\\alpha} |c_{\\alpha}|^2 = 1$ across all Everettian decoherent histories.
2. **Holographic Entanglement Entropy Bound ($I_2$):** $S(\\rho_A) = -\\mathrm{Tr}(\\rho_A \\ln \\rho_A) = \\frac{\\mathrm{Area}(\\gamma_A)}{4 G_N \\hbar}$ linking boundary quantum mutual information $I(A:B) = S(A) + S(B) - S(A \\cup B)$ to minimal bulk geodesic surfaces.
3. **Variational Free Energy Bound ($I_3$):** $\\mathcal{F}[q(\\vartheta)] = \\underbrace{D_{\\mathrm{KL}}[q(\\vartheta) \\parallel p(\\vartheta)]}_{\\text{Complexity}} - \\underbrace{\\mathbb{E}_{q}[\\ln p(y \\mid \\vartheta)]}_{\\text{Accuracy}} \\ge -\\ln p(y)$, ensuring imagination balances expressive world-simulation against Occam razor metabolic cost.
4. **Relativistic No-Signaling ($I_4$):** $\\rho_A = \\mathrm{Tr}_B(\\rho_{AB})$ remains strictly invariant under local unitary or measurement operations on subsystem $B$, preventing superluminal messaging despite $|S_{\\text{CHSH}}| \\le 2\\sqrt{2}$.

---

## 2. Layered Component Topology

\`\`\`
[ LAYER 0: QUANTUM SUBSTRATE & ENTANGLEMENT GEOMETRY ]
   Unitary State |Ψ⟩ ∈ H_S ⊗ H_E  ──►  MERA / Ryu-Takayanagi Tensor Bulk (ER=EPR)
                 │
                 ▼  Environmental Decoherence (Γ_d ~ 10^13 s^-1 in warm media)
[ LAYER 1: QUANTUM DARWINISM & EVERETTIAN POINTER BRANCHES ]
   Redundant Environmental Records  ──►  Quasi-Classical Branch History α (Born Weight |c_α|^2)
                 │
                 ▼  Sensory Boundary (s) & Action Attenuation Gate (Π_a → 0)
[ LAYER 2: MARKOV BLANKET & PREDICTIVE GENERATIVE HIERARCHY ]
   Internal Neural Field μ  ◄──►  Variational Density q(ϑ; μ) on Fisher-Rao Manifold (M, g_ij)
                 │
                 ▼  Expected Free Energy Rollout G(π)
[ LAYER 3: COUNTERFACTUAL IMAGINATION & EPISTEMIC SELECTION ]
   Simulated Future Branches {π_1 .. π_k}  ──►  Epistemic Foraging + Pragmatic Policy Collapse
\`\`\`

---

## 3. Resolved Interference Decisions

* **Thermal Decoherence vs. Hilbert Complexity (\`geometry\` $\\leftrightarrow$ \`energetic_cost\`):** Physical quantum branching occurs at the decoherent history substrate, while cortical imagination operates via classical stochastic neural-field Langevin dynamics ($d\\mu = -\\nabla_\\mu \\mathcal{F}\\,dt + \\sqrt{2\\Gamma}\\,dW_t$) that share MERA renormalization geometry without violating 310 K decoherence bounds.
* **Counterfactual Tree Explosion vs. 20 W Metabolic Envelope (\`system_arch\` $\\leftrightarrow$ \`energetic_cost\`):** Resolved by mean-field variational factorization and Expected Free Energy tree pruning ($\\Delta G > 3\\,\\text{nats}$).

---

## 4. End-to-End Execution Flow

1. **Entanglement Generation:** Quantum fields establish correlations bounded by $S(\\rho_A) = \\mathrm{Area}(\\gamma_A)/(4G_N\\hbar)$.
2. **Decoherent Branch Selection:** Environmental scattering diagonalizes pointer states within $\\tau_d$, spawning quasi-classical branches weighted by $|c_\\alpha|^2$.
3. **Counterfactual Rollout (Imagination):** Sensory-motor gating ($\\Pi_a \\to 0$) detaches internal dynamics to explore Fisher-Rao geodesics minimizing Expected Free Energy $G(\\pi)$.
4. **Physical Realization:** Selecting $\\pi^* = \\arg\\min_\\pi G(\\pi)$ restores active coupling and writes imagined structure into the physical branch.`,
  },
  {
    id: 'ref-imagination-matrix-02',
    title: 'Tradeoff Matrix: Physical & Mathematical Theories of Imagination',
    incidentInput:
      'Compare four candidate mathematical frameworks explaining how physical systems generate counterfactual imagination: (1) Active Inference & Variational Free Energy, (2) Quantum Bayesianism / QBism Decision Manifolds, (3) Orchestrated Objective Reduction (Orch-OR Quantum Mind), and (4) Classical Neural Field Attractor Dynamics.',
    hardConstraints: [
      'Evaluate strictly across Geometry & Invariants, System Architecture, Energetic Cost, and Human/Empirical Access.',
      'Flag any violation of room-temperature decoherence physics.',
      'Identify the Pareto-optimal synthesis.',
    ],
    domainPillar: 'physics-of-imagination',
    recombineMode: 'tradeoff-matrix',
    engineMode: 'prism-rapid-carbon',
    collaborativePlanning: false,
    enableVisualization: false,
    status: 'completed',
    isReferenceStudy: true,
    createdAt: '2026-12-28T17:45:00.000Z',
    updatedAt: '2026-12-28T17:45:00.000Z',
    steps: [
      {
        index: 1,
        type: 'thought',
        label: 'Step 1 · Candidate Theory Framing',
        detail:
          'Selected 4 competing formalisms spanning statistical physics (FEP), epistemic quantum probability (QBism), gravitational quantum collapse (Orch-OR), and nonlinear dynamical systems (Neural Fields).',
      },
      {
        index: 2,
        type: 'thought',
        label: 'Step 2 · Pareto Dominance Check',
        detail:
          'Identified severe Destructive Tension (-) in Orch-OR under Energetic Cost due to 310 K ionic thermal noise (τ_d ~ 10^-13 s vs required 25 ms gamma synchrony).',
      },
    ],
    generatedImages: [],
    followUps: [],
    reportMarkdown: `## 1. Evaluation Axes

Each candidate formalism for the **mathematics and physics of imagination** is refracted independently across the four canonical Prism facets:

* **Geometry & Invariants (30%):** Rigor of the state manifold, metric curvature, and conserved probability/energy quantities.
* **System & Formal Architecture (25%):** Clarity of observer-world boundary conditions and counterfactual detachment mechanisms.
* **Energetic & Operational Cost (25%):** Compatibility with 310 K biological thermodynamics, ~20 W metabolic power, and tractable computational scaling.
* **Human & Empirical Access (20%):** Neuroimaging falsifiability (fMRI/MEG), algorithmic simulatability, and explanatory clarity.

---

## 2. Multi-Facet Comparison Table

| Option | Geometry & Invariants | System Architecture | Energetic Cost | Human & Open Access | Net Interference Risk |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A. Variational Free Energy & Active Inference** | Fisher-Rao Riemannian manifold $(\\mathcal{M}, g_{ij})$; invariant $\\mathcal{F} \\ge -\\ln p(y)$ | Explicit Markov blanket $(s, a)$ with precision-gated counterfactual rollout | $O(N)$ mean-field message passing; Landauer-compatible at 310 K ($\\sim 20\\text{ W}$) | Directly runnable in Python/TS; testable via MEG prediction-error signals | **Low (+)** — Strong constructive alignment across thermodynamics and architecture |
| **B. Neural Field Attractor & Hopfield-Langevin Manifolds** | Continuous spatiotemporal PDE manifold $\\partial_t u(x,t)$; Lyapunov energy $E[u]$ | Recurrent excitatory-inhibitory cortical sheets with stochastic noise exploration | Low marginal compute; hardware-native in analog/neuromorphic circuits | High visual intuition (phase portraits, heteroclinic channels); weak epistemic goal metric | **Low-Moderate (~)** — Needs normative goal functional to direct multi-step planning |
| **C. Quantum Bayesianism (QBism) Agent Manifolds** | SIC-POVMs in $d^2$-dimensional probability simplex; Urgleichung Born rule $q(j) = (d+1)\\sum_i p(i)r(j\\mid i) - 1$ | Agent-centric normative belief calculus over personal measurement outcomes | Zero physical quantum-brain hardware required; purely epistemic probability geometry | Clarifies observer agency in quantum mechanics, but lacks mechanistic neural dynamics | **Moderate (~)** — Epistemically clean but requires dynamical substrate adapter |
| **D. Penrose-Hameroff Orch-OR (Microtubule Gravity Collapse)** | Gravitational self-energy $E_G$ superposition spacetime separation; $\\tau \\approx \\hbar / E_G$ | Tubulin qubit lattices isolated inside dendritic cytoskeleton | **Critical Collision (-)**: Requires $>10^{-2}\\text{ s}$ coherence at 310 K against $\\tau_d \\sim 10^{-13}\\text{ s}$ Debye thermal screening | Speculative; lacks reproducible room-temperature macroscopic qubit evidence in vivo | **Severe (-)** — Violates thermal decoherence budget by $\\sim 11$ orders of magnitude |

---

## 3. Pareto Frontier & Dominance Analysis

* **Strictly Dominated (\`Option D: Orch-OR\`):** Dominated along **Energetic & Operational Cost** and **Empirical Access**. Max Tegmark’s decoherence calculations ($\\tau_{\\text{decohere}} \\sim 10^{-13}\\text{–}10^{-20}\\text{ s}$ for ions and microtubules at 310 K) collide destructively with the $25\\text{–}100\\text{ ms}$ neural integration window needed for conscious imagination.
* **Pareto Frontier (\`Option A\` + \`Option B\` + \`Option C\` epistemic layer):**
  * **Option A (Variational Free Energy)** dominates on normative counterfactual planning ($G(\\pi)$) and Markov blanket modularity.
  * **Option B (Neural Field Attractors)** dominates on continuous physical implementation of cortical wave dynamics.
  * **Option C (QBism / Quantum Contextuality)** occupies a specialized Pareto niche when modeling **non-commutative human cognitive order effects** (quantum-like probability interference in human judgment using Hilbert-space math without claiming biological qubits).

---

## 4. Recommended Selection & Guardrails

**Recommended Synthesis:** Couple **Active Inference / Expected Free Energy (\`Option A\`)** as the normative control functional over **Stochastic Neural Field Attractors (\`Option B\`)**, optionally augmenting human ambiguity/contextuality modeling with **Quantum-Like Hilbert Epistemic Operators (\`Option C\`)**.

* **Guardrail 1 (Anti-Conflation):** Explicitly distinguish *quantum-like cognitive Hilbert spaces* (mathematical non-commutativity of Sequential Prompts $[A, B] \\ne 0$) from *physical quantum entanglement* in brain tissue.
* **Guardrail 2 (Horizon Bounding):** Cap counterfactual policy depth using adaptive Expected Free Energy pruning ($\\Delta G$ threshold) to prevent combinatorial tree blowup.`,
  },
];
