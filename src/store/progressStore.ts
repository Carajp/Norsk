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
 * Returns the effective streak (resets to 0 visually if more than 1 day has passed
 * since last completion, without mutating storage until next lesson).
 */
export function getEffectiveStreak(state: ProgressState): {
  count: number;
  completedToday: boolean;
} {
  const { count, lastCompletedDate } = state.streak;
  if (!lastCompletedDate || count === 0) {
    return { count: 0, completedToday: false };
  }
  const today = getLocalDateString();
  const diff = daysBetweenDates(lastCompletedDate, today);
  if (diff <= 0) {
    return { count, completedToday: true };
  }
  if (diff === 1) {
    return { count, completedToday: false };
  }
  return { count: 0, completedToday: false };
}

/**
 * Advances streak when any full lesson is completed today, regardless of score.
 */
export function recordStreakCompletion(state: ProgressState): ProgressState {
  const today = getLocalDateString();
  const { count, lastCompletedDate } = state.streak;

  if (lastCompletedDate === today) {
    return state;
  }

  let nextCount = 1;
  if (lastCompletedDate) {
    const diff = daysBetweenDates(lastCompletedDate, today);
    if (diff === 1) {
      nextCount = count + 1;
    }
  }

  return {
    ...state,
    streak: {
      count: nextCount,
      lastCompletedDate: today,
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
