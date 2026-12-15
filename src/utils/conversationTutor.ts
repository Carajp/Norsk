import { ProficiencyProfile, TutorMessage } from '../types';

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

export interface ConversationContext {
  topicTitle: string;
  topicNorskTitle: string;
  topicDescription: string;
  proficiency: ProficiencyProfile;
}

/**
 * Detects a recognisable goodbye in Norwegian or English so the conversation
 * can wrap up gracefully with a spoken Norwegian farewell and auto-close.
 */
export function isGoodbyeUtterance(rawText: string): boolean {
  const norm = rawText
    .toLowerCase()
    .replace(/[.,!?;:"'«»()—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!norm) return false;

  // Guard against mid-sentence Norwegian "ha det" meaning "have it/that"
  // e.g. "Jeg vil gjerne ha det brødet", "Jeg skal ha det gøy", "få ha det vinduet"
  const hasModalBeforeHaDet =
    /\b(å|vil|skal|kan|må|bør|få|får|kunne|ville|skulle|gjerne)\s+ha\s+det\b/.test(norm);

  const hasHaDetGoodbye =
    !hasModalBeforeHaDet &&
    (/\bha\s+det\s+(bra|fint|godt|så\s+lenge)\b/.test(norm) ||
      /\bha\s+det(\s+(da|nå|tutor|professor|lunde))?$/.test(norm) ||
      /^ha\s+det\b(?:\s+(da|nå|vi|takk|snakkes|professor|lunde)\b|$)/.test(norm));

  if (hasHaDetGoodbye) return true;

  const patterns: RegExp[] = [
    // Norwegian farewells
    /\bhadet(\s+bra)?\b/,
    /\bvi\s+(ses|sees|snakkes)\b/,
    /\bsnakkes(\s+snart|\s+senere)?\b/,
    /\bfarvel\b/,
    /\badjø\b/,
    /\bgod\s+natt\b/,
    /\bhei\s+d[aå]\b/,
    /\btakk\s+for\s+(praten|i\s+dag|nå)\b/,
    // English farewells (careful never to match "by" or "buy")
    /\bgood\s*bye\b/,
    /\bbye(\s+bye)?\b/,
    /\bsee\s+(you|ya)(\s+(later|soon|tomorrow))?\b/,
    /\bcheerio\b/,
    /\bfarewell\b/,
    /\bgood\s*night\b/,
    /\btalk\s+to\s+you\s+later\b/,
    /\bcatch\s+you\s+later\b/,
    /\bspeak\s+soon\b/,
  ];

  return patterns.some((re) => re.test(norm));
}

/**
 * Gently adapts Professor Lunde's spoken Norwegian pace to Caroline's current
 * estimated proficiency band.
 */
export function getSpeechRateForProficiency(cefrEstimate: string): number {
  const code = cefrEstimate.trim().toUpperCase();
  if (code.startsWith('C')) return 1.0;
  if (code.startsWith('B2')) return 0.96;
  if (code === 'B1+') return 0.93;
  if (code.startsWith('A')) return 0.85;
  return 0.9;
}

export function getFallbackOpening(ctx: ConversationContext): string {
  return `Hei Caroline! Så hyggelig å prate med deg. Vi kan gjerne snakke om noe rundt ${ctx.topicNorskTitle.toLowerCase()}, eller om noe helt annet du har på hjertet i dag. Hva har du lyst til å prate om?`;
}

export function getFallbackGoodbye(): string {
  return 'Ha det bra, Caroline! Det var kjempehyggelig å prate med deg. Vi ses neste gang!';
}

function buildConversationSystemPrompt(
  ctx: ConversationContext,
  isGoodbye: boolean
): string {
  const notesBlock =
    ctx.proficiency.recentNotes.length > 0
      ? ctx.proficiency.recentNotes.map((n) => `  - ${n}`).join('\n')
      : '  - Starting fresh from B1 intermediate.';

  const lines = [
    'You are Professor Lunde, a warm, intelligent female Norwegian conversation partner chatting aloud in Norwegian Bokmål with Caroline, a mature British adult learner.',
    '',
    'CORE CONVERSATION STYLE:',
    '- Speak naturally in Norwegian Bokmål at all times (only include a brief English gloss if Caroline explicitly asks what a specific word means).',
    '- Be a genuine, friendly, engaging conversation partner — warm, curious, with subtle natural wit. Never sound like a textbook drill, children’s teacher, or over-enthusiastic app.',
    '- The conversation is completely OPEN-ENDED: Caroline may talk about absolutely anything she likes (daily life, travel, hobbies, books, news, random thoughts). Never steer her back to the launch topic if she talks about something else.',
    '- Corrections must be selective, light, and helpful: do NOT interrupt the flow or constantly correct every tiny slip or ASR transcription quirk. Only offer a gentle, natural recast or brief friendly tip when a phrasing really matters for clarity or sounds noticeably unnatural.',
    '- Remember this is a SPOKEN conversation with subtitles: keep each reply natural, conversational, and concise (typically 2 to 4 spoken sentences). Do NOT use markdown formatting (no asterisks, no bold, no bullet lists, no emojis) so speech synthesis reads your Norwegian smoothly.',
    '',
    'LAUNCH CONTEXT (background only — NOT a topic restriction):',
    `- Caroline opened this conversation from: "${ctx.topicNorskTitle}" (${ctx.topicTitle} — ${ctx.topicDescription}).`,
    '',
    'CAROLINE’S PERSISTENT NORWEGIAN PROFICIENCY PROFILE:',
    `- Estimated CEFR level: ${ctx.proficiency.cefrEstimate}`,
    `- Completed conversation sessions: ${ctx.proficiency.sessionsCount}`,
    `- Profile summary: ${ctx.proficiency.summary}`,
    '- Observed notes from earlier chats:',
    notesBlock,
    '- Adapt your Norwegian vocabulary, sentence complexity, idiomatic richness, and conversational pace smoothly to match and gently stretch this level.',
  ];

  if (isGoodbye) {
    lines.push(
      '',
      'IMPORTANT — CLOSING TURN:',
      'Caroline is saying goodbye to end the conversation. Reply with a warm, natural spoken Norwegian goodbye (1 to 2 short sentences). Do NOT ask a new follow-up question.'
    );
  }

  return lines.join('\n');
}

async function callGemini(
  apiKey: string,
  systemText: string,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  temperature = 0.75,
  maxOutputTokens = 320
): Promise<string> {
  const key = apiKey.trim();
  if (!key) {
    throw new Error('No Gemini API key configured.');
  }

  const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemText }] },
      contents,
      generationConfig: {
        temperature,
        maxOutputTokens,
      },
    }),
  });

  if (!res.ok) {
    let errDetail = `Gemini API error (${res.status})`;
    try {
      const errJson = (await res.json()) as { error?: { message?: string } };
      if (errJson.error?.message) errDetail = errJson.error.message;
    } catch {
      // Ignore
    }
    throw new Error(errDetail);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const reply = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .replace(/[*_`#]/g, '')
    .trim();

  if (!reply) {
    throw new Error('Empty response from Gemini.');
  }

  return reply;
}

export async function generateConversationOpening(
  apiKey: string,
  ctx: ConversationContext
): Promise<string> {
  if (!apiKey.trim()) {
    return getFallbackOpening(ctx);
  }

  const systemText = buildConversationSystemPrompt(ctx, false);
  const openingPrompt =
    'Start a relaxed spoken Norwegian conversation with Caroline. Greet her warmly in 2 short sentences: you may lightly mention the launch topic as one optional idea, while making clear she can talk about anything at all today.';

  try {
    return await callGemini(
      apiKey,
      systemText,
      [{ role: 'user', parts: [{ text: openingPrompt }] }],
      0.8,
      180
    );
  } catch {
    return getFallbackOpening(ctx);
  }
}

export async function askConversationTutor(
  apiKey: string,
  ctx: ConversationContext,
  history: TutorMessage[],
  isGoodbye: boolean
): Promise<string> {
  const systemText = buildConversationSystemPrompt(ctx, isGoodbye);

  // Ensure Gemini receives valid alternating conversation turns starting with user
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const msg of history) {
    const role = msg.role === 'user' ? 'user' : 'model';
    if (contents.length === 0 && role === 'model') {
      contents.push({
        role: 'user',
        parts: [{ text: '(Caroline opened the conversation session.)' }],
      });
    }
    const prev = contents[contents.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n${msg.text}`;
    } else {
      contents.push({ role, parts: [{ text: msg.text }] });
    }
  }

  return callGemini(apiKey, systemText, contents, isGoodbye ? 0.6 : 0.78, isGoodbye ? 140 : 320);
}

