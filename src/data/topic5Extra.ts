import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-5';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic5StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A lively B1 dinner-party anecdote from Topic 5, followed by 5 playful questions',
  questionCount: 5,
  story: {
    title: 'Ikke avslør slutten!',
    englishSubtitle: 'A cosy Friday dinner, a gripping crime novel, and one dangerously talkative friend',
    paragraphs: [
      'Fredag kveld inviterte Ingrid hele den gamle vennegjengen over på middag. Vi hadde kjent hverandre helt siden studietiden, men nå for tiden bodde vi spredt rundt i byen, så det var ekstra trivelig når alle endelig klarte å samles. Jeg tok med et nystekt surdeigsbrød jeg hadde bakt tidligere på dagen, og noen små sjokolader til kaffen.',
      'Ingrid var som alltid en fantastisk vert. Hun hadde pyntet bordet med stearinlys og laget sin berømte fiskesuppe. «Takk for sist!» sa vi i kor, hevet glassene og ropte «Skål!» Stemningen rundt bordet var varm og avslappet, og vi ble sittende lenge og prate om konserter, utstillinger og den nyeste norske kriminalromanen som alle i gjengen holdt på å lese.',
      'Anmeldelsen i avisa hadde gitt boka seks av seks på terningen, og handlingen foregikk i en liten kystby på 1970-tallet. Både Ingrid, jeg og Anders hadde kommet nesten helt til siste kapittel — men ingen av oss hadde lest de siste tjue sidene ennå. Bare Tobias hadde allerede lest den ferdig.',
      'Tobias har en veldig tørr og herlig humor, men han elsker også å erte oss. Med et lurt smil om munnen lente han seg tilbake i stolen og sa: «Altså, da jeg fant ut at det faktisk var bakeren som…»',
      'Før han rakk å si ett eneste ord til, ropte tre stemmer samtidig: «STOPP! Ikke avslør slutten!» Anders holdt seg dramatisk for ørene og begynte å synge bursdagssangen høyt, mens Ingrid raskt stappet en skive surdeigsbrød i hånda på Tobias så han skulle ha noe annet å gjøre med munnen. Vi lo så mye at vi nesten fikk vondt i magen.',
      'Tobias løftet begge hendene og lo. «Ikke ta det så alvorlig, det var bare en spøk! Det finnes overhodet ingen baker i boka!» Det var rett og slett komisk å se ansiktene våre da vi skjønte at vi hadde latt oss lure. Anders sluttet brått å synge, og Ingrid trakk brødskiva sakte tilbake med et flir. Vi ble enige om at neste gang noen leser ferdig en spennende bok før resten av gjengen, må de love høytidelig å holde munn hele kvelden.',
      'Etterpå satte vi oss godt til rette i sofaen med varm kakao og løste halve søndagskryssordet sammen, mens rolig folkemusikk spilte i bakgrunnen. Vi ble sittende til langt på natt uten å se på klokka. Som jeg alltid sier: gode venner vokser ikke på trær — selv ikke når de tuller med kriminalromaner. Det ble en minnerik kveld for oss alle.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvem inviterte vennegjengen over på middag fredag kveld?',
      'Ingrid.',
      [[['ingrid']]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hvor lenge hadde vennene kjent hverandre?',
      'Ever since their university / student days.',
      [[['university', 'student', 'uni', 'college', 'studying']]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hva tok fortelleren med seg til middagen?',
      'Freshly baked sourdough bread and some small chocolates for coffee.',
      [
        [['sourdough', 'bread']],
        [['chocolate', 'chocolates']],
      ]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hva slags mat hadde Ingrid laget?',
      'Her famous fish soup.',
      [[['fish soup', 'soup']]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hva ga anmeldelsen i avisa kriminalromanen på terningen?',
      'Six out of six.',
      [[['six', '6']]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hvor og når foregikk handlingen i boka?',
      'In a small coastal town in the 1970s.',
      [[['coastal', 'coast', 'seaside', 'town']], [['1970', '1970s', 'seventies', '70s']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hvem var den eneste i gjengen som hadde lest ferdig boka?',
      'Tobias.',
      [[['tobias']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hvor mange sider hadde de andre igjen å lese?',
      'About twenty pages.',
      [[['twenty', '20']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hvem lot Tobias som om var den skyldige i boka?',
      'The baker.',
      [[['baker']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hva sang Anders høyt mens han holdt seg for ørene?',
      'The birthday song.',
      [[['birthday']]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva ga Ingrid raskt til Tobias for å få ham til å tie stille?',
      'A slice of sourdough bread.',
      [[['bread', 'sourdough', 'slice']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hvorfor var det Tobias sa bare en spøk?',
      'Because there is no baker in the book at all.',
      [[['no baker', 'not a baker', 'no such character', 'made it up', 'was not in the book', 'no baker at all']]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hva drakk de i sofaen etterpå?',
      'Warm hot chocolate / cocoa.',
      [[['hot chocolate', 'cocoa', 'chocolate']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hva slags musikk spilte i bakgrunnen?',
      'Calm folk music.',
      [[['folk']]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hva løste de sammen i sofaen?',
      'Half of the Sunday crossword.',
      [[['crossword']]]
    ),
  ],
};

export const topic5PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 5 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Har du lyst til å komme over på middag på fredag?', 'Would you like to come over for dinner on Friday?', 'hosting'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Takk for sist! Det var så koselig på lørdag.', 'Thank you for last time! It was so cosy on Saturday.', 'hosting'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Bare sett deg godt til rette i sofaen.', 'Just make yourself comfortable on the sofa.', 'hosting'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Vi ble sittende og prate til langt på natt.', 'We ended up sitting and chatting until late into the night.', 'hosting'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Du trenger ikke ta med noen ting, bare deg selv.', 'You do not need to bring anything, just yourself.', 'hosting'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Skal vi gå på kino og se den nye norske filmen?', 'Shall we go to the cinema and see the new Norwegian film?', 'culture'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Jeg leser en utrolig spennende kriminalroman for tiden.', 'I am reading an unbelievably gripping crime novel at the moment.', 'culture'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Ikke avslør slutten, jeg har ikke sett siste episode ennå!', 'Do not give away the ending; I have not seen the last episode yet!', 'culture'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Jeg klarte rett og slett ikke å legge fra meg boka.', 'I simply could not put the book down.', 'culture'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Har du noen gode boktips til ferien?', 'Do you have any good book recommendations for the holiday?', 'culture'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Stemningen på konserten var helt elektrisk.', 'The atmosphere at the concert was completely electric.', 'music'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Vi må skynde oss før billettene blir utsolgt.', 'We must hurry before the tickets sell out.', 'music'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Jeg liker best rolig folkemusikk når jeg leser.', 'I best like calm folk music when I am reading.', 'music'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Har du noen gang vært på festival i Norge?', 'Have you ever been to a festival in Norway?', 'music'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Gratulerer så mye med dagen!', 'Happy birthday!', 'traditions'),
    pronunciation(`${L10}-pr-16`, T, L10, 'La oss heve glassene og si skål!', 'Let us raise our glasses and say cheers!', 'traditions'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Det er en gammel tradisjon i familien vår.', 'It is an old tradition in our family.', 'traditions'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Det ble en minnerik kveld for oss alle.', 'It became a memorable evening for all of us.', 'traditions'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Hagearbeid får meg alltid til å slappe av.', 'Gardening always makes me relax.', 'hobbies'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Det krever mye tålmodighet å lære et nytt språk.', 'It requires a lot of patience to learn a new language.', 'hobbies'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Øvelse gjør mester, som man pleier å si.', 'Practice makes perfect, as people usually say.', 'hobbies'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Jeg savner de lange samtalene våre på kafé.', 'I miss our long conversations at the café.', 'friends'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Kan du hilse så mye til familien din fra meg?', 'Can you give my warmest regards to your family?', 'friends'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Gode venner vokser ikke på trær.', 'Good friends do not grow on trees.', 'friends'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Ikke ta det så alvorlig, det var bare en spøk!', 'Do not take it so seriously; it was only a joke!', 'humour'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Hun har en veldig tørr og herlig humor.', 'She has a very dry and lovely sense of humour.', 'humour'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Endelig er det helg! Nå skal vi bare kose oss.', 'At last it is the weekend! Now we are just going to enjoy ourselves.', 'weekends'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Vi nøt en lang frokost i ro og mak.', 'We enjoyed a long breakfast at our leisure.', 'weekends'),
    pronunciation(`${L10}-pr-29`, T, L10, 'En varm kopp kakao gjør susen på en kald kveld.', 'A warm mug of hot chocolate does the trick on a cold evening.', 'weekends'),
    pronunciation(`${L10}-pr-30`, T, L10, 'God helg, og kos deg masse!', 'Have a lovely weekend, and enjoy yourself!', 'weekends'),
  ],
};
