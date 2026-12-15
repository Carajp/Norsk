import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic3PronunciationLesson, topic3StoryLesson } from './topic3Extra';

const T = 'topic-3';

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
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['perhaps', 'certainly', 'besides', 'however'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['kanskje', 'sikkert', 'dessuten', 'likevel'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic3: Topic = {
  id: T,
  number: 3,
  title: 'Work, Opinions & Discussion',
  norskTitle: 'Arbeid & Meninger',
  description: 'Expressing views, agreeing politely, office life, weighing options, and news.',
  accentColor: '#9C6644',
  lessons: [
    buildLesson(1, 'Expressing Opinions', 'Synes vs. mene, sharing views calmly', [
      { no: 'Etter min mening burde vi starte litt tidligere.', en: 'In my opinion, we ought to start a little earlier.', word: 'etter min mening', meaning: 'in my opinion', wrong: ['by mistake', 'on the contrary', 'as a result'], tag: 'phrase' },
      { no: 'Jeg synes denne løsningen virker veldig fornuftig.', en: 'I think this solution seems very sensible.', word: 'fornuftig', meaning: 'sensible / reasonable', wrong: ['risky', 'complicated', 'pointless'], tag: 'adjective' },
      { no: 'Hva mener du egentlig om det nye forslaget?', en: 'What do you actually think about the new proposal?', word: 'forslag', meaning: 'proposal / suggestion', wrong: ['complaint', 'decision', 'rule'], tag: 'noun' },
      { no: 'Jeg har inntrykk av at de fleste er fornøyde.', en: 'I have the impression that most people are satisfied.', word: 'inntrykk', meaning: 'impression', wrong: ['doubt', 'proof', 'promise'], tag: 'noun' },
      { no: 'Det kommer helt an på hvordan man ser på det.', en: 'It depends entirely on how one looks at it.', word: 'å komme an på', meaning: 'to depend on', wrong: ['to insist on', 'to agree on', 'to give up on'], tag: 'phrasal' },
      { no: 'Personlig foretrekker jeg en mer direkte tilnærming.', en: 'Personally, I prefer a more direct approach.', word: 'tilnærming', meaning: 'approach', wrong: ['delay', 'excuse', 'outcome'], tag: 'noun' },
      { no: 'Det er vanskelig å si noe sikkert ennå.', en: 'It is hard to say anything for certain yet.', word: 'sikkert', meaning: 'for certain / surely', wrong: ['loudly', 'briefly', 'politely'], tag: 'adverb' },
      { no: 'Jeg tviler på at det vil fungere i praksis.', en: 'I doubt that it will work in practice.', word: 'å tvile på', meaning: 'to doubt', wrong: ['to trust', 'to prove', 'to expect'], tag: 'verb' },
      { no: 'Fra mitt ståsted ser situasjonen ganske lovende ut.', en: 'From my standpoint, the situation looks fairly promising.', word: 'lovende', meaning: 'promising', wrong: ['hopeless', 'confusing', 'ordinary'], tag: 'adjective' },
      { no: 'Det er verdt å tenke nøye gjennom dette.', en: 'It is worth thinking carefully through this.', word: 'nøye', meaning: 'carefully / thoroughly', wrong: ['quickly', 'rarely', 'barely'], tag: 'adverb' },
    ]),
    buildLesson(2, 'Agreeing & Disagreeing', 'Polite disagreement, nuances, and common ground', [
      { no: 'Jeg er helt enig med deg på det punktet.', en: 'I completely agree with you on that point.', word: 'enig', meaning: 'in agreement', wrong: ['disappointed', 'confused', 'reluctant'], tag: 'adjective' },
      { no: 'Til en viss grad har du rett, men det finnes unntak.', en: 'To a certain extent you are right, but there are exceptions.', word: 'til en viss grad', meaning: 'to a certain extent', wrong: ['not at all', 'without fail', 'at first glance'], tag: 'phrase' },
      { no: 'Tvert imot, jeg tror det kan spare oss for mye tid.', en: 'On the contrary, I think it could save us a lot of time.', word: 'tvert imot', meaning: 'on the contrary', wrong: ['in addition', 'similarly', 'in short'], tag: 'phrase' },
      { no: 'Du har et godt poeng der.', en: 'You have a good point there.', word: 'poeng', meaning: 'point (in an argument)', wrong: ['mistake', 'habit', 'rumour'], tag: 'noun' },
      { no: 'Jeg er redd vi må være enige om å være uenige.', en: 'I am afraid we will have to agree to disagree.', word: 'uenig', meaning: 'in disagreement', wrong: ['uncertain', 'indifferent', 'convinced'], tag: 'adjective' },
      { no: 'Tror du ikke det kan ha blitt en misforståelse?', en: 'Do you not think there may have been a misunderstanding?', word: 'å misforstå', meaning: 'to misunderstand', wrong: ['to interrupt', 'to exaggerate', 'to repeat'], tag: 'verb' },
      { no: 'La oss se saken fra en litt annen side.', en: 'Let us look at the matter from a slightly different side.', word: 'sak', meaning: 'matter / case / issue', wrong: ['story', 'rumour', 'deadline'], tag: 'noun' },
      { no: 'Det stemmer delvis, men ikke hele veien.', en: 'That is partly true, but not all the way.', word: 'delvis', meaning: 'partly / partially', wrong: ['completely', 'hardly', 'officially'], tag: 'adverb' },
      { no: 'Jeg ser hva du mener, likevel er jeg skeptisk.', en: 'I see what you mean; nevertheless I am sceptical.', word: 'likevel', meaning: 'nevertheless / still', wrong: ['therefore', 'meanwhile', 'consequently'], tag: 'adverb' },
      { no: 'Vi bør i det minste gi ideen en sjanse.', en: 'We ought at least to give the idea a chance.', word: 'i det minste', meaning: 'at least', wrong: ['at most', 'in general', 'after all'], tag: 'phrase' },
    ]),
    buildLesson(3, 'Office & Daily Work', 'Deadlines, meetings, colleagues, and working from home', [
      { no: 'Jeg jobber hjemmefra hver onsdag og fredag.', en: 'I work from home every Wednesday and Friday.', word: 'å jobbe hjemmefra', meaning: 'to work from home', wrong: ['to work overtime', 'to take leave', 'to commute'], tag: 'work' },
      { no: 'Fristen for å levere rapporten er på mandag.', en: 'The deadline for submitting the report is on Monday.', word: 'frist', meaning: 'deadline', wrong: ['meeting', 'contract', 'budget'], tag: 'noun' },
      { no: 'Kan vi flytte møtet til etter lunsj?', en: 'Can we move the meeting to after lunch?', word: 'møte', meaning: 'meeting', wrong: ['break', 'presentation', 'interview'], tag: 'noun' },
      { no: 'Kollegaene mine er veldig hyggelige og hjelpsomme.', en: 'My colleagues are very pleasant and helpful.', word: 'kollega', meaning: 'colleague', wrong: ['manager', 'client', 'neighbour'], tag: 'noun' },
      { no: 'Vi må prioritere de viktigste oppgavene først.', en: 'We must prioritise the most important tasks first.', word: 'oppgave', meaning: 'task / assignment', wrong: ['salary', 'holiday', 'timetable'], tag: 'noun' },
      { no: 'Jeg har hatt en utrolig travel uke på jobben.', en: 'I have had an unbelievably busy week at work.', word: 'travel', meaning: 'busy', wrong: ['quiet', 'boring', 'short'], tag: 'adjective' },
      { no: 'Hun fikk ansvar for hele det nye prosjektet.', en: 'She was given responsibility for the whole new project.', word: 'ansvar', meaning: 'responsibility', wrong: ['permission', 'credit', 'training'], tag: 'noun' },
      { no: 'Vi tok en kort pause for å strekke på beina.', en: 'We took a short break to stretch our legs.', word: 'å strekke på beina', meaning: 'to stretch one’s legs', wrong: ['to hurry up', 'to sit down', 'to take notes'], tag: 'idiom' },
      { no: 'Alt gikk knirkefritt under presentasjonen.', en: 'Everything went smoothly during the presentation.', word: 'knirkefritt', meaning: 'smoothly / without a hitch', wrong: ['slowly', 'awkwardly', 'noisily'], tag: 'adverb' },
      { no: 'Jeg skal ta et par dager fri neste måned.', en: 'I am going to take a couple of days off next month.', word: 'å ta fri', meaning: 'to take time off', wrong: ['to work late', 'to apply', 'to resign'], tag: 'phrase' },
    ]),
    buildLesson(4, 'Decisions & Options', 'Weighing pros and cons, choosing, and compromising', [
      { no: 'Vi må veie fordeler og ulemper mot hverandre.', en: 'We must weigh advantages and disadvantages against each other.', word: 'ulempe', meaning: 'disadvantage / drawback', wrong: ['benefit', 'detail', 'condition'], tag: 'noun' },
      { no: 'Jeg har ikke klart å bestemme meg ennå.', en: 'I have not managed to make up my mind yet.', word: 'å bestemme seg', meaning: 'to decide / make up one’s mind', wrong: ['to hesitate', 'to complain', 'to remember'], tag: 'reflexive' },
      { no: 'La oss vurdere alle mulighetene før vi velger.', en: 'Let us consider all the options before we choose.', word: 'å vurdere', meaning: 'to consider / assess', wrong: ['to ignore', 'to reject', 'to copy'], tag: 'verb' },
      { no: 'Det beste er kanskje å finne et kompromiss.', en: 'The best thing is perhaps to find a compromise.', word: 'kompromiss', meaning: 'compromise', wrong: ['argument', 'guarantee', 'shortcut'], tag: 'noun' },
      { no: 'Dette valget får konsekvenser på lang sikt.', en: 'This choice has consequences in the long term.', word: 'på lang sikt', meaning: 'in the long term', wrong: ['at short notice', 'for the moment', 'once in a while'], tag: 'phrase' },
      { no: 'Hvilket alternativ virker mest realistisk?', en: 'Which alternative seems most realistic?', word: 'alternativ', meaning: 'alternative / option', wrong: ['problem', 'result', 'excuse'], tag: 'noun' },
      { no: 'Vi bør ikke ta en forhastet beslutning.', en: 'We ought not to make a hasty decision.', word: 'forhastet', meaning: 'hasty / rushed', wrong: ['wise', 'final', 'popular'], tag: 'adjective' },
      { no: 'Begge forslagene har sine klare fordeler.', en: 'Both proposals have their clear advantages.', word: 'fordel', meaning: 'advantage / benefit', wrong: ['cost', 'risk', 'flaw'], tag: 'noun' },
      { no: 'Jeg angrer ikke på valget jeg tok i fjor.', en: 'I do not regret the choice I made last year.', word: 'i fjor', meaning: 'last year', wrong: ['next year', 'two years ago', 'this autumn'], tag: 'time' },
      { no: 'Det er viktig å ha en plan B i bakhånd.', en: 'It is important to have a plan B in reserve.', word: 'i bakhånd', meaning: 'in reserve / up one’s sleeve', wrong: ['out of sight', 'in public', 'by heart'], tag: 'idiom' },
    ]),
    buildLesson(5, 'Explaining Reasons', 'Because, since, due to, and therefore', [
      { no: 'Vi ble inne fordi det regnet hele dagen.', en: 'We stayed indoors because it rained all day.', word: 'fordi', meaning: 'because', wrong: ['although', 'unless', 'however'], tag: 'conjunction' },
      { no: 'På grunn av streiken ble mange fly innstilt.', en: 'Because of the strike, many flights were cancelled.', word: 'på grunn av', meaning: 'because of / due to', wrong: ['in spite of', 'instead of', 'apart from'], tag: 'preposition' },
      { no: 'Ettersom du allerede er her, kan vi begynne nå.', en: 'Since you are already here, we can begin now.', word: 'ettersom', meaning: 'since / as', wrong: ['until', 'whereas', 'otherwise'], tag: 'conjunction' },
      { no: 'Jeg var trøtt, og derfor gikk jeg tidlig hjem.', en: 'I was tired, and therefore I went home early.', word: 'derfor', meaning: 'therefore / so', wrong: ['besides', 'meanwhile', 'nonetheless'], tag: 'adverb' },
      { no: 'Grunnen til at jeg spør, er at jeg er nysgjerrig.', en: 'The reason I ask is that I am curious.', word: 'grunn', meaning: 'reason / cause', wrong: ['answer', 'habit', 'doubt'], tag: 'noun' },
      { no: 'Det skyldes sannsynligvis en liten feil i systemet.', en: 'It is probably due to a small error in the system.', word: 'å skyldes', meaning: 'to be due to / caused by', wrong: ['to prevent', 'to solve', 'to notice'], tag: 'verb' },
      { no: 'Takket være hjelpen din ble vi ferdige i tide.', en: 'Thanks to your help, we finished on time.', word: 'takket være', meaning: 'thanks to', wrong: ['regardless of', 'apart from', 'contrary to'], tag: 'phrase' },
      { no: 'Siden ingen andre ville gjøre det, tok jeg jobben.', en: 'Since nobody else wanted to do it, I took the job.', word: 'siden', meaning: 'since / as', wrong: ['before', 'even though', 'whenever'], tag: 'conjunction' },
      { no: 'Det førte til at vi måtte endre hele planen.', en: 'That led to us having to change the whole plan.', word: 'å føre til', meaning: 'to lead to / result in', wrong: ['to depend on', 'to belong to', 'to refer to'], tag: 'phrasal' },
      { no: 'Altså må vi finne en annen løsning.', en: 'So / thus we must find another solution.', word: 'altså', meaning: 'so / thus / in other words', wrong: ['seldom', 'almost', 'nearly'], tag: 'adverb' },
    ]),
    buildLesson(6, 'Comparisons & Preferences', 'Rather, more and more, and weighing things up', [
      { no: 'Jo mer jeg øver, desto lettere blir det.', en: 'The more I practise, the easier it gets.', word: 'jo ... desto', meaning: 'the ... the (comparison)', wrong: ['neither ... nor', 'both ... and', 'either ... or'], tag: 'grammar' },
      { no: 'Denne boka er mye mer spennende enn den forrige.', en: 'This book is much more exciting than the previous one.', word: 'forrige', meaning: 'previous / last', wrong: ['next', 'remaining', 'current'], tag: 'adjective' },
      { no: 'Sammenlignet med i fjor har prisene steget.', en: 'Compared with last year, prices have risen.', word: 'sammenlignet med', meaning: 'compared with', wrong: ['apart from', 'instead of', 'according to'], tag: 'phrase' },
      { no: 'Jeg vil heller gå en tur enn å se på TV.', en: 'I would rather go for a walk than watch telly.', word: 'heller ... enn', meaning: 'rather ... than', wrong: ['just as ... as', 'both ... and', 'not only ... but'], tag: 'grammar' },
      { no: 'Forskjellen mellom de to ordene er ganske liten.', en: 'The difference between the two words is fairly small.', word: 'forskjell', meaning: 'difference', wrong: ['similarity', 'meaning', 'connection'], tag: 'noun' },
      { no: 'Det blir stadig vanskeligere å finne billige billetter.', en: 'It is becoming increasingly difficult to find cheap tickets.', word: 'stadig', meaning: 'increasingly / constantly', wrong: ['barely', 'suddenly', 'rarely'], tag: 'adverb' },
      { no: 'På den ene siden er det praktisk, på den andre siden er det dyrt.', en: 'On the one hand it is practical; on the other hand it is expensive.', word: 'på den andre siden', meaning: 'on the other hand', wrong: ['first of all', 'in any case', 'at the same time'], tag: 'phrase' },
      { no: 'Hun snakker nesten like flytende som en innfødt.', en: 'She speaks almost as fluently as a native speaker.', word: 'flytende', meaning: 'fluently', wrong: ['hesitantly', 'loudly', 'formally'], tag: 'adverb' },
      { no: 'Dette er uten tvil den beste kaffen i byen.', en: 'This is without doubt the best coffee in town.', word: 'uten tvil', meaning: 'without doubt', wrong: ['by chance', 'in theory', 'as usual'], tag: 'phrase' },
      { no: 'I forhold til prisen er kvaliteten overraskende høy.', en: 'Relative to the price, the quality is surprisingly high.', word: 'i forhold til', meaning: 'relative to / compared to', wrong: ['because of', 'regardless of', 'in front of'], tag: 'phrase' },
    ]),
    buildLesson(7, 'News & Current Affairs', 'Articles, surveys, claims, and discussions', [
      { no: 'Har du lest den artikkelen i avisa i dag?', en: 'Have you read that article in the newspaper today?', word: 'avis', meaning: 'newspaper', wrong: ['magazine', 'letter', 'diary'], tag: 'media' },
      { no: 'En ny undersøkelse viser at folk leser mer enn før.', en: 'A new survey shows that people read more than before.', word: 'undersøkelse', meaning: 'survey / study', wrong: ['interview', 'debate', 'advertisement'], tag: 'noun' },
      { no: 'Journalisten påstår at tallene ikke stemmer.', en: 'The journalist claims that the figures do not add up.', word: 'å påstå', meaning: 'to claim / assert', wrong: ['to admit', 'to deny', 'to prove'], tag: 'verb' },
      { no: 'Det har vært mye debatt om dette temaet i det siste.', en: 'There has been a lot of debate about this topic lately.', word: 'i det siste', meaning: 'lately / recently', wrong: ['long ago', 'in future', 'every now and then'], tag: 'phrase' },
      { no: 'Regjeringen la fram et nytt forslag i går.', en: 'The government put forward a new proposal yesterday.', word: 'regjering', meaning: 'government', wrong: ['council', 'parliament', 'committee'], tag: 'noun' },
      { no: 'Ifølge eksperter vil utviklingen fortsette.', en: 'According to experts, the development will continue.', word: 'ifølge', meaning: 'according to', wrong: ['despite', 'without', 'amongst'], tag: 'preposition' },
      { no: 'Overskriften var litt misvisende, synes jeg.', en: 'The headline was a bit misleading, I think.', word: 'overskrift', meaning: 'headline', wrong: ['footnote', 'caption', 'column'], tag: 'noun' },
      { no: 'Det er viktig å sjekke kildene før man deler noe.', en: 'It is important to check the sources before sharing anything.', word: 'kilde', meaning: 'source', wrong: ['author', 'comment', 'rumour'], tag: 'noun' },
      { no: 'Utviklingen har skapt både håp og bekymring.', en: 'The development has created both hope and concern.', word: 'bekymring', meaning: 'concern / worry', wrong: ['relief', 'excitement', 'anger'], tag: 'noun' },
      { no: 'De fleste er opptatt av miljøet nå for tiden.', en: 'Most people are concerned about the environment nowadays.', word: 'nå for tiden', meaning: 'nowadays', wrong: ['back then', 'soon', 'once upon a time'], tag: 'phrase' },
    ]),
    buildLesson(8, 'Future Plans & Goals', 'Hoping, achieving, opportunities, and looking ahead', [
      { no: 'Jeg håper å kunne snakke norsk mye mer uanstrengt neste år.', en: 'I hope to be able to speak Norwegian much more effortlessly next year.', word: 'uanstrengt', meaning: 'effortlessly', wrong: ['nervously', 'slowly', 'loudly'], tag: 'adverb' },
      { no: 'Dette er en gyllen mulighet til å øve seg.', en: 'This is a golden opportunity to practise.', word: 'mulighet', meaning: 'opportunity / possibility', wrong: ['obligation', 'challenge', 'excuse'], tag: 'noun' },
      { no: 'Vi planlegger å pusse opp kjøkkenet til våren.', en: 'We are planning to do up the kitchen in the spring.', word: 'å pusse opp', meaning: 'to do up / renovate', wrong: ['to clean out', 'to move out', 'to rent out'], tag: 'British' },
      { no: 'Med litt tålmodighet kan man oppnå nesten hva som helst.', en: 'With a little patience, one can achieve almost anything.', word: 'å oppnå', meaning: 'to achieve / attain', wrong: ['to lose', 'to avoid', 'to postpone'], tag: 'verb' },
      { no: 'Jeg har som mål å lese én norsk bok i måneden.', en: 'I have a goal of reading one Norwegian book a month.', word: 'mål', meaning: 'goal / aim', wrong: ['habit', 'rule', 'wish'], tag: 'noun' },
      { no: 'Fremtiden ser lysere ut enn på lenge.', en: 'The future looks brighter than it has for a long time.', word: 'på lenge', meaning: 'for a long time (until now)', wrong: ['very soon', 'forever', 'just now'], tag: 'phrase' },
      { no: 'Det gjelder bare å ikke gi opp underveis.', en: 'The main thing is simply not to give up along the way.', word: 'å gi opp', meaning: 'to give up', wrong: ['to carry on', 'to speed up', 'to look back'], tag: 'phrasal' },
      { no: 'Jeg gleder meg til å se hvor langt jeg har kommet om et år.', en: 'I am looking forward to seeing how far I have come in a year.', word: 'å glede seg til', meaning: 'to look forward to', wrong: ['to worry about', 'to remember', 'to get used to'], tag: 'reflexive' },
      { no: 'Hun bestemte seg for å ta et nytt kurs til høsten.', en: 'She decided to take a new course in the autumn.', word: 'til høsten', meaning: 'this coming autumn', wrong: ['last autumn', 'every autumn', 'in spring'], tag: 'time' },
      { no: 'Små skritt hver dag gjør en stor forskjell.', en: 'Small steps every day make a big difference.', word: 'skritt', meaning: 'step', wrong: ['leap', 'pause', 'mistake'], tag: 'noun' },
    ]),
    topic3StoryLesson,
    topic3PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
