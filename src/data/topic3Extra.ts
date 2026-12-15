import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-3';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic3StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A wry B1 office anecdote from Topic 3, followed by 5 playful questions',
  questionCount: 5,
  story: {
    title: 'Forslaget om stille tirsdager',
    englishSubtitle: 'A modest office experiment that accidentally ended up in the local paper',
    paragraphs: [
      'På mandagsmøtet la kollegaen min, Henrik, fram et nytt forslag. Han hadde hatt en utrolig travel uke på jobben og mente at kontoret trengte «stille tirsdager» — én dag i uka uten møter, uten telefonsamtaler og uten småprat ved kaffemaskinen. «Etter min mening vil vi få gjort dobbelt så mye,» sa han alvorlig.',
      'Reaksjonene rundt bordet var delte. Astrid syntes løsningen virket veldig fornuftig, ettersom fristen for å levere den store rapporten var rett rundt hjørnet. Jeg var derimot litt mer skeptisk. Til en viss grad hadde Henrik et godt poeng, men jeg tvilte på at absolutt stillhet ville fungere i praksis. «På den ene siden er det praktisk,» sa jeg, «men på den andre siden mister vi de raske samtalene som ofte løser små problemer.»',
      'Vi veide fordeler og ulemper mot hverandre i tjue minutter, men vi var rett og slett enige om å være uenige. Til slutt foreslo sjefen vår et kompromiss: vi skulle prøve stille tirsdag én eneste gang før vi tok en endelig beslutning. Vi burde i det minste gi ideen en sjanse.',
      'Neste morgen var stemningen på kontoret nesten komisk. Alle listet seg rundt på sokkelesten, nikket høflig til hverandre og skrev lange meldinger til kollegaer som satt to meter unna. Ingen våget engang å røre kaffekoppen for høyt med teskjeen, og når noen nyste, sendte tre personer en stille melding med «prosit» på skjermen. Da kaffemaskinen plutselig laget en høy lyd klokken ti, skvatt hele avdelingen samtidig.',
      'Men så skjedde det en merkelig misforståelse. En journalist fra lokalavisa stakk innom for å intervjue sjefen om et helt annet prosjekt. Fordi ingen sa et ord, og fordi Henrik pekte taus mot et skilt der det sto «Taushet er gull i dag», trodde journalisten at de ansatte hadde en stille protest mot kaffekvaliteten på kontoret.',
      'Onsdag morgen sto det en stor artikkel i avisa med en ganske misvisende overskrift: «Kontor i stille opprør over dårlig kaffe!» Vi lo så mye under lunsjen at ingen klarte å være sure. Sjefen ringte avisa for å oppklare saken, og journalisten lovet å sjekke kildene sine litt bedre neste gang.',
      'Alt i alt førte eksperimentet faktisk til noe bra. Vi bestemte oss for å ha møtefrie tirsdager fram til lunsj, men med full lov til å prate ved kaffemaskinen. Det var uten tvil en mye mer realistisk løsning på lang sikt — og dessuten fikk vi ny kaffemaskin uka etter.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hva het kollegaen som la fram forslaget om stille tirsdager?',
      'Henrik.',
      [[['henrik']]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hva innebar Henriks forslag om stille tirsdager?',
      'One day a week with no meetings, no phone calls, and no small talk by the coffee machine.',
      [
        [['no meetings', 'without meetings', 'silent', 'silence', 'quiet']],
        [['no phone', 'no calls', 'no chat', 'no small talk', 'no talking']],
      ]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hvorfor syntes Astrid at forslaget virket fornuftig?',
      'Because the deadline for submitting the big report was just around the corner.',
      [[['deadline', 'report']]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hvorfor var fortelleren litt skeptisk til absolutt stillhet?',
      'Because they would lose the quick chats that often solve small problems.',
      [
        [['quick', 'short', 'chat', 'chats', 'conversation', 'conversations', 'talking']],
        [['small problems', 'solve', 'problems']],
      ]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hvilket kompromiss foreslo sjefen?',
      'To try Silent Tuesday just once before making a final decision.',
      [[['once', 'one time', 'try', 'trial', 'experiment']]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hvordan kommuniserte kollegaene selv om de satt to meter fra hverandre?',
      'They wrote long messages to each other.',
      [[['message', 'messages', 'wrote', 'writing', 'text', 'chat', 'typed']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hva fikk hele avdelingen til å skvette klokken ti?',
      'The coffee machine suddenly made a loud noise.',
      [[['coffee machine', 'machine']], [['noise', 'sound', 'loud']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hvem stakk innom kontoret på tirsdagen?',
      'A journalist from the local newspaper.',
      [[['journalist', 'reporter', 'newspaper', 'paper']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hva sto det på skiltet som Henrik pekte på?',
      'Silence is golden today.',
      [[['silence', 'golden', 'taushet', 'gull']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hva trodde journalisten at stillheten handlet om?',
      'A silent protest about the poor quality of the office coffee.',
      [[['protest', 'revolt', 'strike', 'rebellion']], [['coffee']]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hvordan reagerte kontoret da de så artikkelen på onsdag?',
      'They laughed so much over lunch that nobody could be annoyed.',
      [[['laughed', 'laugh', 'laughing', 'funny', 'amused']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hva gjorde sjefen etter at artikkelen kom ut?',
      'Rang the newspaper to clear up the misunderstanding.',
      [[['rang', 'called', 'phoned', 'contacted', 'clear', 'clarify', 'explain']]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hva lovet journalisten å gjøre neste gang?',
      'To check their sources a bit better.',
      [[['source', 'sources', 'check', 'fact']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hvilken varig løsning endte kontoret opp med?',
      'Meeting-free Tuesdays until lunch, with full permission to chat by the coffee machine.',
      [
        [['meeting-free', 'no meetings', 'until lunch', 'morning']],
        [['chat', 'talk', 'coffee machine']],
      ]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvilken hyggelig bonus fikk kontoret uka etter?',
      'A new coffee machine.',
      [[['new coffee machine', 'coffee machine']]]
    ),
  ],
};

export const topic3PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 3 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Etter min mening burde vi starte litt tidligere.', 'In my opinion, we ought to start a little earlier.', 'opinions'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Jeg synes denne løsningen virker veldig fornuftig.', 'I think this solution seems very sensible.', 'opinions'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Hva mener du egentlig om det nye forslaget?', 'What do you actually think about the new proposal?', 'opinions'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Det kommer helt an på hvordan man ser på det.', 'It depends entirely on how one looks at it.', 'opinions'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Jeg tviler på at det vil fungere i praksis.', 'I doubt that it will work in practice.', 'opinions'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Jeg er helt enig med deg på det punktet.', 'I completely agree with you on that point.', 'agreeing'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Til en viss grad har du rett, men det finnes unntak.', 'To a certain extent you are right, but there are exceptions.', 'agreeing'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Du har et godt poeng der.', 'You have a good point there.', 'agreeing'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Jeg er redd vi må være enige om å være uenige.', 'I am afraid we will have to agree to disagree.', 'agreeing'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Vi bør i det minste gi ideen en sjanse.', 'We ought at least to give the idea a chance.', 'agreeing'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Jeg jobber hjemmefra hver onsdag og fredag.', 'I work from home every Wednesday and Friday.', 'work'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Fristen for å levere rapporten er på mandag.', 'The deadline for submitting the report is on Monday.', 'work'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Kan vi flytte møtet til etter lunsj?', 'Can we move the meeting to after lunch?', 'work'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Jeg har hatt en utrolig travel uke på jobben.', 'I have had an unbelievably busy week at work.', 'work'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Alt gikk knirkefritt under presentasjonen.', 'Everything went smoothly during the presentation.', 'work'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Vi må veie fordeler og ulemper mot hverandre.', 'We must weigh advantages and disadvantages against each other.', 'decisions'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Jeg har ikke klart å bestemme meg ennå.', 'I have not managed to make up my mind yet.', 'decisions'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Det beste er kanskje å finne et kompromiss.', 'The best thing is perhaps to find a compromise.', 'decisions'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Vi bør ikke ta en forhastet beslutning.', 'We ought not to make a hasty decision.', 'decisions'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Det er viktig å ha en plan B i bakhånd.', 'It is important to have a plan B in reserve.', 'decisions'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Vi ble inne fordi det regnet hele dagen.', 'We stayed indoors because it rained all day.', 'reasons'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Takket være hjelpen din ble vi ferdige i tide.', 'Thanks to your help, we finished on time.', 'reasons'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Jo mer jeg øver, desto lettere blir det.', 'The more I practise, the easier it gets.', 'compare'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Jeg vil heller gå en tur enn å se på TV.', 'I would rather go for a walk than watch telly.', 'compare'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Dette er uten tvil den beste kaffen i byen.', 'This is without doubt the best coffee in town.', 'compare'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Overskriften var litt misvisende, synes jeg.', 'The headline was a bit misleading, I think.', 'news'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Det er viktig å sjekke kildene før man deler noe.', 'It is important to check the sources before sharing anything.', 'news'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Med litt tålmodighet kan man oppnå nesten hva som helst.', 'With a little patience, one can achieve almost anything.', 'goals'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Det gjelder bare å ikke gi opp underveis.', 'The main thing is simply not to give up along the way.', 'goals'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Små skritt hver dag gjør en stor forskjell.', 'Small steps every day make a big difference.', 'goals'),
  ],
};
