import { Question, Topic } from '../types';
import { topic1 } from './topic1';
import { topic2 } from './topic2';
import { topic3 } from './topic3';
import { topic4 } from './topic4';
import { topic5 } from './topic5';
import { topic6 } from './topic6';

export const TOPICS: Topic[] = [topic1, topic2, topic3, topic4, topic5, topic6];

export const ALL_QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  TOPICS.flatMap((t) => t.lessons.flatMap((l) => l.questions.map((q) => [q.id, q])))
);

export function findTopic(topicId: string): Topic | undefined {
  return TOPICS.find((t) => t.id === topicId);
}

export function findLesson(topicId: string, lessonId: string) {
  const topic = findTopic(topicId);
  return topic?.lessons.find((l) => l.id === lessonId);
}
