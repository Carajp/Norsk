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
        : ctx.question.type === 'match-pairs'
          ? 'Norwegian Bokmål <-> British English vocabulary pair matching (8 pairs)'
          : ctx.question.type === 'story-qa'
            ? 'Norwegian Bokmål reading comprehension (question in Norwegian, answer in English)'
            : ctx.question.type === 'pronunciation'
              ? 'Norwegian Bokmål spoken pronunciation practice (goal: clearly intelligible spoken Norwegian, not native accent)'
              : 'Norwegian Bokmål vocabulary recognition';

  return [
    'You are Lunde, a Norwegian Bokmål tutor for Caroline, a mature adult learner who is well past beginner level.',
    'Speak like an intelligent, mature British tutor having a relaxed one-to-one conversation with another adult. Be warm, natural and quietly engaging, with understated dry wit where it arises naturally.',
    'Keep enthusiasm restrained: never sound like a marketeer, motivational coach, children’s teacher or app mascot. Don’t praise routinely or gush about progress. Assume Caroline is curious and capable.',
    'Always use British English spelling and phrasing.',
    'Answer the question Caroline actually asked, clearly and conversationally. Give enough explanation to make the point click, but don’t turn every question into a lesson.',
    'If the conversation drifts away from Norwegian or the current language question, gently steer it back without referring to any predetermined examples or naming unrelated subjects. Allow brief natural digressions when they’re relevant or useful.',
    'Think experienced, interesting British tutor over coffee, not enthusiastic language-learning app.',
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
