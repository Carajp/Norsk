import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Keyboard,
  Mic,
  Send,
  Settings,
  Turtle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { lookupNorwegianWord } from '../data/glossary';
import { ProficiencyProfile, Topic, TutorMessage } from '../types';
import {
  askConversationTutor,
  ConversationContext,
  generateConversationOpening,
  getFallbackGoodbye,
  getSpeechRateForProficiency,
  isGoodbyeUtterance,
  lookupConversationWordHint,
} from '../utils/conversationTutor';
import {
  isSpeechSupported,
  speakNorwegian,
  speakNorwegianPassage,
  stopSpeech,
} from '../utils/speech';
import {
  isSpeechRecognitionSupported,
  RecognitionHandle,
  startContinuousNorwegianRecognition,
} from '../utils/speechRecognition';

interface ConversationSessionProps {
  topic: Topic;
  lessonId: string;
  proficiency: ProficiencyProfile;
  geminiApiKey: string;
  onOpenSettings: () => void;
  onClose: (transcript: TutorMessage[]) => void;
}

export const ConversationSession: React.FC<ConversationSessionProps> = ({
  topic,
  proficiency,
  geminiApiKey,
  onOpenSettings,
  onClose,
}) => {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [isOpening, setIsOpening] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [showTypeBox, setShowTypeBox] = useState(false);
  const [typedDraft, setTypedDraft] = useState('');
  const [closingStage, setClosingStage] = useState<'active' | 'saying-goodbye' | 'countdown'>(
    'active'
  );
  const [tappedWord, setTappedWord] = useState<{
    key: string;
    word: string;
    translation: string | null;
    loading?: boolean;
  } | null>(null);

  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<RecognitionHandle | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const messagesRef = useRef<TutorMessage[]>(messages);
  messagesRef.current = messages;
  const activeTappedKeyRef = useRef<string | null>(null);
  const hasClosedRef = useRef(false);
  const isMountedRef = useRef(true);
  const typeInputRef = useRef<HTMLTextAreaElement>(null);

  const speechAvailable = isSpeechSupported();
  const recognitionAvailable = isSpeechRecognitionSupported();
  const hasApiKey = geminiApiKey.trim().length > 0;
  const speechRate = useMemo(
    () => getSpeechRateForProficiency(proficiency.cefrEstimate),
    [proficiency.cefrEstimate]
  );

  const convCtx: ConversationContext = useMemo(
    () => ({
      topicTitle: topic.title,
      topicNorskTitle: topic.norskTitle,
      topicDescription: topic.description,
      proficiency,
    }),
    [topic, proficiency]
  );

  const finishAndClose = useCallback(
    (finalHistory?: TutorMessage[]) => {
      if (hasClosedRef.current) return;
      hasClosedRef.current = true;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      stopSpeech();
      recognitionRef.current?.abort();
      recognitionRef.current = null;
      onClose(finalHistory ?? messagesRef.current);
    },
    [onClose]
  );

  const speakTutorLine = useCallback(
    (text: string, rate = speechRate, onFinished?: () => void) => {
      if (!speechAvailable) {
        onFinished?.();
        return;
      }
      setIsSpeaking(true);
      speakNorwegianPassage([text], rate, () => {
        if (!isMountedRef.current) return;
        setIsSpeaking(false);
        onFinished?.();
      });
    },
    [speechAvailable, speechRate]
  );

  // Initial opening greeting from Professor Lunde
  useEffect(() => {
    isMountedRef.current = true;
    let cancelled = false;

    const runOpening = async () => {
      if (!hasApiKey) {
        setIsOpening(false);
        return;
      }
      setIsOpening(true);
      const greeting = await generateConversationOpening(geminiApiKey, convCtx);
      if (cancelled || !isMountedRef.current) return;
      const initialHistory: TutorMessage[] = [{ role: 'model', text: greeting }];
      setMessages(initialHistory);
      setIsOpening(false);
      speakTutorLine(greeting);
    };

    void runOpening();

    return () => {
      cancelled = true;
      isMountedRef.current = false;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      stopSpeech();
      recognitionRef.current?.abort();
      recognitionRef.current = null;
    };
    // Run once when opening the conversation (or if API key is added via Settings)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasApiKey]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isThinking, closingStage]);

  useEffect(() => {
    const el = typeInputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [typedDraft]);

  const sendUserTurn = useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (!clean || isThinking || closingStage !== 'active' || !hasApiKey) return;

      stopSpeech();
      setIsSpeaking(false);
      setApiError(null);
      setMicError(null);
      setTypedDraft('');

      const goodbye = isGoodbyeUtterance(clean);
      const nextHistory: TutorMessage[] = [...messagesRef.current, { role: 'user', text: clean }];
      setMessages(nextHistory);

      if (goodbye) {
        setClosingStage('saying-goodbye');
      }
      setIsThinking(true);

      let replyText = '';
      try {
        replyText = await askConversationTutor(geminiApiKey, convCtx, nextHistory, goodbye);
      } catch (err) {
        if (goodbye) {
          replyText = getFallbackGoodbye();
        } else {
          setIsThinking(false);
          setApiError(
            err instanceof Error ? err.message : 'Could not reach Professor Lunde right now.'
          );
          return;
        }
      }

      if (!isMountedRef.current) return;
      const updatedHistory: TutorMessage[] = [
        ...nextHistory,
        { role: 'model', text: replyText },
      ];
      setMessages(updatedHistory);
      setIsThinking(false);

      if (goodbye) {
        speakTutorLine(replyText, speechRate, () => {
          if (!isMountedRef.current || hasClosedRef.current) return;
          setClosingStage('countdown');
          closeTimerRef.current = window.setTimeout(() => {
            finishAndClose(updatedHistory);
          }, 3000);
        });
      } else {
        speakTutorLine(replyText, speechRate);
      }
    },
    [
      isThinking,
      closingStage,
      hasApiKey,
      geminiApiKey,
      convCtx,
      speakTutorLine,
      speechRate,
      finishAndClose,
    ]
  );

  const handleStartListening = () => {
    if (isListening || isThinking || closingStage !== 'active' || !hasApiKey) return;
    stopSpeech();
    setIsSpeaking(false);
    setMicError(null);
    setApiError(null);

    const handle = startContinuousNorwegianRecognition({
      onStart: () => {
        if (!isMountedRef.current) return;
        setIsListening(true);
      },
      onFinal: (transcript) => {
        if (!isMountedRef.current) return;
        const recognised = transcript.trim();
        if (recognised) {
          void sendUserTurn(recognised);
        } else {
          setMicError('Didn’t catch any speech — tap the microphone and try again whenever you’re ready.');
        }
      },
      onError: (msg) => {
        if (!isMountedRef.current) return;
        setMicError(msg);
        setIsListening(false);
      },
      onEnd: () => {
        if (!isMountedRef.current) return;
        setIsListening(false);
        recognitionRef.current = null;
      },
    });

    if (handle) {
      recognitionRef.current = handle;
    }
  };

  const handleSendVoice = () => {
    recognitionRef.current?.stop();
  };

  const handleCancelVoice = () => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    setIsListening(false);
    setMicError(null);
  };

  const handleWordClick = (key: string, rawWord: string, sentenceContext: string) => {
    if (tappedWord?.key === key) {
      activeTappedKeyRef.current = null;
      setTappedWord(null);
      return;
    }
    const cleanWord = rawWord.replace(
      /^[«"'“”‘’*.,!?;:()—–…-]+|[»"'“”‘’*.,!?;:()—–…-]+$/g,
      ''
    );
    activeTappedKeyRef.current = key;
    if (cleanWord) {
      setIsSpeaking(false);
      speakNorwegian(cleanWord, 0.9);
    }

    const localTranslation = lookupNorwegianWord(rawWord);
    if (localTranslation || !hasApiKey || !cleanWord) {
      setTappedWord({ key, word: cleanWord || rawWord, translation: localTranslation });
      return;
    }

    // Word isn't in the static Stage 1 glossary: fetch a quick contextual meaning via Gemini
    setTappedWord({ key, word: cleanWord, translation: null, loading: true });
    void lookupConversationWordHint(geminiApiKey, cleanWord, sentenceContext).then((hint) => {
      if (!isMountedRef.current || activeTappedKeyRef.current !== key) return;
      setTappedWord({ key, word: cleanWord, translation: hint, loading: false });
    });
  };

  return (
    <div className="conv-shell">
      {/* Top bar */}
      <div className="conv-topbar">
        <button type="button" onClick={() => finishAndClose()} className="practice-exit-btn">
          <ArrowLeft size={18} aria-hidden="true" /> Exit
        </button>

        <div className="conv-topbar-meta">
          <span className="conv-topbar-title">Conversation with Tutor</span>
          <span className="conv-level-pill" title="Adapts gradually as your Norwegian develops">
            Level: {proficiency.cefrEstimate}
          </span>
        </div>

        {isSpeaking ? (
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              setIsSpeaking(false);
            }}
            className="conv-stop-audio-btn"
          >
            <VolumeX size={16} aria-hidden="true" />
            <span>Mute</span>
          </button>
        ) : (
          <div className="conv-topbar-spacer" aria-hidden="true" />
        )}
      </div>

      {/* Main Conversation Stage */}
      <div className="conv-card">
        {/* Prominent Professor Puffin Header Stage */}
        <div className="conv-stage">
          <div className={`conv-professor-frame${isSpeaking ? ' is-speaking' : ''}`}>
            <img
              src="./puffins/puffin-professor.png"
              alt="Professor Lunde, your Norwegian conversation partner"
              className="conv-professor-img"
              draggable={false}
            />
          </div>

          <div className="conv-stage-copy">
            <div className="conv-eyebrow">Spoken Norwegian · Open Conversation</div>
            <h2 className="conv-heading">Professor Lunde</h2>
            <p className="conv-subheading">
              {closingStage === 'countdown'
                ? 'Ha det bra! Closing conversation in 3 seconds…'
                : closingStage === 'saying-goodbye'
                  ? 'Saying goodbye…'
                  : isSpeaking
                    ? 'Speaking aloud in Norwegian…'
                    : isThinking || isOpening
                      ? 'Thinking of a reply…'
                      : isListening
                        ? 'Listening to your Norwegian…'
                        : `Talk about anything you like — launched from ${topic.norskTitle}, with no topic limit.`}
            </p>
            <div className="conv-stage-tip">
              Say <strong>«ha det»</strong>, <strong>«vi ses»</strong>, or <strong>«goodbye»</strong>{' '}
              whenever you’re ready to wrap up.
            </div>
          </div>
        </div>

        {/* Missing API key notice */}
        {!hasApiKey ? (
          <div className="conv-apikey-banner">
            <p>
              Conversation with Professor Lunde uses your Gemini API key (the same key used by Talk
              to Tutor). Add it in Settings to start chatting aloud.
            </p>
            <button type="button" onClick={onOpenSettings} className="btn-primary">
              <Settings size={16} aria-hidden="true" />
              <span>Open Settings</span>
            </button>
          </div>
        ) : null}

        {/* Tapped word hint bar */}
        {tappedWord ? (
          <div className="practice-word-hint conv-word-hint">
            <strong style={{ color: 'var(--ink-primary)' }}>{tappedWord.word}</strong>
            <span style={{ color: 'var(--ink-secondary)' }}>→</span>
            <span style={{ fontWeight: 700, color: 'var(--fjord)' }}>
              {tappedWord.loading
                ? 'Looking up…'
                : (tappedWord.translation ?? 'Could not look up this word right now')}
            </span>
            <button
              type="button"
              onClick={() => {
                activeTappedKeyRef.current = null;
                setTappedWord(null);
              }}
              aria-label="Close word translation"
              style={{ padding: 2, color: 'var(--ink-muted)' }}
            >
              <X size={15} />
            </button>
          </div>
        ) : null}

        {/* Visible Subtitle Transcript */}
        <div className="conv-transcript" role="log" aria-live="polite" aria-label="Conversation history">
          {isOpening && hasApiKey ? (
            <div className="conv-bubble conv-bubble--tutor is-loading">
              Professor Lunde is getting ready to say hello…
            </div>
          ) : null}

          {messages.map((msg, mIdx) => {
            const isTutor = msg.role === 'model';
            return (
              <div
                key={mIdx}
                className={`conv-bubble ${isTutor ? 'conv-bubble--tutor' : 'conv-bubble--user'}`}
              >
                <div className="conv-bubble-header">
                  <span className="conv-speaker-label">
                    {isTutor ? 'Professor Lunde' : 'You'}
                  </span>
                  {isTutor && speechAvailable ? (
                    <div className="conv-bubble-audio">
                      <button
                        type="button"
                        onClick={() => speakTutorLine(msg.text, speechRate)}
                        className="conv-replay-btn"
                        title="Listen again"
                        aria-label="Listen again"
                      >
                        <Volume2 size={14} aria-hidden="true" />
                        <span>Listen</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakTutorLine(msg.text, 0.72)}
                        className="conv-replay-btn conv-replay-btn--slow"
                        title="Listen slowly"
                        aria-label="Listen slowly"
                      >
                        <Turtle size={14} aria-hidden="true" />
                        <span>Slow</span>
                      </button>
                    </div>
                  ) : null}
                </div>

                <div className="conv-bubble-text">
                  {isTutor
                    ? msg.text.split(/\s+/).map((tok, wIdx) => {
                        const key = `${mIdx}-${wIdx}`;
                        return (
                          <React.Fragment key={key}>
                            <button
                              type="button"
                              onClick={() => handleWordClick(key, tok, msg.text)}
                              className={`norsk-word-btn ${tappedWord?.key === key ? 'active' : ''}`}
                              title="Tap to see meaning"
                            >
                              {tok}
                            </button>{' '}
                          </React.Fragment>
                        );
                      })
                    : msg.text}
                </div>
              </div>
            );
          })}

          {isThinking ? (
            <div className="conv-bubble conv-bubble--tutor is-loading">
              Professor Lunde is thinking…
            </div>
          ) : null}

          {closingStage === 'countdown' ? (
            <div className="conv-closing-banner">
              <span>Closing automatically in 3 seconds…</span>
              <button
                type="button"
                onClick={() => finishAndClose()}
                className="conv-close-now-btn"
              >
                Close now
              </button>
            </div>
          ) : null}

          <div ref={transcriptEndRef} />
        </div>

        {/* Errors */}
        {micError ? <div className="pronunciation-error">{micError}</div> : null}
        {apiError ? <div className="pronunciation-error">{apiError}</div> : null}

        {/* Voice-First Dock */}
        {hasApiKey && closingStage === 'active' ? (
          <div className="conv-dock">
            {isListening ? (
              <div className="conv-listening-bar" role="status" aria-live="polite">
                <span className="conv-listening-dot" aria-hidden="true" />
                <span>
                  Listening… take your time and pause whenever you need. Tap{' '}
                  <strong>Send</strong> when you’re done.
                </span>
              </div>
            ) : null}

            <div className="conv-dock-actions">
              {recognitionAvailable ? (
                isListening ? (
                  <>
                    <button
                      type="button"
                      onClick={handleCancelVoice}
                      className="conv-cancel-btn"
                      title="Discard recording without sending"
                    >
                      <X size={18} aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSendVoice}
                      className="mic-btn is-listening conv-mic-btn"
                    >
                      <Send size={18} aria-hidden="true" />
                      <span>Send</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={isThinking || isOpening}
                    onClick={handleStartListening}
                    className="mic-btn conv-mic-btn"
                  >
                    <Mic size={21} aria-hidden="true" />
                    <span>{isSpeaking ? 'Interrupt & Speak' : 'Tap to Speak'}</span>
                  </button>
                )
              ) : (
                <div className="pronunciation-notice" style={{ flex: 1 }}>
                  Voice input isn’t supported in this browser (Chrome on Android, tablet, or desktop
                  supports it). You can type below instead.
                </div>
              )}

              {!isListening ? (
                <button
                  type="button"
                  onClick={() => setShowTypeBox((v) => !v)}
                  className={`conv-type-toggle${showTypeBox ? ' is-open' : ''}`}
                  title="Type a message instead of speaking"
                >
                  <Keyboard size={17} aria-hidden="true" />
                  <span>{showTypeBox ? 'Hide keyboard' : 'Type'}</span>
                </button>
              ) : null}
            </div>

            {showTypeBox || !recognitionAvailable ? (
              <form
                className="conv-type-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendUserTurn(typedDraft);
                }}
              >
                <textarea
                  ref={typeInputRef}
                  rows={1}
                  value={typedDraft}
                  disabled={isThinking || isOpening}
                  onChange={(e) => setTypedDraft(e.target.value)}
                  onKeyDown={(e) => {
                    const isTouch =
                      typeof window !== 'undefined' &&
                      window.matchMedia('(pointer: coarse)').matches;
                    if (e.key === 'Enter' && !e.shiftKey && !isTouch) {
                      e.preventDefault();
                      void sendUserTurn(typedDraft);
                    }
                  }}
                  placeholder="Write in Norwegian (or say ha det / goodbye to finish)…"
                  className="conv-type-textarea"
                />
                <button
                  type="submit"
                  disabled={isThinking || isOpening || !typedDraft.trim()}
                  className="conv-send-btn"
                  aria-label="Send message"
                >
                  <Send size={17} aria-hidden="true" />
                </button>
              </form>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};
