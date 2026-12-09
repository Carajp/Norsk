import {
  Lesson,
  LessonProgress,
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

export function createInitialProgress(): ProgressState {
  return {
    version: 1,
    updatedAt: new Date(0).toISOString(),
    streak: {
      count: 0,
      lastCompletedDate: null,
    },
    lessons: {},
    mistakeIds: [],
    questionMissCounts: {},
    preferKeyboard: false,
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
      streak: parsed.streak ?? { count: 0, lastCompletedDate: null },
      lessons: parsed.lessons ?? {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      questionMissCounts: parsed.questionMissCounts ?? {},
      preferKeyboard: Boolean(parsed.preferKeyboard),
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

/**
 * Returns the effective streak, accounting for:
 * - Today's freeze (if frozen today, streak is safe)
 * - 1-day grace (if 1 day was missed, 2 lessons today rescue the streak)
 */
export function getEffectiveStreak(state: ProgressState): {
  count: number;
  completedToday: boolean;
  frozenToday: boolean;
  graceNeeded: number; // 0 = normal, 2 = missed yesterday so 2 lessons needed today
  graceDoneToday: number;
} {
  const {
    count,
    lastCompletedDate,
    frozenDate,
    todayDate,
    todayLessons = 0,
  } = state.streak;

  const today = getLocalDateString();
  const frozenToday = frozenDate === today;
  const doneTodayCount = todayDate === today ? todayLessons : 0;

  if (count === 0 || (!lastCompletedDate && !frozenDate)) {
    return {
      count: 0,
      completedToday: false,
      frozenToday,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  // Most recent active day (either a completed lesson or a freeze)
  const lastActive =
    lastCompletedDate && frozenDate
      ? lastCompletedDate > frozenDate
        ? lastCompletedDate
        : frozenDate
      : lastCompletedDate || frozenDate;

  if (!lastActive) {
    return {
      count: 0,
      completedToday: false,
      frozenToday,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  const diff = daysBetweenDates(lastActive, today);

  if (lastCompletedDate === today) {
    return {
      count,
      completedToday: true,
      frozenToday,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (frozenToday) {
    return {
      count,
      completedToday: false,
      frozenToday: true,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (diff <= 1) {
    return {
      count,
      completedToday: false,
      frozenToday: false,
      graceNeeded: 0,
      graceDoneToday: doneTodayCount,
    };
  }

  if (diff === 2) {
    // Missed 1 day: 1-day grace! Doing 2 lessons today rescues the streak.
    return {
      count,
      completedToday: false,
      frozenToday: false,
      graceNeeded: 2,
      graceDoneToday: doneTodayCount,
    };
  }

  return {
    count: 0,
    completedToday: false,
    frozenToday: false,
    graceNeeded: 0,
    graceDoneToday: doneTodayCount,
  };
}

/**
 * Advances streak when a full lesson is completed today, regardless of score.
 * If 1 day was missed (diff === 2), requires 2 lessons today to rescue & advance.
 */
export function recordStreakCompletion(state: ProgressState): ProgressState {
  const today = getLocalDateString();
  const {
    count,
    lastCompletedDate,
    frozenDate,
    todayDate,
    todayLessons = 0,
  } = state.streak;

  const nextTodayLessons = todayDate === today ? todayLessons + 1 : 1;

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

  const lastActive =
    lastCompletedDate && frozenDate
      ? lastCompletedDate > frozenDate
        ? lastCompletedDate
        : frozenDate
      : lastCompletedDate || frozenDate;

  if (!lastActive || count === 0) {
    return {
      ...state,
      streak: {
        count: 1,
        lastCompletedDate: today,
        frozenDate: frozenDate ?? null,
        todayDate: today,
        todayLessons: nextTodayLessons,
        gracePendingDate: null,
      },
    };
  }

  const diff = daysBetweenDates(lastActive, today);

  if (diff <= 1) {
    return {
      ...state,
      streak: {
        count: count + 1,
        lastCompletedDate: today,
        frozenDate: frozenDate ?? null,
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
          frozenDate: frozenDate ?? null,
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
      frozenDate: frozenDate ?? null,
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
      frozenDate: today,
      gracePendingDate: null,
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

export function selectLessonQuestions(lesson: Lesson, count = 10): Question[] {
  return shuffleArray(lesson.questions).slice(0, count);
}

/**
 * Selects 10 questions across a topic, prioritizing questions the user
 * currently has in Mistakes or has missed most often historically.
 */
export function selectTopicReviewQuestions(
  topic: Topic,
  state: ProgressState,
  count = 10
): Question[] {
  const allQuestions = topic.lessons.flatMap((l) => l.questions);
  const mistakeSet = new Set(state.mistakeIds);

  const scored = allQuestions.map((q) => {
    const inMistakes = mistakeSet.has(q.id) ? 100 : 0;
    const missCount = state.questionMissCounts[q.id] ?? 0;
    const jitter = Math.random() * 5;
    return { q, priority: inMistakes + missCount * 10 + jitter };
  });

  scored.sort((a, b) => b.priority - a.priority);
  return shuffleArray(scored.slice(0, count).map((item) => item.q));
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
      streak: parsed.streak ?? { count: 0, lastCompletedDate: null },
      lessons: parsed.lessons ?? {},
      mistakeIds: Array.isArray(parsed.mistakeIds) ? parsed.mistakeIds : [],
      questionMissCounts: parsed.questionMissCounts ?? {},
      preferKeyboard: Boolean(parsed.preferKeyboard),
    };
  } catch {
    return null;
  }
}
