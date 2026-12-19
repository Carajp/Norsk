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
  [/\bhave got to\b/g, 'must'],
  [/\bhas got to\b/g, 'must'],
  [/\bhave to\b/g, 'must'],
  [/\bhas to\b/g, 'must'],
  [/\bgot to\b/g, 'must'],
  [/\bneed to\b/g, 'must'],
  [/\bneeds to\b/g, 'must'],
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
  [/\bcookies\b/g, 'biscuits'],
  [/\bcookie\b/g, 'biscuit'],
  [/\bliving room\b/g, 'sitting room'],
  [/\blounge\b/g, 'sitting room'],
  [/\bsidewalk\b/g, 'pavement'],
  [/\bline\b/g, 'queue'],
  [/\bpackage\b/g, 'parcel'],
  [/\bmailbox\b/g, 'postbox'],
  [/\bletterbox\b/g, 'postbox'],
  [/\bcellphone\b/g, 'mobile'],
  [/\bcell phone\b/g, 'mobile'],
  [/\be mail\b/g, 'email'],
  [/\be mails\b/g, 'emails'],
  [/\bwi fi\b/g, 'wifi'],
  [/\bturn off\b/g, 'switch off'],
  [/\bturned off\b/g, 'switched off'],
  [/\bturn on\b/g, 'switch on'],
  [/\bturned on\b/g, 'switched on'],
  [/\breboot\b/g, 'restart'],
  [/\brebooting\b/g, 'restarting'],
  [/\brebooted\b/g, 'restarted'],
  [/\bfaucet\b/g, 'tap'],
  [/\bprogramme\b/g, 'program'],
  [/\bprogrammes\b/g, 'programs'],
  [/\baeroplane\b/g, 'plane'],
  [/\bairplane\b/g, 'plane'],
  [/\bband aid\b/g, 'plaster'],
  [/\bband aids\b/g, 'plasters'],
  [/\bbangs\b/g, 'fringe'],
  [/\bcurb\b/g, 'kerb'],
  [/\bfiber\b/g, 'fibre'],
  [/\bsummarize\b/g, 'summarise'],
  [/\bsummarizes\b/g, 'summarises'],
  [/\bauthorization\b/g, 'authorisation'],
  [/\bunauthorized\b/g, 'unauthorised'],
  [/\bcanceled\b/g, 'cancelled'],
  [/\bwoolen\b/g, 'woollen'],
  [/\bper cent\b/g, 'percent'],
  [/\bphotographs\b/g, 'photos'],
  [/\bphotograph\b/g, 'photo'],
  [/\bpictures\b/g, 'photos'],
  [/\bpicture\b/g, 'photo'],
  [/\bvacuuming\b/g, 'hoovering'],
  [/\bvacuum\b/g, 'hoover'],
  [/\bsweater\b/g, 'jumper'],
  [/\bought to\b/g, 'should'],
  [/\bdrugstore\b/g, 'chemist'],
  [/\bsubway\b/g, 'underground'],
  [/\btube\b/g, 'underground'],
  [/\bmetro\b/g, 'underground'],
  [/\bshopping bag\b/g, 'carrier bag'],
  [/\bshopping bags\b/g, 'carrier bags'],
  [/\bgarbage truck\b/g, 'bin lorry'],
  [/\btrash truck\b/g, 'bin lorry'],
  [/\btext message\b/g, 'sms'],
  [/\bcountertop\b/g, 'worktop'],
  [/\bliter\b/g, 'litre'],
  [/\bcentimeters\b/g, 'centimetres'],
  [/\bcentimeter\b/g, 'centimetre'],
  [/\btap on\b/g, 'click on'],
  [/\bapplication\b/g, 'app'],
  [/\bapplications\b/g, 'apps'],
  [/\blog into\b/g, 'log in to'],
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

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  let curr = new Array<number>(n + 1);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

function similarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

