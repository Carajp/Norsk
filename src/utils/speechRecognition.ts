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

/**
 * Merges finalized + interim segments from a single Web Speech recognition round,
 * safely handling Android Chrome's occasional cumulative result repetition
 * (where results[i+1] repeats results[i] as a prefix).
 */
export function mergeRoundTranscript(finalSegments: string[], interimText: string): string {
  const merged: string[] = [];
  for (const raw of finalSegments) {
    const seg = raw.trim();
    if (!seg) continue;
    if (merged.length > 0) {
      const prev = merged[merged.length - 1];
      const prevLower = prev.toLowerCase();
      const segLower = seg.toLowerCase();
      if (segLower === prevLower) continue;
      if (segLower.startsWith(prevLower + ' ')) {
        merged[merged.length - 1] = seg;
        continue;
      }
    }
    merged.push(seg);
  }

  const finalStr = merged.join(' ').trim();
  const interim = interimText.trim();
  if (!interim) return finalStr;
  if (!finalStr) return interim;

  const finalLower = finalStr.toLowerCase();
  const interimLower = interim.toLowerCase();
  if (interimLower === finalLower || finalLower.endsWith(interimLower)) {
    return finalStr;
  }
  if (interimLower.startsWith(finalLower + ' ')) {
    return interim;
  }
  return `${finalStr} ${interim}`.trim();
}

export interface ContinuousRecognitionCallbacks {
  onStart?: () => void;
  onFinal?: (transcript: string) => void;
  onError?: (friendlyMessage: string) => void;
  onEnd?: () => void;
}

/**
 * Pause-tolerant, manual-send Norwegian speech capture for open conversation.
 *
 * Keeps listening across thinking pauses (automatically restarting the browser
 * engine quietly whenever mobile Chrome ends a silence window) and accumulates
 * the full spoken turn until the user explicitly taps Send (`stop()`).
 * Does not emit live interim text, so the speaker isn't distracted mid-thought.
 */
export function startContinuousNorwegianRecognition(
  callbacks: ContinuousRecognitionCallbacks
): RecognitionHandle | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.(
      'Voice recognition is not supported in this browser. Chrome on Android, tablet, or desktop supports it out of the box.'
    );
    return null;
  }

  const committedChunks: string[] = [];
  let currentRoundFinal: string[] = [];
  let currentRoundInterim = '';
  let activeRecognition: SpeechRecognitionInstance | null = null;
  let restartTimer: number | null = null;
  let stopFallbackTimer: number | null = null;
  let userStopped = false;
  let aborted = false;
  let finalized = false;
  let startedNotified = false;

  const clearTimers = () => {
    if (restartTimer !== null) {
      window.clearTimeout(restartTimer);
      restartTimer = null;
    }
    if (stopFallbackTimer !== null) {
      window.clearTimeout(stopFallbackTimer);
      stopFallbackTimer = null;
    }
  };

  const flushCurrentRound = () => {
    const roundText = mergeRoundTranscript(currentRoundFinal, currentRoundInterim);
    if (roundText) {
      committedChunks.push(roundText);
    }
    currentRoundFinal = [];
    currentRoundInterim = '';
  };

  const finishDelivery = () => {
    if (finalized) return;
    finalized = true;
    clearTimers();
    flushCurrentRound();
    activeRecognition = null;
    if (!aborted) {
      const fullTranscript = committedChunks.join(' ').replace(/\s+/g, ' ').trim();
      callbacks.onFinal?.(fullTranscript);
    }
    callbacks.onEnd?.();
  };

  const startRound = () => {
    if (userStopped || aborted || finalized) return;

    const rec = new Ctor();
    rec.lang = 'nb-NO';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    activeRecognition = rec;

    rec.onstart = () => {
      if (!startedNotified && !aborted && !userStopped) {
        startedNotified = true;
        callbacks.onStart?.();
      }
    };

    rec.onresult = (event) => {
      if (aborted) return;
      const finals: string[] = [];
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const t = res[0]?.transcript?.trim();
        if (!t) continue;
        if (res.isFinal) {
          finals.push(t);
        } else {
          interim += (interim ? ' ' : '') + t;
        }
      }
      currentRoundFinal = finals;
      currentRoundInterim = interim;
    };

    rec.onerror = (event) => {
      if (aborted || finalized) return;
      // Silence / brief pause is completely normal in conversation — keep listening!
      if (event.error === 'no-speech' || event.error === 'aborted') {
        return;
      }

      let msg = 'Could not hear clearly—please try again.';
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        msg = 'Microphone permission was blocked. Please allow microphone access for Lunde in your browser.';
      } else if (event.error === 'audio-capture') {
        msg = 'No microphone found on this device.';
      } else if (event.error === 'network') {
        msg = 'Speech recognition needs a brief internet connection to process audio.';
      }
      userStopped = true;
      aborted = true;
      finalized = true;
      clearTimers();
      activeRecognition = null;
      callbacks.onError?.(msg);
      callbacks.onEnd?.();
    };

    rec.onend = () => {
      if (aborted || finalized) return;
      if (userStopped) {
        finishDelivery();
        return;
      }
      // Browser ended this silence window (common on Android Chrome):
      // keep what was already spoken and quietly resume listening.
      flushCurrentRound();
      activeRecognition = null;
      restartTimer = window.setTimeout(() => {
        restartTimer = null;
        startRound();
      }, 120);
    };

    try {
      rec.start();
    } catch {
      if (!startedNotified) {
        userStopped = true;
        aborted = true;
        finalized = true;
        clearTimers();
        callbacks.onError?.('Could not start the microphone right now—please tap again.');
        callbacks.onEnd?.();
      } else if (!userStopped && !aborted) {
        // Retry once softly after a short breather
        restartTimer = window.setTimeout(() => {
          restartTimer = null;
          startRound();
        }, 300);
      }
    }
  };

  startRound();

  return {
    stop: () => {
      if (userStopped || finalized) return;
      userStopped = true;
      if (restartTimer !== null) {
        window.clearTimeout(restartTimer);
        restartTimer = null;
      }
      if (activeRecognition) {
        try {
          activeRecognition.stop();
        } catch {
          finishDelivery();
          return;
        }
        // Safety fallback so Send never hangs if onend is delayed
        stopFallbackTimer = window.setTimeout(() => {
          finishDelivery();
        }, 450);
      } else {
        finishDelivery();
      }
    },
    abort: () => {
      userStopped = true;
      aborted = true;
      clearTimers();
      const rec = activeRecognition;
      activeRecognition = null;
      if (rec) {
        try {
          rec.abort();
        } catch {
          // Ignore
        }
      }
      if (!finalized) {
        finalized = true;
        callbacks.onEnd?.();
      }
    },
  };
}
