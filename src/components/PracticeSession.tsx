import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Keyboard,
  LayoutGrid,
  MessageCircleQuestion,
  RotateCcw,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { lookupNorwegianWord } from '../data/glossary';
import { Question, SessionMode } from '../types';
import { isAnswerCorrect } from '../utils/answerCheck';
import { isSpeechSupported, speakNorwegian, stopSpeech } from '../utils/speech';
import { LundeHelper, LundeMood } from './LundeHelper';
import { TutorModal } from './TutorModal';

interface PracticeSessionProps {
  mode: SessionMode;
  questions: Question[];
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

  const [selectedTokens, setSelectedTokens] = useState<BankToken[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [tappedWord, setTappedWord] = useState<{
    idx: number;
    word: string;
    translation: string | null;
  } | null>(null);
  const [peekBankMode, setPeekBankMode] = useState(false);
  const [draggingTrayIdx, setDraggingTrayIdx] = useState<number | null>(null);
  const [showTutor, setShowTutor] = useState(false);

  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [finished, setFinished] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    tokenIdx: number;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ active: false, tokenIdx: -1, startX: 0, startY: 0, moved: false });
  const speechAvailable = isSpeechSupported();

  const currentQuestion = queue[currentIndex];
  const isRetryItem = currentIndex >= initialTotal;

  const bankTokens: BankToken[] = useMemo(() => {
    if (!currentQuestion?.wordBank) return [];
    return currentQuestion.wordBank.map((text, idx) => ({ idx, text }));
  }, [currentQuestion]);

  const usedTokenIndices = useMemo(
    () => new Set(selectedTokens.map((t) => t.idx)),
    [selectedTokens]
  );

  useEffect(() => {
    setSelectedTokens([]);
    setTypedAnswer('');
    setSelectedChoice(null);
    setTappedWord(null);
    setPeekBankMode(false);
    setShowTutor(false);
    setFeedback('idle');

    if (currentQuestion && currentQuestion.type !== 'en-to-no' && speechAvailable) {
      speakNorwegian(currentQuestion.audioText, 0.94);
    }

    if (preferKeyboard && currentQuestion?.type !== 'vocab-match') {
      setTimeout(() => inputRef.current?.focus(), 60);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      stopSpeech();
    };
  }, [currentIndex, currentQuestion, preferKeyboard, speechAvailable]);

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

  const getUserAnswer = (): string => {
    if (currentQuestion.type === 'vocab-match') {
      return selectedChoice ?? '';
    }
    if (preferKeyboard) {
      return typedAnswer;
    }
    return selectedTokens.map((t) => t.text).join(' ');
  };

  const canCheck = getUserAnswer().trim().length > 0;

  const handleCheck = () => {
    if (!canCheck || feedback !== 'idle') return;
    const correct = isAnswerCorrect(
      getUserAnswer(),
      currentQuestion.acceptedAnswers,
      currentQuestion.type
    );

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

  const handleWordClick = (idx: number, rawWord: string) => {
    if (tappedWord?.idx === idx) {
      setTappedWord(null);
      return;
    }
    const cleanWord = rawWord.replace(/^[«"'.,!?;:()—–-]+|[»"'.,!?;:()—–-]+$/g, '');
    const translation = lookupNorwegianWord(rawWord);
    setTappedWord({ idx, word: cleanWord || rawWord, translation });
    if (cleanWord) {
      speakNorwegian(cleanWord, 0.9);
    }
  };

  const lundeMood: LundeMood =
    feedback === 'correct' ? 'happy' : feedback === 'wrong' ? 'encouraging' : 'idle';

  const lundeText =
    feedback === 'correct'
      ? 'Helt riktig! Spot on.'
      : feedback === 'wrong'
        ? mode.kind === 'mistakes'
          ? 'Not quite—we will keep this one in Mistakes until it sticks.'
          : 'Not quite—we will try this one again at the end, and save it to Mistakes.'
        : isRetryItem
          ? 'Second look at this one—take your time.'
          : currentQuestion.type === 'en-to-no'
            ? 'Translate into Norwegian Bokmål.'
            : currentQuestion.type === 'no-to-en'
              ? 'Tap any Norwegian word to peek at its meaning.'
              : 'Pick the matching meaning.';

  const progressPct = Math.min(100, Math.round(((currentIndex + 1) / queue.length) * 100));

  const typeLabel =
    currentQuestion.type === 'no-to-en'
      ? 'Norsk → English'
      : currentQuestion.type === 'en-to-no'
        ? 'English → Norsk'
        : 'Vocabulary';

  const promptTokens = currentQuestion.prompt.split(/\s+/);
  const hasClickableNorwegian = currentQuestion.type === 'no-to-en';

  return (
    <div
      style={{
        maxWidth: 920,
        margin: '0 auto',
        padding: '24px 24px 48px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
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
          <ArrowLeft size={18} /> Exit
        </button>

        <div style={{ flex: 1, minWidth: 200 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.9rem',
              fontWeight: 700,
              color: 'var(--ink-secondary)',
              marginBottom: 6,
            }}
          >
            <span>{mode.title}</span>
            <span>
              {isRetryItem
                ? `Retry · ${currentIndex + 1} / ${queue.length}`
                : `${currentIndex + 1} / ${initialTotal}`}
            </span>
          </div>
          <div
            style={{
              height: 10,
              background: 'var(--bg-soft)',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: '100%',
                background: isRetryItem ? 'var(--amber)' : 'var(--fjord)',
                borderRadius: 999,
                transition: 'width 0.25s ease',
              }}
            />
          </div>
        </div>

        {currentQuestion.type !== 'vocab-match' ? (
          <button
            onClick={() => onTogglePreferKeyboard(!preferKeyboard)}
            title="Switch between Word Bank and Keyboard typing"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              background: preferKeyboard ? 'var(--fjord-soft)' : 'var(--bg-card)',
              border: `1px solid ${preferKeyboard ? 'var(--fjord)' : 'var(--border-soft)'}`,
              color: preferKeyboard ? 'var(--fjord)' : 'var(--ink-primary)',
              fontWeight: 700,
              fontSize: '0.92rem',
            }}
          >
            {preferKeyboard ? <LayoutGrid size={18} /> : <Keyboard size={18} />}
            {preferKeyboard ? 'Use Word Bank' : 'Use Keyboard'}
          </button>
        ) : null}
      </div>

      {/* Main Question Card */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px 28px 26px',
          boxShadow: 'var(--shadow-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: 'var(--fjord-soft)',
                color: 'var(--fjord)',
                fontWeight: 700,
                fontSize: '0.86rem',
              }}
            >
              {typeLabel}
            </span>
            {currentQuestion.tag ? (
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'var(--heather-soft)',
                  color: 'var(--heather)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                }}
              >
                {currentQuestion.tag}
              </span>
            ) : null}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setShowTutor(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--heather-soft)',
                color: 'var(--heather)',
                fontWeight: 800,
                fontSize: '0.92rem',
              }}
            >
              <MessageCircleQuestion size={18} /> Talk to Tutor
            </button>
            {speechAvailable ? (
              <>
                <button
                  onClick={() => speakNorwegian(currentQuestion.audioText, 0.94)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--fjord-soft)',
                    color: 'var(--fjord)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                  }}
                >
                  <Volume2 size={18} /> Listen
                </button>
                <button
                  onClick={() => speakNorwegian(currentQuestion.audioText, 0.65)}
                  title="Listen slowly"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-soft)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                  }}
                >
                  <Turtle size={18} /> Slow
                </button>
              </>
            ) : null}
          </div>
        </div>

        {/* Prompt (with tap-to-translate on Norwegian sentences) */}
        <div>
          <div
            style={{
              fontSize: '1.58rem',
              fontWeight: 700,
              lineHeight: 1.45,
              color: 'var(--ink-primary)',
            }}
          >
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
            <div
              style={{
                marginTop: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--amber-soft)',
                border: '1px solid var(--amber)',
                fontSize: '0.98rem',
              }}
            >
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
        {currentQuestion.type === 'vocab-match' ? (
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
        ) : preferKeyboard ? (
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
                currentQuestion.type === 'en-to-no'
                  ? 'Type your Norwegian translation…'
                  : 'Type your English translation…'
              }
              style={{
                width: '100%',
                padding: '16px 18px',
                fontSize: '1.2rem',
                borderRadius: 'var(--radius-md)',
                border: '2px solid var(--border-strong)',
                background: 'var(--bg-paper)',
                color: 'var(--ink-primary)',
                outline: 'none',
              }}
            />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Answer Tray */}
            <div
              style={{
                minHeight: 74,
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-paper)',
                border: '2px dashed var(--border-strong)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {selectedTokens.length === 0 ? (
                <span style={{ color: 'var(--ink-muted)', fontSize: '1rem' }}>
                  Tap words below to build your answer (press &amp; drag words here to reorder)…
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
                      style={{
                        padding: '10px 15px',
                        borderRadius: 'var(--radius-sm)',
                        background: isDragging ? 'var(--fjord-soft)' : 'var(--bg-card)',
                        border: `1.5px solid ${isDragging ? 'var(--terracotta)' : 'var(--fjord)'}`,
                        fontSize: '1.08rem',
                        fontWeight: 700,
                        touchAction: 'none',
                        cursor: feedback === 'idle' ? 'grab' : 'default',
                        transform: isDragging ? 'scale(1.06)' : 'none',
                        boxShadow: isDragging
                          ? '0 6px 14px rgba(23, 43, 56, 0.16)'
                          : '0 2px 0 var(--border-soft)',
                        userSelect: 'none',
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
                  style={{
                    marginLeft: 'auto',
                    padding: '6px 10px',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--ink-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.9rem',
                  }}
                >
                  <RotateCcw size={15} /> Clear
                </button>
              ) : null}
            </div>

            {/* Word Bank */}
            {currentQuestion.type === 'en-to-no' && feedback === 'idle' ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => setPeekBankMode((v) => !v)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: peekBankMode ? 'var(--amber-soft)' : 'var(--bg-soft)',
                    border: `1px solid ${peekBankMode ? 'var(--amber)' : 'transparent'}`,
                    color: peekBankMode ? 'var(--amber)' : 'var(--ink-secondary)',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                  }}
                >
                  <Eye size={15} />
                  {peekBankMode ? 'Peeking meanings (tap to stop)' : 'Peek Norwegian word meanings'}
                </button>
              </div>
            ) : null}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {bankTokens.map((tok) => {
                const used = usedTokenIndices.has(tok.idx);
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
                    style={{
                      padding: '11px 16px',
                      borderRadius: 'var(--radius-sm)',
                      background: used
                        ? 'var(--bg-soft)'
                        : peekBankMode && currentQuestion.type === 'en-to-no'
                          ? 'var(--amber-soft)'
                          : 'var(--bg-card)',
                      border: `1.5px solid ${
                        peekBankMode && currentQuestion.type === 'en-to-no' && !used
                          ? 'var(--amber)'
                          : 'var(--border-strong)'
                      }`,
                      color: used ? 'transparent' : 'var(--ink-primary)',
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      boxShadow: used ? 'none' : '0 2px 0 var(--border-soft)',
                    }}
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
            style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-md)',
              background: feedback === 'correct' ? 'var(--pine-soft)' : 'var(--terracotta-soft)',
              border: `1.5px solid ${
                feedback === 'correct' ? 'var(--pine)' : 'var(--terracotta)'
              }`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            {feedback === 'correct' ? (
              <CheckCircle2 size={24} color="var(--pine)" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <XCircle
                size={24}
                color="var(--terracotta)"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
            )}
            <div style={{ fontSize: '1.05rem', flex: 1 }}>
              <div style={{ fontWeight: 800 }}>
                {feedback === 'correct' ? 'Correct!' : 'Accepted answer:'}
              </div>
              <div>{currentQuestion.acceptedAnswers[0]}</div>
            </div>
            {feedback === 'wrong' ? (
              <button
                type="button"
                onClick={handleOverrideRight}
                style={{
                  padding: '8px 13px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-card)',
                  border: '1.5px solid var(--border-strong)',
                  color: 'var(--ink-primary)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  flexShrink: 0,
                }}
              >
                My answer was right
              </button>
            ) : null}
          </div>
        ) : null}

        {/* Bottom row: Lunde + Check/Continue */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            marginTop: 4,
          }}
        >
          <div style={{ flex: 1, minWidth: 240 }}>
            <LundeHelper compact mood={lundeMood} message={lundeText} />
          </div>

          {feedback === 'idle' ? (
            <button
              disabled={!canCheck}
              onClick={handleCheck}
              style={{
                padding: '15px 34px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--fjord)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.1rem',
                minWidth: 160,
              }}
            >
              Check
            </button>
          ) : (
            <button
              onClick={handleNext}
              style={{
                padding: '15px 34px',
                borderRadius: 'var(--radius-md)',
                background: feedback === 'correct' ? 'var(--pine)' : 'var(--terracotta)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1.1rem',
                minWidth: 160,
              }}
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