function matchesEnglishConcept(userEn: string, userTokens: string[], term: string): boolean {
  const normTerm = normalizeEnglish(term);
  if (!normTerm) return false;

  if (normTerm.includes(' ')) {
    // Phrase match with word boundaries
    const escaped = normTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`).test(userEn)) return true;
    // Also allow small typo tolerance if user typed phrase tokens sequentially
    const termWords = normTerm.split(' ');
    if (termWords.every((tw) => matchesEnglishConcept(userEn, userTokens, tw))) {
      return true;
    }
    return false;
  }

  for (const tok of userTokens) {
    if (tok === normTerm) return true;
    // Simple plural / tense stem match for words >= 4 chars
    if (
      normTerm.length >= 4 &&
      (tok.startsWith(normTerm) || (tok.length >= 4 && normTerm.startsWith(tok)))
    ) {
      return true;
    }
    // Forgive 1-character typo on words >= 5 chars
    if (normTerm.length >= 5 && tok.length >= 4 && levenshtein(tok, normTerm) <= 1) {
      return true;
    }
  }
  return false;
}

/**
 * Loose English comprehension grading for Story Time questions.
 * Accepts natural phrasing, extra details, synonyms, and minor typos as long
 * as the core answer concept is present.
 */
export function isStoryAnswerCorrect(
  userInput: string,
  acceptedAnswers: string[],
  acceptableKeywordGroups?: string[][][]
): boolean {
  const userEn = normalizeEnglish(userInput);
  if (!userEn) return false;

  if (acceptedAnswers.some((acc) => normalizeEnglish(acc) === userEn)) {
    return true;
  }

  if (!acceptableKeywordGroups || acceptableKeywordGroups.length === 0) {
    return false;
  }

  const userTokens = userEn.split(' ').filter(Boolean);

  return acceptableKeywordGroups.some((pattern) =>
    pattern.every((conceptSynonyms) =>
      conceptSynonyms.some((term) => matchesEnglishConcept(userEn, userTokens, term))
    )
  );
}

const NORSK_SPOKEN_EQUIVALENTS: Array<[RegExp, string]> = [
  [/\bkl\b/g, 'klokken'],
  [/\bklokka\b/g, 'klokken'],
  [/\bstua\b/g, 'stuen'],
  [/(^|\s)søpla(?=\s|$)/g, '$1søppelet'],
  [/(^|\s)døra(?=\s|$)/g, '$1døren'],
  [/(^|\s)bøtta(?=\s|$)/g, '$1bøtten'],
  [/(^|\s)fjøla(?=\s|$)/g, '$1fjølen'],
  [/(^|\s)pæra(?=\s|$)/g, '$1pæren'],
  [/\bblokka\b/g, 'blokken'],
  [/\bkatta\b/g, 'katten'],
  [/\bjakka\b/g, 'jakken'],
  [/\bboka\b/g, 'boken'],
  [/\bsola\b/g, 'solen'],
  [/\blufta\b/g, 'luften'],
  [/\bsuppa\b/g, 'suppen'],
  [/\bkassa\b/g, 'kassen'],
  [/\bpostkassa\b/g, 'postkassen'],
  [/\bvekkerklokka\b/g, 'vekkerklokken'],
  [/\bhytta\b/g, 'hytten'],
  [/\bavisa\b/g, 'avisen'],
  [/\bveska\b/g, 'vesken'],
  [/\bskjorta\b/g, 'skjorten'],
  [/\bbuksa\b/g, 'buksen'],
  [/\blampa\b/g, 'lampen'],
  [/\bsenga\b/g, 'sengen'],
  [/\btrappa\b/g, 'trappen'],
  [/\bgata\b/g, 'gaten'],
  [/\bbrua\b/g, 'bruen'],
  [/\bjenta\b/g, 'jenten'],
  [/\bkona\b/g, 'konen'],
  [/\btida\b/g, 'tiden'],
  [/\buka\b/g, 'uken'],
  [/\bnatta\b/g, 'natten'],
  [/\bhelga\b/g, 'helgen'],
  [/\bdama\b/g, 'damen'],
  [/\bsida\b/g, 'siden'],
  [/\blomma\b/g, 'lommen'],
  [/\bhylla\b/g, 'hyllen'],
  [/\bkrana\b/g, 'kranen'],
  [/\bkjøkkenkrana\b/g, 'kjøkkenkranen'],
  [/\bhovedstoppekrana\b/g, 'hovedstoppekranen'],
  [/\bvifta\b/g, 'viften'],
  [/\bkjøkkenvifta\b/g, 'kjøkkenviften'],
  [/\bpanna\b/g, 'pannen'],
  [/\bstekepanna\b/g, 'stekepannen'],
  [/\bskjærefjøla\b/g, 'skjærefjølen'],
  [/\bpumpa\b/g, 'pumpen'],
  [/\bvarmepumpa\b/g, 'varmepumpen'],
  [/\blommeboka\b/g, 'lommeboken'],
  [/\bbokhylla\b/g, 'bokhyllen'],
  [/\bgardintrappa\b/g, 'gardintrappen'],
  [/\bverktøykassa\b/g, 'verktøykassen'],
  [/\bytterdøra\b/g, 'ytterdøren'],
  [/\bbalkongdøra\b/g, 'balkongdøren'],
  [/\binngangsdøra\b/g, 'inngangsdøren'],
  [/\bkulda\b/g, 'kulden'],
  [/\bhvitløkspressa\b/g, 'hvitløkspressen'],
  [/\bskuffa\b/g, 'skuffen'],
  [/(^|\s)én(?=\s|$)/g, '$1en'],
  [/\bepost\b/g, 'e post'],
  [/\bwi fi\b/g, 'wifi'],
  [/\bei\b/g, 'en'],
  [/\bmi\b/g, 'min'],
  [/\bdi\b/g, 'din'],
  [/\bsi\b/g, 'sin'],
  [/\bfram\b/g, 'frem'],
  [/\bsju\b/g, 'syv'],
  [/\btjue\b/g, 'tyve'],
  [/\bfor\s+å\b/g, 'for å'],
  [/\b1\b/g, 'en'],
  [/\b2\b/g, 'to'],
  [/\b3\b/g, 'tre'],
  [/\b4\b/g, 'fire'],
  [/\b5\b/g, 'fem'],
  [/\b10\b/g, 'ti'],
  [/\b20\b/g, 'tjue'],
  [/\b3\.\b/g, 'tredje'],
  [/\b9:30\b/g, 'halv ti'],
  [/\b09:30\b/g, 'halv ti'],
];

const NORWEGIAN_MOVABLE_ADVERBIALS = [
  'i går ettermiddag',
  'i går kveld',
  'i går morges',
  'i morgen kveld',
  'i morgen tidlig',
  'av og til',
  'ærlig talt',
  'til slutt',
  'forrige uke',
  'neste sommer',
  'neste uke',
  'neste år',
  'i ettermiddag',
  'i formiddag',
  'i morgen',
  'i morges',
  'i helgen',
  'i kveld',
  'i går',
  'i dag',
  'i natt',
  'i fjor',
  'i år',
  'hver morgen',
  'hver dag',
  'på lørdag',
  'på søndag',
  'på mandag',
  'sannsynligvis',
  'selvfølgelig',
  'naturligvis',
  'vanligvis',
  'heldigvis',
  'dessverre',
  'plutselig',
  'egentlig',
  'etterpå',
  'kanskje',
  'faktisk',
  'likevel',
  'uansett',
  'endelig',
  'senere',
  'sjelden',
  'alltid',
  'iblant',
  'trolig',
  'ofte',
  'snart',
  'nå',
];

function normalizeNorwegian(text: string): string {
  let s = normalizeAnswer(text);
  for (const [pattern, replacement] of NORSK_SPOKEN_EQUIVALENTS) {
    s = s.replace(pattern, replacement);
  }
  return s.replace(/\s+/g, ' ').trim();
}

function stripNorwegianMovableAdverbials(text: string): {
  core: string;
  adverbials: string[];
  hadLeadingAdv: boolean;
} {
  let core = text;
  const found: string[] = [];
  let hadLeadingAdv = false;

  for (const adv of NORWEGIAN_MOVABLE_ADVERBIALS) {
    const escaped = adv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const leadingRe = new RegExp(`^${escaped}\\b`);
    if (leadingRe.test(core)) {
      hadLeadingAdv = true;
    }
    const re = new RegExp(`\\b${escaped}\\b`, 'g');
    if (re.test(core)) {
      found.push(adv);
      core = core.replace(re, ' ').replace(/\s+/g, ' ').trim();
    }
  }

  return { core, adverbials: found.sort(), hadLeadingAdv };
}

function matchesWithV2Swap(verbFirstCore: string, subjectFirstCore: string): boolean {
  const vTokens = verbFirstCore.split(' ').filter(Boolean);
  const sTokens = subjectFirstCore.split(' ').filter(Boolean);
  if (vTokens.length !== sTokens.length || vTokens.length < 2) return false;

  const verb = vTokens[0];
  for (const subjLen of [1, 2]) {
    if (vTokens.length <= subjLen) continue;
    const candidate = [
      ...vTokens.slice(1, 1 + subjLen),
      verb,
      ...vTokens.slice(1 + subjLen),
    ];
    if (candidate.every((tok, idx) => tok === sTokens[idx])) {
      return true;
    }
  }
  return false;
}

function isNorwegianAnswerEquivalent(userInput: string, accepted: string): boolean {
  const userNo = normalizeNorwegian(userInput);
  const accNo = normalizeNorwegian(accepted);
  if (!userNo || !accNo) return false;
  if (userNo === accNo) return true;

  const userStripped = stripNorwegianMovableAdverbials(userNo);
  const accStripped = stripNorwegianMovableAdverbials(accNo);

  if (userStripped.adverbials.join('|') !== accStripped.adverbials.join('|')) {
    return false;
  }

  if (userStripped.hadLeadingAdv === accStripped.hadLeadingAdv) {
    return userStripped.core === accStripped.core;
  }

  return userStripped.hadLeadingAdv
    ? matchesWithV2Swap(userStripped.core, accStripped.core)
    : matchesWithV2Swap(accStripped.core, userStripped.core);
}

function normalizeSpokenNorwegian(text: string): string {
  let s = normalizeAnswer(text);
  for (const [pattern, replacement] of NORSK_SPOKEN_EQUIVALENTS) {
    s = s.replace(pattern, replacement);
  }
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Folds acoustically close Norwegian sounds that English-accented learners
 * commonly approximate (and that nb-NO speech recognition occasionally swaps)
 * while preserving overall word intelligibility.
 */
function phoneticFoldNorwegian(word: string): string {
  return word
    .toLowerCase()
    .replace(/aa/g, 'o')
    .replace(/[åøö]/g, 'o')
    .replace(/[æäéèê]/g, 'e')
    .replace(/y/g, 'i')
    .replace(/skj|sj|kj|tj|rs|sh/g, 's')
    .replace(/^hv/g, 'v')
    .replace(/^(gj|hj|dj)/g, 'j')
    .replace(/ck|kk/g, 'k')
    .replace(/([a-z])\1+/g, '$1')
    .replace(/nd$/g, 'n')
    .replace(/ld$/g, 'l');
}

export interface PronunciationEvaluation {
  passed: boolean;
  bestTranscript: string;
  wordResults: Array<{ word: string; understood: boolean }>;
  score: number;
}

/**
 * Evaluates spoken Norwegian transcripts for intelligibility rather than native accent accuracy.
 * Accepts English-accented vowels, imperfect pitch/intonation, and minor ASR quirks as long
 * as a Norwegian listener would clearly understand the sentence without guessing.
 */
export function evaluateNorwegianPronunciation(
  spokenAlternatives: string[],
  targetSentence: string
): PronunciationEvaluation {
  const displayTargetWords = targetSentence
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const normTarget = normalizeSpokenNorwegian(targetSentence);
  const targetTokens = normTarget.split(' ').filter(Boolean);
  const targetFolded = targetTokens.map(phoneticFoldNorwegian);
  const targetJoined = targetFolded.join('');

  const cleanedAlts = spokenAlternatives
    .map((s) => s.trim())
    .filter(Boolean);

  if (cleanedAlts.length === 0 || targetTokens.length === 0) {
    return {
      passed: false,
      bestTranscript: '',
      wordResults: displayTargetWords.map((w) => ({ word: w, understood: false })),
      score: 0,
    };
  }

  let bestResult: PronunciationEvaluation | null = null;

  for (const rawAlt of cleanedAlts) {
    const normSpoken = normalizeSpokenNorwegian(rawAlt);
    const spokenTokens = normSpoken.split(' ').filter(Boolean);
    const spokenFolded = spokenTokens.map(phoneticFoldNorwegian);

    // Build single words + adjacent pairs so compound splits (e.g. "oppvask maskinen") match cleanly
    const spokenCandidates = [...spokenFolded];
    for (let i = 0; i < spokenFolded.length - 1; i++) {
      spokenCandidates.push(spokenFolded[i] + spokenFolded[i + 1]);
    }

    let matchedWeight = 0;
    let totalWeight = 0;
    const perTokenUnderstood: boolean[] = [];

    for (let i = 0; i < targetTokens.length; i++) {
      const tNorm = targetTokens[i];
      const tFold = targetFolded[i];
      const weight = tNorm.length >= 4 ? 1.4 : 0.75;
      totalWeight += weight;

      let bestWordSim = 0;
      for (const sCand of spokenCandidates) {
        if (sCand === tFold) {
          bestWordSim = 1;
          break;
        }
        const sim = similarity(tFold, sCand);
        if (sim > bestWordSim) bestWordSim = sim;
      }

      // Also allow a target compound word to match if spoken contains both halves
      const threshold = tFold.length <= 2 ? 0.5 : tFold.length <= 4 ? 0.6 : 0.64;
      const understood = bestWordSim >= threshold;
      perTokenUnderstood.push(understood);
      if (understood) {
        matchedWeight += weight;
      } else if (bestWordSim >= 0.45) {
        matchedWeight += weight * 0.35;
      }
    }

    const weightedWordScore = totalWeight > 0 ? matchedWeight / totalWeight : 0;
    const spokenJoined = spokenFolded.join('');
    const overallCharSim = similarity(targetJoined, spokenJoined);
    const lengthRatio =
      targetJoined.length > 0 ? spokenJoined.length / targetJoined.length : 0;

    // Intelligible if enough content was clearly understood and not a tiny fragment
    const score = Math.max(weightedWordScore, overallCharSim);
    const passed =
      lengthRatio >= 0.55 &&
      (weightedWordScore >= 0.68 || overallCharSim >= 0.72);

    // Map token matches back to original displayed words
    const wordResults = displayTargetWords.map((word, idx) => ({
      word,
      understood: perTokenUnderstood[Math.min(idx, perTokenUnderstood.length - 1)] ?? false,
    }));

    const candidate: PronunciationEvaluation = {
      passed,
      bestTranscript: rawAlt,
      wordResults,
      score,
    };

    if (
      !bestResult ||
      (candidate.passed && !bestResult.passed) ||
      (candidate.passed === bestResult.passed && candidate.score > bestResult.score)
    ) {
      bestResult = candidate;
    }
  }

  return bestResult!;
}

export function isAnswerCorrect(
  userInput: string,
  acceptedAnswers: string[],
  questionType?: QuestionType,
  acceptableKeywordGroups?: string[][][]
): boolean {
  if (questionType === 'story-qa') {
    return isStoryAnswerCorrect(userInput, acceptedAnswers, acceptableKeywordGroups);
  }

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

  // For English -> Norwegian, allow Bokmål -a/-en variants and V2 / movable adverbials
  if (questionType === 'en-to-no') {
    return acceptedAnswers.some((accepted) => isNorwegianAnswerEquivalent(userInput, accepted));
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
