import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-1';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic1StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A short B1 story from Topic 1, followed by 5 playful comprehension questions',
  questionCount: 5,
  story: {
    title: 'Katta ved kaféen',
    englishSubtitle: 'A Saturday morning anecdote from third-floor flat life',
    paragraphs: [
      'Lørdag morgen forsov jeg meg skikkelig. Vekkerklokka hadde ikke ringt, og ute var himmelen helt overskyet. Jeg pleier alltid å drikke en kopp te uten sukker før jeg sjekker mobilen, så jeg tok det helt med ro i stua. Men da jeg endelig så på skjermen, lå det en melding fra kusina mi, Maren. Hun hadde ombestemt seg om helgen: toget hennes var dessverre avlyst, så hun hadde fått plass på en tidligere buss og dukket opp hos meg om førti minutter.',
      'Jøss, tenkte jeg, og så meg rundt i leiligheten. Stua trengte virkelig å ryddes opp i, oppvaskmaskinen var full, og kranen på kjøkkenet dryppet hele tiden. I tillegg hadde jeg lovet å passe katta til naboen min, Olav, mens han var bortreist i helgen. Katta het Rolf. Han var stor, grå, ganske rolig — og helt utrolig glad i kanelboller.',
      'Jeg måtte skynde meg hvis alt skulle bli klart i tide. Først skulle jeg bare ta ut søpla, men da jeg åpnet døra ut mot gangen, oppdaget jeg at heisen i blokka vår var ødelagt igjen. Jeg sukket og gikk ned alle trappene fra tredje etasje. Det jeg overhodet ikke la merke til, var at Rolf hadde sneket seg stille ut rett bak meg.',
      'Ute blåste det så surt at jeg tok på meg lue. Fortauet var glatt etter nattens regn, og det var meldt kraftig regnskyll utover formiddagen. Likevel tok jeg turen bort til kaféen på hjørnet, som er mitt favorittsted i byen. De baker ferske kanelboller hver eneste morgen, og jeg visste at Maren alltid har plass til noe godt etter en lang reise. Det var en lang kø ved kassa, men det gikk heldigvis ganske raskt. Dessverre var blåbærbollene utsolgt, så jeg kjøpte fire kanelboller og noen kjeks. Jeg betalte med kort, ba om en pose til varene, og la kvitteringen i lomma.',
      'Da jeg kom andpusten opp trappene til tredje etasje igjen, ropte jeg på Rolf. Ingen lyd fra stua. Ingen katt under teppet på soverommet. Jeg kjente hjertet slå litt fortere og lurte på hvordan jeg skulle forklare dette for Olav — helt til det banket høflig på døra.',
      'Utenfor sto Maren, klissvåt av regnet, med en helt tørr og svært fornøyd Rolf på armen, og en pakke hun hadde tatt med fra postkassa mi. «Tuller du med meg?» sa jeg. Hun lo og fortalte at hun hadde funnet ham sittende helt rolig utenfor kaféen på hjørnet, der han ventet tålmodig på kanelboller.',
      'Inne tente vi noen stearinlys, drakk varm te og delte bollene. Heldigvis gikk alt mye bedre enn jeg fryktet — selv om Rolf på mystisk vis fikk den første biten.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hva het naboens katt?',
      'Rolf.',
      [[['rolf']]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hvorfor våknet fortelleren sent lørdag morgen?',
      'Because he overslept and the alarm clock had not rung.',
      [
        [['overslept', 'oversleep']],
        [['alarm']],
        [['did not ring', 'had not rung', 'never rang', 'failed']],
      ]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hva pleier fortelleren alltid å gjøre før han sjekker mobilen?',
      'He always drinks a cup of tea (without sugar).',
      [[['tea']]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hvem sendte en melding om at hun skulle komme om førti minutter?',
      'His cousin Maren.',
      [[['maren']], [['cousin']]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hvorfor tok Maren bussen i stedet for toget?',
      'Because her train was cancelled.',
      [
        [['cancel', 'cancelled', 'canceled']],
        [['earlier bus', 'bus instead']],
      ]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hva var galt med kranen på kjøkkenet?',
      'It was dripping all the time.',
      [[['drip', 'dripping', 'dripped', 'leak', 'leaking']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hva het naboen som eide Rolf?',
      'Olav.',
      [[['olav']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hvorfor passet fortelleren på Rolf den helgen?',
      'Because his neighbour Olav was away for the weekend.',
      [[['away', 'trip', 'holiday', 'gone', 'out of town', 'travel']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'I hvilken etasje ligger leiligheten?',
      'On the third floor.',
      [[['third', '3rd', '3']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hvorfor måtte fortelleren gå ned trappene da han skulle ta ut søpla?',
      'Because the lift in the block was broken again.',
      [
        [['broken', 'broke', 'out of order', 'not working', 'faulty', 'busted']],
        [['lift', 'elevator'], ['down', 'off', 'dead', 'stopped']],
      ]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva slags mat var Rolf utrolig glad i?',
      'Cinnamon buns.',
      [[['cinnamon']], [['buns', 'bun', 'rolls', 'roll', 'pastry', 'pastries']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hva var dessverre utsolgt på kaféen på hjørnet?',
      'The blueberry buns.',
      [[['blueberry', 'blueberries']]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hvor mange kanelboller kjøpte fortelleren?',
      'Four cinnamon buns.',
      [[['four', '4']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Betalte fortelleren med kort eller kontant på kaféen?',
      'He paid by card.',
      [[['card']]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvor fant Maren Rolf?',
      'Sitting quietly outside the café on the corner, waiting for cinnamon buns.',
      [[['cafe', 'coffee shop', 'bakery', 'corner']]]
    ),
  ],
};

export const topic1PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 1 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Jeg forsov meg i morges og rakk ikke bussen.', 'I overslept this morning and missed the bus.', 'mornings'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Vi må skynde oss hvis vi skal komme i tide.', 'We must hurry if we are going to arrive on time.', 'mornings'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Toget var ti minutter forsinket på grunn av snø.', 'The train was ten minutes late because of snow.', 'mornings'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Det tar omtrent tjue minutter å gå til sentrum.', 'It takes roughly twenty minutes to walk to the town centre.', 'mornings'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Kan du ta ut søpla når du går ut?', 'Can you take the rubbish out when you go out?', 'flat'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Heisen i blokka vår er ødelagt igjen.', 'The lift in our block of flats is broken again.', 'flat'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Oppvaskmaskinen er full, så vi må tømme den.', 'The dishwasher is full, so we have to empty it.', 'flat'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Leiligheten ligger i tredje etasje med fin utsikt.', 'The flat is on the third floor with a lovely view.', 'flat'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Jeg glemte å slå av lyset på badet.', 'I forgot to switch off the light in the bathroom.', 'flat'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Alt ser mye koseligere ut når vi tenner noen stearinlys.', 'Everything looks much cosier when we light a few candles.', 'flat'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Det var en lang kø ved kassa, men det gikk raskt.', 'There was a long queue at the till, but it moved quickly.', 'shops'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Tar dere kort, eller må jeg betale kontant?', 'Do you take card, or do I have to pay in cash?', 'shops'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Jeg bare kikker litt rundt, takk.', 'I am just having a look round, thank you.', 'shops'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Kan jeg få en pose til varene, vær så snill?', 'Could I have a bag for the shopping, please?', 'shops'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Pass på, fortauet er veldig glatt i dag.', 'Watch out, the pavement is very slippery today.', 'weather'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Det blåser så surt at jeg må ta på meg lue.', 'The wind is so biting that I need to put on a beanie.', 'weather'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Endelig titter sola fram bak skyene.', 'At last the sun is peeking out from behind the clouds.', 'weather'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Det finnes ikke dårlig vær, bare dårlige klær.', 'There is no such thing as bad weather, only bad clothing.', 'weather'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Lufta føles frisk og kjølig etter regnet.', 'The air feels fresh and cool after the rain.', 'weather'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Vil du ha en kopp kaffe og noen kjeks?', 'Would you like a cup of coffee and some biscuits?', 'café'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Kan vi få regningen, vær så snill?', 'Could we have the bill, please?', 'café'),
    pronunciation(`${L10}-pr-22`, T, L10, 'De baker ferske kanelboller hver eneste morgen.', 'They bake fresh cinnamon buns every single morning.', 'café'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Jeg foretrekker te uten sukker, men med litt melk.', 'I prefer tea without sugar, but with a drop of milk.', 'café'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Kaféen på hjørnet har blitt mitt favorittsted.', 'The café on the corner has become my favourite spot.', 'café'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Unnskyld at jeg forstyrrer, har du et øyeblikk?', 'Sorry to bother you, do you have a moment?', 'polite'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Det gjør ingenting, ikke tenk på det.', 'It does not matter at all, do not worry about it.', 'polite'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Takk for at du tok imot pakken for meg.', 'Thank you for taking in the parcel for me.', 'polite'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Jeg har ombestemt meg og blir hjemme i kveld.', 'I have changed my mind and am staying at home tonight.', 'plans'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Jøss, det hadde jeg virkelig ikke trodd!', 'Goodness, I really would not have thought that!', 'reactions'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Så hyggelig å se deg igjen etter så lang tid!', 'How lovely to see you again after such a long time!', 'reactions'),
  ],
};
