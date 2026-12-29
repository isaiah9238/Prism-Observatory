---
name: prism-skill
description: Decomposes a complex system, architecture, or problem statement across orthogonal facets and converges them into a unified-architecture, tradeoff-matrix, or executable-spec output. Use when refracting coupled requirements into distinct lenses with explicit interference checks and structured convergence modes.
---

# prism-skill

Decomposes a coupled problem or system into explicit facets, checks cross-facet tensions or reinforcements, and converges the analysis into a single target deliverable format.

## When to Use

- Refracting a system, module, or problem statement across multiple perspectives or facets.
- Resolving conflicting constraints (such as geometry, runtime/compute footprint, architecture, and human usability) into one cohesive design.
- Generating a `unified-architecture`, `tradeoff-matrix`, or `executable-spec` from multi-dimensional requirements.

## Steps

1. **Capture the subject**: Isolate the core entity, problem, or artifact (`incidentInput`) and note any hard constraints without dropping coupled requirements.
2. **Refract across facets**: Analyze the subject independently across each requested facet, or across these four default lenses (see `guidelines.md` for canonical facet definitions and `schema.json` for payload contracts):
   - **Geometry and Invariants**: Spatial or structural layout, data shapes, and core invariants.
   - **System and Code Architecture**: Runtime boundaries, module responsibilities, state flow, and dependencies.
   - **Energetic and Operational Cost**: Compute, memory, latency, local-first execution, and cost bounds.
   - **Human and Open Access**: Ergonomics, clarity, ownership, and frictionless usability.
3. **Check cross-facet interference**: Identify where facets reinforce one another or collide (for example, heavy rendering or compute load conflicting with memory budgets, latency, or ergonomic constraints) and explain how the tension is handled per `guidelines.md`.
4. **Converge into the requested mode**: Produce the final deliverable strictly in one mode (`unified-architecture` by default, or `tradeoff-matrix` or `executable-spec` when specified), resolving the interferences found in step 3 and adhering to the mode schemas in `guidelines.md` and `schema.json`.

## Gotchas

- Avoid blending facets prematurely during step 2; keep each lens distinct so trade-offs stay visible.
- Defer general first-principles mathematical or cross-domain formalisms to `polymathic-technical-synthesis` when that is the primary task.
- Do not claim external file writes, network calls, or runtime execution that did not occur.
