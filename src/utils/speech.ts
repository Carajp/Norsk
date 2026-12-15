/**
 * Norwegian Bokmål speech synthesis.
 * 1. Uses a genuine Norwegian (nb/no/nn) Web Speech API voice if installed on the device
 *    (e.g. Android tablets with Norwegian language pack).
 * 2. Never falls back to an English voice! If no Norwegian system voice is available
 *    (common on Windows PCs), falls back to online Norwegian TTS via <audio>.
 */

let cachedVoice: SpeechSynthesisVoice | null = null;
let voicesLoaded = false;
let activeAudio: HTMLAudioElement | null = null;
let playbackToken = 0;

function findNorwegianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedVoice;

  voicesLoaded = true;
  const nbVoices = voices.filter((v) => v.lang.toLowerCase() === 'nb-no');
  const anyNoVoices = voices.filter((v) => {
    const lang = v.lang.toLowerCase();
    return lang.startsWith('nb') || lang.startsWith('no') || lang.startsWith('nn');
  });
  const pool = nbVoices.length > 0 ? nbVoices : anyNoVoices;

  // Prefer the existing female Norwegian voice when multiple system voices exist
  const femaleHint = /\b(nora|ingrid|pernille|iselin|liv|astrid|silje|female|woman)\b/i;
  const maleHint = /\b(finn|henrik|ole|anders|male|man)\b/i;
  const preferredFemale =
    pool.find((v) => femaleHint.test(v.name)) ??
    pool.find((v) => !maleHint.test(v.name)) ??
    pool[0] ??
    null;

  cachedVoice = preferredFemale;
  return cachedVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  findNorwegianVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    cachedVoice = null;
    findNorwegianVoice();
  });
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined';
}

export function hasNativeNorwegianVoice(): boolean {
  if (!voicesLoaded) findNorwegianVoice();
  return cachedVoice !== null;
}

export function stopSpeech(): void {
  playbackToken += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore
    }
    activeAudio = null;
  }
}

function splitIntoSpeechChunks(text: string, maxLen = 175): string[] {
  const sentences = text
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);

  const chunks: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
    } else {
      const clauses = sentence.split(/(?<=[,;:])\s+/).filter(Boolean);
      let buf = '';
      for (const clause of clauses) {
        if (buf && buf.length + clause.length + 1 > maxLen) {
          chunks.push(buf);
          buf = clause;
        } else {
          buf = buf ? `${buf} ${clause}` : clause;
        }
      }
      if (buf) chunks.push(buf);
    }
  }
  return chunks;
}

/**
 * Plays a longer Norwegian passage (such as a Story Time story) cleanly
 * sentence-by-sentence so both native voices and online TTS never truncate.
 */
export function speakNorwegianPassage(
  paragraphs: string[],
  rate = 0.92,
  onDone?: () => void
): void {
  if (typeof window === 'undefined') {
    onDone?.();
    return;
  }
  stopSpeech();
  const token = playbackToken;
  const chunks = paragraphs.flatMap((p) => splitIntoSpeechChunks(p));
  if (chunks.length === 0) {
    onDone?.();
    return;
  }

  const nativeVoice = findNorwegianVoice();

  const playNext = (idx: number) => {
    if (token !== playbackToken) return;
    if (idx >= chunks.length) {
      onDone?.();
      return;
    }
    const chunk = chunks[idx];

    if (nativeVoice && 'speechSynthesis' in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = nativeVoice.lang || 'nb-NO';
        utterance.voice = nativeVoice;
        utterance.rate = rate;
        utterance.pitch = 1.0;
        utterance.onend = () => playNext(idx + 1);
        utterance.onerror = () => playNext(idx + 1);
        window.speechSynthesis.speak(utterance);
        return;
      } catch {
        // Fall through to online TTS
      }
    }

    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=nb&q=${encodeURIComponent(
        chunk
      )}`;
      const audio = new Audio(url);
      audio.playbackRate = rate < 0.8 ? 0.72 : 1.0;
      activeAudio = audio;
      audio.onended = () => playNext(idx + 1);
      audio.onerror = () => playNext(idx + 1);
      void audio.play().catch(() => {
        onDone?.();
      });
    } catch {
      onDone?.();
    }
  };

  playNext(0);
}

export function speakNorwegian(text: string, rate = 0.94): void {
  const clean = text.trim();
  if (!clean || typeof window === 'undefined') return;

  stopSpeech();

  const nativeVoice = findNorwegianVoice();
  if (nativeVoice && 'speechSynthesis' in window) {
    try {
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = nativeVoice.lang || 'nb-NO';
      utterance.voice = nativeVoice;
      utterance.rate = rate;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
      return;
    } catch {
      // Fall through to online TTS
    }
  }

  // Fallback: genuine Norwegian Bokmål audio via <audio> (no CORS needed)
  try {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=nb&q=${encodeURIComponent(
      clean
    )}`;
    const audio = new Audio(url);
    audio.playbackRate = rate < 0.8 ? 0.72 : 1.0;
    activeAudio = audio;
    void audio.play().catch(() => {
      // Ignore autoplay restrictions
    });
  } catch {
    // Ignore
  }
}
