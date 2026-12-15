import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic4PronunciationLesson, topic4StoryLesson } from './topic4Extra';

const T = 'topic-4';

function buildLesson(
  num: number,
  title: string,
  subtitle: string,
  items: Array<{
    no: string;
    en: string;
    extraEn?: string[];
    extraNo?: string[];
    distEn?: string[];
    distNo?: string[];
    word: string;
    meaning: string;
    wrong: [string, string, string];
    tag?: string;
  }>
) {
  const L = `${T}-l${num}`;
  const questions = [
    ...items.map((it, i) =>
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['often', 'properly', 'nearly', 'simply'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['ofte', 'skikkelig', 'nesten', 'bare'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic4: Topic = {
  id: T,
  number: 4,
  title: 'Health & Wellbeing',
  norskTitle: 'Helse & Velvære',
  description: 'GP appointments, chemists, sleep, exercise, feelings, and recovery.',
  accentColor: '#6B705C',
  lessons: [
    buildLesson(1, 'At the GP', 'Booking appointments, symptoms, and describing pain', [
      { no: 'Jeg må bestille en time hos fastlegen min.', en: 'I must book an appointment with my GP.', word: 'fastlege', meaning: 'GP / family doctor', wrong: ['dentist', 'chemist', 'surgeon'], tag: 'British' },
      { no: 'Jeg har hatt vondt i halsen og litt feber siden i går.', en: 'I have had a sore throat and a slight fever since yesterday.', word: 'vondt i halsen', meaning: 'a sore throat', wrong: ['a headache', 'a tummy ache', 'an earache'], tag: 'health' },
      { no: 'Legen anbefalte at jeg tok en blodprøve for sikkerhets skyld.', en: 'The doctor recommended that I have a blood test just to be safe.', word: 'for sikkerhets skyld', meaning: 'just to be safe / in case', wrong: ['by accident', 'at once', 'as usual'], tag: 'idiom' },
      { no: 'Har du hatt disse symptomene lenge?', en: 'Have you had these symptoms for long?', word: 'symptom', meaning: 'symptom', wrong: ['prescription', 'diagnosis', 'treatment'], tag: 'noun' },
      { no: 'Jeg føler meg litt svimmel når jeg reiser meg fort.', en: 'I feel a bit dizzy when I stand up quickly.', word: 'svimmel', meaning: 'dizzy', wrong: ['nauseous', 'exhausted', 'itchy'], tag: 'adjective' },
      { no: 'Heldigvis var det ingenting alvorlig.', en: 'Fortunately, it was nothing serious.', word: 'alvorlig', meaning: 'serious', wrong: ['painful', 'contagious', 'sudden'], tag: 'adjective' },
      { no: 'Du bør ringe legekontoret så tidlig som mulig.', en: 'You ought to ring the surgery as early as possible.', word: 'legekontor', meaning: 'doctor’s surgery', wrong: ['hospital ward', 'waiting list', 'pharmacy'], tag: 'British' },
      { no: 'Jeg er ganske forkjølet og nyser hele tiden.', en: 'I have quite a cold and am sneezing all the time.', word: 'å nyse', meaning: 'to sneeze', wrong: ['to cough', 'to yawn', 'to shiver'], tag: 'verb' },
      { no: 'Ryggen min kjennes mye stivere om morgenen.', en: 'My back feels much stiffer in the morning.', word: 'stiv', meaning: 'stiff', wrong: ['swollen', 'bruised', 'numb'], tag: 'adjective' },
      { no: 'Ta kontakt igjen hvis det ikke blir bedre innen fredag.', en: 'Get in touch again if it does not improve by Friday.', word: 'innen', meaning: 'by (a deadline)', wrong: ['after', 'during', 'until recently'], tag: 'preposition' },
    ]),
    buildLesson(2, 'At the Chemist', 'Prescriptions, painkillers, and everyday remedies', [
      { no: 'Kan jeg hente ut resepten min her?', en: 'Can I pick up my prescription here?', word: 'resept', meaning: 'prescription (medical)', wrong: ['receipt', 'referral', 'leaflet'], tag: 'health' },
      { no: 'Har dere noe smertestillende mot hodepine?', en: 'Do you have any painkillers for a headache?', word: 'smertestillende', meaning: 'painkiller', wrong: ['cough syrup', 'plaster', 'antibiotic'], tag: 'noun' },
      { no: 'Ta én tablett to ganger om dagen sammen med mat.', en: 'Take one tablet twice a day with food.', word: 'om dagen', meaning: 'a day / per day', wrong: ['in the daytime', 'every other day', 'all day'], tag: 'time' },
      { no: 'Jeg trenger noen plaster og litt desinfiserende krem.', en: 'I need some plasters and a bit of antiseptic cream.', word: 'plaster', meaning: 'plaster / sticking plaster', wrong: ['bandage', 'ointment', 'gauze'], tag: 'British' },
      { no: 'Denne hostesaften hjelper veldig godt mot tørrhoste.', en: 'This cough mixture helps very well for a dry cough.', word: 'hostesaft', meaning: 'cough mixture / syrup', wrong: ['throat lozenge', 'nasal spray', 'eye drops'], tag: 'British' },
      { no: 'Les alltid pakningsvedlegget nøye før bruk.', en: 'Always read the patient leaflet carefully before use.', word: 'pakningsvedlegg', meaning: 'patient leaflet', wrong: ['expiry date', 'dosage', 'label'], tag: 'noun' },
      { no: 'Er dette legemiddelet reseptfritt?', en: 'Is this medicine available without a prescription?', word: 'reseptfri', meaning: 'over-the-counter / non-prescription', wrong: ['sugar-free', 'out of stock', 'generic'], tag: 'adjective' },
      { no: 'Du kan få litt bivirkninger som trøtthet.', en: 'You may get mild side effects such as drowsiness.', word: 'bivirkning', meaning: 'side effect', wrong: ['allergy', 'improvement', 'symptom'], tag: 'noun' },
      { no: 'Oppbevar medisinen utilgjengelig for barn.', en: 'Store the medicine out of reach of children.', word: 'utilgjengelig', meaning: 'inaccessible / out of reach', wrong: ['visible', 'refrigerated', 'wrapped'], tag: 'adjective' },
      { no: 'Halspastillene smaker faktisk ganske godt.', en: 'The throat pastilles actually taste quite good.', word: 'halspastill', meaning: 'throat pastille / lozenge', wrong: ['vitamin pill', 'chewing gum', 'sleeping tablet'], tag: 'noun' },
    ]),
    buildLesson(3, 'Sleep & Tiredness', 'Falling asleep, waking up, and feeling rested', [
      { no: 'Jeg hadde litt vanskelig for å sovne i går kveld.', en: 'I had a bit of trouble falling asleep last night.', word: 'å sovne', meaning: 'to fall asleep', wrong: ['to wake up', 'to oversleep', 'to dream'], tag: 'verb' },
      { no: 'Jeg våknet midt på natta og fikk ikke sove igjen.', en: 'I woke up in the middle of the night and could not get back to sleep.', word: 'midt på natta', meaning: 'in the middle of the night', wrong: ['at dawn', 'before bedtime', 'all night'], tag: 'phrase' },
      { no: 'Etter en god natts søvn føler jeg meg som et nytt menneske.', en: 'After a good night’s sleep, I feel like a new person.', word: 'søvn', meaning: 'sleep', wrong: ['rest', 'dream', 'nap'], tag: 'noun' },
      { no: 'Øynene mine blir så slitne sent på kvelden.', en: 'My eyes get so tired late in the evening.', word: 'sliten', meaning: 'tired / worn out', wrong: ['wide awake', 'restless', 'cheerful'], tag: 'adjective' },
      { no: 'Jeg prøver å unngå sterke skjermer rett før leggetid.', en: 'I try to avoid bright screens right before bedtime.', word: 'leggetid', meaning: 'bedtime', wrong: ['breakfast', 'afternoon', 'lie-in'], tag: 'noun' },
      { no: 'En kort lur på ettermiddagen kan gjøre underverker.', en: 'A short nap in the afternoon can work wonders.', word: 'lur', meaning: 'nap', wrong: ['yawn', 'nightmare', 'alarm'], tag: 'noun' },
      { no: 'Jeg trenger minst sju timers søvn for å fungere.', en: 'I need at least seven hours of sleep to function.', word: 'å fungere', meaning: 'to function', wrong: ['to relax', 'to concentrate', 'to recover'], tag: 'verb' },
      { no: 'På søndager liker jeg å sove litt lenger enn vanlig.', en: 'On Sundays I like to sleep a bit longer than usual.', word: 'enn vanlig', meaning: 'than usual', wrong: ['than ever', 'than before', 'than planned'], tag: 'phrase' },
      { no: 'Jeg gjesper allerede, enda klokka bare er ni.', en: 'I am already yawning, even though it is only nine o’clock.', word: 'å gjespe', meaning: 'to yawn', wrong: ['to snore', 'to blink', 'to stretch'], tag: 'verb' },
      { no: 'Nå er jeg helt uthvilt og klar for dagen.', en: 'Now I am completely rested and ready for the day.', word: 'uthvilt', meaning: 'rested / refreshed', wrong: ['groggy', 'exhausted', 'drowsy'], tag: 'adjective' },
    ]),
    buildLesson(4, 'Exercise & Fresh Air', 'Walking, keeping fit, and stretching', [
      { no: 'Jeg prøver å gå en rask tur hver eneste dag.', en: 'I try to go for a brisk walk every single day.', word: 'rask tur', meaning: 'brisk walk', wrong: ['long run', 'gentle swim', 'bike ride'], tag: 'exercise' },
      { no: 'Kondisjonen min har blitt merkbart bedre i år.', en: 'My fitness has become noticeably better this year.', word: 'kondisjon', meaning: 'fitness / stamina', wrong: ['strength', 'balance', 'posture'], tag: 'noun' },
      { no: 'Husk å tøye ut etter at du har trent.', en: 'Remember to stretch after you have exercised.', word: 'å tøye ut', meaning: 'to stretch out', wrong: ['to warm up', 'to cool down', 'to sprint'], tag: 'phrasal' },
      { no: 'Frisk luft hjelper alltid når man føler seg tung i hodet.', en: 'Fresh air always helps when one feels heavy-headed.', word: 'frisk luft', meaning: 'fresh air', wrong: ['cold water', 'quiet time', 'deep sleep'], tag: 'phrase' },
      { no: 'Vi liker å svømme i svømmehallen to ganger i uka.', en: 'We like to swim at the swimming pool twice a week.', word: 'svømmehall', meaning: 'indoor swimming pool', wrong: ['gym', 'sports hall', 'ice rink'], tag: 'noun' },
      { no: 'Jeg ble skikkelig støl i beina etter fjellturen.', en: 'My legs got really stiff and sore after the mountain walk.', word: 'støl', meaning: 'sore / stiff (muscles)', wrong: ['injured', 'sunburnt', 'blistered'], tag: 'adjective' },
      { no: 'Det viktigste er å finne en treningsform man trives med.', en: 'The most important thing is to find a form of exercise you enjoy.', word: 'å trives med', meaning: 'to enjoy / feel comfortable with', wrong: ['to struggle with', 'to give up on', 'to compete in'], tag: 'verb' },
      { no: 'Jeg tar alltid trappene i stedet for heisen.', en: 'I always take the stairs instead of the lift.', word: 'trapp', meaning: 'stairs / staircase', wrong: ['corridor', 'escalator', 'ramp'], tag: 'British' },
      { no: 'Puls og pust roet seg fort etter bakken.', en: 'Pulse and breathing calmed down quickly after the hill.', word: 'pust', meaning: 'breath / breathing', wrong: ['heartbeat', 'sweat', 'pace'], tag: 'noun' },
      { no: 'En sykkeltur langs sjøen er fantastisk på sommeren.', en: 'A bike ride along the sea is fantastic in the summer.', word: 'sykkeltur', meaning: 'bike ride / cycle', wrong: ['boat trip', 'hike', 'jog'], tag: 'noun' },
    ]),
    buildLesson(5, 'Feelings & Stress', 'Worry, relief, calm, and mental headspace', [
      { no: 'Jeg ble utrolig lettet da jeg hørte de gode nyhetene.', en: 'I was unbelievably relieved when I heard the good news.', word: 'lettet', meaning: 'relieved', wrong: ['disappointed', 'anxious', 'surprised'], tag: 'adjective' },
      { no: 'Det er helt normalt å være litt bekymret før en stor endring.', en: 'It is completely normal to be a bit worried before a big change.', word: 'bekymret', meaning: 'worried', wrong: ['relieved', 'excited', 'indifferent'], tag: 'adjective' },
      { no: 'Når jeg blir stresset, hjelper det å puste dypt.', en: 'When I get stressed, it helps to breathe deeply.', word: 'å puste dypt', meaning: 'to breathe deeply', wrong: ['to hurry up', 'to sit still', 'to speak softly'], tag: 'phrase' },
      { no: 'Hun har alltid et veldig rolig og behagelig vesen.', en: 'She always has a very calm and pleasant manner.', word: 'rolig', meaning: 'calm / quiet', wrong: ['impatient', 'nervous', 'loud'], tag: 'adjective' },
      { no: 'Jeg følte meg plutselig mye lettere til sinns.', en: 'I suddenly felt much lighter in spirits.', word: 'til sinns', meaning: 'in mind / in spirits', wrong: ['on edge', 'out of breath', 'in a hurry'], tag: 'idiom' },
      { no: 'Ikke vær så streng mot deg selv.', en: 'Do not be so hard on yourself.', word: 'streng mot', meaning: 'strict / hard on', wrong: ['kind to', 'proud of', 'jealous of'], tag: 'phrase' },
      { no: 'Jeg trenger litt tid for meg selv etter en lang dag.', en: 'I need a bit of time to myself after a long day.', word: 'tid for meg selv', meaning: 'time to myself', wrong: ['company', 'extra work', 'noise'], tag: 'phrase' },
      { no: 'Humøret mitt stiger alltid når sola skinner.', en: 'My mood always lifts when the sun is shining.', word: 'humør', meaning: 'mood', wrong: ['energy', 'appetite', 'memory'], tag: 'noun' },
      { no: 'Det er godt å ha noen å snakke med når ting er vanskelige.', en: 'It is good to have someone to talk to when things are difficult.', word: 'vanskelig', meaning: 'difficult', wrong: ['obvious', 'sorted', 'quiet'], tag: 'adjective' },
      { no: 'Ta én ting av gangen, så går det bra.', en: 'Take one thing at a time, and it will be fine.', word: 'én ting av gangen', meaning: 'one thing at a time', wrong: ['everything at once', 'without thinking', 'in reverse'], tag: 'idiom' },
    ]),
    buildLesson(6, 'Habits & Lifestyle', 'Good habits, cutting down, and daily balance', [
      { no: 'Det tar noen uker å bygge opp en ny vane.', en: 'It takes a few weeks to build up a new habit.', word: 'vane', meaning: 'habit', wrong: ['skill', 'hobby', 'rule'], tag: 'noun' },
      { no: 'Jeg prøver å kutte ned på kaffe etter klokken tre.', en: 'I am trying to cut down on coffee after three o’clock.', word: 'å kutte ned på', meaning: 'to cut down on', wrong: ['to stock up on', 'to give up', 'to switch to'], tag: 'phrasal' },
      { no: 'En god balanse mellom jobb og fritid er avgjørende.', en: 'A good balance between work and leisure is crucial.', word: 'avgjørende', meaning: 'crucial / decisive', wrong: ['optional', 'rare', 'minor'], tag: 'adjective' },
      { no: 'Jeg har begynt å drikke mye mer vann i løpet av dagen.', en: 'I have started drinking much more water during the day.', word: 'i løpet av', meaning: 'during / in the course of', wrong: ['outside of', 'instead of', 'prior to'], tag: 'phrase' },
      { no: 'Det er lett å falle tilbake til gamle vaner.', en: 'It is easy to fall back into old habits.', word: 'å falle tilbake', meaning: 'to fall back (into)', wrong: ['to move forward', 'to catch up', 'to stand out'], tag: 'phrasal' },
      { no: 'Vi lager nesten all maten fra bunnen av nå.', en: 'We make almost all our food from scratch now.', word: 'fra bunnen av', meaning: 'from scratch', wrong: ['in a hurry', 'from a tin', 'on occasion'], tag: 'idiom' },
      { no: 'Litt sjokolade av og til skader ingen.', en: 'A little chocolate now and then harms nobody.', word: 'av og til', meaning: 'now and then / occasionally', wrong: ['every single day', 'hardly ever', 'all the time'], tag: 'phrase' },
      { no: 'Hun sluttet å røyke for fem år siden.', en: 'She gave up smoking five years ago.', word: 'å slutte å', meaning: 'to stop / give up doing', wrong: ['to start', 'to continue', 'to consider'], tag: 'verb' },
      { no: 'Regelmessige måltider gir mer jevn energi.', en: 'Regular meals give steadier energy.', word: 'regelmessig', meaning: 'regular', wrong: ['occasional', 'heavy', 'late'], tag: 'adjective' },
      { no: 'Det handler om å finne noe som varer i lengden.', en: 'It is about finding something that lasts in the long run.', word: 'i lengden', meaning: 'in the long run', wrong: ['at first', 'for a moment', 'overnight'], tag: 'idiom' },
    ]),
    buildLesson(7, 'Dentist & Optician', 'Check-ups, glasses, and routine care', [
      { no: 'Jeg skal til tannlegen for en årlig sjekk på tirsdag.', en: 'I am going to the dentist for an annual check-up on Tuesday.', word: 'tannlege', meaning: 'dentist', wrong: ['optician', 'physiotherapist', 'chemist'], tag: 'health' },
      { no: 'Jeg trenger sterkere lesebriller til kvelden.', en: 'I need stronger reading glasses for the evening.', word: 'lesebriller', meaning: 'reading glasses', wrong: ['sunglasses', 'contact lenses', 'magnifying glass'], tag: 'noun' },
      { no: 'Optikeren sa at synet mitt ikke hadde forandret seg mye.', en: 'The optician said that my eyesight had not changed much.', word: 'syn', meaning: 'eyesight / vision', wrong: ['hearing', 'memory', 'balance'], tag: 'noun' },
      { no: 'Heldigvis hadde jeg ingen hull i tennene denne gangen.', en: 'Fortunately, I had no cavities in my teeth this time.', word: 'hull (i tanna)', meaning: 'cavity / filling needed', wrong: ['gum', 'brace', 'toothbrush'], tag: 'noun' },
      { no: 'Husk å bruke tanntråd før du legger deg.', en: 'Remember to use dental floss before you go to bed.', word: 'tanntråd', meaning: 'dental floss', wrong: ['mouthwash', 'toothpaste', 'cotton wool'], tag: 'noun' },
      { no: 'Jeg må pusse brillene, de er helt støvete.', en: 'I must clean my glasses; they are completely dusty.', word: 'støvete', meaning: 'dusty', wrong: ['scratched', 'steamed up', 'bent'], tag: 'adjective' },
      { no: 'Tannrensen tok bare tjue minutter.', en: 'The scale and polish only took twenty minutes.', word: 'tannrens', meaning: 'dental cleaning / scale and polish', wrong: ['extraction', 'X-ray', 'filling'], tag: 'noun' },
      { no: 'Det er lurt å bestille neste kontroll med det samme.', en: 'It is wise to book the next check-up straight away.', word: 'med det samme', meaning: 'straight away', wrong: ['next year', 'later', 'eventually'], tag: 'phrase' },
      { no: 'Skriften på skjermen bør være litt større.', en: 'The text on the screen ought to be a little larger.', word: 'skrift', meaning: 'text / print / font', wrong: ['brightness', 'volume', 'margin'], tag: 'noun' },
      { no: 'Jeg glemte brilleetuiet mitt på kjøkkenbordet.', en: 'I forgot my glasses case on the kitchen table.', word: 'brilleetui', meaning: 'glasses case', wrong: ['lens cloth', 'frame', 'strap'], tag: 'noun' },
    ]),
    buildLesson(8, 'Recovery & Taking It Easy', 'Getting better, resting up, and gentle days', [
      { no: 'God bedring! Håper du føler deg bedre snart.', en: 'Get well soon! Hope you feel better soon.', word: 'god bedring', meaning: 'get well soon', wrong: ['good luck', 'well done', 'sleep well'], tag: 'phrase' },
      { no: 'Legen ba meg ta det helt med ro i noen dager.', en: 'The doctor told me to take it completely easy for a few days.', word: 'å ta det med ro', meaning: 'to take it easy', wrong: ['to hurry back', 'to keep busy', 'to stay awake'], tag: 'idiom' },
      { no: 'Jeg er endelig på bedringens vei.', en: 'I am finally on the mend.', word: 'på bedringens vei', meaning: 'on the mend / recovering', wrong: ['getting worse', 'feeling faint', 'out of luck'], tag: 'idiom' },
      { no: 'Litt varm te med honning gjør alltid godt.', en: 'A little warm tea with honey always does good.', word: 'å gjøre godt', meaning: 'to do good', wrong: ['to taste sour', 'to cool down', 'to wear out'], tag: 'phrase' },
      { no: 'Jeg har hvilt på sofaen med et teppe hele ettermiddagen.', en: 'I have rested on the sofa with a blanket all afternoon.', word: 'teppe', meaning: 'blanket / rug', wrong: ['cushion', 'duvet', 'towel'], tag: 'noun' },
      { no: 'Feberen gikk heldigvis ned i løpet av natta.', en: 'Fortunately, the fever went down during the night.', word: 'å gå ned', meaning: 'to go down / drop', wrong: ['to spike', 'to linger', 'to return'], tag: 'phrasal' },
      { no: 'Ikke press deg selv for hardt den første uka.', en: 'Do not push yourself too hard the first week.', word: 'å presse seg', meaning: 'to push oneself', wrong: ['to treat oneself', 'to pace oneself', 'to excuse oneself'], tag: 'reflexive' },
      { no: 'Nå har jeg endelig fått tilbake matlysten.', en: 'Now I have finally got my appetite back.', word: 'matlyst', meaning: 'appetite', wrong: ['energy', 'voice', 'sense of smell'], tag: 'noun' },
      { no: 'En rolig dag hjemme var akkurat det jeg trengte.', en: 'A quiet day at home was just what I needed.', word: 'akkurat', meaning: 'just / exactly', wrong: ['hardly', 'nearly', 'almost'], tag: 'adverb' },
      { no: 'I morgen er jeg sikkert helt frisk igjen.', en: 'Tomorrow I will surely be completely well again.', word: 'frisk', meaning: 'well / healthy', wrong: ['feverish', 'sore', 'sleepy'], tag: 'adjective' },
    ]),
    topic4StoryLesson,
    topic4PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
