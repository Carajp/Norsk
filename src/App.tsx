import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  Check,
  Cloud,
  CloudOff,
  Download,
  Eye,
  EyeOff,
  Flame,
  Play,
  RefreshCw,
  Settings,
  Shuffle,
  Snowflake,
  Star,
  Upload,
} from 'lucide-react';
import { LundeHelper } from './components/LundeHelper';
import { NordicDecor } from './components/NordicDecor';
import { PracticeSession } from './components/PracticeSession';
import { ALL_QUESTIONS_BY_ID, TOPICS, findLesson, findTopic } from './data/topics';
import {
  exportProgressJson,
  freezeStreakToday,
  getEffectiveStreak,
  getLessonStaleness,
  loadProgress,
  parseImportedProgress,
  recordStreakCompletion,
  resumeStreak,
  saveProgress,
  selectLessonQuestions,
  selectTopicReviewQuestions,
} from './store/progressStore';
import { loadSettings, saveSettings } from './store/settingsStore';
import { AppSettings, ProgressState, Question, SessionMode } from './types';
import {
  getSavedClientId,
  isDriveConnectedFlag,
  saveClientId,
  setDriveConnectedFlag,
  syncSettingsWithGoogleDrive,
  syncWithGoogleDrive,
} from './utils/googleDriveSync';

