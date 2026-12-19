export type QuestionType =
  | 'no-to-en'
  | 'en-to-no'
  | 'vocab-match'
  | 'match-pairs'
  | 'story-qa'
  | 'pronunciation';

export interface StoryPassage {
  title: string;
  englishSubtitle: string;
  paragraphs: string[];
}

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
  /** Word/phrase pairs for match-pairs */
  matchPairs?: Array<{ no: string; en: string }>;
  /**
   * Loose comprehension keyword groups for story-qa:
   * Outer array = alternative valid answer patterns (OR).
   * Middle array = required concept slots in that pattern (AND).
   * Inner array = synonymous words/phrases for that concept (OR).
   */
  acceptableKeywordGroups?: string[][][];
  /** Optional short tag (e.g. "idiom", "verb", "everyday") */
  tag?: string;
}

export type LessonKind = 'standard' | 'story' | 'pronunciation' | 'conversation';

export interface Lesson {
  id: string;
  topicId: string;
  number: number;
  title: string;
  subtitle: string;
  /** Optional lesson format indicator (defaults to 'standard') */
  kind?: LessonKind;
  /** Number of questions drawn per session (defaults to 10) */
  questionCount?: number;
  /** Optional reading passage presented before questions (Story Time) */
  story?: StoryPassage;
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

export interface Stage {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  topics: Topic[];
}

export interface Level {
  id: string;
  code: string;
  title: string;
  label: string;
  subtitle?: string;
  stages: Stage[];
}

export interface Course {
  id: string;
  language: string;
  norskLanguage: string;
  levels: Level[];
}

export interface CourseLocation {
  languageId: string;
  levelId: string;
  stageId: string;
  topicId: string;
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

export interface ProficiencyProfile {
  /** Current estimated CEFR band (starts at 'B1', evolves naturally with use) */
  cefrEstimate: string;
  /** Concise summary of demonstrated Norwegian level, fluency, and next growth edges */
  summary: string;
  /** Total conversation sessions completed */
  sessionsCount: number;
  /** Up to 6 compact observations carried forward across conversations */
  recentNotes: string[];
  updatedAt: string;
}

export interface ProgressState {
  version: number;
  updatedAt: string;
  totalScore: number;
  streak: StreakState;
  lessons: Record<string, LessonProgress>;
  mistakeIds: string[];
  /** Counts how many times each question has been missed historically */
  questionMissCounts: Record<string, number>;
  preferKeyboard: boolean;
  /** Persistent cross-topic learner proficiency profile used by Conversation Tutor */
  proficiency?: ProficiencyProfile;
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
