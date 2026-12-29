'use client';

import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Check,
  Download,
  FileJson,
  FileText,
  Layers,
  Loader2,
  Moon,
  Plus,
  Send,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import {
  CANONICAL_FACETS,
  RECOMBINE_MODES,
  RecombineMode,
  ResearchDomainPillar,
  ResearchEngineMode,
  ResearchInvestigation,
} from '@/lib/prism-types';
import {
  CURATED_RESEARCH_PROMPTS,
  INITIAL_REFERENCE_STUDIES,
} from '@/lib/prism-presets';
import {ScientificMarkdown} from './scientific-markdown';
import {PrismRefractionView} from './prism-refraction-view';
import {ManifoldSimulator} from './manifold-simulator';

type ActiveSection = 'studio' | 'simulator' | 'protocol' | 'archive';
type ReportSubTab = 'deliverable' | 'refraction' | 'steps';

const STORAGE_KEY = 'prism_deep_research_investigations_v1';
const SESSION_KEY = 'prism_client_session_token_v1';
const THEME_KEY = 'prism_theme_preference_v1';

const PILLAR_LABELS: Record<ResearchDomainPillar, string> = {
  'triad-synthesis': 'Realities × Entanglement × Imagination',
  'multiple-realities': 'Multiple Realities & Branching',
  entanglement: 'Quantum Entanglement & Geometry',
  'physics-of-imagination': 'Math & Physics of Imagination',
};

