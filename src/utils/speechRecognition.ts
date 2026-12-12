/**
 * Norwegian Bokmål speech recognition wrapper using the browser's native
 * SpeechRecognition / webkitSpeechRecognition API (supported on Android Chrome,
 * Desktop Chrome, Edge, and Safari).
 *
 * Captures up to 5 alternative transcriptions so our intelligibility evaluator
 * is forgiving of English-accented vowels and imperfect pitch/intonation.
 */

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export interface RecognitionHandle {
  stop: () => void;
  abort: () => void;
}

export interface RecognitionCallbacks {
  onStart?: () => void;
  onInterim?: (transcript: string) => void;
  onFinal?: (alternatives: string[]) => void;
  onError?: (friendlyMessage: string) => void;
  onEnd?: () => void;
}

export function startNorwegianRecognition(
  callbacks: RecognitionCallbacks
): RecognitionHandle | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.(
      'Voice recognition is not supported in this browser. Chrome on Android, tablet, or desktop supports it out of the box.'
    );
    return null;
  }

  const recognition = new Ctor();
  recognition.lang = 'nb-NO';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 5;

  let collectedAlts: string[] = [];
  let finished = false;

  recognition.onstart = () => {
    callbacks.onStart?.();
  };

  recognition.onresult = (event) => {
    let interimText = '';
    const finalAltsBySegment: string[][] = [];

    for (let i = 0; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        const segAlts: string[] = [];
        for (let a = 0; a < res.length; a++) {
          const t = res[a]?.transcript?.trim();
          if (t && !segAlts.includes(t)) segAlts.push(t);
        }
        if (segAlts.length > 0) finalAltsBySegment.push(segAlts);
      } else {
        const t = res[0]?.transcript?.trim();
        if (t) interimText += (interimText ? ' ' : '') + t;
      }
    }

    if (finalAltsBySegment.length > 0) {
      // Combine segments cleanly (usually 1 segment when continuous=false)
      const primary = finalAltsBySegment.map((s) => s[0]).join(' ').trim();
      const combined = new Set<string>([primary]);
      const lastSeg = finalAltsBySegment[finalAltsBySegment.length - 1];
      const prefix = finalAltsBySegment
        .slice(0, -1)
        .map((s) => s[0])
        .join(' ')
        .trim();
      for (const alt of lastSeg) {
        combined.add(prefix ? `${prefix} ${alt}` : alt);
      }
      collectedAlts = Array.from(combined).filter(Boolean);
      callbacks.onInterim?.(primary);
    } else if (interimText) {
      collectedAlts = [interimText];
      callbacks.onInterim?.(interimText);
    }
  };

  recognition.onerror = (event) => {
    if (event.error === 'aborted') return;
    let msg = 'Could not hear clearly—please try again.';
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      msg = 'Microphone permission was blocked. Please allow microphone access for Lunde in your browser.';
    } else if (event.error === 'no-speech') {
      msg = 'No speech detected—tap the microphone and read the sentence aloud.';
    } else if (event.error === 'audio-capture') {
      msg = 'No microphone found on this device.';
    } else if (event.error === 'network') {
      msg = 'Speech recognition needs a brief internet connection to process audio.';
    }
    callbacks.onError?.(msg);
  };

  recognition.onend = () => {
    if (!finished) {
      finished = true;
      if (collectedAlts.length > 0) {
        callbacks.onFinal?.(collectedAlts);
      }
      callbacks.onEnd?.();
    }
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError?.('Could not start the microphone right now—please tap again.');
    return null;
  }

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignore
      }
    },
    abort: () => {
      finished = true;
      try {
        recognition.abort();
      } catch {
        // Ignore
      }
    },
  };
}
