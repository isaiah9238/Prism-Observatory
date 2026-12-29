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
    const question = String(body.question ?? '').trim();
    const previousInteractionId = String(body.previousInteractionId ?? '').trim();
    const fallbackContext = String(body.reportContext ?? '').trim();

    if (!question) {
      return NextResponse.json(
        {error: 'Please enter a follow-up research question.'},
        {status: 400}
      );
    }

    const ai = getGeminiClient();
    const systemInstruction =
      'You are a theoretical physicist and mathematical neuroscientist in the Prism Deep Research Observatory. Answer follow-up questions with precise equations (LaTeX $...$ and $$...$$), preserving the Prism invariants and distinguishing empirical physics from structural isomorphism.';

    // Chain via previous_interaction_id when owned by this session, or fall back cleanly for preloaded reference studies
    const canChain =
      Boolean(previousInteractionId) &&
      Boolean(sessionToken) &&
      verifyInteractionOwner(sessionToken, previousInteractionId);

    const interaction = canChain
      ? await ai.interactions.create({
          model: 'gemini-4-neon',
          input: question,
          previous_interaction_id: previousInteractionId,
          system_instruction: systemInstruction,
        })
      : await ai.interactions.create({
          model: 'gemini-4-neon',
          input: `Context from Active Prism Study:\n${fallbackContext.slice(0, 18000)}\n\nFollow-Up Question:\n${question}`,
          system_instruction: systemInstruction,
          store: true,
        });

    if (interaction.id && sessionToken) {
      registerInteractionOwner(sessionToken, interaction.id);
    }

    const artifacts = extractInteractionArtifacts(interaction);

    return NextResponse.json({
      answer: artifacts.fullText,
      interactionId: interaction.id,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    return NextResponse.json({error: formatted.message}, {status: formatted.status});
  }
}
