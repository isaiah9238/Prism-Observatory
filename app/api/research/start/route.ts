import {NextRequest, NextResponse} from 'next/server';
import {
  buildDeepResearchPrompt,
  extractInteractionArtifacts,
  formatApiError,
  getConvergenceSchemaInstructions,
  getGeminiClient,
  normalizePrismPayload,
  PRISM_STRUCTURED_JSON_SCHEMA,
  registerInteractionOwner,
} from '@/lib/gemini-server';
import {RecombineMode, ResearchEngineMode} from '@/lib/prism-types';

export async function POST(req: NextRequest) {
  try {
    const sessionToken = req.headers.get('x-prism-session') || '';
    if (!sessionToken || sessionToken.length < 8) {
      return NextResponse.json(
        {error: 'Missing valid client session identifier.'},
        {status: 400}
      );
    }

    const body = await req.json();
    const incidentInput = String(body.incidentInput ?? '').trim();
    if (!incidentInput) {
      return NextResponse.json(
        {error: 'Please provide an incident research question or hypothesis.'},
        {status: 400}
      );
    }

    const hardConstraints: string[] = Array.isArray(body.hardConstraints)
      ? body.hardConstraints.map((c: unknown) => String(c).trim()).filter(Boolean)
      : [];
    const recombineMode: RecombineMode =
      body.recombineMode === 'tradeoff-matrix' || body.recombineMode === 'executable-spec'
        ? body.recombineMode
        : 'unified-architecture';
    const engineMode: ResearchEngineMode =
      body.engineMode === 'deep-research-preview-04-2026' ||
      body.engineMode === 'deep-research-max-preview-04-2026'
        ? body.engineMode
        : 'prism-rapid-carbon';
    const domainPillar = String(body.domainPillar ?? 'triad-synthesis');
    const collaborativePlanning = Boolean(body.collaborativePlanning);
    const enableVisualization = Boolean(body.enableVisualization);

    const ai = getGeminiClient();

    // Mode 1: Rapid Prism Spectral Refraction using Gemini 4 Carbon via Interactions API
    if (engineMode === 'prism-rapid-carbon') {
      const constraintsList =
        hardConstraints.length > 0
          ? hardConstraints.map((c, i) => `${i + 1}. ${c}`).join('\n')
          : '1. Preserve mathematical rigor, dimensional consistency, and empirical falsifiability.';

      const systemInstruction = `You are the Prism Deep Research Engine specializing in multiple realities (Everettian Hilbert-space branching, decoherence, Quantum Darwinism), quantum entanglement (Bell-CHSH, ER=EPR, Ryu-Takayanagi, MERA tensor networks), and the math and physics of imagination (Karl Friston's Variational Free Energy Principle, Active Inference, Fisher-Rao information geometry, neural field attractors).

Execute the 4-Step Prism Operational Protocol strictly:
1. Capture the incidentSubject and preserve every hardConstraint without dropped couplings.
2. Refract orthogonally across all 4 facets (geometry, system_arch, energetic_cost, human_access). Do NOT blend solutions prematurely inside individual facets.
3. Evaluate pairwise cross-facet interferences (+ Constructive, - Destructive Tension, ~ Coupled Dependency). Every Destructive Tension (-) MUST state its rootMechanism and concrete resolutionStrategy.
4. Emit convergedMarkdown strictly following the schema for "${recombineMode}":
${getConvergenceSchemaInstructions(recombineMode)}

Never claim unexecuted runtime benchmarks or conflate quantum-like cognitive operator math with room-temperature biological qubits.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-carbon',
        system_instruction: systemInstruction,
        input: `Incident Subject:\n${incidentInput}\n\nHard Constraints:\n${constraintsList}\n\nTarget Convergence Mode: ${recombineMode}`,
        generation_config: {
          thinking_level: 'high',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: PRISM_STRUCTURED_JSON_SCHEMA,
        },
      });

      if (interaction.id) {
        registerInteractionOwner(sessionToken, interaction.id);
      }

      const artifacts = extractInteractionArtifacts(interaction);
      const rawJsonText = artifacts.fullText.trim();
      let parsedJson: Record<string, unknown>;
      try {
        parsedJson = JSON.parse(rawJsonText);
      } catch {
        const match =
          rawJsonText.match(/```json\s*([\s\S]*?)\s*```/) ||
          rawJsonText.match(/(\{[\s\S]*\})/);
        if (!match) {
          throw new Error('Model returned malformed JSON payload during Prism refraction.');
        }
        parsedJson = JSON.parse(match[1]);
      }

      const structuredPrism = normalizePrismPayload(parsedJson);

      return NextResponse.json({
        interactionId: interaction.id,
        status: 'completed',
        reportMarkdown: structuredPrism.convergedMarkdown,
        structuredPrism,
        steps:
          artifacts.steps.length > 0
            ? artifacts.steps
            : [
                {
                  index: 1,
                  type: 'thought',
                  label: 'Prism 4-Facet Spectral Refraction',
                  detail: `Completed orthogonal decomposition across Geometry, System Architecture, Energetic Cost, and Human Access with ${structuredPrism.interferences.length} interference checks.`,
                },
              ],
        generatedImages: artifacts.generatedImages,
      });
    }

    // Mode 2: Autonomous Background Deep Research Agent (deep-research-preview-04-2026 or deep-research-max-preview-04-2026)
    const steeredPrompt = buildDeepResearchPrompt({
      incidentInput,
      hardConstraints,
      recombineMode,
      domainPillar,
    });

    const interaction = await ai.interactions.create({
      agent: engineMode,
      input: steeredPrompt,
      agent_config: {
        type: 'deep-research',
        thinking_summaries: 'auto',
        ...(collaborativePlanning
          ? {collaborative_planning: true}
          : enableVisualization
          ? {visualization: 'auto' as const}
          : {}),
      },
      background: true,
    });

    if (!interaction.id) {
      throw new Error('Deep Research Agent did not return a valid interaction ID.');
    }

    registerInteractionOwner(sessionToken, interaction.id);
    const artifacts = extractInteractionArtifacts(interaction);

    return NextResponse.json({
      interactionId: interaction.id,
      status: collaborativePlanning ? 'planning' : 'researching',
      upstreamStatus: artifacts.status,
      steps: artifacts.steps,
      reportMarkdown: artifacts.fullText,
      generatedImages: artifacts.generatedImages,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return NextResponse.json({error: formatted.message}, {status: formatted.status});
  }
}