const ENGINE_OPTIONS: Array<{
  id: ResearchEngineMode;
  label: string;
  timing: string;
  description: string;
}> = [
  {
    id: 'prism-rapid-carbon',
    label: 'Rapid Prism Refraction',
    timing: '~20s · Synchronous',
    description:
      'Gemini 4 Carbon high-depth 4-facet orthogonal decomposition, pairwise interference matrix, and converged deliverable.',
  },
  {
    id: 'deep-research-preview-04-2026',
    label: 'Deep Research Agent',
    timing: '2–5 min · Background',
    description:
      'Autonomous multi-step literature search, source URL inspection, and Python sandbox verification.',
  },
  {
    id: 'deep-research-max-preview-04-2026',
    label: 'Deep Research Max',
    timing: '4–8 min · Exhaustive',
    description:
      'Maximum exhaustiveness autonomous investigation across physics, mathematics, and neuroscience corpora.',
  },
];

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], {type: mimeType});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ObservatoryWorkspace() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('studio');
  const [isDark, setIsDark] = useState(true);
  const [sessionToken, setSessionToken] = useState('');

  // Saved + active investigations (local-first storage)
  const [investigations, setInvestigations] = useState<ResearchInvestigation[]>(
    INITIAL_REFERENCE_STUDIES
  );
  const [selectedId, setSelectedId] = useState<string>(INITIAL_REFERENCE_STUDIES[0].id);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Composer state
  const [showComposer, setShowComposer] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [incidentInput, setIncidentInput] = useState(
    CURATED_RESEARCH_PROMPTS[0].incidentInput
  );
  const [hardConstraints, setHardConstraints] = useState<string[]>(
    CURATED_RESEARCH_PROMPTS[0].hardConstraints
  );
  const [newConstraintDraft, setNewConstraintDraft] = useState('');
  const [domainPillar, setDomainPillar] =
    useState<ResearchDomainPillar>('triad-synthesis');
  const [recombineMode, setRecombineMode] =
    useState<RecombineMode>('unified-architecture');
  const [engineMode, setEngineMode] =
    useState<ResearchEngineMode>('deep-research-preview-04-2026');
  const [collaborativePlanning, setCollaborativePlanning] = useState(false);
  const [enableVisualization, setEnableVisualization] = useState(true);

  // Active interaction actions
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefractingMatrix, setIsRefractingMatrix] = useState(false);
  const [planFeedbackDraft, setPlanFeedbackDraft] = useState('');
  const [isUpdatingPlan, setIsUpdatingPlan] = useState(false);
  const [followUpDraft, setFollowUpDraft] = useState('');
  const [isSendingFollowUp, setIsSendingFollowUp] = useState(false);
  const [reportSubTab, setReportSubTab] = useState<ReportSubTab>('deliverable');
  const [bannerError, setBannerError] = useState<string | null>(null);

  const composerRef = useRef<HTMLDivElement | null>(null);

  // Hydrate theme, session token, and localStorage archive once on mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        let token = localStorage.getItem(SESSION_KEY);
        if (!token) {
          token =
            'prism_' +
            Math.random().toString(36).slice(2) +
            '_' +
            Date.now().toString(36);
          localStorage.setItem(SESSION_KEY, token);
        }
        setSessionToken(token);

        const savedTheme = localStorage.getItem(THEME_KEY);
        const nextDark = savedTheme ? savedTheme === 'dark' : true;
        setIsDark(nextDark);
        document.documentElement.classList.toggle('dark', nextDark);

        const rawSaved = localStorage.getItem(STORAGE_KEY);
        if (rawSaved) {
          const parsed = JSON.parse(rawSaved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setInvestigations(parsed);
            setSelectedId(parsed[0].id);
          }
        }
      } catch {
        // Keep defaults if localStorage is unavailable
      } finally {
        setHasHydrated(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch {
      // ignore
    }
  };

  const persistInvestigations = useCallback((nextList: ResearchInvestigation[]) => {
    setInvestigations(nextList);
    try {
      // Omit heavy base64 images only if exceeding storage quota
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      try {
        const compact = nextList.map((item) => ({
          ...item,
          generatedImages: [],
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
      } catch {
        // ignore quota errors
      }
    }
  }, []);

  const activeInvestigation = useMemo(
    () =>
      investigations.find((inv) => inv.id === selectedId) ?? investigations[0] ?? null,
    [investigations, selectedId]
  );

  // Primitive polling targets for background Deep Research agent
  const pollingTarget = useMemo(() => {
    const inFlight = investigations.find(
      (inv) =>
        (inv.status === 'planning' || inv.status === 'researching') &&
        Boolean(inv.interactionId)
    );
    return {
      invId: inFlight?.id ?? '',
      interactionId: inFlight?.interactionId ?? '',
      status: inFlight?.status ?? '',
    };
  }, [investigations]);

  const pollingInvId = pollingTarget.invId;
  const pollingInteractionId = pollingTarget.interactionId;
  const pollingStatus = pollingTarget.status;

  // Background polling effect using strictly primitive dependencies
  useEffect(() => {
    if (!hasHydrated || !sessionToken || !pollingInvId || !pollingInteractionId) {
      return;
    }

    let cancelled = false;

    const pollOnce = async () => {
      try {
        const res = await fetch(
          `/api/research/status?id=${encodeURIComponent(
            pollingInteractionId
          )}&reattach=1`,
          {
            headers: {'x-prism-session': sessionToken},
          }
        );
        const data = await res.json();
        if (cancelled) return;

        if (!res.ok) {
          setInvestigations((prev) => {
            const next = prev.map((item) =>
              item.id === pollingInvId
                ? {
                    ...item,
                    status: 'failed' as const,
                    errorMessage: data.error || 'Failed to poll Deep Research status.',
                    updatedAt: new Date().toISOString(),
                  }
                : item
            );
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
              // ignore
            }
            return next;
          });
          return;
        }

        const upstream = String(data.upstreamStatus ?? '');
        setInvestigations((prev) => {
          const next = prev.map((item) => {
            if (item.id !== pollingInvId) return item;

            if (upstream === 'completed') {
              if (pollingStatus === 'planning') {
                return {
                  ...item,
                  status: 'awaiting_plan_approval' as const,
                  planMarkdown: String(data.reportMarkdown || item.planMarkdown || ''),
                  steps: Array.isArray(data.steps) ? data.steps : item.steps,
                  updatedAt: new Date().toISOString(),
                };
              }
              return {
                ...item,
                status: 'completed' as const,
                reportMarkdown: String(data.reportMarkdown || item.reportMarkdown || ''),
                steps: Array.isArray(data.steps) ? data.steps : item.steps,
                generatedImages: Array.isArray(data.generatedImages)
                  ? data.generatedImages
                  : item.generatedImages,
                updatedAt: new Date().toISOString(),
              };
            }

            if (upstream === 'failed' || upstream === 'cancelled') {
              return {
                ...item,
                status: 'failed' as const,
                errorMessage:
                  data.errorMessage || 'Deep Research Agent reported failure.',
                steps: Array.isArray(data.steps) ? data.steps : item.steps,
                updatedAt: new Date().toISOString(),
              };
            }

            // Still in_progress: update live thinking steps & partial output
            return {
              ...item,
              reportMarkdown:
                pollingStatus === 'researching' && data.reportMarkdown
                  ? String(data.reportMarkdown)
                  : item.reportMarkdown,
              steps:
                Array.isArray(data.steps) && data.steps.length > 0
                  ? data.steps
                  : item.steps,
              updatedAt: new Date().toISOString(),
            };
          });

          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      } catch {
        // Transient network hiccup; retry on next poll tick
      }
    };

    pollOnce();
    const timer = setInterval(pollOnce, 4500);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [
    hasHydrated,
    sessionToken,
    pollingInvId,
    pollingInteractionId,
    pollingStatus,
  ]);

  const handleLoadTemplate = (tplId: string) => {
    const found = CURATED_RESEARCH_PROMPTS.find((p) => p.id === tplId);
    if (!found) return;
    setTitleInput(found.title);
    setIncidentInput(found.incidentInput);
    setHardConstraints([...found.hardConstraints]);
    setDomainPillar(found.domainPillar);
    setRecombineMode(found.recommendedMode);
    setShowComposer(true);
    setActiveSection('studio');
  };

  const handleAddConstraint = () => {
    const trimmed = newConstraintDraft.trim();
    if (!trimmed) return;
    setHardConstraints((prev) => [...prev, trimmed]);
    setNewConstraintDraft('');
  };

  const handleRemoveConstraint = (idx: number) => {
    setHardConstraints((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleStartInvestigation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentInput.trim() || !sessionToken) return;

    setBannerError(null);
    setIsSubmitting(true);

    const derivedTitle =
      titleInput.trim() ||
      incidentInput.trim().slice(0, 72) + (incidentInput.trim().length > 72 ? '...' : '');
    const nowIso = new Date().toISOString();
    const newId = 'inv_' + Date.now().toString(36);

    try {
      const res = await fetch('/api/research/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-prism-session': sessionToken,
        },
        body: JSON.stringify({
          incidentInput: incidentInput.trim(),
          hardConstraints,
          domainPillar,
          recombineMode,
          engineMode,
          collaborativePlanning:
            engineMode !== 'prism-rapid-carbon' && collaborativePlanning,
          enableVisualization:
            engineMode !== 'prism-rapid-carbon' && enableVisualization,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setBannerError(data.error || 'Unable to launch research interaction.');
        setIsSubmitting(false);
        return;
      }

      const created: ResearchInvestigation = {
        id: newId,
        title: derivedTitle,
        incidentInput: incidentInput.trim(),
        hardConstraints: [...hardConstraints],
        domainPillar,
        recombineMode,
        engineMode,
        collaborativePlanning:
          engineMode !== 'prism-rapid-carbon' && collaborativePlanning,
        enableVisualization:
          engineMode !== 'prism-rapid-carbon' && enableVisualization,
        status: data.status,
        interactionId: data.interactionId,
        reportMarkdown: data.reportMarkdown || '',
        structuredPrism: data.structuredPrism,
        steps: Array.isArray(data.steps) ? data.steps : [],
        generatedImages: Array.isArray(data.generatedImages)
          ? data.generatedImages
          : [],
        followUps: [],
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      const updated = [created, ...investigations];
      persistInvestigations(updated);
      setSelectedId(created.id);
      setShowComposer(false);
      setReportSubTab(created.structuredPrism ? 'refraction' : 'deliverable');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Network error starting investigation.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePlanDecision = async (action: 'refine' | 'approve') => {
    if (!activeInvestigation || !activeInvestigation.interactionId || !sessionToken) {
      return;
    }
    if (action === 'refine' && !planFeedbackDraft.trim()) {
      setBannerError('Enter plan refinement instructions before clicking Refine Plan.');
      return;
    }

    setBannerError(null);
    setIsUpdatingPlan(true);

    try {
      const res = await fetch('/api/research/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-prism-session': sessionToken,
        },
        body: JSON.stringify({
          previousInteractionId: activeInvestigation.interactionId,
          action,
          feedback: planFeedbackDraft.trim(),
          engineMode: activeInvestigation.engineMode,
          enableVisualization: activeInvestigation.enableVisualization,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setBannerError(data.error || 'Failed to update research plan.');
        setIsUpdatingPlan(false);
        return;
      }

      // CRITICAL Dynamic Thread Continuation: switch interactionId to the newly minted child interaction ID
      const updated = investigations.map((item) =>
        item.id === activeInvestigation.id
          ? {
              ...item,
              interactionId: data.interactionId,
              status: (action === 'refine' ? 'planning' : 'researching') as
                | 'planning'
                | 'researching',
              steps: Array.isArray(data.steps) ? data.steps : item.steps,
              updatedAt: new Date().toISOString(),
            }
          : item
      );
      persistInvestigations(updated);
      setPlanFeedbackDraft('');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Failed to continue planning thread.'
      );
    } finally {
      setIsUpdatingPlan(false);
    }
  };

  const handleExtractPrismMatrix = async () => {
    if (!activeInvestigation || !activeInvestigation.reportMarkdown) return;
    setBannerError(null);
    setIsRefractingMatrix(true);

    try {
      const res = await fetch('/api/research/refract', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          incidentInput: activeInvestigation.incidentInput,
          hardConstraints: activeInvestigation.hardConstraints,
          recombineMode: activeInvestigation.recombineMode,
          reportMarkdown: activeInvestigation.reportMarkdown,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBannerError(data.error || 'Unable to extract structured Prism matrix.');
        setIsRefractingMatrix(false);
        return;
      }

      const updated = investigations.map((item) =>
        item.id === activeInvestigation.id
          ? {
              ...item,
              structuredPrism: data.structuredPrism,
              updatedAt: new Date().toISOString(),
            }
          : item
      );
      persistInvestigations(updated);
      setReportSubTab('refraction');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Error refracting report into Prism matrix.'
      );
    } finally {
      setIsRefractingMatrix(false);
    }
  };

  const handleAskFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInvestigation || !followUpDraft.trim()) return;
    setBannerError(null);
    setIsSendingFollowUp(true);

    const question = followUpDraft.trim();
    const latestInteractionId =
      activeInvestigation.followUps[activeInvestigation.followUps.length - 1]
        ?.interactionId || activeInvestigation.interactionId;

    try {
      const res = await fetch('/api/research/followup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-prism-session': sessionToken,
        },
        body: JSON.stringify({
          question,
          previousInteractionId: latestInteractionId,
          reportContext: activeInvestigation.reportMarkdown,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setBannerError(data.error || 'Follow-up inquiry failed.');
        setIsSendingFollowUp(false);
        return;
      }

      const turn = {
        id: 'fu_' + Date.now().toString(36),
        question,
        answer: String(data.answer ?? ''),
        interactionId: data.interactionId,
        createdAt: new Date().toISOString(),
      };

      const updated = investigations.map((item) =>
        item.id === activeInvestigation.id
          ? {
              ...item,
              followUps: [...item.followUps, turn],
              updatedAt: new Date().toISOString(),
            }
          : item
      );
      persistInvestigations(updated);
      setFollowUpDraft('');
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Network error sending follow-up.'
      );
    } finally {
      setIsSendingFollowUp(false);
    }
  };

  const handleDeleteInvestigation = (id: string) => {
    const remaining = investigations.filter((item) => item.id !== id);
    const nextList = remaining.length > 0 ? remaining : INITIAL_REFERENCE_STUDIES;
    persistInvestigations(nextList);
    if (selectedId === id) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleExportMarkdown = (inv: ResearchInvestigation) => {
    const lines: string[] = [
      `# ${inv.title}`,
      '',
      `Domain: ${PILLAR_LABELS[inv.domainPillar]} · Convergence Mode: ${inv.recombineMode} · Created: ${inv.createdAt}`,
      '',
      '## Incident Research Subject',
      inv.incidentInput,
      '',
      '## Hard Constraints',
      ...inv.hardConstraints.map((c, i) => `${i + 1}. ${c}`),
      '',
    ];

    if (inv.structuredPrism) {
      lines.push('## Orthogonal Prism Facets');
      for (const f of CANONICAL_FACETS) {
        const fd = inv.structuredPrism.facets[f.id];
        if (fd) {
          lines.push(`### ${f.name} (${f.bandLabel})`);
          lines.push(`- **Structure:** ${fd.structuralRepresentation}`);
          lines.push(`- **Boundary Limit:** ${fd.boundaryConditions}`);
          lines.push('', fd.detailedAnalysis, '');
        }
      }
      lines.push('## Cross-Facet Interferences');
      for (const inter of inv.structuredPrism.interferences) {
        lines.push(
          `- **${inter.id} (${inter.kind}) [${inter.facetA} <-> ${inter.facetB}]:** ${inter.summary}`,
          `  - Root Mechanism: ${inter.rootMechanism}`,
          `  - Resolution: ${inter.resolutionStrategy}`
        );
      }
      lines.push('');
    }

    lines.push('## Converged Deliverable', '', inv.reportMarkdown);
    const slug = inv.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
    downloadTextFile(`${slug || 'prism-study'}.md`, lines.join('\n'), 'text/markdown');
  };

  const handleExportJson = (inv: ResearchInvestigation) => {
    const slug = inv.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
    downloadTextFile(
      `${slug || 'prism-study'}.json`,
      JSON.stringify(inv, null, 2),
      'application/json'
    );
  };

  const openNewInvestigationModal = () => {
    setActiveSection('studio');
    setShowComposer(true);
    setTimeout(() => {
      composerRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 40);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#07090E] text-slate-900 dark:text-slate-100">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 py-3.5 border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#07090E]/95 backdrop-blur-xs">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('studio');
          }}
          className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
        >
          Prism Observatory
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-400">
          {(
            [
              {id: 'studio', label: 'Research Studio'},
              {id: 'simulator', label: 'Manifold Lab'},
              {id: 'protocol', label: 'Prism Protocol'},
              {id: 'archive', label: 'Saved Archive'},
            ] as const
          ).map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setActiveSection(nav.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeSection === nav.id
                  ? 'text-slate-900 dark:text-cyan-300 border-cyan-600 dark:border-cyan-400'
                  : 'border-transparent hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={openNewInvestigationModal}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition-colors whitespace-nowrap shrink-0"
          >
            New Investigation
          </button>
        </div>
      </header>

      {/* Mobile Secondary Section Switcher */}
      <div className="md:hidden flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
        {(
          [
            {id: 'studio', label: 'Research Studio'},
            {id: 'simulator', label: 'Manifold Lab'},
            {id: 'protocol', label: 'Prism Protocol'},
            {id: 'archive', label: 'Saved Archive'},
          ] as const
        ).map((nav) => (
          <button
            key={nav.id}
            type="button"
            onClick={() => setActiveSection(nav.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              activeSection === nav.id
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-cyan-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {nav.label}
          </button>
        ))}
      </div>

      <main id="top" className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Compact Hero & Calibration Toolbar */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Hilbert Branching</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>ER=EPR & MERA Entanglement</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Variational Free-Energy Imagination</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 [text-wrap:balance]">
              Deep Research Across Multiple Realities, Entanglement & the Physics of Imagination
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Decompose coupled theoretical questions across four orthogonal Prism lenses, resolve thermodynamic and decoherence tensions, and converge autonomous Gemini Deep Research into formal architectures, tradeoff matrices, or executable specifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {isDark ? 'Light Lab Theme' : 'Obsidian Theme'}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveSection(activeSection === 'simulator' ? 'studio' : 'simulator')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              {activeSection === 'simulator' ? 'Back to Research Studio' : 'Open Manifold Simulator'}
            </button>
          </div>
        </section>

        {bannerError && (
          <div className="rounded-xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 flex items-start justify-between gap-4 text-xs text-rose-800 dark:text-rose-200">
            <div>
              <span className="font-semibold">✖ API Error: </span>
              {bannerError}
            </div>
            <button
              type="button"
              onClick={() => setBannerError(null)}
              className="text-rose-600 dark:text-rose-300 hover:underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* VIEW 1: RESEARCH STUDIO */}
        {activeSection === 'studio' && (
          <motion.div
            key="view-studio"
            initial={{opacity: 0, y: 4}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="space-y-8"
          >
            {/* Collapsible New Investigation Composer */}
            {showComposer && (
              <div
                ref={composerRef}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 space-y-6"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Configure Prism Deep Research Investigation
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Define your incident hypothesis, preserve coupled physical constraints, and select a deterministic convergence schema
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowComposer(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    aria-label="Close composer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Curated Templates Strip */}
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Load Curated Domain Hypothesis
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {CURATED_RESEARCH_PROMPTS.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleLoadTemplate(tpl.id)}
                        className="text-left rounded-lg border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 dark:hover:border-cyan-400/50 bg-slate-50/70 dark:bg-slate-950/60 p-3 transition-colors"
                      >
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {tpl.recommendedMode}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-0.5 line-clamp-2">
                          {tpl.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleStartInvestigation} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Investigation Title (Optional)
                      </label>
                      <input
                        type="text"
                        value={titleInput}
                        onChange={(e) => setTitleInput(e.target.value)}
                        placeholder="e.g., Holographic Entanglement & Counterfactual Free-Energy Geodesics"
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Domain Focus Pillar
                      </label>
                      <select
                        value={domainPillar}
                        onChange={(e) =>
                          setDomainPillar(e.target.value as ResearchDomainPillar)
                        }
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                      >
                        <option value="triad-synthesis">
                          Triad Synthesis: Realities × Entanglement × Imagination
                        </option>
                        <option value="multiple-realities">
                          Multiple Realities, Hilbert Branching & Decoherence
                        </option>
                        <option value="entanglement">
                          Quantum Entanglement, ER=EPR & Emergent Geometry
                        </option>
                        <option value="physics-of-imagination">
                          Math & Physics of Imagination (Free Energy & Fisher Manifolds)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Step 1: Incident Subject */}
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Step 1 · Incident Research Subject (incidentInput)
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={incidentInput}
                      onChange={(e) => setIncidentInput(e.target.value)}
                      placeholder="Describe the mathematical, physical, or cross-disciplinary research problem to refract..."
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500 leading-relaxed"
                    />
                  </div>

                  {/* Hard Constraints */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Coupled Hard Constraints (Preserved Across All 4 Facets)
                    </label>
                    <div className="space-y-1.5">
                      {hardConstraints.map((c, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <span>
                            <span className="font-mono text-slate-400 mr-2">
                              C{idx + 1}.
                            </span>
                            {c}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveConstraint(idx)}
                            className="text-slate-400 hover:text-rose-500 shrink-0"
                            aria-label="Remove constraint"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newConstraintDraft}
                        onChange={(e) => setNewConstraintDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddConstraint();
                          }
                        }}
                        placeholder="Add hard physical or mathematical constraint (e.g., Respect 310 K decoherence bounds)..."
                        className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        type="button"
                        onClick={handleAddConstraint}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Constraint
                      </button>
                    </div>
                  </div>

                  {/* Step 4 Convergence Mode & Engine Selection */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Step 4 · Deterministic Convergence Mode (recombineMode)
                      </div>
                      <div className="space-y-2">
                        {RECOMBINE_MODES.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setRecombineMode(m.id)}
                            className={`w-full text-left rounded-lg border p-3 transition-colors ${
                              recombineMode === m.id
                                ? 'border-cyan-600 dark:border-cyan-400 bg-cyan-50/50 dark:bg-cyan-950/25'
                                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-slate-100">
                              <span>{m.label}</span>
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {m.id}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {m.summary}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Execution Engine
                      </div>
                      <div className="space-y-2">
                        {ENGINE_OPTIONS.map((eng) => (
                          <button
                            key={eng.id}
                            type="button"
                            onClick={() => setEngineMode(eng.id)}
                            className={`w-full text-left rounded-lg border p-3 transition-colors ${
                              engineMode === eng.id
                                ? 'border-cyan-600 dark:border-cyan-400 bg-cyan-50/50 dark:bg-cyan-950/25'
                                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:border-slate-300 dark:hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-slate-100">
                              <span>{eng.label}</span>
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {eng.timing}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {eng.description}
                            </p>
                          </button>
                        ))}

                        {engineMode !== 'prism-rapid-carbon' && (
                          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3 space-y-2 text-xs">
                            <label className="flex items-center gap-2.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={collaborativePlanning}
                                onChange={(e) =>
                                  setCollaborativePlanning(e.target.checked)
                                }
                                className="accent-cyan-600 dark:accent-cyan-400"
                              />
                              <span className="text-slate-700 dark:text-slate-300">
                                Review and refine research plan before full execution
                              </span>
                            </label>
                            <label className="flex items-center gap-2.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={enableVisualization}
                                onChange={(e) =>
                                  setEnableVisualization(e.target.checked)
                                }
                                className="accent-cyan-600 dark:accent-cyan-400"
                              />
                              <span className="text-slate-700 dark:text-slate-300">
                                Enable autonomous scientific chart generation
                              </span>
                            </label>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setShowComposer(false)}
                      className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Initializing Prism Run...
                        </>
                      ) : engineMode === 'prism-rapid-carbon' ? (
                        <>
                          Run Rapid Prism Analysis
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Start Deep Research
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Main 12-Column Asymmetric Research Console */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Sidebar: Active & Saved Investigations */}
              <aside className="lg:col-span-3 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Research Sessions ({investigations.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowComposer(true)}
                    className="text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    + New Run
                  </button>
                </div>

                <div className="space-y-2">
                  {investigations.map((inv) => {
                    const isSelected = activeInvestigation?.id === inv.id;
                    const isLive =
                      inv.status === 'planning' || inv.status === 'researching';

                    return (
                      <button
                        key={inv.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(inv.id);
                          setBannerError(null);
                        }}
                        className={`w-full text-left rounded-xl border p-3.5 transition-colors ${
                          isSelected
                            ? 'border-cyan-600 dark:border-cyan-400 bg-white dark:bg-slate-900'
                            : 'border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {isLive ? (
                            <span className="text-cyan-700 dark:text-cyan-300">
                              ● {inv.status === 'planning' ? 'Drafting Plan' : 'Researching'}
                            </span>
                          ) : inv.status === 'awaiting_plan_approval' ? (
                            <span className="text-amber-700 dark:text-amber-400">
                              ▲ Plan Ready
                            </span>
                          ) : inv.status === 'failed' ? (
                            <span className="text-rose-700 dark:text-rose-400">
                              ✖ Failed
                            </span>
                          ) : (
                            <span>{inv.recombineMode}</span>
                          )}
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>
                            {inv.isReferenceStudy ? 'Reference' : 'Live Run'}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 line-clamp-2">
                          {inv.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Preset Launcher Card */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Launch Live Deep Research
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Select any curated prompt or open a custom hypothesis using Gemini Deep Research (`deep-research-preview-04-2026`).
                  </p>
                  <button
                    type="button"
                    onClick={openNewInvestigationModal}
                    className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-800 text-white dark:text-slate-100 hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Configure New Study
                  </button>
                </div>
              </aside>

              {/* Right Main Document & Prism Refraction Inspector */}
              <div className="lg:col-span-9 space-y-6">
                {activeInvestigation && (
                  <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-8 space-y-6">
                    {/* Study Header & Unboxed Metadata */}
                    <div className="space-y-3 pb-5 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span>{PILLAR_LABELS[activeInvestigation.domainPillar]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeInvestigation.recombineMode}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {activeInvestigation.steps.length} trace steps
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleExportMarkdown(activeInvestigation)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Export Markdown
                          </button>
                          <button
                            type="button"
                            onClick={() => handleExportJson(activeInvestigation)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                          >
                            <FileJson className="w-3.5 h-3.5" />
                            Export JSON
                          </button>
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 [text-wrap:balance]">
                        {activeInvestigation.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          Incident Prompt:{' '}
                        </span>
                        {activeInvestigation.incidentInput}
                      </p>
                    </div>

                    {/* STATE A: IN-PROGRESS DEEP RESEARCH POLLING */}
                    {(activeInvestigation.status === 'planning' ||
                      activeInvestigation.status === 'researching') && (
                      <div className="rounded-xl border border-cyan-300/70 dark:border-cyan-500/35 bg-cyan-50/40 dark:bg-cyan-950/20 p-5 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2.5">
                            <Loader2 className="w-4 h-4 animate-spin text-cyan-600 dark:text-cyan-400 shrink-0" />
                            <div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {activeInvestigation.status === 'planning'
                                  ? 'Deep Research Agent is formulating a collaborative research plan...'
                                  : 'Deep Research Agent is autonomously searching literature, verifying equations & synthesizing...'}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                Background execution active ({activeInvestigation.engineMode}). Multi-step research typically completes in 2–5 minutes.
                              </div>
                            </div>
                          </div>
                        </div>

                        {activeInvestigation.steps.length > 0 && (
                          <div className="space-y-2 pt-2 border-t border-cyan-200/60 dark:border-cyan-800/40 max-h-64 overflow-y-auto">
                            {activeInvestigation.steps.map((st) => (
                              <div
                                key={st.index}
                                className="text-xs rounded-lg bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3"
                              >
                                <div className="font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                                  Step {st.index} · {st.label}
                                </div>
                                <div className="text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-wrap">
                                  {st.detail}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* STATE B: COLLABORATIVE PLAN APPROVAL */}
                    {activeInvestigation.status === 'awaiting_plan_approval' && (
                      <div className="rounded-xl border border-amber-300/80 dark:border-amber-500/40 bg-amber-50/40 dark:bg-amber-950/15 p-6 space-y-5">
                        <div>
                          <div className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400">
                            ▲ Collaborative Research Plan Ready for Inspection
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            Review the proposed investigation trajectory below. Approve to execute full Deep Research or submit adjustments to mint a refined child plan.
                          </p>
                        </div>

                        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5">
                          <ScientificMarkdown
                            content={
                              activeInvestigation.planMarkdown ||
                              'Plan generated. Ready for execution.'
                            }
                          />
                        </div>

                        <div className="space-y-3">
                          <textarea
                            rows={2}
                            value={planFeedbackDraft}
                            onChange={(e) => setPlanFeedbackDraft(e.target.value)}
                            placeholder="Optional refinement instructions (e.g., Focus more deeply on Ryu-Takayanagi tensor networks and Friston's Expected Free Energy equations)..."
                            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                          />
                          <div className="flex flex-wrap items-center justify-end gap-2.5">
                            <button
                              type="button"
                              disabled={isUpdatingPlan}
                              onClick={() => handlePlanDecision('refine')}
                              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0"
                            >
                              Refine Plan
                            </button>
                            <button
                              type="button"
                              disabled={isUpdatingPlan}
                              onClick={() => handlePlanDecision('approve')}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-60 whitespace-nowrap shrink-0"
                            >
                              {isUpdatingPlan ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Check className="w-3.5 h-3.5" />
                              )}
                              Approve & Execute Research
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STATE C: FAILED */}
                    {activeInvestigation.status === 'failed' && (
                      <div className="rounded-xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/25 p-5 text-xs text-rose-800 dark:text-rose-200">
                        <span className="font-semibold">✖ Investigation Failed: </span>
                        {activeInvestigation.errorMessage ||
                          'An upstream error occurred while running this interaction.'}
                      </div>
                    )}

                    {/* VIEW SWITCHER FOR COMPLETED / PARTIAL REPORT & PRISM MATRIX */}
                    {(activeInvestigation.reportMarkdown ||
                      activeInvestigation.structuredPrism) && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                            <button
                              type="button"
                              onClick={() => setReportSubTab('deliverable')}
                              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                reportSubTab === 'deliverable'
                                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                              }`}
                            >
                              Converged Report (Step 4)
                            </button>
                            <button
                              type="button"
                              onClick={() => setReportSubTab('refraction')}
                              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                reportSubTab === 'refraction'
                                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                              }`}
                            >
                              4-Facet Prism & Interferences (Steps 1–3)
                            </button>
                            <button
                              type="button"
                              onClick={() => setReportSubTab('steps')}
                              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                reportSubTab === 'steps'
                                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                              }`}
                            >
                              Reasoning & Search Trace ({activeInvestigation.steps.length})
                            </button>
                          </div>

                          {!activeInvestigation.structuredPrism &&
                            activeInvestigation.status === 'completed' && (
                              <button
                                type="button"
                                disabled={isRefractingMatrix}
                                onClick={handleExtractPrismMatrix}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0"
                              >
                                {isRefractingMatrix ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    Extracting 4-Facet Matrix...
                                  </>
                                ) : (
                                  'Extract 4-Facet Prism Matrix'
                                )}
                              </button>
                            )}
                        </div>

                        {reportSubTab === 'deliverable' && (
                          <div className="space-y-6">
                            {activeInvestigation.generatedImages.length > 0 && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeInvestigation.generatedImages.map((img, idx) => (
                                  <figure
                                    key={idx}
                                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3"
                                  >
                                    <Image
                                      src={`data:${img.mimeType};base64,${img.data}`}
                                      alt={`Deep Research generated scientific chart ${idx + 1}`}
                                      width={800}
                                      height={500}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-auto rounded-lg"
                                    />
                                    <figcaption className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-2">
                                      Figure {idx + 1} · Autonomous Deep Research Visualization
                                    </figcaption>
                                  </figure>
                                ))}
                              </div>
                            )}

                            <ScientificMarkdown
                              content={activeInvestigation.reportMarkdown}
                            />
                          </div>
                        )}

                        {reportSubTab === 'refraction' && (
                          <div>
                            {activeInvestigation.structuredPrism ? (
                              <PrismRefractionView
                                prism={activeInvestigation.structuredPrism}
                                recombineMode={activeInvestigation.recombineMode}
                              />
                            ) : (
                              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-8 text-center space-y-3">
                                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  Structured 4-Facet Matrix Not Yet Extracted
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                                  This investigation ran via autonomous Deep Research prose output. Extract the structured 4-band spectral facets, formal invariants, and pairwise interference cards using Gemini 4 Carbon.
                                </p>
                                <button
                                  type="button"
                                  disabled={isRefractingMatrix}
                                  onClick={handleExtractPrismMatrix}
                                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0"
                                >
                                  {isRefractingMatrix ? (
                                    <>
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                      Refracting Across 4 Lenses...
                                    </>
                                  ) : (
                                    'Extract 4-Facet Prism Matrix'
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {reportSubTab === 'steps' && (
                          <div className="space-y-3">
                            {activeInvestigation.steps.length === 0 ? (
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                No intermediate tool or reasoning trace steps recorded for this study.
                              </p>
                            ) : (
                              activeInvestigation.steps.map((st) => (
                                <div
                                  key={st.index}
                                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/70 p-4 space-y-1.5"
                                >
                                  <div className="text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                                    Step {String(st.index).padStart(2, '0')} · {st.label}
                                  </div>
                                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                    {st.detail}
                                  </p>
                                </div>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* MULTI-TURN FOLLOW-UP INQUIRY */}
                    {activeInvestigation.status === 'completed' && (
                      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          Continue Theoretical Inquiry
                        </h3>

                        {activeInvestigation.followUps.length > 0 && (
                          <div className="space-y-4">
                            {activeInvestigation.followUps.map((fu) => (
                              <div
                                key={fu.id}
                                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-4 space-y-3"
                              >
                                <div className="text-xs font-semibold text-cyan-800 dark:text-cyan-300">
                                  Q: {fu.question}
                                </div>
                                <ScientificMarkdown content={fu.answer} />
                              </div>
                            ))}
                          </div>
                        )}

                        <form onSubmit={handleAskFollowUp} className="flex items-center gap-2.5">
                          <input
                            type="text"
                            value={followUpDraft}
                            onChange={(e) => setFollowUpDraft(e.target.value)}
                            placeholder="Ask a follow-up derivation or probe a cross-facet boundary condition..."
                            className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                          />
                          <button
                            type="submit"
                            disabled={isSendingFollowUp || !followUpDraft.trim()}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-cyan-600 hover:bg-slate-800 dark:hover:bg-cyan-500 disabled:opacity-50 text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            {isSendingFollowUp ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Send className="w-3.5 h-3.5" />
                            )}
                            Ask Follow-Up
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: MANIFOLD SIMULATOR */}
        {activeSection === 'simulator' && (
          <ManifoldSimulator
            isDark={isDark}
            onLaunchResearchFromState={(payload) => {
              setTitleInput(payload.title);
              setIncidentInput(payload.incidentInput);
              setHardConstraints(payload.hardConstraints);
              setDomainPillar(payload.domainPillar);
              setRecombineMode(payload.recombineMode);
              setActiveSection('studio');
              setShowComposer(true);
            }}
          />
        )}

        {/* VIEW 3: PRISM OPERATIONAL PROTOCOL REFERENCE */}
        {activeSection === 'protocol' && (
          <section className="space-y-8">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 sm:p-8 space-y-6">
              <div className="space-y-2 max-w-3xl">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Prism Skill Specification · Schema 2026.1
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  Orthogonal Spectral Refraction & Convergence Invariants
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Complex cross-disciplinary theories linking quantum branching, entanglement geometry, and predictive imagination often fail when physical substrates and mathematical homomorphisms are blended prematurely. Every run in this observatory enforces the 4-Step Prism Protocol.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CANONICAL_FACETS.map((facet, idx) => (
                  <div
                    key={facet.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 space-y-2"
                  >
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      0{idx + 1} · {facet.bandLabel} · {facet.wavelengthNm}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {facet.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {facet.scope}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                {RECOMBINE_MODES.map((mode) => (
                  <div
                    key={mode.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
                  >
                    <div className="text-xs font-mono text-cyan-700 dark:text-cyan-400">
                      {mode.id}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {mode.label}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {mode.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VIEW 4: SAVED LOCAL ARCHIVE */}
        {activeSection === 'archive' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                  Local-First Research Archive
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  All investigations persist locally in your browser with full Markdown and JSON data ownership
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'prism-observatory-archive.json',
                    JSON.stringify(investigations, null, 2),
                    'application/json'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <FileJson className="w-3.5 h-3.5" />
                Export Entire Archive (.json)
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Investigation Title</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Domain Pillar</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Convergence Mode</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Trace Steps</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {investigations.map((inv) => (
                    <tr
                      key={inv.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedId(inv.id);
                            setActiveSection('studio');
                          }}
                          className="text-left hover:text-cyan-700 dark:hover:text-cyan-300"
                        >
                          {inv.title}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {PILLAR_LABELS[inv.domainPillar]}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {inv.recombineMode}
                      </td>
                      <td className="px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {inv.steps.length}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleExportMarkdown(inv)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <FileText className="w-3 h-3" />
                            .md
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteInvestigation(inv.id)}
                            className="p-1.5 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                            aria-label="Delete study"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-5 px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>
            Prism Deep Research Observatory · Orthogonal Multi-Facet Synthesis
          </span>
          <span>
            Open Markdown & JSON Research Portability
          </span>
        </div>
      </footer>
    </div>
  );
}
