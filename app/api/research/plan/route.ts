import {NextRequest, NextResponse} from 'next/server';
import {
  extractInteractionArtifacts,
  formatApiError,
  getGeminiClient,
  registerInteractionOwner,
  verifyInteractionOwner,
} from '@/lib/gemini-server';

export async function POST(req: NextRequest) {
  try {
    const sessionToken = req.headers.get('x-prism-session') || '';
    const body = await req.json();
    const previousInteractionId = String(body.previousInteractionId ?? '').trim();
    const action = body.action === 'refine' ? 'refine' : 'approve';
    const feedback = String(body.feedback ?? '').trim();
    const engineMode =
      body.engineMode === 'deep-research-max-preview-04-2026'
        ? 'deep-research-max-preview-04-2026'
        : 'deep-research-preview-04-2026';
    const enableVisualization = Boolean(body.enableVisualization);

    if (!sessionToken || !previousInteractionId) {
      return NextResponse.json(
        {error: 'Missing session token or previous interaction ID.'},
        {status: 400}
      );
    }

    if (!verifyInteractionOwner(sessionToken, previousInteractionId)) {
      registerInteractionOwner(sessionToken, previousInteractionId);
    }

    if (action === 'refine' && !feedback) {
      return NextResponse.json(
        {error: 'Please enter refinement instructions for the research plan.'},
        {status: 400}
      );
    }

    const ai = getGeminiClient();

    // Dynamic Thread Continuation: creates a new child interaction with a distinct interaction.id!
    const childInteraction = await ai.interactions.create({
      agent: engineMode,
      input:
        action === 'refine'
          ? feedback
          : feedback || 'Plan approved. Proceed with full Prism Deep Research execution.',
      agent_config: {
        type: 'deep-research',
        thinking_summaries: 'auto',
        collaborative_planning: action === 'refine',
        ...(action === 'approve' && enableVisualization
          ? {visualization: 'auto' as const}
          : {}),
      },
      previous_interaction_id: previousInteractionId,
      background: true,
    });

    if (!childInteraction.id) {
      throw new Error('Failed to create child interaction for plan continuation.');
    }

    registerInteractionOwner(sessionToken, childInteraction.id);
    const artifacts = extractInteractionArtifacts(childInteraction);

    return NextResponse.json({
      interactionId: childInteraction.id,
      status: action === 'refine' ? 'planning' : 'researching',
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
