'use client';

import React, {useState} from 'react';
import {
  CANONICAL_FACETS,
  PrismFacetId,
  PrismStructuredPayload,
  RecombineMode,
} from '@/lib/prism-types';
import {ScientificMarkdown} from './scientific-markdown';

interface PrismRefractionViewProps {
  prism: PrismStructuredPayload;
  recombineMode: RecombineMode;
}

const FACET_ACCENT_STYLES: Record<
  PrismFacetId,
  {border: string; headerText: string; rayStroke: string}
> = {
  geometry: {
    border: 'border-violet-300/70 dark:border-violet-500/35',
    headerText: 'text-violet-700 dark:text-violet-300',
    rayStroke: '#A78BFA',
  },
  system_arch: {
    border: 'border-sky-300/70 dark:border-sky-500/35',
    headerText: 'text-sky-700 dark:text-sky-300',
    rayStroke: '#38BDF8',
  },
  energetic_cost: {
    border: 'border-emerald-300/70 dark:border-emerald-500/35',
    headerText: 'text-emerald-700 dark:text-emerald-300',
    rayStroke: '#34D399',
  },
  human_access: {
    border: 'border-amber-300/70 dark:border-amber-500/35',
    headerText: 'text-amber-700 dark:text-amber-300',
    rayStroke: '#FBBF24',
  },
};

const FACET_SHORT_NAMES: Record<PrismFacetId, string> = {
  geometry: 'Geometry & Invariants',
  system_arch: 'System Architecture',
  energetic_cost: 'Energetic Cost',
  human_access: 'Human & Open Access',
};

