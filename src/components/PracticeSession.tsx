import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Keyboard,
  LayoutGrid,
  Mic,
  RotateCcw,
  Square,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { findLesson } from '../data/course';
import { lookupNorwegianWord } from '../data/glossary';
import { Question, SessionMode, StoryPassage } from '../types';
import {
  evaluateNorwegianPronunciation,
  isAnswerCorrect,
  PronunciationEvaluation,
  shuffleArray,
} from '../utils/answerCheck';
import {
  isSpeechSupported,
  speakNorwegian,
  speakNorwegianPassage,
  stopSpeech,
} from '../utils/speech';
import {
  isSpeechRecognitionSupported,
  RecognitionHandle,
  startNorwegianRecognition,
} from '../utils/speechRecognition';
import { LundeHelper, LundeMood } from './LundeHelper';
import { TutorModal } from './TutorModal';

interface PracticeSessionProps {
  mode: SessionMode;
  questions: Question[];
  story?: StoryPassage;
  preferKeyboard: boolean;
  geminiApiKey: string;
  onOpenSettings: () => void;
  onTogglePreferKeyboard: (next: boolean) => void;
  onQuestionResult: (question: Question, isCorrect: boolean, isMistakesMode: boolean) => void;
  onOverrideCorrect?: (question: Question) => void;
  onSessionComplete: (initialCorrectCount: number, initialTotal: number) => void;
  onExit: () => void;
}

