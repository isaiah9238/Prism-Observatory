import {NextRequest, NextResponse} from 'next/server';
import {
  extractInteractionArtifacts,
  formatApiError,
  getGeminiClient,
  registerInteractionOwner,
  verifyInteractionOwner,
} from '@/lib/gemini-server';

export async function GET(req: NextRequest) {
  try {
    const sessionToken = req.headers.get('x-prism-session') || '';
    const interactionId = req.nextUrl.searchParams.get('id') || '';
    const allowReattach = req.nextUrl.searchParams.get('reattach') === '1';

    if (!sessionToken || !interactionId) {
      return NextResponse.json(
        {error: 'Missing session token or interaction ID.'},
        {status: 400}
      );
    }

    // If server restarted while client had a saved local background job, allow explicit re-registration for UUID-like interaction IDs
    if (!verifyInteractionOwner(sessionToken, interactionId)) {
      if (allowReattach && interactionId.length >= 12) {
        registerInteractionOwner(sessionToken, interactionId);
      } else {
        return NextResponse.json(
          {error: 'Unauthorized interaction session reference.'},
          {status: 403}
        );
      }
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.get(interactionId);
    const artifacts = extractInteractionArtifacts(interaction);

    return NextResponse.json({
      interactionId,
      upstreamStatus: artifacts.status,
      reportMarkdown: artifacts.fullText,
      steps: artifacts.steps,
      generatedImages: artifacts.generatedImages,
      errorMessage: artifacts.errorMessage,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return NextResponse.json({error: formatted.message}, {status: formatted.status});
  }
}
