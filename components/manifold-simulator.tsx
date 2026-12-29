'use client';

import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Pause, Play, RotateCcw, ArrowUpRight} from 'lucide-react';
import {RecombineMode, ResearchDomainPillar} from '@/lib/prism-types';

type SimRegime = 'branching' | 'entanglement' | 'imagination';

interface ManifoldSimulatorProps {
  isDark: boolean;
  onLaunchResearchFromState: (payload: {
    title: string;
    incidentInput: string;
    hardConstraints: string[];
    domainPillar: ResearchDomainPillar;
    recombineMode: RecombineMode;
  }) => void;
}

export function ManifoldSimulator({
  isDark,
  onLaunchResearchFromState,
}: ManifoldSimulatorProps) {
  const [regime, setRegime] = useState<SimRegime>('branching');
  const [isRunning, setIsRunning] = useState(true);

  // Physical & information-geometric parameters
  const [decoherenceRate, setDecoherenceRate] = useState(0.38); // Γ_d normalized [0.05 .. 1.00]
  const [entanglementAngle, setEntanglementAngle] = useState(0.79); // θ ∈ [0.05 .. 1.57] rad (π/4 = maximal Bell state)
  const [counterfactualPrecision, setCounterfactualPrecision] = useState(1.35); // Π_cf ∈ [0.20 .. 2.50]
  const [pruningThreshold, setPruningThreshold] = useState(2.4); // ΔG_max ∈ [0.60 .. 5.00] nats
  const [selectedBoundaryNode, setSelectedBoundaryNode] = useState<number>(3);
  const [cursorCoords, setCursorCoords] = useState<{x: number; y: number} | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<number>(0);

  // Derived invariant metrics (deterministic math, tabular-nums ready)
  const metrics = useMemo(() => {
    const p = Math.pow(Math.cos(entanglementAngle * 0.5), 2);
    const q = Math.max(1e-6, Math.min(1 - 1e-6, p));
    // Effective purity / entanglement modulated by environmental decoherence
    const coherenceFactor = Math.exp(-decoherenceRate * 0.55);
    const mixedP = 0.5 + (q - 0.5) * coherenceFactor;
    const vonNeumannEntropy = -(
      mixedP * Math.log(mixedP) +
      (1 - mixedP) * Math.log(1 - mixedP)
    );

    // Bell-CHSH parameter S = 2√2 * sin(2θ) * coherenceFactor
    const rawBell = 2 * Math.SQRT2 * Math.sin(entanglementAngle) * coherenceFactor;
    const chshValue = Math.max(0, rawBell);
    const violatesBell = chshValue > 2.0;

    // Variational Free Energy F = Complexity (KL) - Accuracy
    const klComplexity = 0.42 * counterfactualPrecision + 0.28 * (1 / Math.max(0.2, pruningThreshold));
    const accuracyTerm = 1.65 * Math.tanh(counterfactualPrecision * 0.75) * coherenceFactor;
    const freeEnergy = Math.max(0.08, 1.95 + klComplexity - accuracyTerm);

    // Surviving counterfactual rollouts out of 16 candidate trajectories
    const survivingBranches = Math.max(
      2,
      Math.min(16, Math.round((pruningThreshold / 5.0) * 14 * (1 / Math.sqrt(counterfactualPrecision * 0.7))))
    );

    return {
      vonNeumannEntropy,
      chshValue,
      violatesBell,
      coherenceFactor,
      freeEnergy,
      survivingBranches,
    };
  }, [decoherenceRate, entanglementAngle, counterfactualPrecision, pruningThreshold]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    const render = () => {
      if (isRunning) {
        phaseRef.current += 0.018;
      }
      const t = phaseRef.current;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        animId = requestAnimationFrame(render);
        return;
      }
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      const W = rect.width;
      const H = rect.height;

      // Clean scientific instrument canvas background
      ctx.fillStyle = isDark ? '#070A11' : '#F8FAFC';
      ctx.fillRect(0, 0, W, H);

      // Precision coordinate grid
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      const gridStep = 40;
      for (let gx = gridStep; gx < W; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < H; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      if (regime === 'branching') {
        // Everettian Hilbert-Space Branching Tree & Pointer-Basis Decoherence Envelopes
        const originX = 56;
        const originY = H * 0.5;
        const maxDepth = 4;
        const segW = (W - 120) / maxDepth;

        const drawBranch = (
          x0: number,
          y0: number,
          depth: number,
          ampWeight: number,
          spread: number,
          phaseSeed: number
        ) => {
          if (depth >= maxDepth) return;
          const x1 = x0 + segW;
          const splitOffset = spread * (0.62 + decoherenceRate * 0.35);

          const branches = [
            {dy: -splitOffset, weight: ampWeight * (0.52 + 0.14 * Math.sin(entanglementAngle))},
            {dy: splitOffset, weight: ampWeight * (0.48 - 0.14 * Math.sin(entanglementAngle))},
          ];

          branches.forEach((b, idx) => {
            const osc = Math.sin(t * 1.4 + phaseSeed + idx * 2.1) * (1 - decoherenceRate) * 9;
            const y1 = Math.max(28, Math.min(H - 28, y0 + b.dy + osc));

            // Interference halo between sibling branches when decoherence is low
            if (1 - decoherenceRate > 0.25) {
              ctx.strokeStyle = isDark
                ? `rgba(139, 92, 246, ${(1 - decoherenceRate) * 0.22})`
                : `rgba(109, 40, 217, ${(1 - decoherenceRate) * 0.18})`;
              ctx.lineWidth = 5 * b.weight;
              ctx.beginPath();
              ctx.moveTo(x0, y0);
              ctx.bezierCurveTo(x0 + segW * 0.45, y0, x0 + segW * 0.55, y1, x1, y1);
              ctx.stroke();
            }

            // Primary decoherent pointer trajectory
            ctx.strokeStyle =
              idx === 0
                ? isDark
                  ? `rgba(6, 182, 212, ${0.35 + b.weight * 0.65})`
                  : `rgba(8, 145, 178, ${0.4 + b.weight * 0.6})`
                : isDark
                ? `rgba(56, 189, 248, ${0.3 + b.weight * 0.6})`
                : `rgba(37, 99, 235, ${0.35 + b.weight * 0.6})`;
            ctx.lineWidth = Math.max(1.2, 4.2 * b.weight);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.bezierCurveTo(x0 + segW * 0.48, y0, x0 + segW * 0.52, y1, x1, y1);
            ctx.stroke();

            // Branch bifurcation vertex
            ctx.fillStyle = isDark ? '#E2E8F0' : '#0F172A';
            ctx.beginPath();
            ctx.arc(x1, y1, Math.max(2.2, 4.5 * b.weight), 0, Math.PI * 2);
            ctx.fill();

            if (depth === maxDepth - 1) {
              ctx.font = '11px monospace';
              ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.85)' : 'rgba(51, 65, 85, 0.9)';
              ctx.fillText(`|c|²=${b.weight.toFixed(3)}`, x1 + 8, y1 + 3);
            }

            drawBranch(x1, y1, depth + 1, b.weight, spread * 0.52, phaseSeed * 1.7 + idx + 1);
          });
        };

        // Incident pure state |Ψ_0⟩
        ctx.fillStyle = isDark ? '#22D3EE' : '#0891B2';
        ctx.beginPath();
        ctx.arc(originX, originY, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '11px monospace';
        ctx.fillStyle = isDark ? '#94A3B8' : '#334155';
        ctx.fillText('|Ψ₀⟩', 14, originY + 4);

        drawBranch(originX, originY, 0, 1.0, H * 0.22, 1.0);
      } else if (regime === 'entanglement') {
        // Holographic MERA Tensor Network & Ryu-Takayanagi Minimal Geodesic γ_A
        const cx = W * 0.5;
        const cy = H * 0.5;
        const R = Math.min(W, H) * 0.39;

        // AdS Boundary Circle
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(71, 85, 105, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        const numBoundary = 12;
        const boundaryPts: Array<{x: number; y: number; angle: number}> = [];
        for (let i = 0; i < numBoundary; i++) {
          const ang = (i / numBoundary) * Math.PI * 2 - Math.PI * 0.5;
          boundaryPts.push({
            x: cx + R * Math.cos(ang),
            y: cy + R * Math.sin(ang),
            angle: ang,
          });
        }

        // Layer 1 isometries & Layer 2 bulk coarse-grained tensors
        const midPts: Array<{x: number; y: number}> = [];
        for (let i = 0; i < 6; i++) {
          const ang = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI * 0.5 + Math.sin(t * 0.6 + i) * 0.03;
          midPts.push({
            x: cx + R * 0.56 * Math.cos(ang),
            y: cy + R * 0.56 * Math.sin(ang),
          });
        }

        const corePts: Array<{x: number; y: number}> = [];
        for (let i = 0; i < 3; i++) {
          const ang = (i / 3) * Math.PI * 2 - Math.PI * 0.5 - Math.cos(t * 0.5 + i) * 0.04;
          corePts.push({
            x: cx + R * 0.22 * Math.cos(ang),
            y: cy + R * 0.22 * Math.sin(ang),
          });
        }

        // Tensor network contraction edges
        ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.24)' : 'rgba(2, 132, 199, 0.25)';
        ctx.lineWidth = 1.1;
        boundaryPts.forEach((bp, idx) => {
          const targetMid = midPts[Math.floor(idx / 2) % midPts.length];
          ctx.beginPath();
          ctx.moveTo(bp.x, bp.y);
          ctx.lineTo(targetMid.x, targetMid.y);
          ctx.stroke();
        });
        midPts.forEach((mp, idx) => {
          const nextMp = midPts[(idx + 1) % midPts.length];
          ctx.beginPath();
          ctx.moveTo(mp.x, mp.y);
          ctx.lineTo(nextMp.x, nextMp.y);
          ctx.stroke();

          const targetCore = corePts[Math.floor(idx / 2) % corePts.length];
          ctx.beginPath();
          ctx.moveTo(mp.x, mp.y);
          ctx.lineTo(targetCore.x, targetCore.y);
          ctx.stroke();
        });

        // Ryu-Takayanagi Minimal Surface γ_A spanning selected boundary subsystem A
        const startIdx = selectedBoundaryNode % numBoundary;
        const span = Math.max(2, Math.min(6, Math.round((entanglementAngle / 1.57) * 5) + 1));
        const endIdx = (startIdx + span) % numBoundary;
        const pStart = boundaryPts[startIdx];
        const pEnd = boundaryPts[endIdx];

        ctx.strokeStyle = isDark ? '#22D3EE' : '#0891B2';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(pStart.x, pStart.y);
        ctx.quadraticCurveTo(
          cx * 0.72 + ((pStart.x + pEnd.x) * 0.5) * 0.28,
          cy * 0.72 + ((pStart.y + pEnd.y) * 0.5) * 0.28,
          pEnd.x,
          pEnd.y
        );
        ctx.stroke();
        ctx.setLineDash([]);

        // Highlight entangled arc on boundary
        ctx.strokeStyle = isDark ? 'rgba(167, 139, 250, 0.85)' : 'rgba(124, 58, 237, 0.85)';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, pStart.angle, pStart.angle + (span / numBoundary) * Math.PI * 2);
        ctx.stroke();

        // Draw tensor nodes
        midPts.forEach((mp) => {
          ctx.fillStyle = isDark ? '#38BDF8' : '#0284C7';
          ctx.fillRect(mp.x - 3.5, mp.y - 3.5, 7, 7);
        });
        corePts.forEach((cp) => {
          ctx.fillStyle = isDark ? '#A78BFA' : '#7C3AED';
          ctx.beginPath();
          ctx.arc(cp.x, cp.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        });

        boundaryPts.forEach((bp, idx) => {
          const inRegionA =
            (idx - startIdx + numBoundary) % numBoundary <= span;
          ctx.fillStyle = inRegionA
            ? isDark
              ? '#22D3EE'
              : '#0891B2'
            : isDark
            ? '#64748B'
            : '#94A3B8';
          ctx.beginPath();
          ctx.arc(bp.x, bp.y, inRegionA ? 5.5 : 4, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.font = '11px monospace';
        ctx.fillStyle = isDark ? '#22D3EE' : '#0E7490';
        ctx.fillText('γ_A (Ryu-Takayanagi Minimal Surface)', cx - 108, cy + R + 22);
      } else {
        // Counterfactual Imagination Manifold: Fisher-Rao Potential Wells & Expected Free Energy Rollouts
        const attractors = [
          {x: W * 0.28, y: H * 0.36, label: 'Present Belief μ₀', depth: 1.0},
          {x: W * 0.72, y: H * 0.3, label: 'Counterfactual Policy π₁', depth: 1.25},
          {x: W * 0.68, y: H * 0.72, label: 'Counterfactual Policy π₂', depth: 0.9},
        ];

        // Draw Fisher-Rao iso-free-energy contours around attractors
        attractors.forEach((att, idx) => {
          for (let ring = 1; ring <= 4; ring++) {
            const rad = ring * (20 + 6 * att.depth);
            ctx.strokeStyle =
              idx === 0
                ? isDark
                  ? `rgba(148, 163, 184, ${0.22 - ring * 0.04})`
                  : `rgba(71, 85, 105, ${0.2 - ring * 0.035})`
                : isDark
                ? `rgba(6, 182, 212, ${0.26 - ring * 0.045})`
                : `rgba(8, 145, 178, ${0.24 - ring * 0.04})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(
              att.x,
              att.y,
              rad * 1.2,
              rad * 0.85,
              idx * 0.5,
              0,
              Math.PI * 2
            );
            ctx.stroke();
          }
        });

        // Draw 16 candidate counterfactual imagination rollouts from μ₀
        const origin = attractors[0];
        for (let k = 0; k < 16; k++) {
          const survived = k < metrics.survivingBranches;
          const target = k % 2 === 0 ? attractors[1] : attractors[2];
          const spreadAngle = ((k - 7.5) / 16) * (2.2 / Math.sqrt(counterfactualPrecision));

          ctx.strokeStyle = survived
            ? isDark
              ? 'rgba(34, 211, 238, 0.72)'
              : 'rgba(8, 145, 178, 0.75)'
            : isDark
            ? 'rgba(244, 63, 94, 0.22)'
            : 'rgba(225, 29, 72, 0.22)';
          ctx.lineWidth = survived ? 1.8 : 1;
          if (!survived) ctx.setLineDash([3, 4]);

          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          const midX = (origin.x + target.x) * 0.5 + Math.sin(spreadAngle * 2.4 + t * 0.7) * 38;
          const midY = (origin.y + target.y) * 0.5 + spreadAngle * 95;
          const endX = survived ? target.x + spreadAngle * 18 : (origin.x + midX) * 0.54;
          const endY = survived ? target.y + spreadAngle * 18 : (origin.y + midY) * 0.54;
          ctx.quadraticCurveTo(midX, midY, endX, endY);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Attractor markers & labels
        attractors.forEach((att, idx) => {
          ctx.fillStyle =
            idx === 0
              ? isDark
                ? '#F8FAFC'
                : '#0F172A'
              : isDark
              ? '#22D3EE'
              : '#0891B2';
          ctx.beginPath();
          ctx.arc(att.x, att.y, 5.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '11px monospace';
          ctx.fillStyle = isDark ? '#CBD5E1' : '#1E293B';
          ctx.fillText(att.label, att.x - 52, att.y - 12);
        });
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [
    isDark,
    isRunning,
    regime,
    decoherenceRate,
    entanglementAngle,
    counterfactualPrecision,
    pruningThreshold,
    selectedBoundaryNode,
    metrics.survivingBranches,
  ]);

  const handleCanvasClick = () => {
    if (regime === 'entanglement') {
      setSelectedBoundaryNode((prev) => (prev + 1) % 12);
    }
  };

  const handleReset = () => {
    setDecoherenceRate(0.38);
    setEntanglementAngle(0.79);
    setCounterfactualPrecision(1.35);
    setPruningThreshold(2.4);
    setSelectedBoundaryNode(3);
  };

  const handleSendToResearch = () => {
    const pillarMap: Record<SimRegime, ResearchDomainPillar> = {
      branching: 'multiple-realities',
      entanglement: 'entanglement',
      imagination: 'physics-of-imagination',
    };
    const titleMap: Record<SimRegime, string> = {
      branching: `Decoherent Everettian Branching at Γ_d=${decoherenceRate.toFixed(2)}`,
      entanglement: `Holographic Entanglement & CHSH=${metrics.chshValue.toFixed(3)} Analysis`,
      imagination: `Counterfactual Free-Energy Rollouts (F=${metrics.freeEnergy.toFixed(3)} nats)`,
    };

    onLaunchResearchFromState({
      title: titleMap[regime],
      domainPillar: pillarMap[regime],
      recombineMode: 'unified-architecture',
      incidentInput: `Conduct a rigorous Prism deep research investigation into the active manifold state:
- Active Regime: ${regime.toUpperCase()}
- Environmental Decoherence Coupling (Γ_d): ${decoherenceRate.toFixed(2)}
- Entanglement Angle (θ): ${entanglementAngle.toFixed(2)} rad (Von Neumann Entropy S(ρ_A) = ${metrics.vonNeumannEntropy.toFixed(4)} nats; Bell-CHSH correlator S = ${metrics.chshValue.toFixed(4)})
- Counterfactual Precision Gating (Π_cf): ${counterfactualPrecision.toFixed(2)} with Expected Free Energy pruning ΔG_max = ${pruningThreshold.toFixed(2)} nats (Variational Free Energy F = ${metrics.freeEnergy.toFixed(4)} nats, ${metrics.survivingBranches}/16 surviving trajectories).

Analyze the exact mathematical laws governing this parameter regime and connect physical branching/entanglement invariants to counterfactual predictive world-modeling.`,
      hardConstraints: [
        `Account for observed Bell-CHSH regime (${metrics.violatesBell ? 'Quantum non-local violation > 2.0' : 'Decohered classical bound ≤ 2.0'}).`,
        `Preserve Von Neumann entropy bound S(ρ_A) = ${metrics.vonNeumannEntropy.toFixed(4)} nats and relativistic no-signaling.`,
        `Explain thermodynamic cost of pruning ${16 - metrics.survivingBranches} suboptimal counterfactual trajectories.`,
      ],
    });
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 overflow-hidden">
      {/* Instrument Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Coupled Phase-Space & Entanglement Simulator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive calibration across Hilbert branching, MERA holographic geometry, and Fisher-Rao imagination manifolds
          </p>
        </div>

        {/* Segmented Regime Selector */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          {(
            [
              {id: 'branching', label: 'Branching Realities'},
              {id: 'entanglement', label: 'Entanglement Bulk'},
              {id: 'imagination', label: 'Imagination Manifold'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRegime(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                regime === tab.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Split Console: Left Parameter Column + Main Canvas Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Control Column */}
        <div className="lg:col-span-4 p-5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label
                  htmlFor="slider-decoherence"
                  className="font-medium text-slate-700 dark:text-slate-300"
                >
                  Environmental Decoherence (Γ_d)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-cyan-300">
                  {decoherenceRate.toFixed(2)}
                </span>
              </div>
              <input
                id="slider-decoherence"
                type="range"
                min={0.05}
                max={1.0}
                step={0.01}
                value={decoherenceRate}
                onChange={(e) => setDecoherenceRate(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 dark:accent-cyan-400 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Controls pointer-basis diagonalization and off-diagonal interference suppression.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label
                  htmlFor="slider-entanglement"
                  className="font-medium text-slate-700 dark:text-slate-300"
                >
                  Entanglement Mixing Angle (θ)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-cyan-300">
                  {entanglementAngle.toFixed(2)} rad
                </span>
              </div>
              <input
                id="slider-entanglement"
                type="range"
                min={0.05}
                max={1.57}
                step={0.01}
                value={entanglementAngle}
                onChange={(e) => setEntanglementAngle(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 dark:accent-cyan-400 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Maximal Bell state occurs near π/2 (1.57 rad), driving CHSH toward 2√2.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label
                  htmlFor="slider-precision"
                  className="font-medium text-slate-700 dark:text-slate-300"
                >
                  Counterfactual Precision (Π_cf)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-cyan-300">
                  {counterfactualPrecision.toFixed(2)}
                </span>
              </div>
              <input
                id="slider-precision"
                type="range"
                min={0.2}
                max={2.5}
                step={0.05}
                value={counterfactualPrecision}
                onChange={(e) => setCounterfactualPrecision(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 dark:accent-cyan-400 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Inverse variance on Fisher-Rao belief geodesics during offline mental simulation.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label
                  htmlFor="slider-pruning"
                  className="font-medium text-slate-700 dark:text-slate-300"
                >
                  Free-Energy Pruning Cap (ΔG_max)
                </label>
                <span className="font-mono tabular-nums text-slate-900 dark:text-cyan-300">
                  {pruningThreshold.toFixed(2)} nats
                </span>
              </div>
              <input
                id="slider-pruning"
                type="range"
                min={0.6}
                max={5.0}
                step={0.1}
                value={pruningThreshold}
                onChange={(e) => setPruningThreshold(parseFloat(e.target.value))}
                className="w-full accent-cyan-600 dark:accent-cyan-400 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Thermodynamic cutoff discarding high-surprise counterfactual policies.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isRunning ? 'Pause Simulation' : 'Resume Simulation'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <button
              type="button"
              onClick={handleSendToResearch}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition-colors whitespace-nowrap shrink-0"
            >
              Investigate State in Deep Research
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Canvas Viewport */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="relative flex-1 min-h-[340px]">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setCursorCoords({
                  x: (e.clientX - r.left) / Math.max(1, r.width),
                  y: (e.clientY - r.top) / Math.max(1, r.height),
                });
              }}
              onMouseLeave={() => setCursorCoords(null)}
              className="w-full h-full min-h-[340px] block cursor-crosshair"
            />
            <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>
                {regime === 'branching' &&
                  'Projective Hilbert Space P(H_S ⊗ H_E) · Everettian Pointer Split'}
                {regime === 'entanglement' &&
                  'Poincaré AdS Disk · Click canvas to rotate boundary region A'}
                {regime === 'imagination' &&
                  'Riemannian Belief Surface (M, g_ij) · Active Inference Rollouts'}
              </span>
              {cursorCoords && (
                <span className="tabular-nums">
                  ξ=({cursorCoords.x.toFixed(3)}, {cursorCoords.y.toFixed(3)})
                </span>
              )}
            </div>
          </div>

          {/* 4-Column Quantitative Invariant Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 divide-x divide-y sm:divide-y-0 divide-slate-200 dark:divide-slate-800">
            <div className="p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Entanglement Entropy S(ρ_A)
              </div>
              <div className="mt-1 flex items-baseline">
                <span className="text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {metrics.vonNeumannEntropy.toFixed(4)}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 ml-1.5">
                  nats
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Max ln(2) = 0.6931
              </div>
            </div>

            <div className="p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Bell-CHSH Correlator |S|
              </div>
              <div className="mt-1 flex items-baseline">
                <span className="text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {metrics.chshValue.toFixed(3)}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 ml-1.5">
                  / 2.828
                </span>
              </div>
              <div
                className={`mt-0.5 text-[11px] font-mono ${
                  metrics.violatesBell
                    ? 'text-cyan-700 dark:text-cyan-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {metrics.violatesBell ? '● Non-Local Quantum' : '▲ Classical Bound ≤ 2'}
              </div>
            </div>

            <div className="p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Variational Free Energy F
              </div>
              <div className="mt-1 flex items-baseline">
                <span className="text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {metrics.freeEnergy.toFixed(3)}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 ml-1.5">
                  nats
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                ● Bounded ≥ -ln p(y)
              </div>
            </div>

            <div className="p-3.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Counterfactual Rollouts
              </div>
              <div className="mt-1 flex items-baseline">
                <span className="text-xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {metrics.survivingBranches}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 ml-1.5">
                  / 16 active
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {16 - metrics.survivingBranches} pruned by ΔG_max
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
