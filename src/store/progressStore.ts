import {
  Lesson,
  LessonProgress,
  ProficiencyProfile,
  ProgressState,
  Question,
  StalenessStatus,
  Topic,
} from '../types';
import { shuffleArray } from '../utils/answerCheck';

const STORAGE_KEY = 'lunde_norsk_progress_v1';

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function daysBetweenDates(fromYmd: string, toYmd: string): number {
  const [fy, fm, fd] = fromYmd.split('-').map(Number);
  const [ty, tm, td] = toYmd.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / (1000 * 60 * 60 * 24));
}

export function createInitialProficiencyProfile(): ProficiencyProfile {
  return {
    cefrEstimate: 'B1',
    summary:
      'Starting at B1 intermediate: comfortable with everyday Norwegian topics and ready for natural, clear spoken conversation.',
    sessionsCount: 0,
    recentNotes: [],
    updatedAt: new Date(0).toISOString(),
  };
}

function normalizeProficiency(raw: unknown): ProficiencyProfile {
  const base = createInitialProficiencyProfile();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<ProficiencyProfile>;
  return {
    cefrEstimate:
      typeof r.cefrEstimate === 'string' && r.cefrEstimate.trim().length > 0
        ? r.cefrEstimate.trim()
        : base.cefrEstimate,
    summary:
      typeof r.summary === 'string' && r.summary.trim().length > 0
        ? r.summary.trim()
        : base.summary,
    sessionsCount:
      typeof r.sessionsCount === 'number' && Number.isFinite(r.sessionsCount)
        ? Math.max(0, Math.floor(r.sessionsCount))
        : 0,
    recentNotes: Array.isArray(r.recentNotes)
      ? r.recentNotes.filter((s): s is string => typeof s === 'string' && s.trim().length > 0).slice(0, 6)
      : [],
    updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : base.updatedAt,
  };
}

