/**
 * Normalizes user answers so minor punctuation, casing, or extra whitespace
 * never unfairly penalizes a typed or word-bank answer.
 */
export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:"'«»()—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAnswerCorrect(userInput: string, acceptedAnswers: string[]): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;

  return acceptedAnswers.some((accepted) => normalizeAnswer(accepted) === normalized);
}

/**
 * Deterministic-friendly Fisher-Yates shuffle for arrays.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