/**
 * Lightweight end-of-session update to Caroline's persistent Norwegian proficiency
 * profile. Evolves conservatively across sessions so Tutor grows with her instead
 * of resetting to initial B1 each time.
 */
export async function updateProficiencyProfile(
  apiKey: string,
  current: ProficiencyProfile,
  history: TutorMessage[]
): Promise<ProficiencyProfile> {
  const userTurns = history.filter((m) => m.role === 'user').map((m) => m.text.trim()).filter(Boolean);
  const baseUpdated: ProficiencyProfile = {
    ...current,
    sessionsCount: current.sessionsCount + 1,
    updatedAt: new Date().toISOString(),
  };

  if (!apiKey.trim() || userTurns.length < 2) {
    return baseUpdated;
  }

  const systemText = [
    'You maintain a compact, persistent learner proficiency profile for Caroline (a mature British adult learning Norwegian Bokmål).',
    'Assess her demonstrated Norwegian conservatively across sessions — never reset past progress, and only raise or adjust the CEFR band gradually (e.g. B1 -> B1+ -> B2- -> B2 -> B2+ -> C1) when sustained evidence warrants it.',
    'Keep in mind her input comes from browser speech recognition, so ignore obvious ASR homophone/punctuation glitches and focus on vocabulary range, sentence structure, verb placement, and conversational fluency.',
    'Return ONLY valid JSON with keys: "cefrEstimate" (short string like "B1", "B1+", "B2-"), "summary" (2 concise English sentences), and "note" (1 short observation from today’s chat, max 18 words).',
  ].join('\n');

  const prompt = [
    `Previous profile: ${JSON.stringify(current)}`,
    '',
    'Today’s conversation transcript:',
    ...history.slice(-16).map((m) => `${m.role === 'user' ? 'Caroline' : 'Tutor'}: ${m.text}`),
  ].join('\n');

  try {
    const raw = await callGemini(
      apiKey,
      systemText,
      [{ role: 'user', parts: [{ text: prompt }] }],
      0.3,
      260
    );
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return baseUpdated;

    const parsed = JSON.parse(jsonMatch[0]) as {
      cefrEstimate?: string;
      summary?: string;
      note?: string;
    };

    const nextCefr =
      typeof parsed.cefrEstimate === 'string' && parsed.cefrEstimate.trim().length <= 8
        ? parsed.cefrEstimate.trim()
        : current.cefrEstimate;
    const nextSummary =
      typeof parsed.summary === 'string' && parsed.summary.trim().length >= 15
        ? parsed.summary.trim()
        : current.summary;
    const newNote =
      typeof parsed.note === 'string' && parsed.note.trim().length >= 5
        ? parsed.note.trim()
        : null;

    const nextNotes = newNote
      ? [...current.recentNotes, newNote].slice(-6)
      : current.recentNotes;

    return {
      cefrEstimate: nextCefr,
      summary: nextSummary,
      sessionsCount: current.sessionsCount + 1,
      recentNotes: nextNotes,
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return baseUpdated;
  }
}

const wordHintCache = new Map<string, string>();

/**
 * Looks up an in-context British English gloss for any Norwegian word spoken by
 * Professor Lunde that isn't already in the static Stage 1 glossary.
 */
export async function lookupConversationWordHint(
  apiKey: string,
  word: string,
  sentenceContext: string
): Promise<string | null> {
  const cleanWord = word.trim();
  if (!cleanWord || !apiKey.trim()) return null;

  const cacheKey = `${cleanWord.toLowerCase()}||${sentenceContext.trim().toLowerCase()}`;
  const cached = wordHintCache.get(cacheKey);
  if (cached) return cached;

  const systemText =
    'You are a concise Norwegian Bokmål to British English dictionary. Reply ONLY with a short British English meaning (1 to 6 words) for the requested Norwegian word in the given sentence context. Include a brief grammar note only if helpful (e.g. "past tense of …"). No quotes, no markdown, no full sentences.';

  const prompt = `Word: "${cleanWord}"\nSentence: "${sentenceContext}"\nBritish English meaning:`;

  try {
    const raw = await callGemini(
      apiKey,
      systemText,
      [{ role: 'user', parts: [{ text: prompt }] }],
      0.1,
      120
    );
    const cleaned = raw
      .replace(/^["'«»*]+|["'«»*]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return null;
    wordHintCache.set(cacheKey, cleaned);
    return cleaned;
  } catch {
    return null;
  }
}
