export type QuestionType = 'no-to-en' | 'en-to-no' | 'vocab-match';

export interface Question {
  id: string;
  topicId: string;
  lessonId: string;
  type: QuestionType;
  prompt: string;
  audioText: string;
  acceptedAnswers: string[];
  /** Word bank tokens (correct words + distractors) for sentence translation */
  wordBank?: string[];
  /** 4 options for vocab-match */
  choices?: string[];
  /** Optional short tag (e.g. "idiom", "verb", "everyday") */
  tag?: string;
}

export interface Lesson {
  id: string;
  topicId: string;
  number: number;
  title: string;
  subtitle: string;
  questions: Question[];
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  norskTitle: string;
  description: string;
  accentColor: string;
  lessons: Lesson[];
}

export interface LessonProgress {
  lastScore: number | null;
  lastTotal: number;
  lastPracticedAt: string | null;
  mastered: boolean;
  attempts: number;
}

export interface StreakState {
  count: number;
  lastCompletedDate: string | null; // YYYY-MM-DD local
  isFrozen?: boolean; // Indefinitely paused until user clicks Resume Streak
  frozenDate?: string | null; // Legacy/reference date when frozen
  todayDate?: string | null; // YYYY-MM-DD local
  todayLessons?: number;
  gracePendingDate?: string | null; // YYYY-MM-DD when 2-lesson rescue is in progress
}

export interface ProgressState {
  version: number;
  updatedAt: string;
  totalScore: number;
  streak: StreakState;
  lessons: Record<string, LessonProgress>;
  mistakeIds: string[];
  /** Counts how many times each question has been missed historically (for smart Topic Review) */
  questionMissCounts: Record<string, number>;
  preferKeyboard: boolean;
}

export type StalenessStatus = 'new' | 'fresh' | 'due' | 'stale' | 'mastered';

export type SessionMode =
  | { kind: 'lesson'; topicId: string; lessonId: string; title: string }
  | { kind: 'topic-review'; topicId: string; title: string }
  | { kind: 'mistakes'; title: string };

export interface AppSettings {
  version: number;
  updatedAt: string;
  geminiApiKey: string;
}

export interface TutorMessage {
  role: 'user' | 'model';
  text: string;
}
