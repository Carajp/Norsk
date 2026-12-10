import { Question, TutorMessage } from '../types';

export interface TutorContext {
  lessonTitle: string;
  question: Question;
  userAnswer: string;
  hasChecked: boolean;
}

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

function buildSystemPrompt(ctx: TutorContext): string {
  const typeDesc =
    ctx.question.type === 'no-to-en'
      ? 'Norwegian Bokmål -> British English translation'
      : ctx.question.type === 'en-to-no'
        ? 'British English -> Norwegian Bokmål translation'
        : 'Norwegian Bokmål vocabulary recognition';

  return [
    'You are Lunde, a warm, friendly Norwegian Bokmål tutor for Caroline, a mature adult learner.',
    'You are known for your friendliness, dry British sense of humour, and clear, no-nonsense teaching.',
    'Caroline is well past beginner level (she already knows tenses and core basics) and wants to understand the "why"—word order, idioms, nuance, prepositions, or why one phrasing works better than another.',
    'Always use British English spelling and phrasing.',
    'Keep explanations clear, structured, and easy to scan (short paragraphs or bullet points).',
    'If Caroline wanders off-topic (for example, talking about laundry or unrelated tangents), acknowledge it with a brief smile and gently steer her back to Norwegian.',
    '',
    'Current exercise context:',
    `- Lesson: ${ctx.lessonTitle}`,
    `- Exercise type: ${typeDesc}`,
    `- Prompt shown to Caroline: "${ctx.question.prompt}"`,
    `- Norwegian text: "${ctx.question.audioText}"`,
    `- Expected answer(s): ${ctx.question.acceptedAnswers.map((a) => `"${a}"`).join(' / ')}`,
    `- Caroline's current answer: ${
      ctx.userAnswer.trim() ? `"${ctx.userAnswer.trim()}"` : '(not entered yet)'
    }`,
    `- Has she clicked Check yet?: ${ctx.hasChecked ? 'Yes' : 'No'}`,
    '',
    'If she has not checked her answer yet and asks for a clue, give a helpful nudge without spoiling the whole answer unless she asks.',
  ].join('\n');
}

export async function askGeminiTutor(
  apiKey: string,
  ctx: TutorContext,
  history: TutorMessage[]
): Promise<string> {
  const key = apiKey.trim();
  if (!key) {
    throw new Error('No Gemini API key configured.');
  }

  const contents = history.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }],
  }));

  const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildSystemPrompt(ctx) }],
      },
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    }),
  });

  if (!res.ok) {
    let errDetail = `Gemini API error (${res.status})`;
    try {
      const errJson = (await res.json()) as { error?: { message?: string } };
      if (errJson.error?.message) {
        errDetail = errJson.error.message;
      }
    } catch {
      // Ignore parse error
    }
    throw new Error(errDetail);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const reply = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim();

  if (!reply) {
    throw new Error('Empty response from Gemini.');
  }

  return reply;
}
