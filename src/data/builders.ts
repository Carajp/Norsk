import { Lesson, Question } from '../types';
import { shuffleArray } from '../utils/answerCheck';

function tokenizeSentence(sentence: string): string[] {
  return sentence
    .replace(/[.,!?;:"'«»()]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

export function noToEn(
  id: string,
  topicId: string,
  lessonId: string,
  norsk: string,
  english: string,
  extraAccepted: string[] = [],
  distractors: string[] = ['always', 'never', 'really', 'before'],
  tag?: string
): Question {
  const tokens = tokenizeSentence(english);
  const bank = shuffleArray([...tokens, ...distractors.slice(0, 4)]);
  return {
    id,
    topicId,
    lessonId,
    type: 'no-to-en',
    prompt: norsk,
    audioText: norsk,
    acceptedAnswers: [english, ...extraAccepted],
    wordBank: bank,
    tag,
  };
}

export function enToNo(
  id: string,
  topicId: string,
  lessonId: string,
  english: string,
  norsk: string,
  extraAccepted: string[] = [],
  distractors: string[] = ['alltid', 'aldri', 'egentlig', 'før'],
  tag?: string
): Question {
  const tokens = tokenizeSentence(norsk);
  const bank = shuffleArray([...tokens, ...distractors.slice(0, 4)]);
  return {
    id,
    topicId,
    lessonId,
    type: 'en-to-no',
    prompt: english,
    audioText: norsk,
    acceptedAnswers: [norsk, ...extraAccepted],
    wordBank: bank,
    tag,
  };
}

export function vocab(
  id: string,
  topicId: string,
  lessonId: string,
  prompt: string,
  audioText: string,
  correct: string,
  wrongChoices: [string, string, string],
  tag?: string
): Question {
  return {
    id,
    topicId,
    lessonId,
    type: 'vocab-match',
    prompt,
    audioText,
    acceptedAnswers: [correct],
    choices: shuffleArray([correct, ...wrongChoices]),
    tag,
  };
}

export function storyQa(
  id: string,
  topicId: string,
  lessonId: string,
  norskQuestion: string,
  exampleEnglishAnswer: string,
  acceptableKeywordGroups: string[][][],
  tag = 'story'
): Question {
  return {
    id,
    topicId,
    lessonId,
    type: 'story-qa',
    prompt: norskQuestion,
    audioText: norskQuestion,
    acceptedAnswers: [exampleEnglishAnswer],
    acceptableKeywordGroups,
    tag,
  };
}

export function pronunciation(
  id: string,
  topicId: string,
  lessonId: string,
  norskSentence: string,
  englishGloss: string,
  tag = 'speak'
): Question {
  return {
    id,
    topicId,
    lessonId,
    type: 'pronunciation',
    prompt: norskSentence,
    audioText: norskSentence,
    acceptedAnswers: [norskSentence, englishGloss],
    tag,
  };
}

export function conversationLesson(topicId: string, number = 11): Lesson {
  return {
    id: `${topicId}-l${number}`,
    topicId,
    number,
    kind: 'conversation',
    title: 'Conversation with Tutor',
    subtitle: 'Open-ended spoken Norwegian chat with Professor Lunde — talk about anything you like',
    questions: [],
  };
}
