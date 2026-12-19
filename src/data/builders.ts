import { Lesson, Question } from '../types';
import { shuffleArray } from '../utils/answerCheck';

const NORWEGIAN_PROPER_NOUNS = new Set([
  'Bergen',
  'Drammen',
  'København',
  'Munchmuseet',
  'NRK',
  'Nord-Norge',
  'Norge',
  'Oslo',
  'Oslomarka',
  'Sogn',
  'Spania',
  'Trondheim',
  'Vestlandet',
  'Torshov',
  'TV',
  'B',
  'BankID',
  'Wi-Fi',
  'Instagram',
  'WhatsApp',
  'Bluetooth',
  'PDF',
  'IP',
  'DNS',
  'PIN',
  'KI',
  'SMS',
  '4K',
  'Post',
  'Butikk',
  'England',
  'AvtaleGiro',
  'KID',
  'eFaktura',
  'Røde',
  'Kors',
  'Knut',
  'Thomas',
  'Reidar',
  'IT',
]);

const ENGLISH_PROPER_NOUNS = new Set([
  'I',
  "I'm",
  "I'll",
  "I've",
  "I'd",
  'Bergen',
  'British',
  'Christmas',
  'Copenhagen',
  'December',
  'Drammen',
  'Easter',
  'England',
  'English',
  'Friday',
  'GP',
  'July',
  'Monday',
  'Munch',
  'Museum',
  'NRK',
  'Northern',
  'Norway',
  'Norwegian',
  'Norwegians',
  'October',
  'Oslo',
  'Oslomarka',
  'Saturday',
  'Saturdays',
  'Sogn',
  'Spain',
  'Sunday',
  'Sundays',
  'Thursday',
  'Trondheim',
  'Tuesday',
  'Wednesday',
  'Western',
  'Year',
  'B',
  'Wi-Fi',
  'BankID',
  'WhatsApp',
  'Instagram',
  'Bluetooth',
  'PDF',
  'IP',
  'DNS',
  'PIN',
  'AI',
  'SMS',
  '4K',
  'Phillips',
  'Vipps',
  'Red',
  'Cross',
  'TV',
  'Torshov',
  'AvtaleGiro',
  'IT',
]);

function formatBankToken(token: string, properNouns: Set<string>): string {
  if (
    properNouns.has(token) ||
    (/^[A-ZÆØÅ0-9]{2,}$/.test(token) && /[A-ZÆØÅ]/.test(token)) ||
    /[a-zæøå][A-ZÆØÅ]/.test(token)
  ) {
    return token;
  }
  if (token.includes('-')) {
    const parts = token.split('-');
    // Handle multi-part known prefixes like "Wi-Fi-signalet"
    if (parts.length >= 3) {
      const twoPartPrefix = `${parts[0]}-${parts[1]}`;
      if (properNouns.has(twoPartPrefix)) {
        return `${twoPartPrefix}-${parts.slice(2).map((p) => p.toLowerCase()).join('-')}`;
      }
    }
    const first = parts[0];
    if (
      properNouns.has(first) ||
      (/^[A-ZÆØÅ0-9]{2,}$/.test(first) && /[A-ZÆØÅ]/.test(first)) ||
      /[a-zæøå][A-ZÆØÅ]/.test(first)
    ) {
      return `${first}-${parts.slice(1).map((p) => p.toLowerCase()).join('-')}`;
    }
  }
  return token.toLowerCase();
}

