import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Cloud,
  CloudOff,
  Download,
  Eye,
  EyeOff,
  Flame,
  Play,
  RefreshCw,
  Settings,
  SlidersHorizontal,
  Snowflake,
  Star,
  Upload,
  X,
} from 'lucide-react';
import { BrowseView, CourseBrowserViews } from './components/CourseBrowserViews';
import { ConversationSession } from './components/ConversationSession';
import { CourseNavigator } from './components/CourseNavigator';
import { LundeHelper } from './components/LundeHelper';
import {
  LundeMoment,
  LundeMomentOverlay,
  pickMilestoneCelebration,
  pickOpeningGreeting,
} from './components/LundeMomentOverlay';
import { PracticeSession } from './components/PracticeSession';
import {
  ALL_QUESTIONS_BY_ID,
  COURSE,
  findLesson,
  findLevel,
  findStage,
  findTopic,
  resolveLocation,
} from './data/course';
import { loadLastLocation, saveLastLocation } from './store/locationStore';
import {
  createInitialProficiencyProfile,
  exportProgressJson,
  freezeStreakToday,
  getEffectiveStreak,
  loadProgress,
  parseImportedProgress,
  recordStreakCompletion,
  resumeStreak,
  saveProgress,
  selectLessonQuestions,
  selectTopicReviewQuestions,
} from './store/progressStore';
import { loadSettings, saveSettings } from './store/settingsStore';
import {
  AppSettings,
  CourseLocation,
  ProgressState,
  Question,
  SessionMode,
  StoryPassage,
  Topic,
  TutorMessage,
} from './types';
import { updateProficiencyProfile } from './utils/conversationTutor';
import {
  getSavedClientId,
  isDriveConnectedFlag,
  saveClientId,
  setDriveConnectedFlag,
  syncSettingsWithGoogleDrive,
  syncWithGoogleDrive,
} from './utils/googleDriveSync';

const OPENING_GREETING_SESSION_KEY = 'lunde_opening_greeting_shown_v1';

