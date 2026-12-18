import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-6';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic6StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A charming B1 story packed with natural Bokmål idioms & particles, followed by 5 questions',
  questionCount: 5,
  story: {
    title: 'Fem høns på et lite torg',
    englishSubtitle: 'A Saturday market in Sogn, one runaway goat, and how a small rumour grew wings',
    paragraphs: [
      'For to uker siden dro søsteren min og jeg til et lite bondemarked i Sogn. Vi hadde ingen fast plan for lørdagen, så vi bestemte oss for å ta det på sparket. Vanligvis regner det litt på Vestlandet, men denne morgenen skinte sola fra en nesten skyfri himmel. Først og fremst ville vi kjøpe en spesiell brunost som lages på en liten gård oppe i dalen.',
      'Dørene til det gamle båthuset åpnes klokken ni presis, og ferske vafler serveres allerede fra halv ti. Huset ble bygget på slutten av attenhundretallet, og det luktet herlig av kaffe og nystekte boller. «Det var da veldig så mange folk det var her i dag!» sa søsteren min. «Du visste jo at denne osten er populær,» svarte jeg og lo.',
      'Plutselig merket vi at noe var i gjære ute på torget. En mann i gul regnjakke løp forbi bordet vårt og ropte at en liten, hvit geit hadde sluppet løs fra hengeren ved parkeringsplassen. I løpet av fem minutter hadde hele markedet laget en fjær til fem høns.',
      'Ved kaffeboden påsto noen at tre geiter hadde spist opp alle blomstene foran rådhuset. Borte ved eplekassene hadde en annen hørt at en hel flokk hadde tatt seg inn i bakeriet. «Den historien vokser visst for hvert minutt,» hvisket jeg. «Det ordner seg nok til slutt,» sa søsteren min, som alltid tar ting med knusende ro.',
      'Samtidig sto gårdseieren, ei eldre dame som het Bjørg, helt rolig ved ostedisken sin. Hun smilte litt oppgitt over all dramatikken. «Hvorfor stresser folk slik?» spurte hun og snakket rett fra levra. «Det er jo bare lille Tulla! Hvis hun ikke får oppmerksomhet, går hun rett dit det lukter best.»',
      'Bjørg tok to små biter eple i lomma og gikk rolig bak båthuset, mens en liten gruppe nysgjerrige tilskuere fulgte etter på trygg avstand. Og ganske riktig: der sto den eneste hvite geita i hele bygda, helt fredelig, og tygget fornøyd på et gammelt papirprogram som hadde blåst ned fra en benk. Ingen blomster var skadet, bakeriet var helt trygt, og Tulla så oppriktig overrasket ut over alt oppstyret.',
      'Kort sagt var hele dramaet over på tre minutter. Til tross for litt komisk kaos fikk vi kjøpt to hele oster og varme vafler til kaffen, og Bjørg ga til og med søsteren min oppskriften sin på eplesyltetøy. Alt i alt var turen midt i blinken — og jeg skulle ønske hver lørdag startet like hyggelig.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvor og når dro fortelleren og søsteren på bondemarked?',
      'To Sogn, two weeks ago (on a Saturday).',
      [[['sogn']], [['two weeks', '2 weeks', 'fortnight', 'saturday']]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hva ville de først og fremst kjøpe på markedet?',
      'A special brown cheese made on a small farm up in the valley.',
      [[['cheese', 'brown cheese', 'brunost']]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Når åpner dørene til det gamle båthuset?',
      'At nine o’clock sharp.',
      [[['nine', '9']]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Når ble det gamle båthuset bygget?',
      'At the end of the nineteenth century (1800s).',
      [[['nineteenth', '19th', '1800', '1800s']]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hva slags dyr hadde sluppet løs på torget?',
      'A small white goat.',
      [[['goat']]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hva hadde mannen som løp forbi på seg?',
      'A yellow raincoat.',
      [[['yellow']], [['raincoat', 'coat', 'jacket']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hva påsto folk ved kaffeboden at hadde skjedd?',
      'That three goats had eaten all the flowers in front of the town hall.',
      [[['flower', 'flowers']], [['three', '3', 'eaten', 'ate', 'town hall']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hva hadde noen ved eplekassene hørt?',
      'That a whole herd/flock had got into the bakery.',
      [[['bakery']], [['herd', 'flock', 'group', 'goats', 'got into', 'entered']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hva het gårdseieren?',
      'Bjørg.',
      [[['bjørg', 'bjorg']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hva het den lille hvite geita?',
      'Tulla.',
      [[['tulla']]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva tok Bjørg med seg i lomma for å hente geita?',
      'Two small pieces of apple.',
      [[['apple', 'apples']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hvor fant de geita?',
      'Peacefully standing behind the boathouse.',
      [[['boathouse', 'behind']]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hva sto geita faktisk og tygget på?',
      'An old paper programme that had blown off a bench.',
      [[['programme', 'program', 'paper']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hvor lang tid tok det før hele dramaet var over?',
      'Three minutes.',
      [[['three', '3']]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvor mange oster kjøpte fortelleren og søsteren til slutt?',
      'Two whole cheeses.',
      [[['two', '2']]]
    ),
  ],
};

export const topic6PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 6 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'I går kveld leste jeg en spennende artikkel.', 'Yesterday evening I read an interesting article.', 'v2'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Dessverre kunne jeg ikke komme på møtet.', 'Unfortunately, I could not come to the meeting.', 'v2'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Hvis du ikke rekker bussen, kan jeg kjøre deg.', 'If you do not catch the bus, I can drive you.', 'v2'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Vanligvis tar jeg toget, men i dag sykler jeg.', 'Usually I take the train, but today I am cycling.', 'v2'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Det visste du jo fra før!', 'You knew that already, after all!', 'particles'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Du kommer vel på festen på lørdag?', 'You are coming to the party on Saturday, aren’t you?', 'particles'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Det ordner seg nok til slutt.', 'It will probably work out fine in the end.', 'particles'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Kom igjen da, det blir gøy!', 'Come on then, it will be fun!', 'particles'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Det var da veldig så kaldt det var i dag!', 'My goodness, it is awfully cold today!', 'particles'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Jeg har bodd i denne byen i fem år.', 'I have lived in this town for five years.', 'prepositions'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Vi reiser til Spania om to uker.', 'We are travelling to Spain in two weeks’ time.', 'prepositions'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Jeg leste hele boka på tre dager.', 'I read the whole book in three days.', 'prepositions'),
    pronunciation(`${L10}-pr-13`, T, L10, 'For et år siden begynte jeg å lære mer norsk.', 'A year ago I started learning more Norwegian.', 'prepositions'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Om vinteren blir det mørkt veldig tidlig.', 'In the winter it gets dark very early.', 'prepositions'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Jeg gleder meg skikkelig til ferien vår.', 'I am really looking forward to our holiday.', 'reflexive'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Jeg kjeder meg aldri når jeg har en god bok.', 'I am never bored when I have a good book.', 'reflexive'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Det tar litt tid å venne seg til den nye rutinen.', 'It takes a bit of time to get used to the new routine.', 'reflexive'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Vi må passe oss for den glatte isen.', 'We must watch out for the slippery ice.', 'reflexive'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Nå er det på tide å ta en liten pause.', 'Now it is about time to take a short break.', 'idioms'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Vi har ingen fast plan, så vi tar det på sparket.', 'We have no fixed plan, so we will play it by ear.', 'idioms'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Det er midt i blinken for oss.', 'That is spot on for us.', 'idioms'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Ikke gjør en fjær til fem høns.', 'Do not make a mountain out of a molehill.', 'idioms'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Hun tok det med knusende ro.', 'She took it with complete calm.', 'idioms'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Jeg skulle ønske jeg hadde bedre tid til å lese.', 'I wish I had more time to read.', 'wishes'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Hvis jeg var deg, ville jeg tatt en pause nå.', 'If I were you, I would take a break now.', 'wishes'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Kunne du tenke deg en kopp te til?', 'Would you fancy another cup of tea?', 'wishes'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Denne osten lages på en liten gård i Sogn.', 'This cheese is made on a small farm in Sogn.', 'passive'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Frokost serveres mellom sju og ti.', 'Breakfast is served between seven and ten.', 'passive'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Til tross for regnet hadde vi en strålende tur.', 'In spite of the rain, we had a splendid walk.', 'linking'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Alt i alt har det vært et veldig lærerikt år.', 'All in all, it has been a very instructive year.', 'linking'),
  ],
};