function tokenizeSentence(sentence: string, properNouns: Set<string>): string[] {
  return sentence
    .replace(/[.,!?;:"'«»()]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => formatBankToken(tok, properNouns));
}

const NO_CONFUSION_PAIRS: Record<string, string[]> = {
  en: ['et', 'ei'],
  et: ['en', 'ei'],
  ei: ['en', 'et'],
  den: ['det', 'de'],
  det: ['den', 'de'],
  de: ['dem', 'det'],
  dem: ['de', 'dere'],
  denne: ['dette', 'disse'],
  dette: ['denne', 'disse'],
  disse: ['denne', 'dette'],
  min: ['mi', 'mitt', 'mine'],
  mitt: ['min', 'mine'],
  din: ['di', 'ditt', 'dine'],
  ditt: ['din', 'dine'],
  sin: ['si', 'sitt', 'sine'],
  sitt: ['sin', 'sine'],
  sine: ['sin', 'sitt'],
  noen: ['noe', 'ingen'],
  noe: ['noen', 'ingenting'],
  mange: ['mye', 'flere'],
  mye: ['mange', 'mer'],
  i: ['på', 'til', 'om'],
  på: ['i', 'til', 'av'],
  til: ['for', 'på', 'av'],
  for: ['til', 'om', 'av'],
  av: ['fra', 'for', 'til'],
  fra: ['av', 'til', 'hos'],
  med: ['uten', 'mot', 'hos'],
  uten: ['med', 'mot'],
  om: ['på', 'i', 'for'],
  over: ['under', 'gjennom'],
  under: ['over', 'mellom'],
  mellom: ['blant', 'ved'],
  ved: ['hos', 'langs'],
  hos: ['ved', 'til'],
  etter: ['før', 'siden'],
  før: ['etter', 'siden'],
  mot: ['for', 'med'],
  og: ['eller', 'men'],
  men: ['og', 'så'],
  eller: ['og', 'men'],
  som: ['at', 'når'],
  at: ['om', 'som'],
  når: ['da', 'hvis', 'mens'],
  da: ['når', 'fordi'],
  hvis: ['dersom', 'når', 'om'],
  fordi: ['siden', 'derfor'],
  derfor: ['fordi', 'likevel'],
  mens: ['når', 'siden'],
  ikke: ['aldri', 'heller', 'jo'],
  aldri: ['alltid', 'sjelden'],
  alltid: ['aldri', 'ofte'],
  ofte: ['sjelden', 'iblant'],
  sjelden: ['ofte', 'alltid'],
  jeg: ['meg', 'vi'],
  meg: ['jeg', 'deg', 'seg'],
  du: ['deg', 'dere'],
  deg: ['du', 'meg', 'seg'],
  han: ['ham', 'hun'],
  hun: ['henne', 'han'],
  vi: ['oss', 'de'],
  oss: ['vi', 'dem'],
  seg: ['meg', 'deg', 'oss'],
  er: ['var', 'blir'],
  var: ['er', 'ble', 'hadde'],
  blir: ['ble', 'er'],
  ble: ['blir', 'var'],
  har: ['hadde', 'er'],
  hadde: ['har', 'var'],
  skal: ['vil', 'må', 'skulle'],
  skulle: ['skal', 'ville', 'kunne'],
  vil: ['skal', 'ville', 'kan'],
  ville: ['vil', 'skulle', 'kunne'],
  kan: ['kunne', 'må', 'bør'],
  kunne: ['kan', 'skulle', 'måtte'],
  må: ['måtte', 'bør', 'kan'],
  måtte: ['må', 'skulle', 'kunne'],
  bør: ['burde', 'må', 'kan'],
  leste: ['leser', 'lese'],
  leser: ['leste', 'lese'],
  kjøpte: ['kjøper', 'kjøpe'],
  kjøper: ['kjøpte', 'kjøpe'],
  kom: ['kommer', 'komme'],
  kommer: ['kom', 'komme'],
  gikk: ['går', 'gå'],
  går: ['gikk', 'gå'],
  fikk: ['får', 'få'],
  får: ['fikk', 'få'],
  tok: ['tar', 'ta'],
  tar: ['tok', 'ta'],
  så: ['ser', 'se'],
  ser: ['så', 'se'],
  sa: ['sier', 'si'],
  sier: ['sa', 'si'],
  visste: ['vet', 'vite'],
  vet: ['visste', 'vite'],
  trengte: ['trenger', 'trenge'],
  trenger: ['trengte', 'trenge'],
  likte: ['liker', 'like'],
  liker: ['likte', 'like'],
  fant: ['finner', 'finne'],
  finner: ['fant', 'finne'],
  skrev: ['skriver', 'skrive'],
  skriver: ['skrev', 'skrive'],
  gjorde: ['gjør', 'gjøre'],
  gjør: ['gjorde', 'gjøre'],
  våknet: ['våkner', 'våkne'],
  stengte: ['stenger', 'stenge'],
  glemte: ['glemmer', 'glemme'],
  tenkte: ['tenker', 'tenke'],
  tenker: ['tenkte', 'tenke'],
  følte: ['føler', 'føle'],
  hørte: ['hører', 'høre'],
  spurte: ['spør', 'spørre'],
  svarte: ['svarer', 'svare'],
  ringte: ['ringer', 'ringe'],
  sendte: ['sender', 'sende'],
  betalte: ['betaler', 'betale'],
  valgte: ['velger', 'velge'],
  lærte: ['lærer', 'lære'],
  begynte: ['begynner', 'begynne'],
  sluttet: ['slutter', 'slutte'],
  prøvde: ['prøver', 'prøve'],
  trodde: ['tror', 'tro'],
  tror: ['trodde', 'tro'],
  bodde: ['bor', 'bo'],
  bor: ['bodde', 'bo'],
  slå: ['slo', 'slår'],
  slo: ['slå', 'slår'],
  legge: ['la', 'legger'],
  la: ['legge', 'legger'],
  sende: ['sendte', 'sender'],
  bruke: ['brukte', 'bruker'],
  brukte: ['bruker', 'bruke'],
  sette: ['satte', 'setter'],
  satte: ['setter', 'sette'],
  koble: ['koblet', 'kobler'],
  koblet: ['kobler', 'koble'],
  lagre: ['lagret', 'lagrer'],
  lagret: ['lagrer', 'lagre'],
  laste: ['lastet', 'laster'],
  lastet: ['laster', 'laste'],
  vaske: ['vasket', 'vasker'],
  vasket: ['vasker', 'vaske'],
  rydde: ['ryddet', 'rydder'],
  ryddet: ['rydder', 'rydde'],
  kaste: ['kastet', 'kaster'],
  kastet: ['kaster', 'kaste'],
  hente: ['hentet', 'henter'],
  hentet: ['henter', 'hente'],
  betale: ['betalte', 'betaler'],
  bestille: ['bestilte', 'bestiller'],
  bestilte: ['bestiller', 'bestille'],
  slette: ['slettet', 'sletter'],
  slettet: ['sletter', 'slette'],
  skru: ['skrudde', 'skrur'],
  skrudde: ['skrur', 'skru'],
};

const NO_FALLBACK_POOL = [
  'på',
  'i',
  'til',
  'for',
  'med',
  'om',
  'et',
  'en',
  'som',
  'at',
  'når',
  'hvis',
  'den',
  'det',
  'seg',
  'sin',
  'var',
  'blir',
  'kunne',
  'skulle',
  'ville',
  'måtte',
  'egentlig',
  'likevel',
  'heller',
  'allerede',
];

const EN_CONFUSION_PAIRS: Record<string, string[]> = {
  a: ['an', 'the'],
  an: ['a', 'the'],
  the: ['a', 'an'],
  in: ['on', 'at'],
  on: ['in', 'at'],
  at: ['in', 'on'],
  to: ['for', 'from'],
  for: ['to', 'since'],
  from: ['of', 'to'],
  with: ['without', 'by'],
  is: ['was', 'are'],
  are: ['were', 'is'],
  was: ['were', 'is', 'had'],
  were: ['was', 'are'],
  has: ['have', 'had'],
  have: ['has', 'had'],
  had: ['have', 'was'],
  must: ['should', 'could'],
  should: ['must', 'would'],
  could: ['can', 'would'],
  would: ['will', 'could'],
  this: ['that', 'these'],
  that: ['this', 'which'],
  she: ['her', 'he'],
  he: ['him', 'she'],
  they: ['them', 'their'],
  never: ['always', 'seldom'],
  always: ['never', 'often'],
  often: ['seldom', 'usually'],
  before: ['after', 'until'],
  after: ['before', 'since'],
  already: ['still', 'yet'],
};

const EN_FALLBACK_POOL = [
  'in',
  'on',
  'at',
  'for',
  'to',
  'with',
  'was',
  'were',
  'had',
  'would',
  'could',
  'should',
  'that',
  'which',
  'already',
  'still',
  'often',
  'seldom',
  'though',
  'yet',
];

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickContextualDistractors(
  tokens: string[],
  pairs: Record<string, string[]>,
  fallbackPool: string[],
  seedKey: string,
  count = 4
): string[] {
  const tokenSet = new Set(tokens.map((t) => t.toLowerCase()));
  const candidates: string[] = [];
  const seen = new Set<string>();

  for (const tok of tokens) {
    const related = pairs[tok.toLowerCase()];
    if (!related) continue;
    for (const cand of related) {
      const lower = cand.toLowerCase();
      if (!tokenSet.has(lower) && !seen.has(lower)) {
        seen.add(lower);
        candidates.push(cand);
      }
    }
  }

  // Deterministically rotate through candidates & fallbackPool per question ID
  const offset = hashSeed(seedKey);
  const picked: string[] = [];

  if (candidates.length > 0) {
    const step = candidates.length;
    for (let i = 0; i < step && picked.length < count; i++) {
      picked.push(candidates[(offset + i) % step]);
    }
  }

  const poolLen = fallbackPool.length;
  for (let i = 0; i < poolLen && picked.length < count; i++) {
    const cand = fallbackPool[(offset + i) % poolLen];
    const lower = cand.toLowerCase();
    if (!tokenSet.has(lower) && !seen.has(lower)) {
      seen.add(lower);
      picked.push(cand);
    }
  }

  return picked.slice(0, count);
}

export function noToEn(
  id: string,
  topicId: string,
  lessonId: string,
  norsk: string,
  english: string,
  extraAccepted: string[] = [],
  distractors?: string[],
  tag?: string
): Question {
  const tokens = tokenizeSentence(english, ENGLISH_PROPER_NOUNS);
  const chosenDistractors =
    distractors && distractors.length > 0
      ? distractors.slice(0, 4).map((d) => formatBankToken(d, ENGLISH_PROPER_NOUNS))
      : pickContextualDistractors(tokens, EN_CONFUSION_PAIRS, EN_FALLBACK_POOL, id, 4);
  const bank = shuffleArray([...tokens, ...chosenDistractors]);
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
  distractors?: string[],
  tag?: string
): Question {
  const tokens = tokenizeSentence(norsk, NORWEGIAN_PROPER_NOUNS);
  const chosenDistractors =
    distractors && distractors.length > 0
      ? distractors.slice(0, 4).map((d) => formatBankToken(d, NORWEGIAN_PROPER_NOUNS))
      : pickContextualDistractors(tokens, NO_CONFUSION_PAIRS, NO_FALLBACK_POOL, id, 4);
  const bank = shuffleArray([...tokens, ...chosenDistractors]);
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

export function matchPairs(
  id: string,
  topicId: string,
  lessonId: string,
  pairs: Array<[string, string]>,
  tag = 'match'
): Question {
  return {
    id,
    topicId,
    lessonId,
    type: 'match-pairs',
    prompt: 'Match each Norwegian word or phrase with its English meaning.',
    audioText: '',
    acceptedAnswers: [pairs.map(([no, en]) => `${no} = ${en}`).join(' · ')],
    matchPairs: pairs.map(([no, en]) => ({ no, en })),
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