interface BankToken {
  idx: number;
  text: string;
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  mode,
  questions,
  story,
  preferKeyboard,
  geminiApiKey,
  onOpenSettings,
  onTogglePreferKeyboard,
  onQuestionResult,
  onOverrideCorrect,
  onSessionComplete,
  onExit,
}) => {
  const [queue, setQueue] = useState<Question[]>(questions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [initialTotal] = useState(questions.length);
  const [initialCorrect, setInitialCorrect] = useState(0);
  const [retryIds] = useState<Set<string>>(() => new Set());

  const [showStoryIntro, setShowStoryIntro] = useState<boolean>(() => Boolean(story));
  const [showStoryPeek, setShowStoryPeek] = useState(false);
  const [isReadingStory, setIsReadingStory] = useState(false);

  const [selectedTokens, setSelectedTokens] = useState<BankToken[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [selectedLeftId, setSelectedLeftId] = useState<number | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<number | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<number[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<{
    leftId: number;
    rightId: number;
  } | null>(null);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [tappedWord, setTappedWord] = useState<{
    idx: number;
    word: string;
    translation: string | null;
  } | null>(null);
  const [peekBankMode, setPeekBankMode] = useState(false);
  const [draggingTrayIdx, setDraggingTrayIdx] = useState<number | null>(null);
  const [showTutor, setShowTutor] = useState(false);

  // Pronunciation capture state
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [spokenAlternatives, setSpokenAlternatives] = useState<string[]>([]);
  const [micError, setMicError] = useState<string | null>(null);
  const [pronEval, setPronEval] = useState<PronunciationEvaluation | null>(null);

  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [finished, setFinished] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionHandleRef = useRef<RecognitionHandle | null>(null);
  const wrongFlashTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    tokenIdx: number;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ active: false, tokenIdx: -1, startX: 0, startY: 0, moved: false });
  const speechAvailable = isSpeechSupported();
  const recognitionAvailable = isSpeechRecognitionSupported();

  const currentQuestion = queue[currentIndex];
  const isRetryItem = currentIndex >= initialTotal;
  const activeStory: StoryPassage | undefined = useMemo(() => {
    if (story) return story;
    if (!currentQuestion) return undefined;
    return findLesson(currentQuestion.topicId, currentQuestion.lessonId)?.story;
  }, [story, currentQuestion]);

  const bankTokens: BankToken[] = useMemo(() => {
    if (!currentQuestion?.wordBank) return [];
    return currentQuestion.wordBank.map((text, idx) => ({ idx, text }));
  }, [currentQuestion]);

  const usedTokenIndices = useMemo(
    () => new Set(selectedTokens.map((t) => t.idx)),
    [selectedTokens]
  );

  const matchColumns = useMemo(() => {
    const pairs = currentQuestion?.matchPairs ?? [];
    if (pairs.length === 0) return { left: [], right: [] };
    return {
      left: shuffleArray(pairs.map((p, id) => ({ id, text: p.no }))),
      right: shuffleArray(pairs.map((p, id) => ({ id, text: p.en }))),
    };
  }, [currentQuestion]);

  useEffect(() => {
    recognitionHandleRef.current?.abort();
    recognitionHandleRef.current = null;
    setIsListening(false);
    setInterimTranscript('');
    setSpokenAlternatives([]);
    setMicError(null);
    setPronEval(null);
    setShowStoryPeek(false);
    setIsReadingStory(false);

    if (wrongFlashTimerRef.current !== null) {
      window.clearTimeout(wrongFlashTimerRef.current);
      wrongFlashTimerRef.current = null;
    }

    setSelectedTokens([]);
    setTypedAnswer('');
    setSelectedChoice(null);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(null);
    setMatchMistakes(0);
    setTappedWord(null);
    setPeekBankMode(false);
    setShowTutor(false);
    setFeedback('idle');

    if (
      !showStoryIntro &&
      currentQuestion &&
      currentQuestion.type !== 'en-to-no' &&
      currentQuestion.type !== 'pronunciation' &&
      currentQuestion.type !== 'match-pairs' &&
      Boolean(currentQuestion.audioText) &&
      speechAvailable
    ) {
      speakNorwegian(currentQuestion.audioText, 0.94);
    }

    if (
      !showStoryIntro &&
      currentQuestion &&
      (currentQuestion.type === 'story-qa' ||
        (preferKeyboard &&
          currentQuestion.type !== 'vocab-match' &&
          currentQuestion.type !== 'match-pairs' &&
          currentQuestion.type !== 'pronunciation'))
    ) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      stopSpeech();
      recognitionHandleRef.current?.abort();
      recognitionHandleRef.current = null;
      if (wrongFlashTimerRef.current !== null) {
        window.clearTimeout(wrongFlashTimerRef.current);
        wrongFlashTimerRef.current = null;
      }
    };
  }, [currentIndex, currentQuestion, preferKeyboard, speechAvailable, showStoryIntro]);

  useEffect(() => {
    if (finished) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [finished]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const ds = dragStateRef.current;
      if (!ds.active) return;

      const dist = Math.hypot(e.clientX - ds.startX, e.clientY - ds.startY);
      if (!ds.moved && dist > 6) {
        ds.moved = true;
        setDraggingTrayIdx(ds.tokenIdx);
      }

      if (ds.moved) {
        const els = document.elementsFromPoint(e.clientX, e.clientY);
        for (const el of els) {
          const posAttr = el.getAttribute('data-tray-pos');
          if (posAttr !== null) {
            const targetPos = Number(posAttr);
            setSelectedTokens((prev) => {
              const currentPos = prev.findIndex((t) => t.idx === ds.tokenIdx);
              if (currentPos === -1 || currentPos === targetPos) return prev;
              const next = [...prev];
              const [movedItem] = next.splice(currentPos, 1);
              next.splice(targetPos, 0, movedItem);
              return next;
            });
            break;
          }
        }
      }
    };

    const handlePointerUp = () => {
      const ds = dragStateRef.current;
      if (!ds.active) return;
      const wasMoved = ds.moved;
      const tokenIdx = ds.tokenIdx;
      ds.active = false;
      ds.moved = false;
      ds.tokenIdx = -1;
      setDraggingTrayIdx(null);

      if (!wasMoved && feedback === 'idle') {
        setSelectedTokens((prev) => prev.filter((t) => t.idx !== tokenIdx));
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [feedback]);

  if (questions.length === 0) {
    return (
      <div className="main-pane" style={{ maxWidth: 760, margin: '0 auto' }}>
        <button
          onClick={onExit}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-soft)',
            fontWeight: 700,
          }}
        >
          <ArrowLeft size={18} /> Back
        </button>
        <div
          style={{
            marginTop: 28,
            padding: 32,
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-soft)',
            textAlign: 'center',
          }}
        >
          <LundeHelper
            mood="celebrating"
            message="No mistakes waiting! Everything you missed has been cleared."
          />
        </div>
      </div>
    );
  }

  if (finished || !currentQuestion) {
    const countsForStreak = mode.kind !== 'mistakes' || initialTotal >= 10;
    const lundeMsg =
      initialCorrect === initialTotal
        ? 'Strålende! Every single one spot on.'
        : initialCorrect >= Math.ceil(initialTotal * 0.7)
          ? countsForStreak
            ? 'Flott jobbet! A really solid session—and your streak is ticked off for today.'
            : 'Flott jobbet! Those mistakes are cleared.'
          : countsForStreak
            ? 'Godt kjempet! Repetition is how it sticks, and your streak still counts for today.'
            : 'Godt kjempet! Repetition is how it sticks.';

    return (
      <div className="main-pane" style={{ maxWidth: 760, margin: '0 auto' }}>
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-lg)',
            padding: '36px 32px',
            boxShadow: 'var(--shadow-card)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: 'var(--pine)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Session Complete
            </div>
            <h2 style={{ margin: '8px 0 4px', fontSize: '2.1rem' }}>{mode.title}</h2>
            <div
              style={{
                fontSize: '2.6rem',
                fontWeight: 800,
                color: 'var(--fjord)',
                marginTop: 8,
              }}
            >
              {initialCorrect} / {initialTotal}
            </div>
            <div style={{ color: 'var(--ink-secondary)', fontSize: '0.98rem' }}>
              {countsForStreak
                ? 'Score on first pass · Daily streak updated'
                : 'Score on first pass · Under 10 mistakes (does not count toward streak)'}
            </div>
          </div>

          <LundeHelper mood="celebrating" message={lundeMsg} />

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={onExit}
              style={{
                padding: '14px 28px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--fjord)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '1.05rem',
              }}
            >
              Back to Topics
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleExitSafe = () => {
    stopSpeech();
    recognitionHandleRef.current?.abort();
    recognitionHandleRef.current = null;
    onExit();
  };

  const handleWordClick = (idx: number, rawWord: string) => {
    if (tappedWord?.idx === idx) {
      setTappedWord(null);
      return;
    }
    const cleanWord = rawWord.replace(/^[«"'.,!?;:()—–-]+|[»"'.,!?;:()—–-]+$/g, '');
    const translation = lookupNorwegianWord(rawWord);
    setTappedWord({ idx, word: cleanWord || rawWord, translation });
    if (cleanWord) {
      setIsReadingStory(false);
      speakNorwegian(cleanWord, 0.9);
    }
  };

  const handleToggleReadStory = (passage: StoryPassage) => {
    if (isReadingStory) {
      stopSpeech();
      setIsReadingStory(false);
      return;
    }
    setIsReadingStory(true);
    speakNorwegianPassage(passage.paragraphs, 0.92, () => {
      setIsReadingStory(false);
    });
  };

  const renderClickableText = (text: string, idOffset: number) =>
    text.split(/\s+/).map((tok, wIdx) => {
      const tokenId = idOffset + wIdx;
      return (
        <React.Fragment key={tokenId}>
          <button
            type="button"
            onClick={() => handleWordClick(tokenId, tok)}
            className={`norsk-word-btn ${tappedWord?.idx === tokenId ? 'active' : ''}`}
            title="Tap to see meaning and hear word"
          >
            {tok}
          </button>{' '}
        </React.Fragment>
      );
    });

  if (showStoryIntro && story) {
    return (
      <div className="practice-shell">
        <div className="practice-topbar">
          <button type="button" onClick={handleExitSafe} className="practice-exit-btn">
            <ArrowLeft size={18} aria-hidden="true" /> Exit
          </button>

          <div className="practice-progress-wrap">
            <div className="practice-progress-meta">
              <span className="practice-mode-title">{mode.title}</span>
              <span>Read first · {initialTotal} questions follow</span>
            </div>
            <div className="practice-progress-track">
              <div
                className="practice-progress-fill"
                style={{ width: '12%', background: 'var(--pine)' }}
              />
            </div>
          </div>
        </div>

        <article className="practice-card story-reader-card">
          <div className="story-reader-head">
            <div>
              <div className="story-eyebrow">B1 Reading · Story Time</div>
              <h2 className="story-title">{story.title}</h2>
              {story.englishSubtitle ? (
                <p className="story-subtitle">{story.englishSubtitle}</p>
              ) : null}
            </div>

            {speechAvailable ? (
              <button
                type="button"
                onClick={() => handleToggleReadStory(story)}
                className={`practice-audio-btn ${
                  isReadingStory ? 'practice-audio-btn--stop' : 'practice-audio-btn--listen'
                }`}
              >
                {isReadingStory ? (
                  <>
                    <Square size={15} fill="currentColor" aria-hidden="true" />
                    <span>Stop reading</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={17} aria-hidden="true" />
                    <span>Listen to story</span>
                  </>
                )}
              </button>
            ) : null}
          </div>

          <p className="story-tip">
            Read at your own pace. Tap any Norwegian word for a quick hint and pronunciation—you can
            also peek back at the story during the questions.
          </p>

          {tappedWord ? (
            <div className="practice-word-hint story-word-hint-sticky">
              <strong style={{ color: 'var(--ink-primary)' }}>{tappedWord.word}</strong>
              <span style={{ color: 'var(--ink-secondary)' }}>→</span>
              <span style={{ fontWeight: 700, color: 'var(--fjord)' }}>
                {tappedWord.translation ?? 'No quick hint for this form'}
              </span>
              <button
                type="button"
                onClick={() => setTappedWord(null)}
                aria-label="Close word translation"
                style={{ padding: 2, color: 'var(--ink-muted)' }}
              >
                <X size={15} />
              </button>
            </div>
          ) : null}

          <div className="story-body">
            {story.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="story-paragraph">
                {renderClickableText(para, 10000 + pIdx * 500)}
              </p>
            ))}
          </div>

          <div className="practice-action-bar">
            <div className="practice-desktop-helper">
              <LundeHelper
                compact
                mood="idle"
                message={`Ready when you are—${initialTotal} playful questions in Norwegian (answer in English).`}
              />
            </div>

            <img
              src="./lunde-puffin.png"
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
              className="practice-mobile-puffin"
            />

            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setIsReadingStory(false);
                setTappedWord(null);
                setShowStoryIntro(false);
              }}
              className="practice-primary-btn practice-primary-btn--check story-start-btn"
            >
              <span>Start {initialTotal} Questions</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  const handleStartListening = () => {
    if (feedback !== 'idle' || isListening) return;
    stopSpeech();
    setMicError(null);
    setInterimTranscript('');
    setSpokenAlternatives([]);
    setPronEval(null);

    const handle = startNorwegianRecognition({
      onStart: () => {
        setIsListening(true);
      },
      onInterim: (text) => {
        setInterimTranscript(text);
      },
      onFinal: (alts) => {
        if (alts.length > 0) {
          setSpokenAlternatives(alts);
          setInterimTranscript(alts[0]);
        }
      },
      onError: (msg) => {
        setMicError(msg);
        setIsListening(false);
      },
      onEnd: () => {
        setIsListening(false);
        recognitionHandleRef.current = null;
      },
    });

    if (handle) {
      recognitionHandleRef.current = handle;
    }
  };

  const handleStopListening = () => {
    recognitionHandleRef.current?.stop();
  };

  const getUserAnswer = (): string => {
    if (currentQuestion.type === 'vocab-match') {
      return selectedChoice ?? '';
    }
    if (currentQuestion.type === 'match-pairs') {
      const total = currentQuestion.matchPairs?.length ?? 0;
      return `${matchedPairIds.length}/${total} pairs matched (${matchMistakes} ${matchMistakes === 1 ? 'slip' : 'slips'})`;
    }
    if (currentQuestion.type === 'story-qa') {
      return typedAnswer;
    }
    if (currentQuestion.type === 'pronunciation') {
      return pronEval?.bestTranscript ?? spokenAlternatives[0] ?? interimTranscript;
    }
    if (preferKeyboard) {
      return typedAnswer;
    }
    return selectedTokens.map((t) => t.text).join(' ');
  };

  const canCheck =
    currentQuestion.type === 'pronunciation'
      ? !isListening && spokenAlternatives.length > 0
      : currentQuestion.type === 'match-pairs'
        ? false
        : getUserAnswer().trim().length > 0;

  const recordQuestionOutcome = (correct: boolean) => {
    setFeedback(correct ? 'correct' : 'wrong');

    if (!isRetryItem && correct) {
      setInitialCorrect((c) => c + 1);
    }

    onQuestionResult(currentQuestion, correct, mode.kind === 'mistakes');

    if (!correct && !retryIds.has(currentQuestion.id)) {
      retryIds.add(currentQuestion.id);
      setQueue((prev) => [...prev, currentQuestion]);
    }
  };

  const handleCheck = () => {
    if (!canCheck || feedback !== 'idle') return;
    let correct = false;

    if (currentQuestion.type === 'pronunciation') {
      const evaluation = evaluateNorwegianPronunciation(
        spokenAlternatives,
        currentQuestion.audioText
      );
      setPronEval(evaluation);
      correct = evaluation.passed;
    } else {
      correct = isAnswerCorrect(
        getUserAnswer(),
        currentQuestion.acceptedAnswers,
        currentQuestion.type,
        currentQuestion.acceptableKeywordGroups
      );
    }

    recordQuestionOutcome(correct);
  };

  const evaluateMatchAttempt = (leftId: number, rightId: number) => {
    if (leftId === rightId) {
      const nextMatched = [...matchedPairIds, leftId];
      setMatchedPairIds(nextMatched);
      setSelectedLeftId(null);
      setSelectedRightId(null);
      setWrongPairFlash(null);
      const totalPairs = currentQuestion.matchPairs?.length ?? 0;
      if (totalPairs > 0 && nextMatched.length === totalPairs) {
        recordQuestionOutcome(matchMistakes <= 2);
      }
      return;
    }

    setMatchMistakes((m) => m + 1);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setWrongPairFlash({ leftId, rightId });
    if (wrongFlashTimerRef.current !== null) {
      window.clearTimeout(wrongFlashTimerRef.current);
    }
    wrongFlashTimerRef.current = window.setTimeout(() => {
      setWrongPairFlash(null);
      wrongFlashTimerRef.current = null;
    }, 550);
  };

  const handleTapMatchLeft = (id: number, norskText: string) => {
    if (feedback !== 'idle' || matchedPairIds.includes(id)) return;
    if (speechAvailable) {
      // Strip leading article/infinitive marker slightly only for clearer speech? Keep natural phrase as written
      speakNorwegian(norskText, 0.92);
    }
    if (selectedLeftId === id) {
      setSelectedLeftId(null);
    } else if (selectedRightId !== null) {
      evaluateMatchAttempt(id, selectedRightId);
    } else {
      setSelectedLeftId(id);
    }
  };

  const handleTapMatchRight = (id: number) => {
    if (feedback !== 'idle' || matchedPairIds.includes(id)) return;
    if (selectedRightId === id) {
      setSelectedRightId(null);
    } else if (selectedLeftId !== null) {
      evaluateMatchAttempt(selectedLeftId, id);
    } else {
      setSelectedRightId(id);
    }
  };

  const handleOverrideRight = () => {
    if (feedback !== 'wrong') return;
    setFeedback('correct');
    if (!isRetryItem) {
      setInitialCorrect((c) => c + 1);
    }
    if (retryIds.has(currentQuestion.id)) {
      retryIds.delete(currentQuestion.id);
      setQueue((prev) =>
        prev.filter((q, idx) => idx <= currentIndex || q.id !== currentQuestion.id)
      );
    }
    onOverrideCorrect?.(currentQuestion);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= queue.length) {
      onSessionComplete(initialCorrect, initialTotal);
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleAddToken = (tok: BankToken) => {
    if (feedback !== 'idle' || usedTokenIndices.has(tok.idx)) return;
    if (peekBankMode && currentQuestion.type === 'en-to-no') {
      handleWordClick(1000 + tok.idx, tok.text);
      return;
    }
    setSelectedTokens((prev) => [...prev, tok]);
  };

  const handleTrayPointerDown = (e: React.PointerEvent, tokenIdx: number) => {
    if (feedback !== 'idle' || e.button > 0) return;
    e.preventDefault();
    dragStateRef.current = {
      active: true,
      tokenIdx,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const lundeMood: LundeMood =
    feedback === 'correct' ? 'happy' : feedback === 'wrong' ? 'encouraging' : 'idle';

  const totalMatchPairs = currentQuestion.matchPairs?.length ?? 0;

  const lundeText =
    feedback === 'correct'
      ? currentQuestion.type === 'pronunciation'
        ? 'Bra uttale! Clearly understood.'
        : currentQuestion.type === 'match-pairs'
          ? matchMistakes === 0
            ? `Strålende! All ${totalMatchPairs} pairs matched without a slip.`
            : `Flott! All ${totalMatchPairs} pairs matched.`
          : 'Helt riktig! Spot on.'
      : feedback === 'wrong'
        ? currentQuestion.type === 'pronunciation'
          ? 'Almost there—listen once more and try speaking steadily.'
          : currentQuestion.type === 'match-pairs'
            ? `All ${totalMatchPairs} matched, with a few slips—we will revisit this set so it sticks.`
            : mode.kind === 'mistakes'
              ? 'Not quite—we will keep this one in Mistakes until it sticks.'
              : 'Not quite—we will try this one again at the end, and save it to Mistakes.'
        : isRetryItem
          ? 'Second look at this one—take your time.'
          : currentQuestion.type === 'en-to-no'
            ? 'Translate into Norwegian Bokmål.'
            : currentQuestion.type === 'no-to-en'
              ? 'Tap any Norwegian word to peek at its meaning.'
              : currentQuestion.type === 'match-pairs'
                ? 'Tap a Norwegian tile and its matching English meaning.'
                : currentQuestion.type === 'story-qa'
                  ? 'Answer in English—any natural phrasing is fine.'
                  : currentQuestion.type === 'pronunciation'
                    ? 'Read the Norwegian aloud. Clear and understandable beats a native accent.'
                    : 'Pick the matching meaning.';

  const progressPct = Math.min(100, Math.round(((currentIndex + 1) / queue.length) * 100));

  const typeLabel =
    currentQuestion.type === 'no-to-en'
      ? 'Norsk → English'
      : currentQuestion.type === 'en-to-no'
        ? 'English → Norsk'
        : currentQuestion.type === 'match-pairs'
          ? 'Match Pairs'
          : currentQuestion.type === 'story-qa'
            ? 'Story Question'
            : currentQuestion.type === 'pronunciation'
              ? 'Pronunciation'
              : 'Vocabulary';

  const promptTokens = currentQuestion.prompt.split(/\s+/);
  const hasClickableNorwegian =
    currentQuestion.type === 'no-to-en' ||
    currentQuestion.type === 'story-qa' ||
    currentQuestion.type === 'pronunciation';
  const showKeyboardToggle =
    currentQuestion.type === 'no-to-en' || currentQuestion.type === 'en-to-no';

  return (
    <div className="practice-shell">
      {/* Top Bar */}
      <div className="practice-topbar">
        <button onClick={handleExitSafe} className="practice-exit-btn">
          <ArrowLeft size={18} aria-hidden="true" /> Exit
        </button>

        <div className="practice-progress-wrap">
          <div className="practice-progress-meta">
            <span className="practice-mode-title">{mode.title}</span>
            <span className="tabular-nums">
              {isRetryItem
                ? `Retry · ${currentIndex + 1} / ${queue.length}`
                : `${currentIndex + 1} / ${initialTotal}`}
            </span>
          </div>
          <div className="practice-progress-track">
            <div
              className="practice-progress-fill"
              style={{
                width: `${progressPct}%`,
                background: isRetryItem ? 'var(--amber)' : 'var(--fjord)',
              }}
            />
          </div>
        </div>

        {showKeyboardToggle ? (
          <button
            onClick={() => onTogglePreferKeyboard(!preferKeyboard)}
            title="Switch between Word Bank and Keyboard typing"
            className={`practice-mode-btn${preferKeyboard ? ' is-keyboard' : ''}`}
          >
            {preferKeyboard ? (
              <LayoutGrid size={17} aria-hidden="true" />
            ) : (
              <Keyboard size={17} aria-hidden="true" />
            )}
            <span>{preferKeyboard ? 'Use Word Bank' : 'Use Keyboard'}</span>
          </button>
        ) : null}
      </div>

      {/* Main Question Card */}
      <div className="practice-card">
        <div className="practice-card-toolbar">
          <div className="practice-type-tags">
            <span className="practice-type-pill">{typeLabel}</span>
            {currentQuestion.tag ? (
              <span className="practice-tag-pill">{currentQuestion.tag}</span>
            ) : null}
          </div>

          <div className="practice-controls-row">
            {currentQuestion.type === 'story-qa' && activeStory ? (
              <button
                type="button"
                onClick={() => setShowStoryPeek((v) => !v)}
                className={`practice-story-toggle${showStoryPeek ? ' is-open' : ''}`}
              >
                <BookOpen size={16} aria-hidden="true" />
                <span>{showStoryPeek ? 'Hide Story' : 'Show Story'}</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setShowTutor(true)}
              className="tutor-puffin-btn"
            >
              <img
                src="./puffins/puffin-hint.png"
                alt=""
                aria-hidden="true"
                width={26}
                height={36}
                className="tutor-puffin-icon"
              />
              <span>Talk to Tutor</span>
            </button>
            {speechAvailable && Boolean(currentQuestion.audioText) ? (
              <>
                <button
                  type="button"
                  onClick={() => speakNorwegian(currentQuestion.audioText, 0.94)}
                  className="practice-audio-btn practice-audio-btn--listen"
                >
                  <Volume2 size={17} aria-hidden="true" />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakNorwegian(currentQuestion.audioText, 0.65)}
                  title="Listen slowly"
                  className="practice-audio-btn practice-audio-btn--slow"
                >
                  <Turtle size={17} aria-hidden="true" />
                  <span>Slow</span>
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Collapsible Story Peek Drawer for Story Q&A */}
        {currentQuestion.type === 'story-qa' && showStoryPeek && activeStory ? (
          <div className="story-peek-drawer" aria-label={activeStory.title}>
            <div className="story-peek-head">
              <strong>{activeStory.title}</strong>
              <button
                type="button"
                onClick={() => setShowStoryPeek(false)}
                className="story-peek-close"
                aria-label="Hide story"
              >
                <X size={16} />
              </button>
            </div>
            <div className="story-peek-body">
              {activeStory.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="story-peek-paragraph">
                  {renderClickableText(para, 20000 + pIdx * 500)}
                </p>
              ))}
            </div>
          </div>
        ) : null}

        {/* Prompt (with tap-to-translate on Norwegian sentences) */}
        <div className="practice-prompt-wrap">
          <div className="practice-prompt-text">
            {hasClickableNorwegian
              ? promptTokens.map((tok, idx) => (
                  <React.Fragment key={idx}>
                    <button
                      type="button"
                      onClick={() => handleWordClick(idx, tok)}
                      className={`norsk-word-btn ${tappedWord?.idx === idx ? 'active' : ''}`}
                      title="Click to see meaning"
                    >
                      {tok}
                    </button>{' '}
                  </React.Fragment>
                ))
              : currentQuestion.prompt}
          </div>

          {tappedWord ? (
            <div className="practice-word-hint">
              <strong style={{ color: 'var(--ink-primary)' }}>{tappedWord.word}</strong>
              <span style={{ color: 'var(--ink-secondary)' }}>→</span>
              <span style={{ fontWeight: 700, color: 'var(--fjord)' }}>
                {tappedWord.translation ?? 'No quick hint for this form'}
              </span>
              <button
                type="button"
                onClick={() => setTappedWord(null)}
                aria-label="Close word translation"
                style={{ padding: 2, color: 'var(--ink-muted)' }}
              >
                <X size={15} />
              </button>
            </div>
          ) : null}
        </div>

        {/* Answer Area */}
        {currentQuestion.type === 'match-pairs' ? (
          <div className="match-pairs-board">
            <div className="match-pairs-status" aria-live="polite">
              <span className="match-pairs-count tabular-nums">
                {matchedPairIds.length} / {totalMatchPairs} matched
              </span>
              {matchMistakes > 0 ? (
                <span className="match-pairs-slips tabular-nums">
                  {matchMistakes} {matchMistakes === 1 ? 'slip' : 'slips'}
                </span>
              ) : null}
            </div>

            <div className="match-pairs-grid">
              <div className="match-pairs-col">
                <div className="match-pairs-col-head">Norsk</div>
                {matchColumns.left.map((tile) => {
                  const isMatched = matchedPairIds.includes(tile.id);
                  const isSelected = selectedLeftId === tile.id;
                  const isWrong = wrongPairFlash?.leftId === tile.id;
                  return (
                    <button
                      key={`l-${tile.id}`}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isMatched || feedback !== 'idle'}
                      onClick={() => handleTapMatchLeft(tile.id, tile.text)}
                      className={`match-pair-tile${isSelected ? ' is-selected' : ''}${isMatched ? ' is-matched' : ''}${isWrong ? ' is-wrong' : ''}`}
                    >
                      {tile.text}
                    </button>
                  );
                })}
              </div>

              <div className="match-pairs-col">
                <div className="match-pairs-col-head">English</div>
                {matchColumns.right.map((tile) => {
                  const isMatched = matchedPairIds.includes(tile.id);
                  const isSelected = selectedRightId === tile.id;
                  const isWrong = wrongPairFlash?.rightId === tile.id;
                  return (
                    <button
                      key={`r-${tile.id}`}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isMatched || feedback !== 'idle'}
                      onClick={() => handleTapMatchRight(tile.id)}
                      className={`match-pair-tile${isSelected ? ' is-selected' : ''}${isMatched ? ' is-matched' : ''}${isWrong ? ' is-wrong' : ''}`}
                    >
                      {tile.text}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : currentQuestion.type === 'vocab-match' ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 12,
            }}
          >
            {(currentQuestion.choices ?? []).map((choice) => {
              const isSelected = selectedChoice === choice;
              const isCorrectOption = isAnswerCorrect(choice, currentQuestion.acceptedAnswers);
              let bg = 'var(--bg-paper)';
              let border = 'var(--border-soft)';

              if (feedback !== 'idle') {
                if (isCorrectOption) {
                  bg = 'var(--pine-soft)';
                  border = 'var(--pine)';
                } else if (isSelected) {
                  bg = 'var(--terracotta-soft)';
                  border = 'var(--terracotta)';
                }
              } else if (isSelected) {
                bg = 'var(--fjord-soft)';
                border = 'var(--fjord)';
              }

              return (
                <button
                  key={choice}
                  disabled={feedback !== 'idle'}
                  onClick={() => setSelectedChoice(choice)}
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: bg,
                    border: `2px solid ${border}`,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                  }}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        ) : currentQuestion.type === 'pronunciation' ? (
          <div className="pronunciation-panel">
            <p className="pronunciation-guide">
              Read the Norwegian aloud. You pass as long as a Norwegian speaker would understand you
              clearly—your accent does not need to sound native.
            </p>

            {!recognitionAvailable ? (
              <div className="pronunciation-notice">
                Speech recognition is not available in this browser. Open Lunde in Chrome (Android,
                tablet, or desktop) or Edge to practise speaking aloud.
              </div>
            ) : (
              <div className="pronunciation-controls">
                {isListening ? (
                  <button
                    type="button"
                    onClick={handleStopListening}
                    className="mic-btn is-listening"
                  >
                    <Square size={18} fill="currentColor" aria-hidden="true" />
                    <span>Listening… Tap to stop</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={handleStartListening}
                    className="mic-btn"
                  >
                    <Mic size={20} aria-hidden="true" />
                    <span>
                      {spokenAlternatives.length > 0 ? 'Record again' : 'Tap to speak'}
                    </span>
                  </button>
                )}

                {spokenAlternatives.length > 0 && !isListening && feedback === 'idle' ? (
                  <span className="pronunciation-ready-hint">
                    Ready—tap Check, or record again if you like.
                  </span>
                ) : null}
              </div>
            )}

            {micError ? <div className="pronunciation-error">{micError}</div> : null}

            {isListening || interimTranscript || spokenAlternatives.length > 0 ? (
              <div className={`heard-transcript-box${isListening ? ' is-live' : ''}`}>
                <div className="heard-transcript-label">
                  {isListening ? 'Listening in Norwegian…' : 'What Lunde heard'}
                </div>
                <div className="heard-transcript-text">
                  {pronEval?.bestTranscript ||
                    spokenAlternatives[0] ||
                    interimTranscript ||
                    'Speak now…'}
                </div>
              </div>
            ) : null}
          </div>
        ) : currentQuestion.type === 'story-qa' || preferKeyboard ? (
          <div>
            <input
              ref={inputRef}
              type="text"
              value={typedAnswer}
              disabled={feedback !== 'idle'}
              onChange={(e) => setTypedAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (feedback === 'idle') handleCheck();
                  else handleNext();
                }
              }}
              placeholder={
                currentQuestion.type === 'story-qa'
                  ? 'Write your answer in English…'
                  : currentQuestion.type === 'en-to-no'
                    ? 'Type your Norwegian translation…'
                    : 'Type your English translation…'
              }
              className="practice-text-input"
            />
          </div>
        ) : (
          <div className="practice-builder">
            {/* Answer Tray */}
            <div
              className={`practice-answer-tray${selectedTokens.length === 0 ? ' is-empty' : ''}`}
            >
              {selectedTokens.length === 0 ? (
                <span className="practice-tray-placeholder">
                  Build your answer here · drag to reorder
                </span>
              ) : (
                selectedTokens.map((tok, pos) => {
                  const isDragging = draggingTrayIdx === tok.idx;
                  return (
                    <button
                      key={tok.idx}
                      type="button"
                      data-tray-pos={pos}
                      disabled={feedback !== 'idle'}
                      onPointerDown={(e) => handleTrayPointerDown(e, tok.idx)}
                      className={`practice-tray-pill${isDragging ? ' is-dragging' : ''}`}
                      style={{
                        cursor: feedback === 'idle' ? 'grab' : 'default',
                      }}
                    >
                      {tok.text}
                    </button>
                  );
                })
              )}

              {selectedTokens.length > 0 && feedback === 'idle' ? (
                <button
                  onClick={() => setSelectedTokens([])}
                  title="Clear"
                  className="practice-clear-btn"
                >
                  <RotateCcw size={15} aria-hidden="true" /> Clear
                </button>
              ) : null}
            </div>

            {/* Word Bank */}
            {currentQuestion.type === 'en-to-no' && feedback === 'idle' ? (
              <div className="practice-peek-row">
                <button
                  type="button"
                  onClick={() => setPeekBankMode((v) => !v)}
                  className={`practice-peek-btn${peekBankMode ? ' is-active' : ''}`}
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>
                    {peekBankMode ? 'Peeking meanings (tap to stop)' : 'Peek meanings'}
                  </span>
                </button>
              </div>
            ) : null}

            <div className="practice-word-bank">
              {bankTokens.map((tok) => {
                const used = usedTokenIndices.has(tok.idx);
                const isPeeking = peekBankMode && currentQuestion.type === 'en-to-no' && !used;
                return (
                  <button
                    key={tok.idx}
                    disabled={used || feedback !== 'idle'}
                    onClick={() => handleAddToken(tok)}
                    onContextMenu={(e) => {
                      if (currentQuestion.type === 'en-to-no' && !used) {
                        e.preventDefault();
                        handleWordClick(1000 + tok.idx, tok.text);
                      }
                    }}
                    className={`practice-bank-pill${used ? ' is-used' : ''}${
                      isPeeking ? ' is-peeking' : ''
                    }`}
                  >
                    {tok.text}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Feedback Banner */}
        {feedback !== 'idle' ? (
          <div
            className={`practice-feedback${
              feedback === 'correct' ? ' is-correct' : ' is-wrong'
            }`}
          >
            {feedback === 'correct' ? (
              <CheckCircle2 size={22} color="var(--pine)" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <XCircle
                size={22}
                color="var(--terracotta)"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
            )}
            <div className="practice-feedback-body">
              {currentQuestion.type === 'pronunciation' ? (
                <>
                  <div style={{ fontWeight: 800 }}>
                    {feedback === 'correct'
                      ? 'Clearly understood!'
                      : 'Not quite clear enough yet'}
                  </div>
                  <div className="pronunciation-feedback-sub">
                    {feedback === 'correct'
                      ? 'A Norwegian speaker would understand you cleanly.'
                      : 'Try listening once more and speaking steadily—your accent does not need to be native.'}
                  </div>
                  {pronEval && pronEval.wordResults.length > 0 ? (
                    <div className="word-clarity-row" aria-label="Word clarity">
                      {pronEval.wordResults.map((wr, idx) => (
                        <span
                          key={idx}
                          className={`word-clarity-chip${wr.understood ? ' is-clear' : ' is-unclear'}`}
                        >
                          {wr.word}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {currentQuestion.acceptedAnswers[1] ? (
                    <div className="pronunciation-meaning-line">
                      Meaning: {currentQuestion.acceptedAnswers[1]}
                    </div>
                  ) : null}
                </>
              ) : currentQuestion.type === 'match-pairs' ? (
                <>
                  <div style={{ fontWeight: 800 }}>
                    {feedback === 'correct'
                      ? `All ${totalMatchPairs} pairs matched!`
                      : `All ${totalMatchPairs} matched (${matchMistakes} ${matchMistakes === 1 ? 'slip' : 'slips'})`}
                  </div>
                  <div className="pronunciation-feedback-sub">
                    {matchMistakes === 0
                      ? 'Clean sweep with zero slips.'
                      : matchMistakes <= 2
                        ? `Finished with ${matchMistakes} ${matchMistakes === 1 ? 'slip' : 'slips'}.`
                        : 'Saved to Mistakes so you can give this set another quick pass.'}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: 800 }}>
                    {feedback === 'correct'
                      ? currentQuestion.type === 'story-qa'
                        ? 'Spot on!'
                        : 'Correct!'
                      : currentQuestion.type === 'story-qa'
                        ? 'Example answer:'
                        : 'Accepted answer:'}
                  </div>
                  <div>{currentQuestion.acceptedAnswers[0]}</div>
                </>
              )}
            </div>
            {feedback === 'wrong' ? (
              <button
                type="button"
                onClick={handleOverrideRight}
                className="practice-override-btn"
              >
                My answer was right
              </button>
            ) : null}
          </div>
        ) : null}

        {/* Bottom row: Full LundeHelper on tablet/desktop; persistent pointing puffin + Check bar on mobile */}
        <div className="practice-action-bar">
          <div className="practice-desktop-helper">
            <LundeHelper compact mood={lundeMood} message={lundeText} />
          </div>

          <img
            src="./lunde-puffin.png"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="practice-mobile-puffin"
          />

          {feedback === 'idle' ? (
            currentQuestion.type === 'match-pairs' ? (
              <div className="match-pairs-footer-pill tabular-nums" aria-live="polite">
                {matchedPairIds.length} / {totalMatchPairs} matched
              </div>
            ) : (
              <button
                disabled={!canCheck}
                onClick={handleCheck}
                className="practice-primary-btn practice-primary-btn--check"
              >
                Check
              </button>
            )
          ) : (
            <button
              onClick={handleNext}
              className={`practice-primary-btn ${
                feedback === 'correct'
                  ? 'practice-primary-btn--correct'
                  : 'practice-primary-btn--wrong'
              }`}
            >
              {currentIndex + 1 >= queue.length ? 'Finish' : 'Continue'}
            </button>
          )}
        </div>
      </div>

      {showTutor ? (
        <TutorModal
          lessonTitle={mode.title}
          question={currentQuestion}
          userAnswer={getUserAnswer()}
          hasChecked={feedback !== 'idle'}
          geminiApiKey={geminiApiKey}
          onOpenSettings={() => {
            setShowTutor(false);
            onOpenSettings();
          }}
          onClose={() => setShowTutor(false)}
        />
      ) : null}
    </div>
  );
};