export function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [selectedTopicId, setSelectedTopicId] = useState<string>(TOPICS[0].id);
  const [activeSession, setActiveSession] = useState<{
    mode: SessionMode;
    questions: Question[];
  } | null>(null);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const [driveClientId, setDriveClientId] = useState<string>(() => getSavedClientId());
  const [driveConnected, setDriveConnected] = useState<boolean>(() => isDriveConnectedFlag());
  const [driveStatus, setDriveStatus] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showDriveSetup, setShowDriveSetup] = useState(false);
  const [clientIdDraft, setClientIdDraft] = useState<string>(() => getSavedClientId());
  const [showFreezeModal, setShowFreezeModal] = useState(false);
  const [freezeReason, setFreezeReason] = useState('');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const latestProgressRef = useRef<ProgressState>(progress);
  latestProgressRef.current = progress;
  const latestSettingsRef = useRef<AppSettings>(settings);
  latestSettingsRef.current = settings;

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const runDriveSync = async (
    interactive: boolean,
    stateOverride?: ProgressState,
    settingsOverride?: AppSettings
  ) => {
    const cid = driveClientId.trim();
    if (!cid) {
      if (interactive) setShowDriveSetup(true);
      return;
    }
    setIsSyncing(true);
    setDriveStatus('Syncing with Google Drive…');
    try {
      const result = await syncWithGoogleDrive(
        stateOverride ?? latestProgressRef.current,
        cid,
        interactive
      );
      const settingsResult = await syncSettingsWithGoogleDrive(
        settingsOverride ?? latestSettingsRef.current,
        cid,
        false
      );
      setDriveConnected(true);
      if (settingsResult.action === 'pulled') {
        setSettings(settingsResult.settings);
      }
      if (result.action === 'pulled') {
        setProgress(result.state);
        setDriveStatus('Updated from Google Drive');
      } else if (result.action === 'pushed' || settingsResult.action === 'pushed') {
        setDriveStatus('Saved to Google Drive');
      } else {
        setDriveStatus('Up to date with Drive');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sync failed';
      setDriveStatus(msg);
    } finally {
      setIsSyncing(false);
    }
  };

  // Auto-check Google Drive when opening the app if already connected
  useEffect(() => {
    if (driveConnected && driveClientId.trim()) {
      void runDriveSync(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeTopic = findTopic(selectedTopicId) ?? TOPICS[0];
  const streakInfo = getEffectiveStreak(progress);
  const mistakeCount = progress.mistakeIds.length;

  const startLesson = (topicId: string, lessonId: string) => {
    const lesson = findLesson(topicId, lessonId);
    if (!lesson) return;
    const picked = selectLessonQuestions(lesson, 10);
    setActiveSession({
      mode: {
        kind: 'lesson',
        topicId,
        lessonId,
        title: `Lesson ${lesson.number}: ${lesson.title}`,
      },
      questions: picked,
    });
  };

  const startTopicReview = (topicId: string) => {
    const topic = findTopic(topicId);
    if (!topic) return;
    const picked = selectTopicReviewQuestions(topic, progress, 10);
    setActiveSession({
      mode: {
        kind: 'topic-review',
        topicId,
        title: `Review: ${topic.title}`,
      },
      questions: picked,
    });
  };

  const startMistakesLesson = () => {
    const mistakeQuestions = progress.mistakeIds
      .map((id) => ALL_QUESTIONS_BY_ID[id])
      .filter(Boolean);
    // Present the oldest 10 mistakes first
    const picked = mistakeQuestions.slice(0, 10);
    setActiveSession({
      mode: {
        kind: 'mistakes',
        title: 'Mistakes Practice',
      },
      questions: picked,
    });
  };

  const handleQuestionResult = (
    question: Question,
    isCorrect: boolean,
    isMistakesMode: boolean
  ) => {
    setProgress((prev) => {
      const mistakeSet = new Set(prev.mistakeIds);
      const nextMissCounts = { ...prev.questionMissCounts };

      if (isCorrect) {
        if (isMistakesMode) {
          mistakeSet.delete(question.id);
        }
      } else {
        mistakeSet.add(question.id);
        nextMissCounts[question.id] = (nextMissCounts[question.id] ?? 0) + 1;
      }

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        totalScore: isCorrect ? (prev.totalScore ?? 0) + 1 : prev.totalScore ?? 0,
        mistakeIds: Array.from(mistakeSet),
        questionMissCounts: nextMissCounts,
      };
    });
  };

  const handleOverrideCorrect = (question: Question) => {
    setProgress((prev) => {
      const mistakeSet = new Set(prev.mistakeIds);
      mistakeSet.delete(question.id);
      const nextMissCounts = { ...prev.questionMissCounts };
      if ((nextMissCounts[question.id] ?? 0) > 1) {
        nextMissCounts[question.id] = nextMissCounts[question.id] - 1;
      } else {
        delete nextMissCounts[question.id];
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        totalScore: (prev.totalScore ?? 0) + 1,
        mistakeIds: Array.from(mistakeSet),
        questionMissCounts: nextMissCounts,
      };
    });
  };

  const handleSessionComplete = (initialCorrect: number, initialTotal: number) => {
    if (!activeSession) return;
    let updatedState: ProgressState | null = null;
    const countsForStreak =
      activeSession.mode.kind !== 'mistakes' || initialTotal >= 10;

    setProgress((prev) => {
      let next = countsForStreak ? recordStreakCompletion(prev) : prev;

      if (activeSession.mode.kind === 'lesson') {
        const lid = activeSession.mode.lessonId;
        const existing = next.lessons[lid];
        next = {
          ...next,
          lessons: {
            ...next.lessons,
            [lid]: {
              lastScore: initialCorrect,
              lastTotal: initialTotal,
              lastPracticedAt: new Date().toISOString(),
              mastered: existing?.mastered ?? false,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
      }

      next = { ...next, updatedAt: new Date().toISOString() };
      updatedState = next;
      saveProgress(next);
      return next;
    });

    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, updatedState ?? undefined);
      }, 80);
    }
  };

  const toggleMastered = (lessonId: string) => {
    let updatedState: ProgressState | null = null;
    setProgress((prev) => {
      const existing = prev.lessons[lessonId];
      const next: ProgressState = {
        ...prev,
        updatedAt: new Date().toISOString(),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            lastScore: existing?.lastScore ?? null,
            lastTotal: existing?.lastTotal ?? 10,
            lastPracticedAt: existing?.lastPracticedAt ?? null,
            mastered: !(existing?.mastered ?? false),
            attempts: existing?.attempts ?? 0,
          },
        },
      };
      updatedState = next;
      return next;
    });

    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, updatedState ?? undefined);
      }, 80);
    }
  };

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `lunde-norsk-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('Backup downloaded! Save it to your Google Drive whenever you like.');
    setTimeout(() => setBackupNotice(null), 5000);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const parsed = parseImportedProgress(text);
      if (parsed) {
        setProgress(parsed);
        setBackupNotice('Backup restored successfully!');
      } else {
        setBackupNotice('Could not read that backup file.');
      }
      setTimeout(() => setBackupNotice(null), 5000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const openSettingsModal = () => {
    setApiKeyDraft(settings.geminiApiKey);
    setShowApiKey(false);
    setShowSettingsModal(true);
  };

  const handleSaveSettings = () => {
    const nextSettings: AppSettings = {
      version: 1,
      updatedAt: new Date().toISOString(),
      geminiApiKey: apiKeyDraft.trim(),
    };
    setSettings(nextSettings);
    setShowSettingsModal(false);
    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, undefined, nextSettings);
      }, 80);
    }
  };

  const settingsModalEl = showSettingsModal ? (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(23, 43, 56, 0.38)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        zIndex: 70,
      }}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-lg)',
          padding: '26px 26px 22px',
          maxWidth: 500,
          width: '100%',
          boxShadow: 'var(--shadow-lift)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Settings size={22} color="var(--fjord)" />
          <h3 style={{ margin: 0, fontSize: '1.35rem' }}>Tutor &amp; App Settings</h3>
        </div>

        <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
          Paste your Gemini API key once below. It is saved locally and synced to{' '}
          <code>lunde-norsk-settings.json</code> inside your <code>Lunde-Norsk</code> Google Drive
          folder.
        </p>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type={showApiKey ? 'text' : 'password'}
            value={apiKeyDraft}
            onChange={(e) => setApiKeyDraft(e.target.value)}
            placeholder="AIza…"
            style={{
              flex: 1,
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1.5px solid var(--border-strong)',
              fontSize: '0.98rem',
              background: 'var(--bg-paper)',
            }}
          />
          <button
            type="button"
            onClick={() => setShowApiKey((v) => !v)}
            title={showApiKey ? 'Hide key' : 'Show key'}
            style={{
              padding: '0 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-soft)',
            }}
          >
            {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={() => setShowSettingsModal(false)}
            style={{
              padding: '10px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-soft)',
              fontWeight: 700,
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            style={{
              padding: '10px 18px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--fjord)',
              color: '#FFFFFF',
              fontWeight: 800,
            }}
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  ) : null;

  if (activeSession) {
    return (
      <>
        <PracticeSession
          mode={activeSession.mode}
          questions={activeSession.questions}
          preferKeyboard={progress.preferKeyboard}
          geminiApiKey={settings.geminiApiKey}
          onOpenSettings={openSettingsModal}
          onTogglePreferKeyboard={(next) =>
            setProgress((prev) => ({
              ...prev,
              updatedAt: new Date().toISOString(),
              preferKeyboard: next,
            }))
          }
          onQuestionResult={handleQuestionResult}
          onOverrideCorrect={handleOverrideCorrect}
          onSessionComplete={handleSessionComplete}
          onExit={() => setActiveSession(null)}
        />
        {settingsModalEl}
      </>
    );
  }

  const handleFreezeConfirm = () => {
    if (freezeReason.trim().length < 8) return;
    let updatedState: ProgressState | null = null;
    setProgress((prev) => {
      const next = freezeStreakToday(prev);
      updatedState = next;
      return next;
    });
    setFreezeReason('');
    setShowFreezeModal(false);
    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, updatedState ?? undefined);
      }, 80);
    }
  };

  const handleResumeStreak = () => {
    let updatedState: ProgressState | null = null;
    setProgress((prev) => {
      const next = resumeStreak(prev);
      updatedState = next;
      return next;
    });
    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, updatedState ?? undefined);
      }, 80);
    }
  };

  const lundeGreeting = streakInfo.isFrozen
    ? `Streak paused safely at ${streakInfo.count}d. Tap Resume Streak whenever you’re ready!`
    : streakInfo.completedToday
      ? `Godt jobbet! Today’s lesson is done (${streakInfo.count}-day streak).`
      : streakInfo.graceNeeded === 2
        ? `One-day grace active! Do ${2 - streakInfo.graceDoneToday} more lesson${
            2 - streakInfo.graceDoneToday === 1 ? '' : 's'
          } today to save your ${streakInfo.count}-day streak.`
        : streakInfo.count > 0
          ? `Hei! One full lesson today keeps your ${streakInfo.count}-day streak alive.`
          : 'Hei Caroline! Ready for a calm 10-question session?';

  return (
    <div className="app-shell">
      {/* Left Sidebar (Landscape Tablet Rail) */}
      <aside className="sidebar">
        <div>
          <div
            style={{
              fontSize: '0.82rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--fjord)',
            }}
          >
            Norsk Bokmål · Intermediate
          </div>
          <h1 style={{ margin: '2px 0 0', fontSize: '1.75rem' }}>Lunde</h1>
        </div>

        <LundeHelper
          mood={streakInfo.completedToday ? 'happy' : 'idle'}
          message={lundeGreeting}
          compact
        />

        {/* Streak + Mistakes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div
              style={{
                padding: '12px 12px',
                borderRadius: 'var(--radius-md)',
                background: streakInfo.isFrozen
                  ? 'var(--fjord-soft)'
                  : streakInfo.graceNeeded === 2
                    ? 'var(--amber-soft)'
                    : streakInfo.completedToday
                      ? 'var(--pine-soft)'
                      : 'var(--bg-soft)',
                border: `1px solid ${
                  streakInfo.isFrozen
                    ? 'var(--fjord)'
                    : streakInfo.graceNeeded === 2
                      ? 'var(--amber)'
                      : 'var(--border-soft)'
                }`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
                {streakInfo.isFrozen ? (
                  <Snowflake size={18} color="var(--fjord)" />
                ) : (
                  <Flame
                    size={18}
                    color={streakInfo.count > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                  />
                )}
                <span>{streakInfo.count}d</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                {streakInfo.isFrozen
                  ? 'Streak frozen'
                  : streakInfo.graceNeeded === 2
                    ? `Grace: ${streakInfo.graceDoneToday}/2`
                    : streakInfo.completedToday
                      ? 'Done today'
                      : 'Daily streak'}
              </div>
            </div>

            <button
              onClick={startMistakesLesson}
              disabled={mistakeCount === 0}
              style={{
                textAlign: 'left',
                padding: '12px 12px',
                borderRadius: 'var(--radius-md)',
                background: mistakeCount > 0 ? 'var(--terracotta-soft)' : 'var(--bg-soft)',
                border: `1px solid ${
                  mistakeCount > 0 ? 'var(--terracotta)' : 'var(--border-soft)'
                }`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
                <AlertCircle
                  size={18}
                  color={mistakeCount > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                />
                <span>{mistakeCount}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                {mistakeCount > 0 ? 'Fix mistakes' : 'No mistakes'}
              </div>
            </button>
          </div>

          <div
            style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-soft)',
              border: '1px solid var(--border-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
              <Star size={16} color="var(--amber)" />
              <span>Score</span>
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: '1.08rem',
                fontVariantNumeric: 'tabular-nums',
                color: 'var(--fjord)',
                letterSpacing: '0.01em',
              }}
            >
              {(progress.totalScore ?? 0).toLocaleString('en-GB')}
            </div>
          </div>

          {streakInfo.isFrozen ? (
            <button
              onClick={handleResumeStreak}
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--fjord)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Play size={14} fill="currentColor" /> Resume Streak
            </button>
          ) : streakInfo.count > 0 ? (
            <button
              onClick={() => setShowFreezeModal(true)}
              style={{
                padding: '7px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-soft)',
                color: 'var(--ink-secondary)',
                fontWeight: 700,
                fontSize: '0.82rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Snowflake size={14} color="var(--fjord)" /> Freeze Streak
            </button>
          ) : null}
        </div>

        {/* Topics List */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div
            style={{
              fontSize: '0.8rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--ink-muted)',
              padding: '4px 6px',
            }}
          >
            Topics
          </div>
          {TOPICS.map((topic) => {
            const active = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: active ? 'var(--fjord-soft)' : 'transparent',
                  border: `1.5px solid ${active ? 'var(--fjord)' : 'transparent'}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: topic.accentColor,
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {topic.number}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: '0.96rem',
                      color: active ? 'var(--fjord)' : 'var(--ink-primary)',
                    }}
                  >
                    {topic.norskTitle}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--ink-secondary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {topic.title}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Google Drive Sync + Local Backup */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid var(--border-soft)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div
            style={{
              padding: '10px 11px',
              borderRadius: 'var(--radius-sm)',
              background: driveConnected ? 'var(--pine-soft)' : 'var(--fjord-soft)',
              border: `1px solid ${driveConnected ? 'var(--pine)' : 'var(--border-soft)'}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 800,
                  fontSize: '0.86rem',
                  color: driveConnected ? 'var(--pine)' : 'var(--fjord)',
                }}
              >
                {driveConnected ? <Cloud size={15} /> : <CloudOff size={15} />}
                {driveConnected ? 'Google Drive Sync' : 'Sync Across Devices'}
              </span>

              {driveConnected ? (
                <button
                  onClick={() => void runDriveSync(true)}
                  disabled={isSyncing}
                  title="Sync now"
                  style={{
                    padding: '4px 8px',
                    borderRadius: 8,
                    background: 'var(--bg-card)',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <RefreshCw size={12} /> Sync
                </button>
              ) : (
                <button
                  onClick={() => void runDriveSync(true)}
                  disabled={isSyncing}
                  style={{
                    padding: '4px 9px',
                    borderRadius: 8,
                    background: 'var(--fjord)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                  }}
                >
                  Connect
                </button>
              )}
            </div>

            {driveStatus ? (
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                {driveStatus}
              </div>
            ) : null}

            {driveConnected ? (
              <button
                onClick={() => {
                  setDriveConnectedFlag(false);
                  setDriveConnected(false);
                  setDriveStatus('Disconnected from Drive');
                }}
                style={{
                  alignSelf: 'flex-start',
                  fontSize: '0.75rem',
                  color: 'var(--ink-muted)',
                  textDecoration: 'underline',
                  padding: 0,
                }}
              >
                Disconnect
              </button>
            ) : null}

            {showDriveSetup ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                <input
                  type="text"
                  value={clientIdDraft}
                  onChange={(e) => setClientIdDraft(e.target.value)}
                  placeholder="Paste Google OAuth Client ID…"
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    borderRadius: 8,
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.8rem',
                    background: 'var(--bg-card)',
                  }}
                />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => {
                      saveClientId(clientIdDraft);
                      setDriveClientId(clientIdDraft.trim());
                      setShowDriveSetup(false);
                      if (clientIdDraft.trim()) {
                        void runDriveSync(true);
                      }
                    }}
                    style={{
                      flex: 1,
                      padding: '5px 8px',
                      borderRadius: 8,
                      background: 'var(--fjord)',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                    }}
                  >
                    Save & Connect
                  </button>
                  <button
                    onClick={() => setShowDriveSetup(false)}
                    style={{
                      padding: '5px 8px',
                      borderRadius: 8,
                      background: 'var(--bg-card)',
                      fontSize: '0.78rem',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={openSettingsModal}
              title="Tutor API key & settings"
              style={{
                flex: 1,
                padding: '9px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-soft)',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
              }}
            >
              <Settings size={15} /> Settings
            </button>
            <button
              onClick={handleExport}
              title="Download a .json backup file to your Downloads folder"
              style={{
                flex: 1,
                padding: '9px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-soft)',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
              }}
            >
              <Download size={15} /> Backup
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              title="Restore progress from a saved .json file"
              style={{
                flex: 1,
                padding: '9px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-soft)',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
              }}
            >
              <Upload size={15} /> Restore
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              style={{ display: 'none' }}
            />
          </div>
          {backupNotice ? (
            <div style={{ fontSize: '0.82rem', color: 'var(--pine)', fontWeight: 700 }}>
              {backupNotice}
            </div>
          ) : null}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-pane">
        {/* Topic Header + Topic Review */}
        <div
          style={{
            background: `linear-gradient(135deg, #FFFFFF 0%, ${activeTopic.accentColor}16 100%)`,
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px 26px',
            boxShadow: 'var(--shadow-card)',
            marginBottom: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <div
              style={{
                fontSize: '0.85rem',
                fontWeight: 800,
                color: activeTopic.accentColor,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Topic {activeTopic.number} · {activeTopic.title}
            </div>
            <h2 style={{ margin: '4px 0 6px', fontSize: '2rem' }}>{activeTopic.norskTitle}</h2>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '1rem' }}>
              {activeTopic.description}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <NordicDecor accentColor={activeTopic.accentColor} />
            <button
              onClick={() => startTopicReview(activeTopic.id)}
              style={{
                padding: '14px 22px',
                borderRadius: 'var(--radius-md)',
                background: activeTopic.accentColor,
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <Shuffle size={18} /> Review Topic (10)
            </button>
          </div>
        </div>

        {/* 8 Lessons Grid */}
        <div className="lessons-grid">
          {activeTopic.lessons.map((lesson) => {
            const lp = progress.lessons[lesson.id];
            const staleness = getLessonStaleness(lp);
            const isMastered = lp?.mastered ?? false;

            let badgeBg = 'var(--bg-soft)';
            let badgeColor = 'var(--ink-secondary)';
            if (staleness.status === 'mastered') {
              badgeBg = 'var(--pine-soft)';
              badgeColor = 'var(--pine)';
            } else if (staleness.status === 'due') {
              badgeBg = 'var(--amber-soft)';
              badgeColor = 'var(--amber)';
            } else if (staleness.status === 'stale') {
              badgeBg = 'var(--terracotta-soft)';
              badgeColor = 'var(--terracotta)';
            } else if (staleness.status === 'fresh') {
              badgeBg = 'var(--fjord-soft)';
              badgeColor = 'var(--fjord)';
            }

            return (
              <div key={lesson.id} className="lesson-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        color: 'var(--ink-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Lesson {lesson.number} · Pool of {lesson.questions.length}
                    </div>
                    <h3 style={{ margin: '2px 0 4px', fontSize: '1.25rem' }}>{lesson.title}</h3>
                    <div style={{ fontSize: '0.93rem', color: 'var(--ink-secondary)' }}>
                      {lesson.subtitle}
                    </div>
                  </div>

                  {/* Last score */}
                  <div
                    style={{
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-soft)',
                      fontWeight: 800,
                      fontSize: '0.98rem',
                      color: 'var(--ink-primary)',
                      flexShrink: 0,
                    }}
                  >
                    {lp?.lastScore !== null && lp?.lastScore !== undefined
                      ? `${lp.lastScore} / ${lp.lastTotal}`
                      : '— / 10'}
                  </div>
                </div>

                {/* Staleness + Mastered + Practise */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                    marginTop: 'auto',
                  }}
                >
                  <span
                    style={{
                      padding: '5px 11px',
                      borderRadius: 999,
                      background: badgeBg,
                      color: badgeColor,
                      fontSize: '0.84rem',
                      fontWeight: 700,
                    }}
                  >
                    {staleness.label}
                  </span>

                  <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
                    <button
                      onClick={() => toggleMastered(lesson.id)}
                      title="Mark as nailed so the app stops nudging you to repeat it"
                      style={{
                        padding: '9px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: isMastered ? 'var(--pine-soft)' : 'var(--bg-soft)',
                        border: `1px solid ${isMastered ? 'var(--pine)' : 'transparent'}`,
                        color: isMastered ? 'var(--pine)' : 'var(--ink-secondary)',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      {isMastered ? <Check size={16} /> : <Award size={16} />}
                      {isMastered ? 'Nailed it' : 'Nail it'}
                    </button>

                    <button
                      onClick={() => startLesson(activeTopic.id, lesson.id)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--fjord)',
                        color: '#FFFFFF',
                        fontWeight: 800,
                        fontSize: '0.94rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Play size={15} fill="currentColor" /> Practise
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Freeze Streak Modal */}
      {showFreezeModal ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(23, 43, 56, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 50,
          }}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-lg)',
              padding: '26px 26px 22px',
              maxWidth: 460,
              width: '100%',
              boxShadow: 'var(--shadow-lift)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Snowflake size={22} color="var(--fjord)" />
              <h3 style={{ margin: 0, fontSize: '1.35rem' }}>Freeze your streak</h3>
            </div>

            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.98rem' }}>
              Oh, let me know what’s getting in the way—I’ll pause your {streakInfo.count}-day streak
              until you click <strong>Resume Streak</strong>.
            </p>

            <input
              type="text"
              autoFocus
              value={freezeReason}
              onChange={(e) => setFreezeReason(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && freezeReason.trim().length >= 8) {
                  handleFreezeConfirm();
                }
              }}
              placeholder="e.g. Under the weather today, family stuff…"
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 'var(--radius-sm)',
                border: '1.5px solid var(--border-strong)',
                fontSize: '1rem',
                background: 'var(--bg-paper)',
              }}
            />

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowFreezeModal(false);
                  setFreezeReason('');
                }}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-soft)',
                  fontWeight: 700,
                }}
              >
                Cancel
              </button>
              <button
                disabled={freezeReason.trim().length < 8}
                onClick={handleFreezeConfirm}
                style={{
                  padding: '10px 18px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--fjord)',
                  color: '#FFFFFF',
                  fontWeight: 800,
                }}
              >
                Freeze Streak
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {settingsModalEl}
    </div>
  );
}

export default App;