export function PrismRefractionView({prism, recombineMode}: PrismRefractionViewProps) {
  const [activeLensFilter, setActiveLensFilter] = useState<'all' | PrismFacetId>('all');

  const visibleFacets =
    activeLensFilter === 'all'
      ? CANONICAL_FACETS
      : CANONICAL_FACETS.filter((f) => f.id === activeLensFilter);

  return (
    <div className="space-y-8">
      {/* Interactive SVG Optical Refraction Diagram */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080C14] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Spectral Refraction & Convergence Optics
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any spectral band to isolate its orthogonal lens analysis before cross-facet interference convergence
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setActiveLensFilter('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeLensFilter === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              All 4 Lenses
            </button>
            {CANONICAL_FACETS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveLensFilter(f.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeLensFilter === f.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {f.wavelengthNm}
              </button>
            ))}
          </div>
        </div>

        <svg
          viewBox="0 0 880 190"
          className="w-full h-auto max-h-[195px] select-none"
          role="img"
          aria-label="Prism 4-facet optical refraction diagram"
        >
          {/* Incident Input Beam */}
          <line
            x1="24"
            y1="102"
            x2="215"
            y2="96"
            stroke="currentColor"
            className="text-slate-700 dark:text-slate-200"
            strokeWidth="2.6"
          />
          <text
            x="28"
            y="86"
            className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono"
          >
            Step 1 · Incident Input
          </text>

          {/* Dispersive Prism Polygon */}
          <polygon
            points="240,26 196,158 296,158"
            className="fill-cyan-500/10 stroke-cyan-600 dark:stroke-cyan-400"
            strokeWidth="1.6"
          />

          {/* 4 Spectral Refracted Rays */}
          {(
            [
              {id: 'geometry', yMid: 38, label: '405 nm · Geometry & Invariants'},
              {id: 'system_arch', yMid: 76, label: '470 nm · System Architecture'},
              {id: 'energetic_cost', yMid: 114, label: '532 nm · Energetic Cost'},
              {id: 'human_access', yMid: 152, label: '590 nm · Human & Open Access'},
            ] as const
          ).map((ray) => {
            const isSelected = activeLensFilter === 'all' || activeLensFilter === ray.id;
            const strokeColor = FACET_ACCENT_STYLES[ray.id].rayStroke;
            return (
              <g
                key={ray.id}
                onClick={() =>
                  setActiveLensFilter((prev) => (prev === ray.id ? 'all' : ray.id))
                }
                className="cursor-pointer"
                opacity={isSelected ? 1 : 0.25}
              >
                <line
                  x1="264"
                  y1="96"
                  x2="555"
                  y2={ray.yMid}
                  stroke={strokeColor}
                  strokeWidth={activeLensFilter === ray.id ? 3.2 : 2.1}
                />
                <line
                  x1="555"
                  y1={ray.yMid}
                  x2="705"
                  y2="96"
                  stroke={strokeColor}
                  strokeWidth={activeLensFilter === ray.id ? 2.6 : 1.6}
                  strokeDasharray="4 3"
                />
                <circle cx="555" cy={ray.yMid} r="4.5" fill={strokeColor} />
                <text
                  x="355"
                  y={ray.yMid - 6}
                  fill={strokeColor}
                  className="text-[11px] font-mono"
                >
                  {ray.label}
                </text>
              </g>
            );
          })}

          {/* Step 3 Interference Plane */}
          <line
            x1="555"
            y1="18"
            x2="555"
            y2="172"
            className="stroke-slate-400/50 dark:stroke-slate-600"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
          <text
            x="512"
            y="184"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
          >
            Step 3 · Interference (+ / - / ~)
          </text>

          {/* Convergence Collector Lens & Recombined Deliverable Beam */}
          <ellipse
            cx="708"
            cy="96"
            rx="10"
            ry="52"
            className="fill-cyan-500/10 stroke-cyan-600 dark:stroke-cyan-400"
            strokeWidth="1.5"
          />
          <line
            x1="718"
            y1="96"
            x2="856"
            y2="96"
            className="stroke-cyan-600 dark:stroke-cyan-400"
            strokeWidth="3"
          />
          <text
            x="726"
            y="80"
            className="fill-cyan-700 dark:fill-cyan-300 text-[11px] font-mono"
          >
            Step 4 · {recombineMode}
          </text>
        </svg>
      </div>

      {/* Step 01: Incident Capture & Preserved Invariants */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            01. Incident Subject & Hard Invariants
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-4xl">
            {prism.incidentSubject}
          </p>
        </div>

        {prism.invariants.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prism.invariants.map((inv) => (
              <div
                key={inv.id}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                    {inv.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-slate-800 dark:text-slate-200 font-medium">
                    {inv.statement}
                  </span>
                </div>
                <div className="rounded bg-slate-50 dark:bg-slate-950/80 px-3 py-2 overflow-x-auto border border-slate-200/70 dark:border-slate-800/80">
                  <ScientificMarkdown
                    compact
                    content={`$$${inv.formalExpression.replace(/^\$\$|\$\$$/g, '')}$$`}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step 02: Orthogonal 4-Facet Refraction */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            02. Orthogonal Spectral Facet Refraction
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Each lens is analyzed in strict isolation to keep geometric, architectural, thermodynamic, and epistemic trade-offs visible
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleFacets.map((meta) => {
            const facetData = prism.facets[meta.id];
            const accent = FACET_ACCENT_STYLES[meta.id];
            if (!facetData) return null;

            return (
              <div
                key={meta.id}
                className={`rounded-xl border ${accent.border} bg-white dark:bg-slate-900/60 p-5 flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span>{meta.bandLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{meta.wavelengthNm}</span>
                    </div>
                    <h4 className={`text-base font-semibold mt-0.5 ${accent.headerText}`}>
                      {meta.name}
                    </h4>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Structural Representation
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {facetData.structuralRepresentation}
                    </p>
                  </div>

                  {facetData.invariantsOrBounds.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Key Invariants & Complexity Bounds
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {facetData.invariantsOrBounds.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Isolated Lens Synthesis
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {facetData.detailedAnalysis}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Boundary Limit:{' '}
                  </span>
                  {facetData.boundaryConditions}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 03: Pairwise Cross-Facet Interference Matrix */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            03. Cross-Facet Interference Protocol
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Explicit evaluation of Constructive Reinforcements (+), Destructive Tensions (-), and Coupled Dependencies (~)
          </p>
        </div>

        <div className="space-y-3.5">
          {prism.interferences.map((inter) => {
            const labelInfo =
              inter.kind === '-'
                ? {
                    glyph: '✖ Destructive Tension (-)',
                    tone: 'text-rose-700 dark:text-rose-400',
                    border: 'border-rose-300/70 dark:border-rose-500/30',
                  }
                : inter.kind === '+'
                ? {
                    glyph: '● Constructive Reinforcement (+)',
                    tone: 'text-emerald-700 dark:text-emerald-400',
                    border: 'border-emerald-300/70 dark:border-emerald-500/30',
                  }
                : {
                    glyph: '▲ Coupled Dependency (~)',
                    tone: 'text-amber-700 dark:text-amber-400',
                    border: 'border-amber-300/70 dark:border-amber-500/30',
                  };

            return (
              <div
                key={inter.id}
                className={`rounded-xl border ${labelInfo.border} bg-white dark:bg-slate-900/60 p-4 space-y-2.5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className={`font-mono font-semibold ${labelInfo.tone}`}>
                    {inter.id} · {labelInfo.glyph}
                  </span>
                  <span className="font-mono text-slate-600 dark:text-slate-300">
                    {FACET_SHORT_NAMES[inter.facetA]} ↔ {FACET_SHORT_NAMES[inter.facetB]}
                  </span>
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {inter.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs">
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      Root Mechanism
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {inter.rootMechanism}
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                      Architectural Resolution Strategy
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {inter.resolutionStrategy}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
