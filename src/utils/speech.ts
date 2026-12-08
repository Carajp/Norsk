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

function findNorwegianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedVoice;

  voicesLoaded = true;
  const exactNb = voices.find((v) => v.lang.toLowerCase() === 'nb-no');
  const anyNo = voices.find((v) => {
    const lang = v.lang.toLowerCase();
    return lang.startsWith('nb') || lang.startsWith('no') || lang.startsWith('nn');
  });
  cachedVoice = exactNb ?? anyNo ?? null;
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