export function createInitialProgress(): ProgressState {
  return {
    version: 1,
    updatedAt: new Date(0).toISOString(),
    totalScore: 0,
    streak: {
      count: 0,
      lastCompletedDate: null,
    },
    lessons: {},
    mistakeIds: [],
    questionMissCounts: {},
    preferKeyboard: false,
    proficiency: createInitialProficiencyProfile(),
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      version: 1,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      totalScore: typeof parsed.totalScore === 'number' ? parsed.totalScore : 0,
      streak: parsed.streak ?? { count: 0, lastCompletedDate: null },
      lessons: parsed.lessons ?? {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      questionMissCounts: parsed.questionMissCounts ?? {},
      preferKeyboard: Boolean(parsed.preferKeyboard),
      proficiency: normalizeProficiency(parsed.proficiency),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getLocalDateString(d);
}

/**
 * Returns the effective streak, accounting for:
 * - Indefinite freeze (if isFrozen is true, streak stays paused until resumed)
 * - 1-day grace (if 1 day was missed, 2 lessons today rescue the streak)
 */
export function getEffectiveStreak(state: ProgressState): {
  count: number;
  completedToday: boolean;
  isFrozen: boolean;
  graceNeeded: number; // 0 = normal, 2 = missed yesterday so 2 lessons needed today
  graceDoneToday: number;
} {
  const {
    count,
    lastCompletedDate,
    isFrozen = false,
    todayDate,
    todayLessons = 0,
  } = state.streak;

  const today = getLocalDateString();
  const doneTodayCount = todayDate === today ? todayLessons : 0;

  if (count === 0) {
    return {
      count: 0,
      completedToday: false,
      isFrozen: false,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (isFrozen) {
    return {
      count,
      completedToday: lastCompletedDate === today,
      isFrozen: true,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (!lastCompletedDate) {
    return {
      count: 0,
      completedToday: false,
      isFrozen: false,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  const diff = daysBetweenDates(lastCompletedDate, today);

  if (diff <= 0) {
    return {
      count,
      completedToday: true,
      isFrozen: false,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (diff === 1) {
    return {
      count,
      completedToday: false,
      isFrozen: false,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (diff === 2) {
    // Missed 1 day: 1-day grace! Doing 2 lessons today rescues the streak.
    return {
      count,
      completedToday: false,
      isFrozen: false,
      graceNeeded: 2,
      graceDoneToday: doneTodayCount,
    };
  }

  return {
    count: 0,
    completedToday: false,
    isFrozen: false,
    graceNeeded: 0,
    graceDoneToday: doneTodayCount,
  };
}

/**
 * Advances streak when a full lesson is completed today, regardless of score.
 * If streak is currently frozen, keeps it frozen until the user explicitly resumes it.
 * If 1 day was missed (diff === 2), requires 2 lessons today to rescue & advance.
 */
export function recordStreakCompletion(state: ProgressState): ProgressState {
  const today = getLocalDateString();
  const {
    count,
    lastCompletedDate,
    isFrozen = false,
    todayDate,
    todayLessons = 0,
  } = state.streak;

  const nextTodayLessons = todayDate === today ? todayLessons + 1 : 1;

  if (isFrozen) {
    return {
      ...state,
      streak: {
        ...state.streak,
        todayDate: today,
        todayLessons: nextTodayLessons,
      },
    };
  }

  if (lastCompletedDate === today) {
    return {
      ...state,
      streak: {
        ...state.streak,
        todayDate: today,
        todayLessons: nextTodayLessons,
      },
    };
  }

  if (!lastCompletedDate || count === 0) {
    return {
      ...state,
      streak: {
        count: 1,
        lastCompletedDate: today,
        isFrozen: false,
        todayDate: today,
        todayLessons: nextTodayLessons,
        gracePendingDate: null,
      },
    };
  }

  const diff = daysBetweenDates(lastCompletedDate, today);

  if (diff <= 1) {
    return {
      ...state,
      streak: {
        count: count + 1,
        lastCompletedDate: today,
        isFrozen: false,
        todayDate: today,
        todayLessons: nextTodayLessons,
        gracePendingDate: null,
      },
    };
  }

  if (diff === 2) {
    // 1-day grace: need 2 lessons today to rescue the streak
    if (nextTodayLessons >= 2) {
      return {
        ...state,
        streak: {
          count: count + 1,
          lastCompletedDate: today,
          isFrozen: false,
          todayDate: today,
          todayLessons: nextTodayLessons,
          gracePendingDate: null,
        },
      };
    }
    return {
      ...state,
      streak: {
        ...state.streak,
        todayDate: today,
        todayLessons: nextTodayLessons,
        gracePendingDate: today,
      },
    };
  }

  // Missed > 1 full day: start fresh at 1
  return {
    ...state,
    streak: {
      count: 1,
      lastCompletedDate: today,
      isFrozen: false,
      todayDate: today,
      todayLessons: nextTodayLessons,
      gracePendingDate: null,
    },
  };
}

export function freezeStreakToday(state: ProgressState): ProgressState {
  const today = getLocalDateString();
  const effective = getEffectiveStreak(state);
  if (effective.count === 0) return state;

  return {
    ...state,
    updatedAt: new Date().toISOString(),
    streak: {
      ...state.streak,
      isFrozen: true,
      frozenDate: today,
      gracePendingDate: null,
    },
  };
}

export function resumeStreak(state: ProgressState): ProgressState {
  const today = getLocalDateString();
  const yesterday = getYesterdayDateString();
  const alreadyDoneToday = state.streak.todayDate === today && (state.streak.todayLessons ?? 0) > 0;

  return {
    ...state,
    updatedAt: new Date().toISOString(),
    streak: {
      ...state.streak,
      isFrozen: false,
      frozenDate: null,
      gracePendingDate: null,
      lastCompletedDate: alreadyDoneToday ? today : yesterday,
    },
  };
}

export function getLessonStaleness(progress?: LessonProgress): {
  status: StalenessStatus;
  daysAgo: number | null;
  label: string;
} {
  if (!progress || !progress.lastPracticedAt) {
    return { status: 'new', daysAgo: null, label: 'Not yet tried' };
  }
  if (progress.mastered) {
    return { status: 'mastered', daysAgo: null, label: 'Nailed it' };
  }

  const lastDate = getLocalDateString(new Date(progress.lastPracticedAt));
  const today = getLocalDateString();
  const daysAgo = Math.max(0, daysBetweenDates(lastDate, today));

  if (daysAgo < 4) {
    return {
      status: 'fresh',
      daysAgo,
      label: daysAgo === 0 ? 'Done today' : `${daysAgo}d ago`,
    };
  }
  if (daysAgo < 10) {
    return {
      status: 'due',
      daysAgo,
      label: `${daysAgo}d ago · Time to repeat`,
    };
  }
  return {
    status: 'stale',
    daysAgo,
    label: `${daysAgo}d ago · Getting rusty`,
  };
}

function getTranslationPairKey(q: Question): string | null {
  if (q.type !== 'no-to-en' && q.type !== 'en-to-no') return null;
  return q.audioText.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function selectLessonQuestions(lesson: Lesson, count = 10): Question[] {
  const shuffled = shuffleArray(lesson.questions);
  const picked: Question[] = [];
  const seenPairs = new Set<string>();

  for (const q of shuffled) {
    if (picked.length >= count) break;
    const pairKey = getTranslationPairKey(q);
    if (pairKey && seenPairs.has(pairKey)) continue;
    if (pairKey) seenPairs.add(pairKey);
    picked.push(q);
  }

  return picked;
}

/**
 * Selects 10 questions uniformly at random across ALL standard questions
 * in a topic (all 8 lessons / 240 questions), without including both
 * translation directions of the same sentence in the same session.
 * (Excludes story-qa and pronunciation, which have dedicated lesson formats.)
 */
export function selectTopicReviewQuestions(
  topic: Topic,
  _state?: ProgressState,
  count = 10
): Question[] {
  const allQuestions = topic.lessons
    .flatMap((l) => l.questions)
    .filter((q) => q.type !== 'story-qa' && q.type !== 'pronunciation');

  const shuffled = shuffleArray(allQuestions);

  const picked: Question[] = [];
  const seenPairs = new Set<string>();
  for (const q of shuffled) {
    if (picked.length >= count) break;
    const pairKey = getTranslationPairKey(q);
    if (pairKey && seenPairs.has(pairKey)) continue;
    if (pairKey) seenPairs.add(pairKey);
    picked.push(q);
  }

  return picked;
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedProgress(jsonText: string): ProgressState | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<ProgressState>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.version !== 'number') {
      return null;
    }
    return {
      version: 1,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
      totalScore: typeof parsed.totalScore === 'number' ? parsed.totalScore : 0,
      streak: parsed.streak ?? { count: 0, lastCompletedDate: null },
      lessons: parsed.lessons ?? {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      questionMissCounts: parsed.questionMissCounts ?? {},
      preferKeyboard: Boolean(parsed.preferKeyboard),
      proficiency: normalizeProficiency(parsed.proficiency),
    };
  } catch {
    return null;
  }
}
