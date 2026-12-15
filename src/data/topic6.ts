import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic6PronunciationLesson, topic6StoryLesson } from './topic6Extra';

const T = 'topic-6';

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
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['seldom', 'indeed', 'anyway', 'unless'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['sjelden', 'faktisk', 'uansett', 'med mindre'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic6: Topic = {
  id: T,
  number: 6,
  title: 'Natural Bokmål & Idioms',
  norskTitle: 'Smidig Norsk & Nyanser',
  description: 'Word order, modal particles (jo, vel, nok), prepositions, reflexives, and idioms.',
  accentColor: '#3D5A80',
  lessons: [
    buildLesson(1, 'Word Order & V2 Rule', 'Inversion after time/place, and placing ikke naturally', [
      { no: 'I går kveld leste jeg en spennende artikkel.', en: 'Yesterday evening I read an interesting article.', word: 'V2-regelen', meaning: 'verb always in 2nd position in main clauses', wrong: ['verb always at the end', 'subject always first', 'no inversion after time'], tag: 'grammar' },
      { no: 'Dessverre kunne jeg ikke komme i møtet.', en: 'Unfortunately, I could not come to the meeting.', word: 'dessverre', meaning: 'unfortunately', wrong: ['fortunately', 'obviously', 'suddenly'], tag: 'adverb' },
      { no: 'Hvis du ikke rekker bussen, kan jeg kjøre deg.', en: 'If you do not catch the bus, I can drive you.', word: 'hvis du ikke', meaning: 'if you do not (subclause: ikke before verb)', wrong: ['if you always', 'because you', 'until you'], tag: 'grammar' },
      { no: 'Derfor bestemte vi oss for å vente litt lenger.', en: 'Therefore we decided to wait a little longer.', word: 'derfor bestemte vi', meaning: 'therefore we decided (inversion)', wrong: ['we therefore', 'however we', 'although we'], tag: 'grammar' },
      { no: 'Hun sier at hun sjelden drikker kaffe etter lunsj.', en: 'She says that she seldom drinks coffee after lunch.', word: 'sjelden', meaning: 'seldom / rarely', wrong: ['often', 'usually', 'constantly'], tag: 'adverb' },
      { no: 'Neste uke skal vi endelig besøke venner i Trondheim.', en: 'Next week we are finally going to visit friends in Trondheim.', word: 'endelig', meaning: 'finally / at last', wrong: ['hardly', 'actually', 'barely'], tag: 'adverb' },
      { no: 'Vanligvis tar jeg toget, men i dag sykler jeg.', en: 'Usually I take the train, but today I am cycling.', word: 'vanligvis', meaning: 'usually', wrong: ['occasionally', 'never', 'suddenly'], tag: 'adverb' },
      { no: 'Jeg skjønner ikke hvorfor han ikke svarte på meldingen.', en: 'I do not understand why he did not reply to the message.', word: 'hvorfor han ikke', meaning: 'why he did not (subclause order)', wrong: ['why did he', 'when he', 'how he'], tag: 'grammar' },
      { no: 'Heldigvis hadde hun ikke glemt passet sitt.', en: 'Fortunately, she had not forgotten her passport.', word: 'hadde hun ikke', meaning: 'she had not (inverted)', wrong: ['she never', 'if she had', 'would she'], tag: 'grammar' },
      { no: 'Senere på kvelden begynte det å snø stille.', en: 'Later in the evening, it began to snow quietly.', word: 'senere på kvelden', meaning: 'later in the evening', wrong: ['earlier today', 'the next morning', 'all night'], tag: 'time' },
    ]),
    buildLesson(2, 'Modal Particles (jo, vel, nok, da)', 'Subtle little words that make Norwegian sound natural', [
      { no: 'Det visste du jo fra før!', en: 'You knew that already, after all!', word: 'jo (particle)', meaning: 'as we both know / after all', wrong: ['never', 'maybe', 'only'], tag: 'nuance' },
      { no: 'Du kommer vel på festen på lørdag?', en: 'You are coming to the party on Saturday, aren’t you?', word: 'vel (question)', meaning: 'aren’t you? / I suppose?', wrong: ['definitely not', 'immediately', 'rarely'], tag: 'nuance' },
      { no: 'Det ordner seg nok til slutt.', en: 'It will probably work out fine in the end.', word: 'nok (particle)', meaning: 'probably / I expect', wrong: ['not enough', 'never', 'impossible'], tag: 'nuance' },
      { no: 'Kom igjen da, det blir gøy!', en: 'Come on then, it will be fun!', word: 'da (encouraging)', meaning: 'then / come on', wrong: ['when', 'ago', 'neither'], tag: 'nuance' },
      { no: 'Hun har visst flyttet til Bergen.', en: 'Apparently she has moved to Bergen.', word: 'visst', meaning: 'apparently / supposedly', wrong: ['certainly', 'recently', 'secretly'], tag: 'nuance' },
      { no: 'Det er vel ikke så farlig, er det?', en: 'It is surely not that bad, is it?', word: 'vel ikke', meaning: 'surely not', wrong: ['always', 'very much', 'almost'], tag: 'nuance' },
      { no: 'Jeg burde jo egentlig ha sagt fra tidligere.', en: 'I really ought to have spoken up earlier, you know.', word: 'jo egentlig', meaning: 'really / after all', wrong: ['hardly ever', 'by mistake', 'not at all'], tag: 'nuance' },
      { no: 'Han blir nok glad når han ser gaven.', en: 'He will no doubt be pleased when he sees the present.', word: 'blir nok', meaning: 'will no doubt / probably be', wrong: ['will never be', 'was barely', 'used to be'], tag: 'nuance' },
      { no: 'Det var da veldig så kaldt det var i dag!', en: 'My goodness, it is awfully cold today!', word: 'da (emphasis)', meaning: 'adds warmth/emphasis to a remark', wrong: ['negates the sentence', 'makes it past tense', 'means tomorrow'], tag: 'nuance' },
      { no: 'Vi får vel bare prøve en gang til.', en: 'I suppose we will just have to try one more time.', word: 'får vel', meaning: 'suppose we had better', wrong: ['refuse to', 'forgot to', 'used to'], tag: 'nuance' },
    ]),
    buildLesson(3, 'Preposition Traps', 'I, på, til, om — getting time and places right', [
      { no: 'Jeg har bodd i denne byen i fem år.', en: 'I have lived in this town for five years.', word: 'i fem år', meaning: 'for five years (duration)', wrong: ['in five years’ time', 'five years ago', 'every five years'], tag: 'preposition' },
      { no: 'Vi reiser til Spania om to uker.', en: 'We are travelling to Spain in two weeks’ time.', word: 'om to uker', meaning: 'in two weeks’ time (future)', wrong: ['for two weeks', 'two weeks ago', 'every two weeks'], tag: 'preposition' },
      { no: 'Jeg leste hele boka på tre dager.', en: 'I read the whole book in three days.', word: 'på tre dager', meaning: 'in three days (time taken)', wrong: ['three days ago', 'in three days’ time', 'every three days'], tag: 'preposition' },
      { no: 'For et år siden begynte jeg å lære mer norsk.', en: 'A year ago I started learning more Norwegian.', word: 'for ... siden', meaning: 'ago', wrong: ['for (duration)', 'in (future)', 'until'], tag: 'preposition' },
      { no: 'Hun jobber på et sykehus i sentrum.', en: 'She works at a hospital in the town centre.', word: 'på et sykehus', meaning: 'at a hospital', wrong: ['under a hospital', 'towards a hospital', 'past a hospital'], tag: 'preposition' },
      { no: 'Vi ses igjen på mandag formiddag.', en: 'See you again on Monday morning.', word: 'på mandag', meaning: 'on Monday (upcoming)', wrong: ['every Monday', 'last Monday', 'by Monday'], tag: 'preposition' },
      { no: 'Om vinteren blir det mørkt veldig tidlig.', en: 'In the winter it gets dark very early.', word: 'om vinteren', meaning: 'in winter (in general)', wrong: ['last winter', 'next winter', 'since winter'], tag: 'preposition' },
      { no: 'Jeg gleder meg til å dra på hytta.', en: 'I am looking forward to going to the cabin.', word: 'på hytta', meaning: 'at/to the cabin', wrong: ['under the cabin', 'from the cabin', 'behind the cabin'], tag: 'preposition' },
      { no: 'Bussen går om ti minutter.', en: 'The bus leaves in ten minutes.', word: 'om ti minutter', meaning: 'in ten minutes’ time', wrong: ['for ten minutes', 'ten minutes ago', 'every ten minutes'], tag: 'preposition' },
      { no: 'Han er veldig flink til å forklare vanskelige ting.', en: 'He is very good at explaining difficult things.', word: 'flink til å', meaning: 'good at doing', wrong: ['tired of doing', 'afraid of doing', 'slow at doing'], tag: 'preposition' },
    ]),
    buildLesson(4, 'Reflexive Verbs', 'Glede seg, grue seg, kjede seg, and oppføre seg', [
      { no: 'Jeg gleder meg skikkelig til ferien vår.', en: 'I am really looking forward to our holiday.', word: 'å glede seg til', meaning: 'to look forward to', wrong: ['to dread', 'to get bored of', 'to complain about'], tag: 'reflexive' },
      { no: 'Han gruer seg litt til å holde tale.', en: 'He is dreading giving a speech a bit.', word: 'å grue seg til', meaning: 'to dread / be anxious about', wrong: ['to look forward to', 'to boast about', 'to prepare for'], tag: 'reflexive' },
      { no: 'Jeg kjeder meg aldri når jeg har en god bok.', en: 'I am never bored when I have a good book.', word: 'å kjede seg', meaning: 'to be bored', wrong: ['to be busy', 'to be excited', 'to be hungry'], tag: 'reflexive' },
      { no: 'Barna oppførte seg kjempefint under middagen.', en: 'The children behaved brilliantly during dinner.', word: 'å oppføre seg', meaning: 'to behave', wrong: ['to hide', 'to argue', 'to dress up'], tag: 'reflexive' },
      { no: 'Det tar litt tid å venne seg til den nye rutinen.', en: 'It takes a bit of time to get used to the new routine.', word: 'å venne seg til', meaning: 'to get used to', wrong: ['to get tired of', 'to forget about', 'to object to'], tag: 'reflexive' },
      { no: 'Du må skynde deg hvis du skal rekke toget.', en: 'You must hurry if you are going to catch the train.', word: 'å skynde seg', meaning: 'to hurry', wrong: ['to slow down', 'to turn round', 'to sit down'], tag: 'reflexive' },
      { no: 'Jeg skjønte at jeg hadde tatt feil og beklaget.', en: 'I realised I had been mistaken and apologised.', word: 'å ta feil', meaning: 'to be mistaken / wrong', wrong: ['to be certain', 'to be right', 'to be lucky'], tag: 'phrase' },
      { no: 'Vi må passe oss for den glatte isen.', en: 'We must watch out for the slippery ice.', word: 'å passe seg for', meaning: 'to watch out for', wrong: ['to look after', 'to step onto', 'to ignore'], tag: 'reflexive' },
      { no: 'Hun konsentrerte seg om oppgaven i en hel time.', en: 'She concentrated on the task for a whole hour.', word: 'å konsentrere seg', meaning: 'to concentrate', wrong: ['to relax', 'to wander off', 'to hesitate'], tag: 'reflexive' },
      { no: 'Har du klart å slappe av i dag?', en: 'Have you managed to relax today?', word: 'å slappe av', meaning: 'to relax', wrong: ['to wake up', 'to hurry up', 'to tidy up'], tag: 'verb' },
    ]),
    buildLesson(5, 'Everyday Idioms', 'På tide, i hvert fall, ta det på sparket, and more', [
      { no: 'Nå er det på tide å ta en liten pause.', en: 'Now it is about time to take a short break.', word: 'på tide', meaning: 'about time', wrong: ['too early', 'out of time', 'by chance'], tag: 'idiom' },
      { no: 'Jeg vet ikke alt, men i hvert fall det viktigste.', en: 'I do not know everything, but at least the most important part.', word: 'i hvert fall', meaning: 'at least / in any case', wrong: ['not at all', 'by no means', 'on purpose'], tag: 'idiom' },
      { no: 'Vi har ingen fast plan, så vi tar det på sparket.', en: 'We have no fixed plan, so we will play it by ear.', word: 'å ta det på sparket', meaning: 'to play it by ear / improvise', wrong: ['to plan ahead', 'to cancel', 'to rush it'], tag: 'idiom' },
      { no: 'Endelig gikk avtalen i boks!', en: 'At last the deal came together / succeeded!', word: 'å gå i boks', meaning: 'to succeed / come together', wrong: ['to fall apart', 'to be delayed', 'to get lost'], tag: 'idiom' },
      { no: 'Det er midt i blinken for oss.', en: 'That is spot on for us.', word: 'midt i blinken', meaning: 'spot on / just the thing', wrong: ['beside the point', 'too expensive', 'a bit late'], tag: 'idiom' },
      { no: 'Han snakket rett fra levra på møtet.', en: 'He spoke straight from the shoulder at the meeting.', word: 'rett fra levra', meaning: 'bluntly / straight from the shoulder', wrong: ['in whispers', 'very politely', 'in circles'], tag: 'idiom' },
      { no: 'Ikke gjør en fjær til fem høns.', en: 'Do not make a mountain out of a molehill.', word: 'en fjær til fem høns', meaning: 'exaggerating a tiny thing', wrong: ['counting chickens early', 'wasting time', 'keeping secrets'], tag: 'idiom' },
      { no: 'Jeg har en følelse av at noe er i gjære.', en: 'I have a feeling that something is brewing.', word: 'i gjære', meaning: 'brewing / in the air', wrong: ['finished', 'forgotten', 'forbidden'], tag: 'idiom' },
      { no: 'Hun tok det med knusende ro.', en: 'She took it with complete calm.', word: 'med knusende ro', meaning: 'with complete calm', wrong: ['in a panic', 'very angrily', 'with regret'], tag: 'idiom' },
      { no: 'Det koster skjorta å spise ute hver dag.', en: 'It costs an arm and a leg to eat out every day.', word: 'å koste skjorta', meaning: 'to cost a fortune / arm and a leg', wrong: ['to be a bargain', 'to be free', 'to taste lovely'], tag: 'idiom' },
    ]),
    buildLesson(6, 'Hypotheticals & Wishes', 'Hvis, dersom, skulle ønske, and polite requests', [
      { no: 'Jeg skulle ønske jeg hadde bedre tid til å lese.', en: 'I wish I had more time to read.', word: 'skulle ønske', meaning: 'wish (hypothetical)', wrong: ['used to', 'ought to', 'remembered to'], tag: 'grammar' },
      { no: 'Hvis jeg var deg, ville jeg tatt en pause nå.', en: 'If I were you, I would take a break now.', word: 'hvis jeg var deg', meaning: 'if I were you', wrong: ['even if I am', 'since I was', 'when I see you'], tag: 'grammar' },
      { no: 'Dersom været blir fint, spiser vi ute i hagen.', en: 'Provided the weather is fine, we will eat out in the garden.', word: 'dersom', meaning: 'if / provided that', wrong: ['although', 'unless', 'because'], tag: 'conjunction' },
      { no: 'Jeg kunne ha hjulpet deg hvis du hadde spurt.', en: 'I could have helped you if you had asked.', word: 'kunne ha', meaning: 'could have', wrong: ['must have', 'will have', 'used to'], tag: 'grammar' },
      { no: 'Hadde jeg bare visst det tidligere!', en: 'If only I had known that earlier!', word: 'hadde jeg bare', meaning: 'if only I had', wrong: ['I never', 'maybe I', 'whenever I'], tag: 'grammar' },
      { no: 'Kunne du tenke deg en kopp te til?', en: 'Would you fancy another cup of tea?', word: 'kunne tenke seg', meaning: 'would fancy / would like', wrong: ['would refuse', 'would forget', 'would regret'], tag: 'polite' },
      { no: 'Med mindre det regner, går vi hele veien hjem.', en: 'Unless it rains, we will walk all the way home.', word: 'med mindre', meaning: 'unless', wrong: ['even if', 'because', 'as long as'], tag: 'conjunction' },
      { no: 'Hva ville du gjort i en slik situasjon?', en: 'What would you do in such a situation?', word: 'ville gjort', meaning: 'would do / would have done', wrong: ['must do', 'used to do', 'shall do'], tag: 'grammar' },
      { no: 'Det ville vært kjempefint om du kunne sende det i morgen.', en: 'It would be lovely if you could send it tomorrow.', word: 'det ville vært', meaning: 'it would be', wrong: ['it has been', 'it will never be', 'it used to be'], tag: 'polite' },
      { no: 'Uten din hjelp hadde jeg aldri klart det.', en: 'Without your help, I would never have managed it.', word: 'hadde aldri klart', meaning: 'would never have managed', wrong: ['always managed', 'nearly forgot', 'will easily do'], tag: 'grammar' },
    ]),
    buildLesson(7, 'Passive Voice', 'S-passive (finnes, brukes) and bli-passive', [
      { no: 'Denne osten lages på en liten gård i Sogn.', en: 'This cheese is made on a small farm in Sogn.', word: 'lages', meaning: 'is made (present s-passive)', wrong: ['was sold', 'will eat', 'has bought'], tag: 'grammar' },
      { no: 'Boka ble oversatt til over tjue språk.', en: 'The book was translated into over twenty languages.', word: 'ble oversatt', meaning: 'was translated', wrong: ['translated itself', 'will translate', 'is printing'], tag: 'grammar' },
      { no: 'Det må gjøres før slutten av uka.', en: 'It must be done before the end of the week.', word: 'må gjøres', meaning: 'must be done', wrong: ['must do', 'was done', 'cannot be done'], tag: 'grammar' },
      { no: 'Ordet brukes ofte i dagligtale.', en: 'The word is often used in everyday speech.', word: 'brukes', meaning: 'is used', wrong: ['uses', 'used to', 'is forgotten'], tag: 'grammar' },
      { no: 'Det finnes mange fine turstier i dette området.', en: 'There exist many lovely walking trails in this area.', word: 'det finnes', meaning: 'there is / there exist', wrong: ['it lacks', 'it disappears', 'we lost'], tag: 'verb' },
      { no: 'Huset ble bygget på slutten av attenhundretallet.', en: 'The house was built at the end of the nineteenth century.', word: 'ble bygget', meaning: 'was built', wrong: ['is building', 'will tear down', 'was painted'], tag: 'grammar' },
      { no: 'Dørene åpnes klokken ni presis.', en: 'The doors open at nine o’clock sharp.', word: 'åpnes', meaning: 'are opened / open', wrong: ['are locked', 'were broken', 'stay shut'], tag: 'grammar' },
      { no: 'Frokost serveres mellom sju og ti.', en: 'Breakfast is served between seven and ten.', word: 'serveres', meaning: 'is served', wrong: ['is ordered', 'is paid', 'is cooked'], tag: 'grammar' },
      { no: 'Brevet ble sendt i går ettermiddag.', en: 'The letter was posted yesterday afternoon.', word: 'ble sendt', meaning: 'was sent / posted', wrong: ['arrived', 'was lost', 'will write'], tag: 'British' },
      { no: 'Alle spørsmål besvares så raskt som mulig.', en: 'All questions are answered as quickly as possible.', word: 'besvares', meaning: 'are answered', wrong: ['are asked', 'are ignored', 'are deleted'], tag: 'grammar' },
    ]),
    buildLesson(8, 'Linking Words & Flow', 'Dessuten, imidlertid, til tross for, and samtidig', [
      { no: 'Det var kaldt; dessuten begynte det å blåse.', en: 'It was cold; besides, it started to blow.', word: 'dessuten', meaning: 'besides / moreover', wrong: ['however', 'therefore', 'instead'], tag: 'linking' },
      { no: 'Til tross for regnet hadde vi en strålende tur.', en: 'In spite of the rain, we had a splendid walk.', word: 'til tross for', meaning: 'in spite of / despite', wrong: ['because of', 'instead of', 'thanks to'], tag: 'linking' },
      { no: 'Planen var god; imidlertid ble den litt for dyr.', en: 'The plan was good; however, it became a bit too expensive.', word: 'imidlertid', meaning: 'however / meanwhile', wrong: ['furthermore', 'similarly', 'consequently'], tag: 'linking' },
      { no: 'Samtidig som jeg laget middag, hørte jeg på radio.', en: 'At the same time as I made dinner, I listened to the radio.', word: 'samtidig', meaning: 'at the same time / simultaneously', wrong: ['afterwards', 'beforehand', 'rarely'], tag: 'adverb' },
      { no: 'Selv om det tok tid, var resultatet verdt det.', en: 'Even though it took time, the result was worth it.', word: 'selv om', meaning: 'even though / although', wrong: ['as soon as', 'provided that', 'since'], tag: 'conjunction' },
      { no: 'Først og fremst vil jeg takke for hjelpen.', en: 'First and foremost, I want to thank you for the help.', word: 'først og fremst', meaning: 'first and foremost', wrong: ['last of all', 'now and then', 'little by little'], tag: 'phrase' },
      { no: 'Med andre ord er vi helt enige om hovedsaken.', en: 'In other words, we completely agree on the main point.', word: 'med andre ord', meaning: 'in other words', wrong: ['on the contrary', 'by the way', 'as a rule'], tag: 'phrase' },
      { no: 'For det første er det enklere, og for det andre er det raskere.', en: 'Firstly it is simpler, and secondly it is faster.', word: 'for det første', meaning: 'firstly / in the first place', wrong: ['for the last time', 'at first glance', 'after all'], tag: 'phrase' },
      { no: 'Kort sagt var hele kvelden en stor suksess.', en: 'In short, the whole evening was a great success.', word: 'kort sagt', meaning: 'in short / briefly', wrong: ['in fact', 'in detail', 'in general'], tag: 'phrase' },
      { no: 'Alt i alt har det vært et veldig lærerikt år.', en: 'All in all, it has been a very instructive year.', word: 'alt i alt', meaning: 'all in all', wrong: ['not at all', 'step by step', 'once and for all'], tag: 'phrase' },
    ]),
    topic6StoryLesson,
    topic6PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
