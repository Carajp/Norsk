import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  Keyboard,
  LayoutGrid,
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
    <div className="practice-shell">
      {/* Top Bar */}
      <div className="practice-topbar">
        <button onClick={onExit} className="practice-exit-btn">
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

        {currentQuestion.type !== 'vocab-match' ? (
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
            {speechAvailable ? (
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
              <div style={{ fontWeight: 800 }}>
                {feedback === 'correct' ? 'Correct!' : 'Accepted answer:'}
              </div>
              <div>{currentQuestion.acceptedAnswers[0]}</div>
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
            <button
              disabled={!canCheck}
              onClick={handleCheck}
              className="practice-primary-btn practice-primary-btn--check"
            >
              Check
            </button>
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
