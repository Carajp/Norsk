import type { QuestionType } from '../types';

const CONTRACTIONS: Array<[RegExp, string]> = [
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bthat's\b/g, 'that is'],
  [/\bthere's\b/g, 'there is'],
  [/\bwhat's\b/g, 'what is'],
  [/\bwho's\b/g, 'who is'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bit'll\b/g, 'it will'],
  [/\bi'd\b/g, 'i would'],
  [/\byou'd\b/g, 'you would'],
  [/\bwe'd\b/g, 'we would'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcannot\b/g, 'can not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bwon't\b/g, 'will not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\blet's\b/g, 'let us'],
];

const ENGLISH_SYNONYMS: Array<[RegExp, string]> = [
  [/\ba bit of\b/g, 'a little'],
  [/\ba bit\b/g, 'a little'],
  [/\baround\b/g, 'round'],
  [/\bwhilst\b/g, 'while'],
  [/\bamongst\b/g, 'among'],
  [/\btowards\b/g, 'toward'],
  [/\blearnt\b/g, 'learned'],
  [/\bspelt\b/g, 'spelled'],
  [/\bmaybe\b/g, 'perhaps'],
  [/\bluckily\b/g, 'fortunately'],
  [/\bstraight away\b/g, 'right away'],
  [/\bimmediately\b/g, 'right away'],
  [/\btelly\b/g, 'tv'],
  [/\btelevision\b/g, 'tv'],
  [/\bmobile phone\b/g, 'mobile'],
  [/\bphone\b/g, 'mobile'],
  [/\bapartment\b/g, 'flat'],
  [/\bgarbage\b/g, 'rubbish'],
  [/\btrash\b/g, 'rubbish'],
  [/\bpharmacy\b/g, 'chemist'],
  [/\bvacation\b/g, 'holiday'],
  [/\bgasoline\b/g, 'petrol'],
  [/\belevator\b/g, 'lift'],
  [/\bvacuumed\b/g, 'hoovered'],
  [/\btruck\b/g, 'lorry'],
  [/\bdessert\b/g, 'pudding'],
  [/\bpardon\b/g, 'sorry'],
  [/\bexcuse me\b/g, 'sorry'],
  [/\bnow and again\b/g, 'now and then'],
  [/\boccasionally\b/g, 'now and then'],
  [/\bin the end\b/g, 'finally'],
  [/\bat last\b/g, 'finally'],
  [/\bspot\b/g, 'place'],
  [/\bpleasant\b/g, 'lovely'],
  [/\bnice\b/g, 'lovely'],
  [/\bbegin\b/g, 'start'],
  [/\bbegan\b/g, 'started'],
  [/\bjourney\b/g, 'trip'],
  [/\bdifficult\b/g, 'hard'],
  [/\bquick\b/g, 'fast'],
  [/\banswer\b/g, 'reply'],
  [/\banswered\b/g, 'replied'],
  [/\bpresent\b/g, 'gift'],
  [/\bchildren\b/g, 'kids'],
  [/\bstore\b/g, 'shop'],
  [/\blarge\b/g, 'big'],
];

const PHRASAL_VERBS =
  'take|switch|turn|put|pick|hand|give|tidy|clean|look|find|point|write|fill|throw|bring|try|wash|wrap|lock|hang|set|cut|sort';
const PARTICLES = 'out|off|on|up|in|back|away|down|over|around|round';

/**
 * Canonicalizes separable English phrasal verbs so both
 * "take out the rubbish" and "take the rubbish out" normalize identically.
 */
function canonicalizePhrasalVerbs(text: string): string {
  // Pattern: <verb> <1-3 non-particle words> <particle> -> <verb> <particle> <words>
  const regex = new RegExp(
    `\\b(${PHRASAL_VERBS})\\s+((?:(?!\\b(?:${PARTICLES}|when|if|before|after|because|and|but|or|that|to)\\b)\\S+\\s+){1,3})(${PARTICLES})\\b`,
    'g'
  );
  return text.replace(regex, '$1 $3 $2'.replace(/\s+/g, ' ')).replace(/\s+/g, ' ').trim();
}

const MOVABLE_ADVERBIALS = [
  'yesterday evening',
  'yesterday afternoon',
  'yesterday morning',
  'yesterday',
  'today',
  'tomorrow morning',
  'tomorrow afternoon',
  'tomorrow evening',
  'tomorrow',
  'this morning',
  'this afternoon',
  'this evening',
  'last night',
  'last year',
  'next week',
  'next year',
  'next summer',
  'in the end',
  'finally',
  'fortunately',
  'unfortunately',
  'actually',
  'usually',
  'normally',
  'personally',
  'perhaps',
  'hopefully',
  'right away',
];

function stripMovableAdverbials(text: string): { core: string; adverbials: string[] } {
  let core = text;
  const found: string[] = [];
  for (const adv of MOVABLE_ADVERBIALS) {
    const re = new RegExp(`\\b${adv}\\b`, 'g');
    if (re.test(core)) {
      found.push(adv);
      core = core.replace(re, ' ').replace(/\s+/g, ' ').trim();
    }
  }
  return { core, adverbials: found.sort() };
}

/**
 * Normalizes user answers so minor punctuation, casing, contractions,
 * or extra whitespace never unfairly penalizes an answer.
 */
export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?;:"«»()—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeEnglish(input: string): string {
  let s = normalizeAnswer(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  for (const [pattern, replacement] of CONTRACTIONS) {
    s = s.replace(pattern, replacement);
  }
  s = s.replace(/'/g, '');
  for (const [pattern, replacement] of ENGLISH_SYNONYMS) {
    s = s.replace(pattern, replacement);
  }
  s = canonicalizePhrasalVerbs(s);
  return s.replace(/\s+/g, ' ').trim();
}

export function isAnswerCorrect(
  userInput: string,
  acceptedAnswers: string[],
  questionType?: QuestionType
): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;

  if (acceptedAnswers.some((accepted) => normalizeAnswer(accepted) === normalized)) {
    return true;
  }

  // For Norwegian -> English, allow natural English word order & synonym flexibility
  if (questionType === 'no-to-en') {
    const userEn = normalizeEnglish(userInput);
    const userStripped = stripMovableAdverbials(userEn);

    return acceptedAnswers.some((accepted) => {
      const accEn = normalizeEnglish(accepted);
      if (accEn === userEn) return true;

      const accStripped = stripMovableAdverbials(accEn);
      return (
        accStripped.core === userStripped.core &&
        accStripped.adverbials.join('|') === userStripped.adverbials.join('|')
      );
    });
  }

  return false;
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
