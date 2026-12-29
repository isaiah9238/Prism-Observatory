---
name: prism-skill
title: "Prism: Operational Guidelines, Facet Definitions & Convergence Schemas"
version: 1.0.0
schemaVersion: "2026.1"
parentSkill: "skill://prism-skill/SKILL.md"
category: reasoning-and-synthesis
---

# Prism Skill Operational Guidelines

This reference defines the canonical facet lenses, cross-facet interference evaluation protocol, and strict output schemas for `prism-skill`. It aligns the skill specification with The Prism Studio (`prismSkill.ts` / `types.ts`) and SkillRegistry standards.

---

## 1. Epistemic & Refraction Invariants

1. **Orthogonality During Refraction:** During Step 2 (Refract across facets), analyze each lens in isolation. Do not resolve tensions or blend architectural fixes inside individual facet sections; keep trade-offs exposed until Step 3.
2. **No Dropped Couplings:** Every hard constraint or requirement captured in `incidentInput` must map to at least one facet and survive into the converged deliverable.
3. **Deterministic Convergence:** Step 4 must emit strictly **one** requested mode (`unified-architecture`, `tradeoff-matrix`, or `executable-spec`). Do not mix partial deliverables across modes unless explicitly instructed.
4. **Grounded Claims Only:** Never claim unexecuted file writes, network calls, runtime benchmarks, or external state changes inside a Prism analysis.

---

## 2. Canonical Facet Definitions

When custom `facets` are omitted, decompose `incidentInput` across the four default spectral lenses:

### 2.1 `geometry` — Geometry and Invariants (Violet Band)
- **Scope:** Spatial topology, coordinate systems, dimensional bounds, data structures, mathematical symmetries, and state invariants.
- **Required Outputs:**
  - Core structural representation (e.g., graph, manifold, tensor shape, schema tree).
  - Hard invariants (`I1..In`) that must hold across all state transitions (e.g., conservation laws, manifold watertightness, deterministic hashing, referential integrity).
  - Boundary conditions and degenerate edge cases.

### 2.2 `system_arch` — System and Code Architecture (Blue Band)
- **Scope:** Module boundaries, runtime execution contexts (client vs. server, worker threads, MCP servers), state flow, interface contracts, and dependency graphs.
- **Required Outputs:**
  - Component/module decomposition and ownership boundaries.
  - Data and control flow pipelines (inputs -> transformations -> persistence/emit).
  - External integrations, storage backends (e.g., OPFS, Firestore, local memory), and failure/fallback paths.

### 2.3 `energetic_cost` — Energetic and Operational Cost (Green Band)
- **Scope:** Compute complexity, memory footprint, GPU/CPU frame budgets, network payload size, latency targets, and financial/cloud cost bounds.
- **Required Outputs:**
  - Time and space complexity bounds (Big-O or concrete buffer/token limits).
  - Local-first and zero-marginal-cost execution viability.
  - Bottleneck identification (e.g., shader draw calls, context window saturation, serialization overhead).

### 2.4 `human_access` — Human and Open Access (Amber Band)
- **Scope:** Cognitive load, UI/UX ergonomics, single-handed/low-friction interaction, inspectability, data portability, and freedom from artificial paywalls or vendor lock-in.
- **Required Outputs:**
  - Operator mental model and progressive disclosure of controls.
  - Ownership and exportability (plain-text Markdown, JSON, open formats).
  - Accessibility, failure transparency, and recovery ergonomics.

---

## 3. Cross-Facet Interference Protocol

In Step 3, evaluate pairwise interactions across all active facets before converging:

### 3.1 Interference Classification
- **Constructive Reinforcement (`+`):** Two facets naturally align and simplify the design (e.g., local-first OPFS storage in `energetic_cost` directly reinforces user data ownership in `human_access`).
- **Destructive Tension (`-`):** Satisfying one facet degrades another (e.g., high-resolution 3D mesh fidelity in `geometry` exceeds client WebGL memory/frame budgets in `energetic_cost`).
- **Coupled Dependency (`~`):** A change in one facet requires an explicit adapter or invariant bridge in another (e.g., asynchronous worker state in `system_arch` requires deterministic interpolation in `geometry`).

### 3.2 Mandatory Tension Resolution Rule
Every Destructive Tension (`-`) identified in Step 3 **must** include:
1. **Conflicting Facets:** Exact pair (`facet_a` <-> `facet_b`).
2. **Root Mechanism:** Why the two constraints collide.
3. **Resolution Strategy:** The concrete architectural compromise, bound, or decoupling mechanism applied in Step 4.

---

## 4. Convergence Output Mode Schemas

Step 4 must conform to the structure of the selected `recombineMode`:

### 4.1 `unified-architecture` (Default)
Use when synthesizing a cohesive system design or cross-disciplinary blueprint.
- **1. System Overview & Core Invariants:** Single-paragraph synthesis + numbered list of preserved invariants.
- **2. Layered Component Topology:** ASCII/Markdown structural diagram and module-by-module responsibilities.
- **3. Resolved Interference Decisions:** How each Step 3 tension is structurally absorbed into the architecture.
- **4. End-to-End Execution Flow:** Step-by-step lifecycle from input capture to output/persistence.

### 4.2 `tradeoff-matrix`
Use when comparing candidate designs, implementation paths, or architectural options against the refracted facets.
- **1. Evaluation Axes:** Summary of the active facets and weighting criteria.
- **2. Multi-Facet Comparison Table:** Markdown table with columns: `Option | Geometry & Invariants | System Architecture | Energetic Cost | Human & Open Access | Net Interference Risk`.
- **3. Pareto Frontier & Dominance Analysis:** Which options are strictly dominated and why.
- **4. Recommended Selection & Guardrails:** Chosen path plus concrete mitigations for its weakest facet.

### 4.3 `executable-spec`
Use when the output must drive immediate code generation, schema validation, or agent execution.
- **1. Interface & Data Contracts:** Exact TypeScript interfaces, JSON Schemas, or formal state definitions.
- **2. Deterministic Execution Pipeline:** Ordered preconditions, state transitions, and postconditions.
- **3. Invariant Assertions & Error Handling:** Explicit validation checks, fallback triggers, and failure codes.
- **4. Verification Checklist:** Concrete acceptance criteria mapped 1-to-1 to the Step 2 facets.

---

## 5. Failure Modes to Guard Against

1. **Premature Blending:** Solving architecture inside the `geometry` section or discussing UX inside `energetic_cost`.
2. **Phantom Convergence:** Producing a Step 4 design that ignores a Destructive Tension (`-`) flagged in Step 3.
3. **Mode Drift:** Outputting a comparison table when `executable-spec` was requested, or prose essays when `tradeoff-matrix` was requested.
4. **Domain Overreach:** Writing long mathematical derivations when the task belongs to `polymathic-technical-synthesis`.
