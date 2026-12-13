import React, { useEffect, useRef, useState } from 'react';
import { Send, Settings, Sparkles, Volume2, X } from 'lucide-react';
import { Question, TutorMessage } from '../types';
import { askGeminiTutor } from '../utils/geminiTutor';
import { speakNorwegian } from '../utils/speech';

interface TutorModalProps {
  lessonTitle: string;
  question: Question;
  userAnswer: string;
  hasChecked: boolean;
  geminiApiKey: string;
  onOpenSettings: () => void;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  'Why is the word order like this?',
  'Explain what I missed here',
  'Give me 2 more natural examples',
];

export const TutorModal: React.FC<TutorModalProps> = ({
  lessonTitle,
  question,
  userAnswer,
  hasChecked,
  geminiApiKey,
  onOpenSettings,
  onClose,
}) => {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 80);
  }, []);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [draft]);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    const nextHistory: TutorMessage[] = [...messages, { role: 'user', text: clean }];
    setMessages(nextHistory);
    setDraft('');
    setErrorMsg(null);
    setLoading(true);

    try {
      const reply = await askGeminiTutor(
        geminiApiKey,
        { lessonTitle, question, userAnswer, hasChecked },
        nextHistory
      );
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not reach Gemini.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(23, 43, 56, 0.42)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 60,
      }}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: 880,
          height: '88vh',
          maxHeight: 820,
          boxShadow: 'var(--shadow-lift)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 22px',
            background: 'linear-gradient(135deg, #E3F1F7 0%, #E3F3EB 100%)',
            borderBottom: '1px solid var(--border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={20} color="var(--fjord)" />
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Talk to Lunde (Tutor)</h3>
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                {lessonTitle}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tutor"
            style={{
              padding: 8,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-soft)',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Context Banner */}
        <div
          style={{
            padding: '12px 22px',
            background: 'var(--bg-paper)',
            borderBottom: '1px solid var(--border-soft)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            fontSize: '0.94rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <div>
              <strong>Prompt:</strong> {question.prompt}
            </div>
            {hasChecked ? (
              <div style={{ color: 'var(--pine)' }}>
                <strong>Expected:</strong> {question.acceptedAnswers[0]}
              </div>
            ) : null}
            {userAnswer.trim() ? (
              <div style={{ color: 'var(--ink-secondary)' }}>
                <strong>Your answer:</strong> {userAnswer}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => speakNorwegian(question.audioText, 0.92)}
            style={{
              padding: '7px 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--fjord-soft)',
              color: 'var(--fjord)',
              fontWeight: 700,
              fontSize: '0.86rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Volume2 size={16} /> Hear Norwegian
          </button>
        </div>

        {/* Chat Body */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {!geminiApiKey.trim() ? (
            <div
              style={{
                padding: '22px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--amber-soft)',
                border: '1px solid var(--amber)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                alignItems: 'flex-start',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                Add your Gemini API key once to chat with Lunde
              </div>
              <div style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
                Paste it into Settings—it will save neatly to your <code>Lunde-Norsk</code> folder
                on Google Drive so your tablet and phone pick it up automatically.
              </div>
              <button
                type="button"
                onClick={onOpenSettings}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--fjord)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Settings size={16} /> Open Settings
              </button>
            </div>
          ) : messages.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-soft)',
                  fontSize: '1.02rem',
                }}
              >
                Hei Caroline! Ask me anything about this sentence—grammar, word order, nuance, or
                why it’s phrased this way.
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {STARTER_PROMPTS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => void sendMessage(starter)}
                    style={{
                      padding: '9px 14px',
                      borderRadius: 999,
                      background: 'var(--fjord-soft)',
                      color: 'var(--fjord)',
                      border: '1px solid var(--border-soft)',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                    }}
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  padding: '13px 17px',
                  borderRadius: 'var(--radius-md)',
                  background: msg.role === 'user' ? 'var(--fjord)' : 'var(--bg-soft)',
                  color: msg.role === 'user' ? '#FFFFFF' : 'var(--ink-primary)',
                  fontSize: '1.03rem',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {msg.text}
              </div>
            ))
          )}

          {loading ? (
            <div
              style={{
                alignSelf: 'flex-start',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-soft)',
                color: 'var(--ink-secondary)',
                fontWeight: 700,
              }}
            >
              Lunde is thinking…
            </div>
          ) : null}

          {errorMsg ? (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--terracotta-soft)',
                border: '1px solid var(--terracotta)',
                color: 'var(--ink-primary)',
                fontSize: '0.95rem',
              }}
            >
              {errorMsg}
            </div>
          ) : null}

          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(draft);
          }}
          style={{
            padding: '14px 18px',
            borderTop: '1px solid var(--border-soft)',
            background: 'var(--bg-paper)',
            display: 'flex',
            alignItems: 'flex-end',
            gap: 10,
          }}
        >
          <textarea
            ref={inputRef}
            rows={1}
            value={draft}
            disabled={!geminiApiKey.trim() || loading}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              const isTouch =
                typeof window !== 'undefined' &&
                window.matchMedia('(pointer: coarse)').matches;
              if (e.key === 'Enter' && !e.shiftKey && !isTouch) {
                e.preventDefault();
                void sendMessage(draft);
              }
            }}
            placeholder={
              geminiApiKey.trim()
                ? 'Ask a follow-up question…'
                : 'Add your Gemini API key in Settings first…'
            }
            style={{
              flex: 1,
              minWidth: 0,
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              border: '1.5px solid var(--border-strong)',
              background: 'var(--bg-card)',
              fontFamily: 'inherit',
              fontSize: '1.04rem',
              lineHeight: 1.45,
              maxHeight: 160,
              overflowY: 'auto',
              resize: 'none',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={!geminiApiKey.trim() || !draft.trim() || loading}
            style={{
              minHeight: 48,
              padding: '0 20px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--fjord)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              flexShrink: 0,
            }}
          >
            <Send size={17} /> Send
          </button>
        </form>
      </div>
    </div>
  );
};
