import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic1PronunciationLesson, topic1StoryLesson } from './topic1Extra';

const T = 'topic-1';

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
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['often', 'already', 'quite', 'rather'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['ofte', 'allerede', 'ganske', 'heller'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic1: Topic = {
  id: T,
  number: 1,
  title: 'Everyday Life & Chat',
  norskTitle: 'Hverdagsliv & Småprat',
  description: 'Routines, flats, shops, weather, food and natural everyday conversation.',
  accentColor: '#3B6E8C',
  lessons: [
    buildLesson(1, 'Mornings & Timing', 'Being on time, oversleeping, catching the bus', [
      { no: 'Jeg forsov meg i morges og rakk ikke bussen.', en: 'I overslept this morning and missed the bus.', word: 'å forsove seg', meaning: 'to oversleep', wrong: ['to fall asleep early', 'to wake up refreshed', 'to set an alarm'], tag: 'reflexive' },
      { no: 'Vi må skynde oss hvis vi skal komme i tide.', en: 'We must hurry if we are going to arrive on time.', word: 'i tide', meaning: 'on time / in time', wrong: ['too late', 'early morning', 'for a while'], tag: 'expression' },
      { no: 'Toget var ti minutter forsinket på grunn av snø.', en: 'The train was ten minutes late because of snow.', word: 'forsinket', meaning: 'delayed / late', wrong: ['cancelled', 'crowded', 'on schedule'], tag: 'travel' },
      { no: 'Jeg pleier å drikke en kopp te før jeg sjekker mobilen.', en: 'I usually drink a cup of tea before I check my mobile.', word: 'å pleie å', meaning: 'to usually do something', wrong: ['to refuse to', 'to forget to', 'to promise to'], tag: 'verb' },
      { no: 'Det tar omtrent tjue minutter å gå til sentrum.', en: 'It takes roughly twenty minutes to walk to the town centre.', word: 'omtrent', meaning: 'roughly / approximately', wrong: ['exactly', 'barely', 'seldom'], tag: 'adverb' },
      { no: 'Kan du minne meg på møtet klokken halv ti?', en: 'Can you remind me about the meeting at half past nine?', word: 'å minne på', meaning: 'to remind of', wrong: ['to remember', 'to forget', 'to postpone'], tag: 'phrasal' },
      { no: 'Jeg våknet før vekkerklokka ringte.', en: 'I woke up before the alarm clock rang.', word: 'vekkerklokke', meaning: 'alarm clock', wrong: ['wristwatch', 'doorbell', 'kitchen timer'], tag: 'noun' },
      { no: 'Hun er alltid ute i god tid før avgang.', en: 'She is always ready in good time before departure.', word: 'i god tid', meaning: 'in plenty of time', wrong: ['at the last minute', 'too early', 'every other day'], tag: 'expression' },
      { no: 'Vi rakk akkurat å kjøpe billetter før dørene stengte.', en: 'We just managed to buy tickets before the doors closed.', word: 'å rekke', meaning: 'to catch / to manage in time', wrong: ['to miss', 'to wait for', 'to hand over'], tag: 'verb' },
      { no: 'Resten av dagen gikk mye fortere enn forventet.', en: 'The rest of the day went much faster than expected.', word: 'enn forventet', meaning: 'than expected', wrong: ['as usual', 'without doubt', 'in advance'], tag: 'phrase' },
    ]),
    buildLesson(2, 'Around the Flat', 'Chores, tidying up, and everyday household bits', [
      { no: 'Jeg må rydde opp i stua før gjestene kommer.', en: 'I must tidy up the sitting room before the guests arrive.', word: 'stue', meaning: 'sitting room / lounge', wrong: ['hallway', 'attic', 'cellar'], tag: 'home' },
      { no: 'Kan du ta ut søpla når du går ut?', en: 'Can you take the rubbish out when you go out?', word: 'søppel', meaning: 'rubbish / bin waste', wrong: ['post', 'laundry', 'groceries'], tag: 'British' },
      { no: 'Heisen i blokka vår er ødelagt igjen.', en: 'The lift in our block of flats is broken again.', word: 'heis', meaning: 'lift / elevator', wrong: ['staircase', 'balcony', 'radiator'], tag: 'British' },
      { no: 'Jeg støvsugde teppet i går kveld.', en: 'I hoovered the rug yesterday evening.', extraEn: ['I vacuumed the rug yesterday evening.'], word: 'å støvsuge', meaning: 'to hoover / vacuum', wrong: ['to mop', 'to polish', 'to shake out'], tag: 'verb' },
      { no: 'Oppvaskmaskinen er full, så vi må tømme den.', en: 'The dishwasher is full, so we have to empty it.', word: 'oppvaskmaskin', meaning: 'dishwasher', wrong: ['washing machine', 'tumble dryer', 'fridge'], tag: 'home' },
      { no: 'Leiligheten ligger i tredje etasje med fin utsikt.', en: 'The flat is on the third floor with a lovely view.', word: 'leilighet', meaning: 'flat / apartment', wrong: ['detached house', 'cottage', 'garage'], tag: 'British' },
      { no: 'Jeg glemte å slå av lyset på badet.', en: 'I forgot to switch off the light in the bathroom.', word: 'å slå av', meaning: 'to switch off', wrong: ['to turn up', 'to plug in', 'to dim'], tag: 'phrasal' },
      { no: 'Vi trenger nye gardiner til soverommet.', en: 'We need new curtains for the bedroom.', word: 'gardiner', meaning: 'curtains', wrong: ['cushions', 'sheets', 'blinds'], tag: 'noun' },
      { no: 'Kranen på kjøkkenet drypper hele tiden.', en: 'The tap in the kitchen is dripping all the time.', word: 'kran', meaning: 'tap / faucet', wrong: ['sink', 'plug', 'kettle'], tag: 'British' },
      { no: 'Alt ser mye koseligere ut når vi tenner noen stearinlys.', en: 'Everything looks much cosier when we light a few candles.', word: 'stearinlys', meaning: 'candles', wrong: ['fairy lights', 'matches', 'lanterns'], tag: 'noun' },
    ]),
    buildLesson(3, 'Shops & Queues', 'Receipts, exchanges, sold-out items, and till chat', [
      { no: 'Beklager, denne genseren er dessverre utsolgt i din størrelse.', en: 'Sorry, this jumper is unfortunately sold out in your size.', word: 'utsolgt', meaning: 'sold out', wrong: ['on sale', 'reduced', 'reserved'], tag: 'shopping' },
      { no: 'Husk å ta vare på kvitteringen i tilfelle du vil bytte den.', en: 'Remember to keep the receipt in case you want to exchange it.', word: 'kvittering', meaning: 'receipt', wrong: ['price tag', 'carrier bag', 'voucher'], tag: 'noun' },
      { no: 'Det var en lang kø ved kassa, men det gikk raskt.', en: 'There was a long queue at the till, but it moved quickly.', word: 'kø', meaning: 'queue', wrong: ['aisle', 'entrance', 'shelf'], tag: 'British' },
      { no: 'Tar dere kort, eller må jeg betale kontant?', en: 'Do you take card, or do I have to pay in cash?', word: 'kontant', meaning: 'in cash', wrong: ['by invoice', 'in instalments', 'half price'], tag: 'payment' },
      { no: 'Jeg bare kikker litt rundt, takk.', en: 'I am just having a look round, thank you.', word: 'å kikke rundt', meaning: 'to browse / look round', wrong: ['to queue up', 'to pay now', 'to try on'], tag: 'phrase' },
      { no: 'Prøverommene ligger helt bakerst i butikken.', en: 'The changing rooms are right at the back of the shop.', word: 'prøverom', meaning: 'changing room', wrong: ['storeroom', 'checkout', 'window display'], tag: 'noun' },
      { no: 'Denne jakka var på tilbud til halv pris.', en: 'This jacket was on offer at half price.', word: 'på tilbud', meaning: 'on offer / on special', wrong: ['out of stock', 'full price', 'second-hand'], tag: 'phrase' },
      { no: 'Kan jeg få en pose til varene, vær så snill?', en: 'Could I have a bag for the shopping, please?', word: 'varer', meaning: 'goods / shopping items', wrong: ['coins', 'tickets', 'parcels'], tag: 'noun' },
      { no: 'Apoteket stenger klokken fem på lørdager.', en: 'The chemist closes at five o’clock on Saturdays.', word: 'apotek', meaning: 'chemist / pharmacy', wrong: ['bakery', 'newsagent', 'post office'], tag: 'British' },
      { no: 'Jeg angrer på at jeg ikke kjøpte den boka i går.', en: 'I regret that I did not buy that book yesterday.', word: 'å angre på', meaning: 'to regret', wrong: ['to look forward to', 'to rely on', 'to complain about'], tag: 'verb' },
    ]),
    buildLesson(4, 'Weather & Seasons', 'Autumn winds, icy pavements, and sudden downpours', [
      { no: 'Det er meldt kraftig regnskyll utover ettermiddagen.', en: 'Heavy downpours are forecast for later in the afternoon.', word: 'regnskyll', meaning: 'downpour / heavy shower', wrong: ['light drizzle', 'heatwave', 'morning mist'], tag: 'weather' },
      { no: 'Pass på, fortauet er veldig glatt i dag.', en: 'Watch out, the pavement is very slippery today.', word: 'fortau', meaning: 'pavement / footpath', wrong: ['motorway', 'bridge', 'roundabout'], tag: 'British' },
      { no: 'Høsten i Norge har utrolig klare farger.', en: 'Autumn in Norway has unbelievably vivid colours.', word: 'høst', meaning: 'autumn', wrong: ['spring', 'winter', 'midsummer'], tag: 'British' },
      { no: 'Det blåser så surt at jeg må ta på meg lue.', en: 'The wind is so biting that I need to put on a beanie.', word: 'sur vind', meaning: 'biting / raw wind', wrong: ['warm breeze', 'calm sea', 'humid air'], tag: 'weather' },
      { no: 'Himmelen var helt overskyet hele formiddagen.', en: 'The sky was completely overcast all morning.', word: 'overskyet', meaning: 'overcast', wrong: ['cloudless', 'starry', 'sultry'], tag: 'adjective' },
      { no: 'Endelig titter sola fram bak skyene.', en: 'At last the sun is peeking out from behind the clouds.', word: 'å titte fram', meaning: 'to peek out', wrong: ['to disappear', 'to freeze over', 'to pour down'], tag: 'verb' },
      { no: 'Det finnes ikke dårlig vær, bare dårlige klær.', en: 'There is no such thing as bad weather, only bad clothing.', word: 'klær', meaning: 'clothes / clothing', wrong: ['umbrellas', 'forecasts', 'boots'], tag: 'saying' },
      { no: 'Snøen begynte å smelte så fort sola kom fram.', en: 'The snow started to melt as soon as the sun came out.', word: 'å smelte', meaning: 'to melt', wrong: ['to freeze', 'to drift', 'to hail'], tag: 'verb' },
      { no: 'Vi fikk en skikkelig tordenstorm i går natt.', en: 'We had a proper thunderstorm last night.', word: 'tordenstorm', meaning: 'thunderstorm', wrong: ['blizzard', 'rainbow', 'frost'], tag: 'noun' },
      { no: 'Lufta føles frisk og kjølig etter regnet.', en: 'The air feels fresh and cool after the rain.', word: 'kjølig', meaning: 'cool / chilly', wrong: ['stuffy', 'boiling', 'damp'], tag: 'adjective' },
    ]),
    buildLesson(5, 'Food, Tea & Cafés', 'Recipes, biscuits, splitting the bill, and flavours', [
      { no: 'Vil du ha en kopp kaffe og noen kjeks?', en: 'Would you like a cup of coffee and some biscuits?', word: 'kjeks', meaning: 'biscuits / crackers', wrong: ['pancakes', 'buns', 'crisps'], tag: 'British' },
      { no: 'Jeg fulgte oppskriften, men hadde i litt ekstra hvitløk.', en: 'I followed the recipe, but added a bit of extra garlic.', word: 'oppskrift', meaning: 'recipe', wrong: ['menu', 'ingredient', 'bill'], tag: 'cooking' },
      { no: 'Kan vi få regningen, vær så snill?', en: 'Could we have the bill, please?', word: 'regning', meaning: 'bill / invoice', wrong: ['tip', 'change', 'tablecloth'], tag: 'British' },
      { no: 'Suppa trenger litt mer salt og nykvernet pepper.', en: 'The soup needs a little more salt and freshly ground pepper.', word: 'nykvernet', meaning: 'freshly ground', wrong: ['overcooked', 'deep-fried', 'pickled'], tag: 'cooking' },
      { no: 'Jeg er ganske mett nå, men har alltid plass til dessert.', en: 'I am quite full now, but always have room for pudding.', extraEn: ['I am quite full now, but always have room for dessert.'], word: 'mett', meaning: 'full / satisfied (after eating)', wrong: ['starving', 'thirsty', 'picky'], tag: 'adjective' },
      { no: 'De baker ferske kanelboller hver eneste morgen.', en: 'They bake fresh cinnamon buns every single morning.', word: 'kanelbolle', meaning: 'cinnamon bun', wrong: ['scone', 'doughnut', 'rye loaf'], tag: 'food' },
      { no: 'Skal vi dele på forretten?', en: 'Shall we share the starter?', word: 'forrett', meaning: 'starter', wrong: ['main course', 'side dish', 'tip'], tag: 'British' },
      { no: 'Maten var overraskende sterk, men utrolig god.', en: 'The food was surprisingly spicy, but amazingly good.', word: 'sterk (mat)', meaning: 'spicy / hot', wrong: ['bland', 'sour', 'burnt'], tag: 'adjective' },
      { no: 'Jeg foretrekker te uten sukker, men med litt melk.', en: 'I prefer tea without sugar, but with a drop of milk.', word: 'å foretrekke', meaning: 'to prefer', wrong: ['to avoid', 'to stir', 'to pour'], tag: 'verb' },
      { no: 'Kaféen på hjørnet har blitt mitt favorittsted.', en: 'The café on the corner has become my favourite spot.', word: 'favorittsted', meaning: 'favourite spot', wrong: ['meeting point', 'waiting room', 'crossroads'], tag: 'British' },
    ]),
    buildLesson(6, 'Neighbours & Polite Requests', 'Borrowing things, letting someone know, and kindness', [
      { no: 'Si ifra hvis musikken er for høy.', en: 'Let me know if the music is too loud.', word: 'å si ifra', meaning: 'to let someone know / speak up', wrong: ['to turn down', 'to apologise', 'to ignore'], tag: 'phrasal' },
      { no: 'Kan jeg få låne en stige av deg i ettermiddag?', en: 'May I borrow a ladder from you this afternoon?', word: 'å låne', meaning: 'to borrow / lend', wrong: ['to mend', 'to return', 'to swap'], tag: 'verb' },
      { no: 'Naboen vår passet katta mens vi var bortreist.', en: 'Our neighbour looked after the cat while we were away.', word: 'bortreist', meaning: 'away on a trip', wrong: ['moved out', 'busy', 'ill in bed'], tag: 'adjective' },
      { no: 'Unnskyld at jeg forstyrrer, har du et øyeblikk?', en: 'Sorry to bother you, do you have a moment?', word: 'å forstyrre', meaning: 'to disturb / bother', wrong: ['to interrupt', 'to invite', 'to thank'], tag: 'verb' },
      { no: 'Det gjør ingenting, ikke tenk på det.', en: 'It does not matter at all, do not worry about it.', word: 'det gjør ingenting', meaning: 'never mind / it does not matter', wrong: ['it is urgent', 'that is unfair', 'be careful'], tag: 'phrase' },
      { no: 'Hun er alltid hjelpsom og hyggelig å prate med.', en: 'She is always helpful and pleasant to chat with.', word: 'hjelpsom', meaning: 'helpful', wrong: ['stubborn', 'shy', 'impatient'], tag: 'adjective' },
      { no: 'Jeg leverer tilbake boka så fort jeg er ferdig med den.', en: 'I will return the book as soon as I have finished it.', word: 'å levere tilbake', meaning: 'to return / give back', wrong: ['to throw away', 'to misplace', 'to wrap up'], tag: 'phrasal' },
      { no: 'Takk for at du tok imot pakken for meg.', en: 'Thank you for taking in the parcel for me.', word: 'å ta imot', meaning: 'to receive / accept', wrong: ['to send back', 'to open up', 'to lose'], tag: 'phrasal' },
      { no: 'Vi bør kanskje sjekke postkassa før den blir helt full.', en: 'We ought perhaps to check the postbox before it gets completely full.', word: 'postkasse', meaning: 'postbox / letterbox', wrong: ['doorbell', 'noticeboard', 'parcel locker'], tag: 'British' },
      { no: 'Bryr du deg om jeg åpner vinduet litt?', en: 'Do you mind if I open the window a little?', word: 'å bry seg om', meaning: 'to mind / care about', wrong: ['to complain about', 'to stare at', 'to agree with'], tag: 'verb' },
    ]),
    buildLesson(7, 'Changing Plans', 'Postponing, turning up, and changing your mind', [
      { no: 'Jeg har ombestemt meg og blir hjemme i kveld.', en: 'I have changed my mind and am staying at home tonight.', word: 'å ombestemme seg', meaning: 'to change one’s mind', wrong: ['to make a promise', 'to rush off', 'to get lost'], tag: 'reflexive' },
      { no: 'Vi må dessverre utsette møtet til neste uke.', en: 'We unfortunately have to postpone the meeting until next week.', word: 'å utsette', meaning: 'to postpone / put off', wrong: ['to bring forward', 'to cancel', 'to attend'], tag: 'verb' },
      { no: 'Han dukket plutselig opp uten å ha sagt fra på forhånd.', en: 'He suddenly turned up without letting us know in advance.', word: 'å dukke opp', meaning: 'to turn up / appear', wrong: ['to vanish', 'to ring ahead', 'to walk out'], tag: 'phrasal' },
      { no: 'Passer det for deg hvis vi tar det på torsdag i stedet?', en: 'Does it suit you if we do it on Thursday instead?', word: 'i stedet', meaning: 'instead', wrong: ['at once', 'in fact', 'altogether'], tag: 'adverb' },
      { no: 'Avtalen vår står fortsatt ved lag, ikke sant?', en: 'Our arrangement still stands, does it not?', word: 'avtale', meaning: 'arrangement / appointment', wrong: ['excuse', 'argument', 'guess'], tag: 'noun' },
      { no: 'Det kom noe i veien, så jeg måtte avlyse.', en: 'Something came up, so I had to cancel.', word: 'å avlyse', meaning: 'to cancel', wrong: ['to confirm', 'to reschedule', 'to repeat'], tag: 'verb' },
      { no: 'Jeg er litt fleksibel i morgen ettermiddag.', en: 'I am fairly flexible tomorrow afternoon.', word: 'fleksibel', meaning: 'flexible', wrong: ['exhausted', 'booked up', 'impatient'], tag: 'adjective' },
      { no: 'La oss ta det som det kommer i helgen.', en: 'Let us take it as it comes at the weekend.', word: 'som det kommer', meaning: 'as it comes', wrong: ['step by step', 'by heart', 'on purpose'], tag: 'idiom' },
      { no: 'Har du allerede lagt planer for påsken?', en: 'Have you already made plans for Easter?', word: 'påske', meaning: 'Easter', wrong: ['Christmas', 'Whitsun', 'New Year'], tag: 'noun' },
      { no: 'Det er helt opp til deg hva vi gjør.', en: 'It is completely up to you what we do.', word: 'opp til deg', meaning: 'up to you', wrong: ['out of reach', 'beside the point', 'against the rules'], tag: 'phrase' },
    ]),
    buildLesson(8, 'Small Talk & Reactions', 'Natural Norwegian fillers, surprise, and warmth', [
      { no: 'Jøss, det hadde jeg virkelig ikke trodd!', en: 'Goodness, I really would not have thought that!', word: 'jøss', meaning: 'goodness / gosh / wow', wrong: ['nonsense', 'farewell', 'congratulations'], tag: 'interjection' },
      { no: 'Tuller du med meg, eller er det sant?', en: 'Are you joking with me, or is it true?', word: 'å tulle', meaning: 'to joke / kid', wrong: ['to whisper', 'to boast', 'to argue'], tag: 'verb' },
      { no: 'Heldigvis gikk alt mye bedre enn vi fryktet.', en: 'Fortunately, everything went much better than we feared.', word: 'heldigvis', meaning: 'fortunately / luckily', wrong: ['unfortunately', 'supposedly', 'suddenly'], tag: 'adverb' },
      { no: 'Egentlig hadde jeg tenkt å legge meg tidlig.', en: 'Actually, I had intended to go to bed early.', word: 'egentlig', meaning: 'actually / really', wrong: ['eventually', 'obviously', 'rarely'], tag: 'adverb' },
      { no: 'For å være helt ærlig, så aner jeg ikke.', en: 'To be completely honest, I have no idea.', word: 'å ane', meaning: 'to have an inkling / know', wrong: ['to hope', 'to pretend', 'to notice'], tag: 'verb' },
      { no: 'Så hyggelig å se deg igjen etter så lang tid!', en: 'How lovely to see you again after such a long time!', word: 'hyggelig', meaning: 'lovely / pleasant', wrong: ['awkward', 'tiring', 'strange'], tag: 'adjective' },
      { no: 'Det gir jo faktisk veldig god mening.', en: 'That actually makes very good sense.', word: 'å gi mening', meaning: 'to make sense', wrong: ['to cause trouble', 'to waste time', 'to raise doubts'], tag: 'phrase' },
      { no: 'Ikke sant? Det er akkurat det jeg mener.', en: 'Is it not? That is exactly what I mean.', word: 'ikke sant', meaning: 'right? / isn’t it?', wrong: ['not at all', 'never mind', 'by no means'], tag: 'tag' },
      { no: 'Det var synd at du ikke kunne bli med.', en: 'It was a pity that you could not join us.', word: 'det var synd', meaning: 'that is a pity / shame', wrong: ['that is brilliant', 'that is odd', 'that is fine'], tag: 'phrase' },
      { no: 'Uansett hvordan det går, har vi lært mye.', en: 'Regardless of how it goes, we have learnt a lot.', word: 'uansett', meaning: 'regardless / anyway', wrong: ['meanwhile', 'otherwise', 'therefore'], tag: 'adverb' },
    ]),
    topic1StoryLesson,
    topic1PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
