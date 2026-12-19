import { Course, CourseLocation, Lesson, Level, Question, Stage, Topic } from '../types';
import { topic1 } from './topic1';
import { topic2 } from './topic2';
import { topic3 } from './topic3';
import { topic4 } from './topic4';
import { topic5 } from './topic5';
import { topic6 } from './topic6';
import { topic7 } from './topic7';
import { topic8 } from './topic8';

/**
 * Canonical, data-driven course hierarchy:
 * Language -> Level -> Stage -> Topic -> Lesson
 *
 * Adding a new topic, stage, or CEFR level is purely a data change here:
 * drop the new Topic into any Stage's `topics` array, add a new Stage to
 * any Level's `stages` array, or append a new Level to `COURSE.levels`.
 */
export const COURSE: Course = {
  id: 'nb',
  language: 'Norwegian Bokmål',
  norskLanguage: 'Norsk Bokmål',
  levels: [
    {
      id: 'b1',
      code: 'B1',
      title: 'Intermediate',
      label: 'Intermediate (B1)',
      subtitle: 'Everyday life, practical situations and natural phrasing',
      stages: [
        {
          id: 'b1-s1',
          number: 1,
          title: 'Stage 1',
          subtitle: 'Core everyday topics',
          topics: [topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8],
        },
      ],
    },
  ],
};

export interface ResolvedLocation {
  course: Course;
  level: Level;
  stage: Stage;
  topic: Topic;
}

export const ALL_TOPICS: Topic[] = COURSE.levels.flatMap((level) =>
  level.stages.flatMap((stage) => stage.topics)
);

export const ALL_QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_TOPICS.flatMap((t) => t.lessons.flatMap((l) => l.questions.map((q) => [q.id, q])))
);

export function getDefaultLocation(): CourseLocation {
  const level = COURSE.levels[0];
  const stage = level.stages[0];
  const topic = stage.topics[0];
  return {
    languageId: COURSE.id,
    levelId: level.id,
    stageId: stage.id,
    topicId: topic.id,
  };
}

export function findLevel(levelId: string): Level | undefined {
  return COURSE.levels.find((l) => l.id === levelId);
}

export function findStage(levelId: string, stageId: string): Stage | undefined {
  return findLevel(levelId)?.stages.find((s) => s.id === stageId);
}

export function findLocationForTopic(topicId: string): ResolvedLocation | undefined {
  for (const level of COURSE.levels) {
    for (const stage of level.stages) {
      const topic = stage.topics.find((t) => t.id === topicId);
      if (topic) {
        return { course: COURSE, level, stage, topic };
      }
    }
  }
  return undefined;
}

export function resolveLocation(partial?: Partial<CourseLocation> | null): ResolvedLocation {
  if (partial?.topicId) {
    // Prefer exact level + stage + topic match first
    const exactLevel = partial.levelId ? findLevel(partial.levelId) : undefined;
    const exactStage =
      exactLevel && partial.stageId
        ? exactLevel.stages.find((s) => s.id === partial.stageId)
        : undefined;
    const exactTopic = exactStage?.topics.find((t) => t.id === partial.topicId);
    if (exactLevel && exactStage && exactTopic) {
      return { course: COURSE, level: exactLevel, stage: exactStage, topic: exactTopic };
    }

    // Fallback: locate the topic anywhere in the course tree
    const byTopic = findLocationForTopic(partial.topicId);
    if (byTopic) return byTopic;
  }

  const level =
    (partial?.levelId ? findLevel(partial.levelId) : undefined) ?? COURSE.levels[0];
  const stage =
    (partial?.stageId ? level.stages.find((s) => s.id === partial.stageId) : undefined) ??
    level.stages[0];
  const topic = stage.topics[0];

  return { course: COURSE, level, stage, topic };
}

export function findTopic(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function findLesson(topicId: string, lessonId: string): Lesson | undefined {
  const topic = findTopic(topicId);
  return topic?.lessons.find((l) => l.id === lessonId);
}
