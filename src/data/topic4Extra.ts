import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-4';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic4StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A wry B1 health & wellbeing anecdote from Topic 4, followed by 5 playful questions',
  questionCount: 5,
  story: {
    title: 'Lesebrillene og den mystiske hostesaften',
    englishSubtitle: 'A week of sneezing, a patient leaflet, and an unexpected discovery at the optician',
    paragraphs: [
      'Mandag morgen våknet jeg med vondt i halsen, litt tørrhoste og en rygg som kjentes stivere enn vanlig. Jeg hadde hatt vanskelig for å sovne kvelden før og våknet midt på natta, så jeg var allerede sliten før dagen begynte. For sikkerhets skyld ringte jeg legekontoret så tidlig som mulig og fikk en time hos fastlegen min etter lunsj.',
      'Fastlegen lyttet tålmodig på pusten min og smilte beroligende. Heldigvis var det ingenting alvorlig — bare en helt vanlig forkjølelse. «Ta det med ro i noen dager, drikk varm te med honning, og ikke press deg selv for hardt,» sa hun. På vei hjem stakk jeg innom apoteket for å hente noen halspastiller og ei reseptfri flaske hostesaft.',
      'Vel hjemme satte jeg meg i sofaen med et teppe og skulle lese pakningsvedlegget nøye før bruk. Men uansett hvor mye jeg blunket, så skriften ut som en grå tåke. Jeg tenkte at forkjølelsen hadde gjort øynene mine ekstra slitne, så jeg la fra meg pakningsvedlegget og tok i stedet en stor skje av det som sto på kjøkkenbenken.',
      'Smaken var helt ubeskrivelig. Den var verken søt eller frisk — tvert imot smakte det som sterk hvitløk og gammel sitron. Jeg hostet enda mer enn før og skyndte meg å finne de gamle lesebrillene mine, som lå godt gjemt i brilleetuiet under avisa. Da jeg endelig fikk pusset de støvete glassene og så ordentlig på flaska, begynte jeg å le høyt.',
      'Jeg hadde overhodet ikke drukket hostesaft! Jeg hadde tatt en raus skje av kjærestens hjemmelagde salatdressing med hvitløk og urter, som sto rett ved siden av apotekposen. Hostesaften sto fortsatt helt uåpnet i posen på gulvet. Kjæresten min kom inn på kjøkkenet akkurat da, så ansiktet mitt og flaska i hånda mi, og lo så tårene trillet. «Vel,» sa han tørt, «hvitløk skal jo være sunt mot forkjølelse!»',
      'Dagen etter bestilte jeg like godt en kontroll hos optikeren med det samme. Optikeren lo vennlig da jeg fortalte historien, og sa at synet mitt riktignok ikke hadde forandret seg så mye, men at jeg nok trengte sterkere lesebriller til kvelden — særlig hvis jeg skulle lese små bokstaver i dårlig lys.',
      'Resten av uka fulgte jeg legens råd til punkt og prikke. Jeg kuttet ned på kaffe etter klokken tre, gikk en rolig tur i frisk luft hver formiddag, og sov minst åtte timer hver natt. På fredag var jeg endelig på bedringens vei — med nye lesebriller på nesa og salatdressingen trygt plassert i kjøleskapet.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvilke symptomer våknet fortelleren med mandag morgen?',
      'A sore throat, a slight dry cough, and a stiffer back than usual.',
      [
        [['sore throat', 'throat']],
        [['cough', 'dry cough']],
        [['stiff', 'back']],
      ]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Var det noe alvorlig galt, ifølge fastlegen?',
      'No, nothing serious — just an ordinary cold.',
      [[['no', 'nothing serious', 'cold', 'ordinary cold', 'not serious']]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hva anbefalte fastlegen at fortelleren skulle drikke?',
      'Warm tea with honey.',
      [[['tea']], [['honey']]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hva kjøpte fortelleren på apoteket på vei hjem?',
      'Throat pastilles and an over-the-counter bottle of cough mixture.',
      [
        [['pastille', 'pastilles', 'lozenge', 'lozenges']],
        [['cough mixture', 'cough syrup', 'syrup', 'medicine']],
      ]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hvorfor klarte ikke fortelleren å lese pakningsvedlegget?',
      'The text looked like a grey fog / blurry because they were not wearing reading glasses.',
      [[['blurry', 'fog', 'could not see', 'small print', 'glasses', 'eyes', 'tired']]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hva smakte skjeen som fortelleren tok fra kjøkkenbenken?',
      'Strong garlic and old lemon.',
      [[['garlic']], [['lemon']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hvor fant fortelleren lesebrillene sine?',
      'In the glasses case under the newspaper.',
      [[['case', 'glasses case']], [['newspaper', 'paper']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hva hadde fortelleren egentlig drukket i stedet for hostesaft?',
      'Their partner’s homemade salad dressing (with garlic and herbs).',
      [[['salad dressing', 'dressing']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hvor var den ekte hostesaften hele tiden?',
      'Still unopened in the chemist’s bag on the floor.',
      [[['bag', 'floor', 'unopened']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hvem bestilte fortelleren time hos dagen etter?',
      'The optician.',
      [[['optician', 'eye doctor']]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva sa optikeren at fortelleren trengte til kvelden?',
      'Stronger reading glasses.',
      [[['reading glasses', 'stronger glasses', 'glasses']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hva kuttet fortelleren ned på etter klokken tre?',
      'Coffee.',
      [[['coffee', 'caffeine']]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hvor mange timer sov fortelleren hver natt resten av uka?',
      'At least eight hours.',
      [[['eight', '8']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hva gjorde fortelleren hver formiddag for å bli bedre?',
      'Went for a gentle walk in the fresh air.',
      [[['walk', 'fresh air', 'outside']]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvor sto salatdressingen trygt plassert på fredag?',
      'In the fridge.',
      [[['fridge', 'refrigerator']]]
    ),
  ],
};

export const topic4PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 4 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Jeg må bestille en time hos fastlegen min.', 'I must book an appointment with my GP.', 'gp'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Jeg har hatt vondt i halsen og litt feber siden i går.', 'I have had a sore throat and a slight fever since yesterday.', 'gp'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Jeg føler meg litt svimmel når jeg reiser meg fort.', 'I feel a bit dizzy when I stand up quickly.', 'gp'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Heldigvis var det ingenting alvorlig.', 'Fortunately, it was nothing serious.', 'gp'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Jeg er ganske forkjølet og nyser hele tiden.', 'I have quite a cold and am sneezing all the time.', 'gp'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Kan jeg hente ut resepten min her?', 'Can I pick up my prescription here?', 'chemist'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Har dere noe smertestillende mot hodepine?', 'Do you have any painkillers for a headache?', 'chemist'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Ta én tablett to ganger om dagen sammen med mat.', 'Take one tablet twice a day with food.', 'chemist'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Les alltid pakningsvedlegget nøye før bruk.', 'Always read the patient leaflet carefully before use.', 'chemist'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Halspastillene smaker faktisk ganske godt.', 'The throat pastilles actually taste quite good.', 'chemist'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Jeg hadde litt vanskelig for å sovne i går kveld.', 'I had a bit of trouble falling asleep last night.', 'sleep'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Etter en god natts søvn føler jeg meg som et nytt menneske.', 'After a good night’s sleep, I feel like a new person.', 'sleep'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Jeg prøver å unngå sterke skjermer rett før leggetid.', 'I try to avoid bright screens right before bedtime.', 'sleep'),
    pronunciation(`${L10}-pr-14`, T, L10, 'En kort lur på ettermiddagen kan gjøre underverker.', 'A short nap in the afternoon can work wonders.', 'sleep'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Nå er jeg helt uthvilt og klar for dagen.', 'Now I am completely rested and ready for the day.', 'sleep'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Jeg prøver å gå en rask tur hver eneste dag.', 'I try to go for a brisk walk every single day.', 'exercise'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Frisk luft hjelper alltid når man føler seg tung i hodet.', 'Fresh air always helps when one feels heavy-headed.', 'exercise'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Jeg tar alltid trappene i stedet for heisen.', 'I always take the stairs instead of the lift.', 'exercise'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Jeg ble utrolig lettet da jeg hørte de gode nyhetene.', 'I was unbelievably relieved when I heard the good news.', 'feelings'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Når jeg blir stresset, hjelper det å puste dypt.', 'When I get stressed, it helps to breathe deeply.', 'feelings'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Ikke vær så streng mot deg selv.', 'Do not be so hard on yourself.', 'feelings'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Ta én ting av gangen, så går det bra.', 'Take one thing at a time, and it will be fine.', 'feelings'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Jeg prøver å kutte ned på kaffe etter klokken tre.', 'I am trying to cut down on coffee after three o’clock.', 'habits'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Litt sjokolade av og til skader ingen.', 'A little chocolate now and then harms nobody.', 'habits'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Jeg trenger sterkere lesebriller til kvelden.', 'I need stronger reading glasses for the evening.', 'optician'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Jeg må pusse brillene, de er helt støvete.', 'I must clean my glasses; they are completely dusty.', 'optician'),
    pronunciation(`${L10}-pr-27`, T, L10, 'God bedring! Håper du føler deg bedre snart.', 'Get well soon! Hope you feel better soon.', 'recovery'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Jeg er endelig på bedringens vei.', 'I am finally on the mend.', 'recovery'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Litt varm te med honning gjør alltid godt.', 'A little warm tea with honey always does good.', 'recovery'),
    pronunciation(`${L10}-pr-30`, T, L10, 'En rolig dag hjemme var akkurat det jeg trengte.', 'A quiet day at home was just what I needed.', 'recovery'),
  ],
};
