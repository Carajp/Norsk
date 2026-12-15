import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic5PronunciationLesson, topic5StoryLesson } from './topic5Extra';

const T = 'topic-5';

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
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['always', 'quite', 'simply', 'though'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['alltid', 'ganske', 'bare', 'skjønt'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic5: Topic = {
  id: T,
  number: 5,
  title: 'Culture, Leisure & Social Life',
  norskTitle: 'Kultur & Fritid',
  description: 'Invitations, cinema, books, hobbies, friendship, humour, and cosy weekends.',
  accentColor: '#7B5E7B',
  lessons: [
    buildLesson(1, 'Invitations & Hosting', 'Inviting friends, bringing something, and being a guest', [
      { no: 'Har du lyst til å komme over på middag på fredag?', en: 'Would you like to come over for dinner on Friday?', word: 'å ha lyst til', meaning: 'to feel like / want to', wrong: ['to have to', 'to forget to', 'to dare to'], tag: 'phrase' },
      { no: 'Skal jeg ta med en flaske vin eller noe til dessert?', en: 'Shall I bring a bottle of wine or something for pudding?', extraEn: ['Shall I bring a bottle of wine or something for dessert?'], word: 'å ta med', meaning: 'to bring along', wrong: ['to leave behind', 'to fetch', 'to wrap'], tag: 'phrasal' },
      { no: 'Verten laget en helt fantastisk fiskesuppe.', en: 'The host made an absolutely fantastic fish soup.', word: 'vert', meaning: 'host', wrong: ['guest', 'waiter', 'chef'], tag: 'noun' },
      { no: 'Takk for sist! Det var så koselig på lørdag.', en: 'Thank you for last time! It was so cosy on Saturday.', word: 'takk for sist', meaning: 'thanks for last time (polite greeting)', wrong: ['see you soon', 'safe journey', 'cheers'], tag: 'culture' },
      { no: 'Bare sett deg godt til rette i sofaen.', en: 'Just make yourself comfortable on the sofa.', word: 'å sette seg til rette', meaning: 'to make oneself comfortable', wrong: ['to stand up', 'to tidy up', 'to hurry off'], tag: 'reflexive' },
      { no: 'Vi ble sittende og prate til langt på natt.', en: 'We ended up sitting and chatting until late into the night.', word: 'til langt på natt', meaning: 'until late into the night', wrong: ['at crack of dawn', 'all afternoon', 'for five minutes'], tag: 'phrase' },
      { no: 'Du trenger ikke ta med noen ting, bare deg selv.', en: 'You do not need to bring anything, just yourself.', word: 'noen ting', meaning: 'anything', wrong: ['everything', 'nothing', 'something else'], tag: 'phrase' },
      { no: 'Det er så trivelig når hele gjengen samles.', en: 'It is so lovely when the whole gang gathers.', word: 'trivelig', meaning: 'pleasant / cosy / friendly', wrong: ['awkward', 'noisy', 'formal'], tag: 'adjective' },
      { no: 'Jeg må beklage, men jeg rekker det dessverre ikke i kveld.', en: 'I must apologise, but I unfortunately cannot make it tonight.', word: 'å beklage', meaning: 'to apologise / regret', wrong: ['to celebrate', 'to insist', 'to promise'], tag: 'verb' },
      { no: 'Vi må snart finne en ny dato for å treffes.', en: 'We must soon find a new date to meet up.', word: 'å treffes', meaning: 'to meet up', wrong: ['to part ways', 'to phone', 'to write'], tag: 'verb' },
    ]),
    buildLesson(2, 'Cinema, Books & Telly', 'Films, novels, reviews, and gripping plots', [
      { no: 'Skal vi gå på kino og se den nye norske filmen?', en: 'Shall we go to the cinema and see the new Norwegian film?', word: 'kino', meaning: 'cinema', wrong: ['theatre', 'gallery', 'library'], tag: 'British' },
      { no: 'Jeg leser en utrolig spennende kriminalroman for tiden.', en: 'I am reading an unbelievably gripping crime novel at the moment.', word: 'spennende', meaning: 'exciting / gripping', wrong: ['predictable', 'dull', 'confusing'], tag: 'adjective' },
      { no: 'Anmeldelsen i avisa ga serien fem av seks på terningen.', en: 'The review in the paper gave the series five out of six on the die.', word: 'anmeldelse', meaning: 'review', wrong: ['interview', 'trailer', 'spoiler'], tag: 'noun' },
      { no: 'Hovedpersonen i boka minner meg om en gammel venn.', en: 'The main character in the book reminds me of an old friend.', word: 'hovedperson', meaning: 'main character', wrong: ['author', 'narrator', 'publisher'], tag: 'noun' },
      { no: 'Ikke avslør slutten, jeg har ikke sett siste episode ennå!', en: 'Do not give away the ending; I have not seen the last episode yet!', word: 'å avsløre', meaning: 'to reveal / give away', wrong: ['to skip', 'to film', 'to rewrite'], tag: 'verb' },
      { no: 'Jeg foretrekker engelske undertekster når jeg ser på NRK.', en: 'I prefer English subtitles when I watch NRK.', word: 'undertekst', meaning: 'subtitle', wrong: ['voiceover', 'credits', 'script'], tag: 'noun' },
      { no: 'Handlingen foregår i en liten kystby på 1970-tallet.', en: 'The plot takes place in a small coastal town in the 1970s.', word: 'handling', meaning: 'plot / storyline', wrong: ['title', 'cover', 'chapter'], tag: 'noun' },
      { no: 'Den dokumentaren fikk meg virkelig til å tenke.', en: 'That documentary really made me think.', word: 'å få noen til å', meaning: 'to make someone (do something)', wrong: ['to stop someone from', 'to ask someone to', 'to allow someone to'], tag: 'grammar' },
      { no: 'Jeg klarte rett og slett ikke å legge fra meg boka.', en: 'I simply could not put the book down.', word: 'rett og slett', meaning: 'simply / downright', wrong: ['hardly', 'almost', 'occasionally'], tag: 'idiom' },
      { no: 'Har du noen gode boktips til ferien?', en: 'Do you have any good book recommendations for the holiday?', word: 'boktips', meaning: 'book recommendation', wrong: ['bookmark', 'bookshop', 'book club'], tag: 'noun' },
    ]),
    buildLesson(3, 'Music, Concerts & Museums', 'Atmosphere, tickets, exhibitions, and live music', [
      { no: 'Stemningen på konserten var helt elektrisk.', en: 'The atmosphere at the concert was completely electric.', word: 'stemning', meaning: 'atmosphere / mood', wrong: ['volume', 'lighting', 'stage'], tag: 'noun' },
      { no: 'Vi må skynde oss før billettene blir utsolgt.', en: 'We must hurry before the tickets sell out.', word: 'billett', meaning: 'ticket', wrong: ['programme', 'seat', 'cloakroom'], tag: 'noun' },
      { no: 'Utstillingen på Munchmuseet varer helt til oktober.', en: 'The exhibition at the Munch Museum runs right until October.', word: 'utstilling', meaning: 'exhibition', wrong: ['guided tour', 'gift shop', 'lecture'], tag: 'noun' },
      { no: 'Hun spiller både fiolin og piano i et lite orkester.', en: 'She plays both violin and piano in a small orchestra.', word: 'begge / både ... og', meaning: 'both ... and', wrong: ['neither ... nor', 'either ... or', 'not only'], tag: 'grammar' },
      { no: 'Jeg liker best rolig folkemusikk når jeg leser.', en: 'I best like calm folk music when I am reading.', word: 'folkemusikk', meaning: 'folk music', wrong: ['brass band', 'opera', 'jazz'], tag: 'noun' },
      { no: 'Publikum klappet så lenge at bandet kom tilbake.', en: 'The audience clapped for so long that the band came back.', word: 'publikum', meaning: 'audience', wrong: ['conductor', 'choir', 'stagehand'], tag: 'noun' },
      { no: 'Det gamle maleriet hang i en vakker treramme.', en: 'The old painting hung in a beautiful wooden frame.', word: 'maleri', meaning: 'painting', wrong: ['sculpture', 'photograph', 'sketch'], tag: 'noun' },
      { no: 'Vi kjøpte programmet i pausen.', en: 'We bought the programme during the interval.', word: 'pause', meaning: 'interval / break', wrong: ['encore', 'rehearsal', 'opening night'], tag: 'British' },
      { no: 'Akustikken i den nye salen er imponerende.', en: 'The acoustics in the new hall are impressive.', word: 'imponerende', meaning: 'impressive', wrong: ['disappointing', 'ordinary', 'crowded'], tag: 'adjective' },
      { no: 'Har du noen gang vært på festival i Norge?', en: 'Have you ever been to a festival in Norway?', word: 'noen gang', meaning: 'ever', wrong: ['never', 'always', 'soon'], tag: 'adverb' },
    ]),
    buildLesson(4, 'Celebrations & Traditions', 'Birthdays, toasts, 17th May, and congratulations', [
      { no: 'Gratulerer så mye med dagen!', en: 'Happy birthday! / Many congratulations on your day!', word: 'gratulerer med dagen', meaning: 'happy birthday', wrong: ['happy new year', 'good luck', 'well done'], tag: 'phrase' },
      { no: 'La oss heve glassene og si skål!', en: 'Let us raise our glasses and say cheers!', word: 'skål', meaning: 'cheers!', wrong: ['welcome', 'bon appétit', 'bless you'], tag: 'culture' },
      { no: 'Syttende mai feires med tog, is og bunad.', en: 'The seventeenth of May is celebrated with parades, ice cream and bunad.', word: 'å feire', meaning: 'to celebrate', wrong: ['to decorate', 'to remember', 'to invite'], tag: 'verb' },
      { no: 'Vi sang bursdagssangen før vi spiste bløtkake.', en: 'We sang the birthday song before we ate cream sponge cake.', word: 'bløtkake', meaning: 'cream sponge cake', wrong: ['apple pie', 'waffle', 'gingerbread'], tag: 'culture' },
      { no: 'I desember baker mange nordmenn sju slag til jul.', en: 'In December, many Norwegians bake seven kinds of biscuits for Christmas.', word: 'jul', meaning: 'Christmas', wrong: ['Easter', 'Whitsun', 'Midsummer'], tag: 'culture' },
      { no: 'Det er en gammel tradisjon i familien vår.', en: 'It is an old tradition in our family.', word: 'tradisjon', meaning: 'tradition', wrong: ['surprise', 'secret', 'rule'], tag: 'noun' },
      { no: 'Jeg kjøpte en liten gave og skrev et kort.', en: 'I bought a small present and wrote a card.', word: 'gave', meaning: 'present / gift', wrong: ['envelope', 'ribbon', 'receipt'], tag: 'noun' },
      { no: 'Alle var pyntet i sine fineste klær.', en: 'Everyone was dressed up in their finest clothes.', word: 'å pynte seg', meaning: 'to dress up', wrong: ['to undress', 'to hurry up', 'to warm up'], tag: 'reflexive' },
      { no: 'Godt nyttår! Måtte det nye året bringe mye glede.', en: 'Happy New Year! May the new year bring much joy.', word: 'glede', meaning: 'joy / happiness', wrong: ['luck', 'peace', 'wealth'], tag: 'noun' },
      { no: 'Det ble en minnerik kveld for oss alle.', en: 'It became a memorable evening for all of us.', word: 'minnerik', meaning: 'memorable', wrong: ['tiring', 'quiet', 'expensive'], tag: 'adjective' },
    ]),
    buildLesson(5, 'Hobbies & Crafts', 'Knitting, gardening, painting, and patience', [
      { no: 'Hun elsker å strikke varme ullgensere om vinteren.', en: 'She loves knitting warm woollen jumpers in the winter.', word: 'å strikke', meaning: 'to knit', wrong: ['to sew', 'to weave', 'to crochet'], tag: 'craft' },
      { no: 'Hagearbeid får meg alltid til å slappe av.', en: 'Gardening always makes me relax.', word: 'hagearbeid', meaning: 'gardening', wrong: ['housework', 'woodwork', 'needlework'], tag: 'noun' },
      { no: 'Det krever mye tålmodighet å lære et nytt språk.', en: 'It requires a lot of patience to learn a new language.', word: 'tålmodighet', meaning: 'patience', wrong: ['talent', 'courage', 'memory'], tag: 'noun' },
      { no: 'Jeg har begynt å male med akvarell i helgene.', en: 'I have started painting with watercolours at the weekends.', word: 'akvarell', meaning: 'watercolour', wrong: ['oil paint', 'charcoal', 'chalk'], tag: 'art' },
      { no: 'Vi løser ofte kryssord sammen over morgenkaffen.', en: 'We often do crosswords together over morning coffee.', word: 'kryssord', meaning: 'crossword', wrong: ['jigsaw', 'card game', 'quiz'], tag: 'noun' },
      { no: 'Har du en hobby som du brenner skikkelig for?', en: 'Do you have a hobby that you feel really passionate about?', word: 'å brenne for', meaning: 'to be passionate about', wrong: ['to be bored by', 'to be tired of', 'to worry about'], tag: 'idiom' },
      { no: 'Jeg liker å bake surdeigsbrød på søndager.', en: 'I like baking sourdough bread on Sundays.', word: 'surdeigsbrød', meaning: 'sourdough bread', wrong: ['rye crispbread', 'fruit loaf', 'roll'], tag: 'food' },
      { no: 'Alt utstyret ligger i skapet i gangen.', en: 'All the equipment is in the cupboard in the hall.', word: 'utstyr', meaning: 'equipment / gear', wrong: ['furniture', 'rubbish', 'laundry'], tag: 'noun' },
      { no: 'Det er utrolig tilfredsstillende å lage noe med hendene.', en: 'It is unbelievably satisfying to make something with one’s hands.', word: 'tilfredsstillende', meaning: 'satisfying', wrong: ['exhausting', 'messy', 'expensive'], tag: 'adjective' },
      { no: 'Øvelse gjør mester, som man pleier å si.', en: 'Practice makes perfect, as people usually say.', word: 'øvelse gjør mester', meaning: 'practice makes perfect', wrong: ['better late than never', 'haste makes waste', 'easy come, easy go'], tag: 'saying' },
    ]),
    buildLesson(6, 'Friendship & Keeping in Touch', 'Missing friends, trusting, and catching up', [
      { no: 'Vi prøver å holde kontakten selv om vi bor langt fra hverandre.', en: 'We try to keep in touch even though we live far apart.', word: 'å holde kontakten', meaning: 'to keep in touch', wrong: ['to lose track', 'to fall out', 'to move away'], tag: 'phrase' },
      { no: 'Jeg savner de lange samtalene våre på kafé.', en: 'I miss our long conversations at the café.', word: 'å savne', meaning: 'to miss (someone/something)', wrong: ['to forget', 'to avoid', 'to remember'], tag: 'verb' },
      { no: 'Hun er en venn jeg alltid kan stole på.', en: 'She is a friend I can always rely on.', word: 'å stole på', meaning: 'to trust / rely on', wrong: ['to argue with', 'to look after', 'to agree with'], tag: 'phrasal' },
      { no: 'Det var så godt å ta en skikkelig prat igjen.', en: 'It was so good to have a proper chat again.', word: 'prat', meaning: 'chat / talk', wrong: ['row', 'speech', 'promise'], tag: 'noun' },
      { no: 'Vi har kjent hverandre helt siden studietiden.', en: 'We have known each other right since university days.', word: 'hverandre', meaning: 'each other', wrong: ['ourselves', 'someone else', 'everyone'], tag: 'pronoun' },
      { no: 'Kan du hilse så mye til familien din fra meg?', en: 'Can you give my warmest regards to your family?', word: 'å hilse til', meaning: 'to send regards to / say hello to', wrong: ['to wave at', 'to visit', 'to thank'], tag: 'phrase' },
      { no: 'Det føles som om vi aldri har vært borte fra hverandre.', en: 'It feels as if we have never been apart.', word: 'som om', meaning: 'as if / as though', wrong: ['even though', 'because of', 'in case'], tag: 'conjunction' },
      { no: 'Han stilte alltid opp når noen trengte hjelp.', en: 'He always showed up to help when someone needed a hand.', word: 'å stille opp', meaning: 'to step up / show up to help', wrong: ['to back out', 'to stand back', 'to give up'], tag: 'phrasal' },
      { no: 'Gode venner vokser ikke på trær.', en: 'Good friends do not grow on trees.', word: 'å vokse', meaning: 'to grow', wrong: ['to fade', 'to gather', 'to fall'], tag: 'idiom' },
      { no: 'Jeg setter utrolig stor pris på vennskapet vårt.', en: 'I appreciate our friendship enormously.', word: 'å sette pris på', meaning: 'to appreciate', wrong: ['to take for granted', 'to envy', 'to question'], tag: 'idiom' },
    ]),
    buildLesson(7, 'Humour & Irony', 'Jokes, teasing, laughing, and being serious', [
      { no: 'Ikke ta det så alvorlig, det var bare en spøk!', en: 'Do not take it so seriously; it was only a joke!', word: 'spøk', meaning: 'joke', wrong: ['rumour', 'complaint', 'truth'], tag: 'noun' },
      { no: 'Jeg tror han var litt ironisk da han sa det.', en: 'I think he was being a bit ironic when he said that.', word: 'ironisk', meaning: 'ironic', wrong: ['sincere', 'angry', 'nervous'], tag: 'adjective' },
      { no: 'Vi lo så mye at vi nesten fikk vondt i magen.', en: 'We laughed so much that our tummies almost hurt.', word: 'å le', meaning: 'to laugh', wrong: ['to smile', 'to sigh', 'to whisper'], tag: 'verb' },
      { no: 'Hun har en veldig tørr og herlig humor.', en: 'She has a very dry and lovely sense of humour.', word: 'tørr humor', meaning: 'dry humour', wrong: ['bad temper', 'loud laugh', 'short memory'], tag: 'British' },
      { no: 'Det er sunt å kunne le av seg selv av og til.', en: 'It is healthy to be able to laugh at oneself now and then.', word: 'sunt', meaning: 'healthy', wrong: ['odd', 'rude', 'risky'], tag: 'adjective' },
      { no: 'Jeg skjønte ikke poenget med vitsen før etterpå.', en: 'I did not get the point of the joke until afterwards.', word: 'vits', meaning: 'joke / gag', wrong: ['riddle', 'story', 'hint'], tag: 'noun' },
      { no: 'Han sa det med et lurt smil om munnen.', en: 'He said it with a sly smile on his face.', word: 'lur', meaning: 'sly / clever / cunning', wrong: ['sad', 'nervous', 'tired'], tag: 'adjective' },
      { no: 'Slutt å erte meg, du vet at jeg prøver!', en: 'Stop teasing me, you know that I am trying!', word: 'å erte', meaning: 'to tease', wrong: ['to praise', 'to scold', 'to interrupt'], tag: 'verb' },
      { no: 'Det var rett og slett komisk å se på.', en: 'It was downright comical to watch.', word: 'komisk', meaning: 'comical / funny', wrong: ['tragic', 'boring', 'awkward'], tag: 'adjective' },
      { no: 'Et godt smil gjør dagen litt lettere.', en: 'A good smile makes the day a little lighter.', word: 'smil', meaning: 'smile', wrong: ['frown', 'glance', 'nod'], tag: 'noun' },
    ]),
    buildLesson(8, 'Weekends & Unwinding', 'Cosy evenings, enjoying life, and slow Sundays', [
      { no: 'Endelig er det helg! Nå skal vi bare kose oss.', en: 'At last it is the weekend! Now we are just going to enjoy ourselves.', word: 'å kose seg', meaning: 'to have a lovely/cosy time', wrong: ['to rush around', 'to work hard', 'to complain'], tag: 'culture' },
      { no: 'Jeg elsker fredagskvelder med god mat og ingen vekkerklokke.', en: 'I love Friday evenings with good food and no alarm clock.', word: 'fredagskveld', meaning: 'Friday evening', wrong: ['Monday morning', 'Sunday lunch', 'midweek'], tag: 'noun' },
      { no: 'Vi nøt en lang frokost i ro og mak.', en: 'We enjoyed a long breakfast at our leisure.', word: 'i ro og mak', meaning: 'at one’s leisure / unhurriedly', wrong: ['in a rush', 'in secret', 'on the run'], tag: 'idiom' },
      { no: 'Det viktigste i helgen er å lade batteriene.', en: 'The main thing at the weekend is to recharge one’s batteries.', word: 'å lade batteriene', meaning: 'to recharge one’s batteries', wrong: ['to stay up late', 'to clean the house', 'to run errands'], tag: 'idiom' },
      { no: 'Søndag ettermiddag er perfekt for en stille lesestund.', en: 'Sunday afternoon is perfect for a quiet reading session.', word: 'lesestund', meaning: 'reading session / quiet read', wrong: ['shopping trip', 'phone call', 'meeting'], tag: 'noun' },
      { no: 'Jeg har ingen store planer, og det er akkurat slik jeg liker det.', en: 'I have no big plans, and that is just how I like it.', word: 'slik', meaning: 'like this / thus / such', wrong: ['otherwise', 'never', 'seldom'], tag: 'adverb' },
      { no: 'En varm kopp kakao gjør susen på en kald kveld.', en: 'A warm mug of hot chocolate does the trick on a cold evening.', word: 'å gjøre susen', meaning: 'to do the trick', wrong: ['to make a mess', 'to take ages', 'to cost a fortune'], tag: 'idiom' },
      { no: 'La oss bare nyte øyeblikket uten å se på klokka.', en: 'Let us just enjoy the moment without looking at the clock.', word: 'øyeblikk', meaning: 'moment', wrong: ['hour', 'weekend', 'season'], tag: 'noun' },
      { no: 'Helgen gikk altfor fort, som vanlig.', en: 'The weekend went far too fast, as usual.', word: 'som vanlig', meaning: 'as usual', wrong: ['for once', 'by surprise', 'in advance'], tag: 'phrase' },
      { no: 'God helg, og kos deg masse!', en: 'Have a lovely weekend, and enjoy yourself!', word: 'god helg', meaning: 'have a good weekend', wrong: ['safe travels', 'sleep tight', 'see you tomorrow'], tag: 'phrase' },
    ]),
    topic5StoryLesson,
    topic5PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
