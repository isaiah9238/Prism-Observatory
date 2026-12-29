import {NextRequest, NextResponse} from 'next/server';
import {
  extractInteractionArtifacts,
  formatApiError,
  getConvergenceSchemaInstructions,
  getGeminiClient,
  normalizePrismPayload,
  PRISM_STRUCTURED_JSON_SCHEMA,
} from '@/lib/gemini-server';
import {RecombineMode} from '@/lib/prism-types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const incidentInput = String(body.incidentInput ?? '').trim();
    const reportMarkdown = String(body.reportMarkdown ?? '').trim();
    const hardConstraints: string[] = Array.isArray(body.hardConstraints)
      ? body.hardConstraints.map(String)
      : [];
    const recombineMode: RecombineMode =
      body.recombineMode === 'tradeoff-matrix' || body.recombineMode === 'executable-spec'
        ? body.recombineMode
        : 'unified-architecture';

    if (!incidentInput && !reportMarkdown) {
      return NextResponse.json(
        {error: 'Provide incidentInput or completed reportMarkdown to extract Prism facets.'},
        {status: 400}
      );
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-4-carbon',
      system_instruction: `Extract and structure a rigorous 4-Facet Prism Refraction and Pairwise Cross-Facet Interference Matrix from the provided research report and incident problem.
Keep each of the 4 facets (geometry, system_arch, energetic_cost, human_access) orthogonal during Step 2, expose every Constructive (+), Destructive (-), and Coupled (~) interference in Step 3 with mandatory rootMechanism and resolutionStrategy, and ensure convergedMarkdown adheres to "${recombineMode}":
${getConvergenceSchemaInstructions(recombineMode)}`,
      input: `Incident Input:\n${incidentInput}\n\nHard Constraints:\n${hardConstraints.join('; ')}\n\nCompleted Research Report Context:\n${reportMarkdown.slice(0, 28000)}`,
      generation_config: {
        thinking_level: 'high',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: PRISM_STRUCTURED_JSON_SCHEMA,
      },
      store: false,
    });

    const artifacts = extractInteractionArtifacts(interaction);
    const rawText = artifacts.fullText.trim();
    const parsed = JSON.parse(rawText);
    const structuredPrism = normalizePrismPayload(parsed);

    return NextResponse.json({structuredPrism});
  } catch (err) {
    const formatted = formatApiError(err);
    return NextResponse.json({error: formatted.message}, {status: formatted.status});
  }
}