function useCompactViewport(maxWidthPx = 860): boolean {
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(`(max-width: ${maxWidthPx}px)`).matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${maxWidthPx}px)`);
    const onChange = (e: MediaQueryListEvent) => setIsCompact(e.matches);
    setIsCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [maxWidthPx]);

  return isCompact;
}

export function App() {
  const isCompact = useCompactViewport(860);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  // Restores last selected Level -> Stage -> Topic on reopening
  const [location, setLocation] = useState<CourseLocation>(() => loadLastLocation());
  const [browseView, setBrowseView] = useState<BrowseView>('topic');
  const [browsingLevelId, setBrowsingLevelId] = useState<string>(() => loadLastLocation().levelId);
  const [browsingStageId, setBrowsingStageId] = useState<string>(() => loadLastLocation().stageId);

  const [activeSession, setActiveSession] = useState<{
    mode: SessionMode;
    questions: Question[];
    story?: StoryPassage;
  } | null>(null);
  const [activeConversation, setActiveConversation] = useState<{
    topic: Topic;
    lessonId: string;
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
  const [showUtilitiesSheet, setShowUtilitiesSheet] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [activeMoment, setActiveMoment] = useState<LundeMoment | null>(() => {
    try {
      if (
        typeof window !== 'undefined' &&
        !window.sessionStorage.getItem(OPENING_GREETING_SESSION_KEY)
      ) {
        return pickOpeningGreeting();
      }
    } catch {
      // Ignore storage access errors
    }
    return null;
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const mainPaneRef = useRef<HTMLElement>(null);
  const sessionStartScoreRef = useRef<number>(progress.totalScore ?? 0);
  const latestProgressRef = useRef<ProgressState>(progress);
  latestProgressRef.current = progress;
  const latestSettingsRef = useRef<AppSettings>(settings);
  latestSettingsRef.current = settings;

  const dismissMoment = useCallback(() => {
    setActiveMoment(null);
  }, []);

  useEffect(() => {
    if (activeMoment?.kind === 'greeting') {
      try {
        window.sessionStorage.setItem(OPENING_GREETING_SESSION_KEY, '1');
      } catch {
        // Ignore storage access errors
      }
    }
  }, [activeMoment]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveLastLocation(location);
  }, [location]);

  // Close mobile utilities sheet automatically if viewport widens to tablet/desktop
  useEffect(() => {
    if (!isCompact && showUtilitiesSheet) {
      setShowUtilitiesSheet(false);
    }
  }, [isCompact, showUtilitiesSheet]);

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
    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

    if (driveConnected && driveClientId.trim()) {
      void runDriveSync(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resolvedLocation = useMemo(() => resolveLocation(location), [location]);
  const browsingLevel = useMemo(
    () => findLevel(browsingLevelId) ?? resolvedLocation.level,
    [browsingLevelId, resolvedLocation.level]
  );
  const browsingStage = useMemo(
    () =>
      findStage(browsingLevel.id, browsingStageId) ??
      browsingLevel.stages[0] ??
      resolvedLocation.stage,
    [browsingLevel, browsingStageId, resolvedLocation.stage]
  );

  const streakInfo = getEffectiveStreak(progress);
  const mistakeCount = progress.mistakeIds.length;

  const scrollContentToTop = () => {
    if (mainPaneRef.current) {
      mainPaneRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectTopic = (levelId: string, stageId: string, topicId: string) => {
    const resolved = resolveLocation({ languageId: COURSE.id, levelId, stageId, topicId });
    const nextLoc: CourseLocation = {
      languageId: resolved.course.id,
      levelId: resolved.level.id,
      stageId: resolved.stage.id,
      topicId: resolved.topic.id,
    };
    setLocation(nextLoc);
    setBrowsingLevelId(resolved.level.id);
    setBrowsingStageId(resolved.stage.id);
    setBrowseView('topic');
    scrollContentToTop();
  };

  const handleBrowseLevels = () => {
    setBrowseView('levels');
    scrollContentToTop();
  };

  const handleBrowseLevel = (levelId: string) => {
    const level = findLevel(levelId) ?? resolvedLocation.level;
    setBrowsingLevelId(level.id);
    if (!level.stages.some((s) => s.id === browsingStageId)) {
      setBrowsingStageId(level.stages[0].id);
    }
    setBrowseView('level');
    scrollContentToTop();
  };

  const handleBrowseStage = (levelId: string, stageId: string) => {
    const level = findLevel(levelId) ?? resolvedLocation.level;
    const stage = level.stages.find((s) => s.id === stageId) ?? level.stages[0];
    setBrowsingLevelId(level.id);
    setBrowsingStageId(stage.id);
    setBrowseView('stage');
    scrollContentToTop();
  };

  const startLesson = (topicId: string, lessonId: string) => {
    const lesson = findLesson(topicId, lessonId);
    if (!lesson) return;
    if (lesson.kind === 'conversation') {
      const topic = findTopic(topicId);
      if (!topic) return;
      setActiveConversation({ topic, lessonId });
      return;
    }
    sessionStartScoreRef.current = latestProgressRef.current.totalScore ?? 0;
    const picked = selectLessonQuestions(lesson, lesson.questionCount ?? 10);
    setActiveSession({
      mode: {
        kind: 'lesson',
        topicId,
        lessonId,
        title: `Lesson ${lesson.number}: ${lesson.title}`,
      },
      questions: picked,
      story: lesson.story,
    });
  };

  const handleCloseConversation = useCallback(
    (transcript: TutorMessage[]) => {
      const closed = activeConversation;
      setActiveConversation(null);
      if (!closed) return;

      const userTurnCount = transcript.filter((m) => m.role === 'user').length;
      if (userTurnCount === 0) return;

      const nowIso = new Date().toISOString();
      let updatedState: ProgressState | null = null;
      setProgress((prev) => {
        const withStreak = recordStreakCompletion(prev);
        const existing = withStreak.lessons[closed.lessonId];
        const next: ProgressState = {
          ...withStreak,
          updatedAt: nowIso,
          lessons: {
            ...withStreak.lessons,
            [closed.lessonId]: {
              lastScore: existing?.lastScore ?? null,
              lastTotal: existing?.lastTotal ?? 0,
              lastPracticedAt: nowIso,
              mastered: existing?.mastered ?? false,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
        updatedState = next;
        return next;
      });

      const apiKey = latestSettingsRef.current.geminiApiKey;
      const currentProficiency =
        latestProgressRef.current.proficiency ?? createInitialProficiencyProfile();

      // Update lightweight persistent proficiency profile in the background
      void updateProficiencyProfile(apiKey, currentProficiency, transcript)
        .then((nextProficiency) => {
          let stateWithProficiency: ProgressState | null = null;
          setProgress((prev) => {
            const next: ProgressState = {
              ...prev,
              updatedAt: new Date().toISOString(),
              proficiency: nextProficiency,
            };
            stateWithProficiency = next;
            return next;
          });
          if (driveConnected && driveClientId.trim()) {
            setTimeout(() => {
              void runDriveSync(false, stateWithProficiency ?? undefined);
            }, 80);
          }
        })
        .catch(() => {
          if (driveConnected && driveClientId.trim()) {
            setTimeout(() => {
              void runDriveSync(false, updatedState ?? undefined);
            }, 80);
          }
        });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeConversation, driveConnected, driveClientId]
  );

  const startTopicReview = (topicId: string) => {
    const topic = findTopic(topicId);
    if (!topic) return;
    sessionStartScoreRef.current = latestProgressRef.current.totalScore ?? 0;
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
    sessionStartScoreRef.current = latestProgressRef.current.totalScore ?? 0;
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

    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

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

    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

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
    setShowUtilitiesSheet(false);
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
    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

    if (driveConnected && driveClientId.trim()) {
      setTimeout(() => {
        void runDriveSync(false, undefined, nextSettings);
      }, 80);
    }
  };

  const settingsModalEl = showSettingsModal ? (
    <div className="modal-backdrop" role="presentation">
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div className="modal-header">
          <Settings size={22} color="var(--fjord)" aria-hidden="true" />
          <h3 id="settings-title" className="modal-title">
            Tutor &amp; App Settings
          </h3>
        </div>

        <p className="modal-copy">
          Paste your Gemini API key once below. It is saved locally and synced to{' '}
          <code>lunde-norsk-settings.json</code> inside your <code>Lunde-Norsk</code> Google Drive
          folder.
        </p>

        <div className="modal-input-row">
          <input
            type={showApiKey ? 'text' : 'password'}
            value={apiKeyDraft}
            onChange={(e) => setApiKeyDraft(e.target.value)}
            placeholder="AIza…"
            className="modal-input"
          />
          <button
            type="button"
            onClick={() => setShowApiKey((v) => !v)}
            title={showApiKey ? 'Hide key' : 'Show key'}
            aria-label={showApiKey ? 'Hide key' : 'Show key'}
            className="modal-icon-btn"
          >
            {showApiKey ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            onClick={() => setShowSettingsModal(false)}
            className="btn-tonal"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            className="btn-primary"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  ) : null;

  if (activeConversation) {
    return (
      <>
        <ConversationSession
          topic={activeConversation.topic}
          lessonId={activeConversation.lessonId}
          proficiency={progress.proficiency ?? createInitialProficiencyProfile()}
          geminiApiKey={settings.geminiApiKey}
          onOpenSettings={openSettingsModal}
          onClose={handleCloseConversation}
        />
        {settingsModalEl}
        <LundeMomentOverlay moment={activeMoment} onDismiss={dismissMoment} />
      </>
    );
  }

  if (activeSession) {
    return (
      <>
        <PracticeSession
          mode={activeSession.mode}
          questions={activeSession.questions}
          story={activeSession.story}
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
        <LundeMomentOverlay moment={activeMoment} onDismiss={dismissMoment} />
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
    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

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
    const startScore = sessionStartScoreRef.current;
    const endScore = latestProgressRef.current.totalScore ?? 0;
    const startBucket = Math.floor(startScore / 1000);
    const endBucket = Math.floor(endScore / 1000);
    if (endBucket > startBucket) {
      setActiveMoment(pickMilestoneCelebration(endBucket * 1000));
    }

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

  const streakFreezeActionEl = streakInfo.isFrozen ? (
    <button type="button" onClick={handleResumeStreak} className="btn-resume-streak">
      <Play size={14} fill="currentColor" aria-hidden="true" />
      <span>Resume Streak</span>
    </button>
  ) : streakInfo.count > 0 ? (
    <button
      type="button"
      onClick={() => {
        setShowUtilitiesSheet(false);
        setShowFreezeModal(true);
      }}
      className="btn-freeze-streak"
    >
      <Snowflake size={14} color="var(--fjord)" aria-hidden="true" />
      <span>Freeze Streak</span>
    </button>
  ) : null;

  const syncAndBackupPanelEl = (
    <div className="utilities-panel">
      <div className={`drive-card${driveConnected ? ' is-connected' : ''}`}>
        <div className="drive-card-row">
          <span className="drive-card-label">
            {driveConnected ? <Cloud size={15} aria-hidden="true" /> : <CloudOff size={15} aria-hidden="true" />}
            <span>{driveConnected ? 'Google Drive Sync' : 'Sync Across Devices'}</span>
          </span>

          {driveConnected ? (
            <button
              type="button"
              onClick={() => void runDriveSync(true)}
              disabled={isSyncing}
              title="Sync now"
              className="btn-drive-sync"
            >
              <RefreshCw size={12} aria-hidden="true" />
              <span>Sync</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void runDriveSync(true)}
              disabled={isSyncing}
              className="btn-drive-connect"
            >
              Connect
            </button>
          )}
        </div>

        {driveStatus ? <div className="drive-status">{driveStatus}</div> : null}

        {driveConnected ? (
          <button
            type="button"
            onClick={() => {
              setDriveConnectedFlag(false);
              setDriveConnected(false);
              setDriveStatus('Disconnected from Drive');
            }}
            className="btn-drive-disconnect"
          >
            Disconnect
          </button>
        ) : null}

        {showDriveSetup ? (
          <div className="drive-setup-form">
            <input
              type="text"
              value={clientIdDraft}
              onChange={(e) => setClientIdDraft(e.target.value)}
              placeholder="Paste Google OAuth Client ID…"
              className="drive-setup-input"
            />
            <div className="drive-setup-actions">
              <button
                type="button"
                onClick={() => {
                  saveClientId(clientIdDraft);
                  setDriveClientId(clientIdDraft.trim());
                  setShowDriveSetup(false);
                  if (clientIdDraft.trim()) {
                    void runDriveSync(true);
                  }
                }}
                className="btn-drive-connect"
                style={{ flex: 1 }}
              >
                Save &amp; Connect
              </button>
              <button
                type="button"
                onClick={() => setShowDriveSetup(false)}
                className="btn-drive-sync"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="utility-btn-row">
        <button
          type="button"
          onClick={openSettingsModal}
          title="Tutor API key & settings"
          className="utility-chip-btn"
        >
          <Settings size={15} aria-hidden="true" />
          <span>Settings</span>
        </button>
        <button
          type="button"
          onClick={handleExport}
          title="Download a .json backup file to your Downloads folder"
          className="utility-chip-btn"
        >
          <Download size={15} aria-hidden="true" />
          <span>Backup</span>
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Restore progress from a saved .json file"
          className="utility-chip-btn"
        >
          <Upload size={15} aria-hidden="true" />
          <span>Restore</span>
        </button>
      </div>

      {backupNotice ? <div className="backup-notice">{backupNotice}</div> : null}
    </div>
  );

  const courseBrowserEl = (
    <CourseBrowserViews
      course={COURSE}
      location={location}
      browseView={browseView}
      browsingLevel={browsingLevel}
      browsingStage={browsingStage}
      activeTopic={resolvedLocation.topic}
      progress={progress}
      onBrowseLevels={handleBrowseLevels}
      onBrowseLevel={handleBrowseLevel}
      onBrowseStage={handleBrowseStage}
      onSelectTopic={handleSelectTopic}
      onStartLesson={startLesson}
      onStartTopicReview={startTopicReview}
      onToggleMastered={toggleMastered}
    />
  );

  return (
    <div className={isCompact ? 'app-shell app-shell--compact' : 'app-shell'}>
      {/* Hidden file input shared by desktop sidebar and mobile sheet */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        onChange={handleImportFile}
        style={{ display: 'none' }}
      />

      {!isCompact ? (
        /* Desktop & Tablet Persistent Course Navigator Rail */
        <aside className="sidebar" aria-label="Lunde navigation and progress">
          <div className="brand-block">
            <div className="brand-kicker">
              {COURSE.norskLanguage} · {resolvedLocation.level.label}
            </div>
            <h1 className="brand-title">Lunde</h1>
          </div>

          <LundeHelper
            mood={streakInfo.completedToday ? 'happy' : 'idle'}
            message={lundeGreeting}
            compact
          />

          {/* Global Status: Streak, Mistakes, Score, Freeze */}
          <div className="global-metrics">
            <div className="metrics-pair">
              <div
                className={`metric-tile${
                  streakInfo.isFrozen
                    ? ' is-frozen'
                    : streakInfo.graceNeeded === 2
                      ? ' is-grace'
                      : streakInfo.completedToday
                        ? ' is-done'
                        : ''
                }`}
              >
                <div className="metric-value-row">
                  {streakInfo.isFrozen ? (
                    <Snowflake size={18} color="var(--fjord)" aria-hidden="true" />
                  ) : (
                    <Flame
                      size={18}
                      color={streakInfo.count > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                      aria-hidden="true"
                    />
                  )}
                  <span className="tabular-nums">{streakInfo.count}d</span>
                </div>
                <div className="metric-label">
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
                type="button"
                onClick={startMistakesLesson}
                disabled={mistakeCount === 0}
                className={`metric-tile metric-tile--btn${mistakeCount > 0 ? ' has-mistakes' : ''}`}
              >
                <div className="metric-value-row">
                  <AlertCircle
                    size={18}
                    color={mistakeCount > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{mistakeCount}</span>
                </div>
                <div className="metric-label">
                  {mistakeCount > 0 ? 'Fix mistakes' : 'No mistakes'}
                </div>
              </button>
            </div>

            <div className="score-bar">
              <div className="score-bar-label">
                <Star size={16} color="var(--amber)" aria-hidden="true" />
                <span>Score</span>
              </div>
              <div className="score-bar-value tabular-nums">
                {(progress.totalScore ?? 0).toLocaleString('en-GB')}
              </div>
            </div>

            {streakFreezeActionEl}
          </div>

          {/* Persistent Hierarchical Course Navigator */}
          <CourseNavigator
            course={COURSE}
            location={location}
            progress={progress}
            onSelectTopic={handleSelectTopic}
            onBrowseLevel={handleBrowseLevel}
            onBrowseStage={handleBrowseStage}
          />

          <div className="sidebar-footer">{syncAndBackupPanelEl}</div>
        </aside>
      ) : (
        /* Phone Compact Top App Bar + Global Status Strip (Zero Sidebar Clutter) */
        <header className="phone-header">
          <div className="phone-header-top">
            <button
              type="button"
              className="phone-brand-btn"
              onClick={handleBrowseLevels}
              title="Browse all course levels"
            >
              <span className="phone-brand-avatar">
                <img
                  src="./lunde-puffin.png"
                  alt=""
                  aria-hidden="true"
                  width={34}
                  height={34}
                />
              </span>
              <span className="phone-brand-text">
                <span className="phone-brand-name">Lunde</span>
                <span className="phone-brand-sub">{COURSE.norskLanguage}</span>
              </span>
            </button>

            <button
              type="button"
              className="phone-utilities-btn"
              onClick={() => setShowUtilitiesSheet(true)}
              aria-label="Sync, streak freeze, backup and settings"
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span>Sync &amp; Menu</span>
            </button>
          </div>

          <div className="phone-metrics-strip" role="region" aria-label="Progress summary">
            <div
              className={`phone-pill${
                streakInfo.isFrozen
                  ? ' is-frozen'
                  : streakInfo.graceNeeded === 2
                    ? ' is-grace'
                    : streakInfo.completedToday
                      ? ' is-done'
                      : ''
              }`}
            >
              {streakInfo.isFrozen ? (
                <Snowflake size={15} color="var(--fjord)" aria-hidden="true" />
              ) : (
                <Flame
                  size={15}
                  color={streakInfo.count > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                  aria-hidden="true"
                />
              )}
              <span className="tabular-nums">{streakInfo.count}d</span>
            </div>

            <div className="phone-pill" aria-label={`Score ${(progress.totalScore ?? 0).toLocaleString('en-GB')}`}>
              <Star size={15} color="var(--amber)" aria-hidden="true" />
              <span className="tabular-nums">
                {(progress.totalScore ?? 0).toLocaleString('en-GB')}
              </span>
            </div>

            <button
              type="button"
              onClick={startMistakesLesson}
              disabled={mistakeCount === 0}
              className={`phone-pill phone-pill--mistakes${mistakeCount > 0 ? ' has-mistakes' : ''}`}
            >
              <AlertCircle
                size={15}
                color={mistakeCount > 0 ? 'var(--terracotta)' : 'var(--ink-muted)'}
                aria-hidden="true"
              />
              <span className="tabular-nums">
                {mistakeCount > 0 ? `Mistakes (${mistakeCount})` : 'No mistakes'}
              </span>
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area (Desktop/Tablet Right Pane OR Phone Primary Browser Screen) */}
      <main ref={mainPaneRef} className="main-pane">
        {courseBrowserEl}
      </main>

      {/* Phone Utilities Sheet (Lunde Status, Streak Freeze, Drive Sync, Settings, Backup) */}
      {isCompact && showUtilitiesSheet ? (
        <div
          className="modal-backdrop modal-backdrop--sheet"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowUtilitiesSheet(false);
          }}
        >
          <div
            className="utilities-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="utilities-sheet-title"
          >
            <div className="utilities-sheet-head">
              <h3 id="utilities-sheet-title" className="modal-title">
                Lunde Menu &amp; Sync
              </h3>
              <button
                type="button"
                className="modal-icon-btn"
                onClick={() => setShowUtilitiesSheet(false)}
                aria-label="Close menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <LundeHelper
              mood={streakInfo.completedToday ? 'happy' : 'idle'}
              message={lundeGreeting}
              compact
            />

            {streakFreezeActionEl}
            {syncAndBackupPanelEl}
          </div>
        </div>
      ) : null}

      {/* Freeze Streak Modal */}
      {showFreezeModal ? (
        <div className="modal-backdrop" role="presentation">
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="freeze-title">
            <div className="modal-header">
              <Snowflake size={22} color="var(--fjord)" aria-hidden="true" />
              <h3 id="freeze-title" className="modal-title">
                Freeze your streak
              </h3>
            </div>

            <p className="modal-copy">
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
              className="modal-input"
            />

            <div className="modal-actions">
              <button
                type="button"
                onClick={() => {
                  setShowFreezeModal(false);
                  setFreezeReason('');
                }}
                className="btn-tonal"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={freezeReason.trim().length < 8}
                onClick={handleFreezeConfirm}
                className="btn-primary"
              >
                Freeze Streak
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {settingsModalEl}
      <LundeMomentOverlay moment={activeMoment} onDismiss={dismissMoment} />
    </div>
  );
}

export default App;
