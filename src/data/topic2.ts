import { Topic } from '../types';
import { conversationLesson, enToNo, noToEn, vocab } from './builders';
import { topic2PronunciationLesson, topic2StoryLesson } from './topic2Extra';

const T = 'topic-2';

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
      noToEn(`${L}-ne-${i + 1}`, T, L, it.no, it.en, it.extraEn ?? [], it.distEn ?? ['always', 'nearly', 'simply', 'though'], it.tag)
    ),
    ...items.map((it, i) =>
      enToNo(`${L}-en-${i + 1}`, T, L, it.en, it.no, it.extraNo ?? [], it.distNo ?? ['alltid', 'nesten', 'bare', 'skjønt'], it.tag)
    ),
    ...items.map((it, i) =>
      vocab(`${L}-vb-${i + 1}`, T, L, `What does «${it.word}» mean?`, it.word, it.meaning, it.wrong, it.tag)
    ),
  ];
  return { id: L, topicId: T, number: num, title, subtitle, questions };
}

export const topic2: Topic = {
  id: T,
  number: 2,
  title: 'Travel & Getting Around',
  norskTitle: 'Reise & Underveis',
  description: 'Trains, driving, hotels, directions, airports, and Norwegian cabin trips.',
  accentColor: '#4A7C59',
  lessons: [
    buildLesson(1, 'Trains & Timetables', 'Platforms, delays, changing trains, and fares', [
      { no: 'Vi må bytte tog i Drammen før vi kommer fram.', en: 'We have to change trains in Drammen before we arrive.', word: 'å bytte tog', meaning: 'to change trains', wrong: ['to miss the train', 'to book a seat', 'to board early'], tag: 'travel' },
      { no: 'Rutetabellen viser at neste ferge går om tjue minutter.', en: 'The timetable shows that the next ferry leaves in twenty minutes.', word: 'rutetabell', meaning: 'timetable', wrong: ['ticket office', 'route map', 'platform sign'], tag: 'British' },
      { no: 'Toget til Bergen går fra spor nummer fire.', en: 'The train to Bergen leaves from platform number four.', word: 'spor', meaning: 'platform / track', wrong: ['carriage', 'waiting room', 'exit'], tag: 'travel' },
      { no: 'Enkeltbilletter er ofte dyrere enn periodekort.', en: 'Single tickets are often dearer than season passes.', extraEn: ['Single tickets are often more expensive than season passes.'], word: 'enkeltbillett', meaning: 'single ticket', wrong: ['return ticket', 'group ticket', 'seat reservation'], tag: 'British' },
      { no: 'Konduktøren sjekket billettene rett etter avgang.', en: 'The guard checked the tickets straight after departure.', word: 'avgang', meaning: 'departure', wrong: ['arrival', 'delay', 'stopover'], tag: 'noun' },
      { no: 'Er det ledige seter i den stille vogna?', en: 'Are there free seats in the quiet carriage?', word: 'vogn', meaning: 'carriage', wrong: ['engine', 'luggage rack', 'buffet'], tag: 'British' },
      { no: 'Bussen kjører hvert kvarter hele dagen.', en: 'The bus runs every quarter of an hour all day.', word: 'hvert kvarter', meaning: 'every quarter of an hour', wrong: ['every half hour', 'once an hour', 'twice a day'], tag: 'time' },
      { no: 'Vi må validere billetten før vi går om bord.', en: 'We have to validate the ticket before we go on board.', word: 'om bord', meaning: 'on board', wrong: ['at the gate', 'underneath', 'ashore'], tag: 'phrase' },
      { no: 'På grunn av signalfeil er det dessverre buss for tog.', en: 'Due to a signalling fault, there is unfortunately a rail replacement bus.', word: 'signalfeil', meaning: 'signalling fault', wrong: ['power cut', 'roadworks', 'heavy fog'], tag: 'travel' },
      { no: 'Turen langs fjorden var verdt hver eneste krone.', en: 'The journey along the fjord was worth every single krone.', word: 'verdt', meaning: 'worth', wrong: ['cheaper than', 'longer than', 'included in'], tag: 'adjective' },
    ]),
    buildLesson(2, 'Driving & Petrol Stations', 'Motorways, roundabouts, fuel, and parking', [
      { no: 'Vi må stoppe på neste bensinstasjon og fylle bensin.', en: 'We must stop at the next petrol station and fill up with petrol.', word: 'bensinstasjon', meaning: 'petrol station', wrong: ['car park', 'toll booth', 'garage'], tag: 'British' },
      { no: 'Ta til venstre i rundkjøringen etter brua.', en: 'Turn left at the roundabout after the bridge.', word: 'rundkjøring', meaning: 'roundabout', wrong: ['crossroads', 'traffic lights', 'slip road'], tag: 'British' },
      { no: 'Det var tett trafikk inn mot byen i rushtiden.', en: 'There was heavy traffic heading into town during rush hour.', word: 'rushtid', meaning: 'rush hour', wrong: ['midnight', 'bank holiday', 'speed limit'], tag: 'noun' },
      { no: 'Jeg fikk en parkeringsbot fordi jeg glemte å betale.', en: 'I got a parking fine because I forgot to pay.', word: 'parkeringsbot', meaning: 'parking fine / ticket', wrong: ['parking disc', 'toll receipt', 'petrol voucher'], tag: 'noun' },
      { no: 'Fartsgrensen her er åtti kilometer i timen.', en: 'The speed limit here is eighty kilometres per hour.', word: 'fartsgrense', meaning: 'speed limit', wrong: ['braking distance', 'one-way street', 'motorway'], tag: 'noun' },
      { no: 'Vi kjørte gjennom verdens lengste veitunnel.', en: 'We drove through the longest road tunnel in the world.', word: 'veitunnel', meaning: 'road tunnel', wrong: ['mountain pass', 'ferry crossing', 'bypass'], tag: 'noun' },
      { no: 'Husk å sjekke dekkene før vinteren setter inn.', en: 'Remember to check the tyres before winter sets in.', word: 'dekk', meaning: 'tyre', wrong: ['windscreen', 'boot', 'bonnet'], tag: 'British' },
      { no: 'Lastebilen kjørte veldig sakte opp den bratte bakken.', en: 'The lorry drove very slowly up the steep hill.', word: 'lastebil', meaning: 'lorry / truck', wrong: ['campervan', 'tractor', 'coach'], tag: 'British' },
      { no: 'Legg bagasjen i bagasjerommet bak.', en: 'Put the luggage in the boot at the back.', word: 'bagasjerom', meaning: 'boot (of a car)', wrong: ['glovebox', 'roof rack', 'back seat'], tag: 'British' },
      { no: 'Vi tok en liten avstikker for å se den gamle kirka.', en: 'We took a little detour to see the old church.', word: 'avstikker', meaning: 'detour / side trip', wrong: ['shortcut', 'dead end', 'lay-by'], tag: 'noun' },
    ]),
    buildLesson(3, 'Hotels & Bookings', 'Checking in, breakfast included, and cancelling', [
      { no: 'Er frokost inkludert i prisen per natt?', en: 'Is breakfast included in the price per night?', word: 'inkludert', meaning: 'included', wrong: ['excluded', 'optional', 'prepaid'], tag: 'hotel' },
      { no: 'Jeg har bestilt et dobbeltrom med utsikt mot sjøen.', en: 'I have booked a double room with a view towards the sea.', word: 'å bestille', meaning: 'to book / order', wrong: ['to cancel', 'to extend', 'to unpack'], tag: 'verb' },
      { no: 'Vi måtte avbestille oppholdet på grunn av sykdom.', en: 'We had to cancel the stay due to illness.', word: 'å avbestille', meaning: 'to cancel a booking', wrong: ['to confirm', 'to upgrade', 'to check in'], tag: 'verb' },
      { no: 'Innsjekking er fra klokken tre på ettermiddagen.', en: 'Check-in is from three o’clock in the afternoon.', word: 'innsjekking', meaning: 'check-in', wrong: ['checkout', 'room service', 'reception'], tag: 'noun' },
      { no: 'Kan vi legge igjen koffertene i resepsjonen noen timer?', en: 'Can we leave our suitcases at reception for a few hours?', word: 'koffert', meaning: 'suitcase', wrong: ['rucksack', 'handbag', 'pillow'], tag: 'noun' },
      { no: 'Rommet var lyst, rent og overraskende stille.', en: 'The room was bright, clean and surprisingly quiet.', word: 'overraskende', meaning: 'surprisingly', wrong: ['disappointingly', 'unusually', 'barely'], tag: 'adverb' },
      { no: 'Vi foretrekker et lite gjestehus framfor et stort hotell.', en: 'We prefer a small guesthouse rather than a large hotel.', word: 'framfor', meaning: 'rather than / ahead of', wrong: ['besides', 'despite', 'amongst'], tag: 'preposition' },
      { no: 'Har dere gratis trådløst nettverk på rommene?', en: 'Do you have free wireless internet in the rooms?', word: 'trådløst nettverk', meaning: 'wireless network / Wi-Fi', wrong: ['cable telly', 'air conditioning', 'safe'], tag: 'tech' },
      { no: 'Utsjekking er senest klokken elleve i morgen.', en: 'Checkout is eleven o’clock at the latest tomorrow.', word: 'senest', meaning: 'at the latest', wrong: ['at the earliest', 'approximately', 'every day'], tag: 'time' },
      { no: 'Personalet var utrolig imøtekommende hele helgen.', en: 'The staff were unbelievably welcoming all weekend.', word: 'imøtekommende', meaning: 'welcoming / obliging', wrong: ['indifferent', 'strict', 'hurried'], tag: 'adjective' },
    ]),
    buildLesson(4, 'Directions & Streets', 'Turning, shortcuts, crossings, and landmarks', [
      { no: 'Gå rett fram til du kommer til lyskrysset.', en: 'Go straight ahead until you reach the traffic lights.', word: 'lyskryss', meaning: 'traffic lights / junction', wrong: ['zebra crossing', 'cul-de-sac', 'footbridge'], tag: 'directions' },
      { no: 'Det er en liten snarvei gjennom parken.', en: 'There is a little shortcut through the park.', word: 'snarvei', meaning: 'shortcut', wrong: ['detour', 'alleyway', 'cycle lane'], tag: 'noun' },
      { no: 'Apoteket ligger tvers over gata fra rådhuset.', en: 'The chemist is straight across the street from the town hall.', word: 'tvers over', meaning: 'straight across', wrong: ['next door to', 'behind', 'further down'], tag: 'preposition' },
      { no: 'Ta andre gate til høyre etter kirka.', en: 'Take the second street on the right after the church.', word: 'til høyre', meaning: 'to the right', wrong: ['to the left', 'straight on', 'backwards'], tag: 'directions' },
      { no: 'Jeg tror vi har gått oss litt vill i gamlebyen.', en: 'I think we have got a bit lost in the old town.', word: 'å gå seg vill', meaning: 'to get lost', wrong: ['to hurry back', 'to stroll round', 'to ask the way'], tag: 'reflexive' },
      { no: 'Kan du peke ut hvor museet ligger på kartet?', en: 'Can you point out where the museum is on the map?', word: 'å peke ut', meaning: 'to point out', wrong: ['to fold up', 'to draw', 'to hide'], tag: 'phrasal' },
      { no: 'Det er bare fem minutters gange herfra.', en: 'It is only a five-minute walk from here.', word: 'gange', meaning: 'walk (walking time)', wrong: ['drive', 'bus ride', 'cycle'], tag: 'noun' },
      { no: 'Følg stien langs elva til du ser ei trebru.', en: 'Follow the path along the river until you see a wooden bridge.', word: 'trebru', meaning: 'wooden bridge', wrong: ['stone wall', 'harbour', 'boathouse'], tag: 'noun' },
      { no: 'Inngangen er dessverre litt vanskelig å få øye på.', en: 'The entrance is unfortunately a bit hard to spot.', word: 'å få øye på', meaning: 'to spot / catch sight of', wrong: ['to walk past', 'to lock up', 'to step over'], tag: 'idiom' },
      { no: 'Du kan ikke unngå å se det store tårnet.', en: 'You cannot miss seeing the tall tower.', word: 'å unngå', meaning: 'to avoid / miss', wrong: ['to climb', 'to photograph', 'to measure'], tag: 'verb' },
    ]),
    buildLesson(5, 'Airports & Luggage', 'Boarding, hand luggage, stopovers, and customs', [
      { no: 'Hvor mye håndbagasje har jeg lov til å ta med?', en: 'How much hand luggage am I allowed to bring?', word: 'håndbagasje', meaning: 'hand luggage', wrong: ['checked bag', 'duty-free', 'passport control'], tag: 'airport' },
      { no: 'Vi har en kort mellomlanding i København.', en: 'We have a short stopover in Copenhagen.', word: 'mellomlanding', meaning: 'stopover / layover', wrong: ['direct flight', 'emergency landing', 'take-off'], tag: 'noun' },
      { no: 'Passet mitt går ut om seks måneder.', en: 'My passport expires in six months.', word: 'å gå ut (dato)', meaning: 'to expire', wrong: ['to renew', 'to stamp', 'to misplace'], tag: 'phrasal' },
      { no: 'Flyet ble forsinket på grunn av tåke på rullebanen.', en: 'The flight was delayed because of fog on the runway.', word: 'rullebane', meaning: 'runway', wrong: ['departure lounge', 'baggage belt', 'control tower'], tag: 'noun' },
      { no: 'Jeg glemte å ta ut væskene før sikkerhetskontrollen.', en: 'I forgot to take out the liquids before security.', word: 'sikkerhetskontroll', meaning: 'security check', wrong: ['customs', 'check-in desk', 'boarding gate'], tag: 'noun' },
      { no: 'Heldigvis dukket kofferten opp på båndet til slutt.', en: 'Fortunately, the suitcase turned up on the belt in the end.', word: 'til slutt', meaning: 'in the end / finally', wrong: ['at first', 'never', 'meanwhile'], tag: 'phrase' },
      { no: 'Vi må gå til utgang tolv nå med en gang.', en: 'We must go to gate twelve right away.', word: 'med en gang', meaning: 'right away / immediately', wrong: ['later on', 'eventually', 'every now and then'], tag: 'phrase' },
      { no: 'Jeg liker best å sitte ved vinduet på lange flyturer.', en: 'I best like sitting by the window on long flights.', word: 'vindussete', meaning: 'window seat', wrong: ['aisle seat', 'emergency exit', 'overhead locker'], tag: 'noun' },
      { no: 'Har du noe å fortolle i dag?', en: 'Do you have anything to declare today?', word: 'å fortolle', meaning: 'to declare at customs', wrong: ['to pack', 'to insure', 'to weigh'], tag: 'verb' },
      { no: 'Det er alltid deilig å lande trygt etter en lang reise.', en: 'It is always lovely to land safely after a long journey.', word: 'trygt', meaning: 'safely', wrong: ['loudly', 'early', 'alone'], tag: 'adverb' },
    ]),
    buildLesson(6, 'Holidays & Sightseeing', 'Recommendations, excursions, and local gems', [
      { no: 'Hvilke severdigheter vil du anbefale i området?', en: 'Which sights would you recommend in the area?', word: 'severdighet', meaning: 'sight / attraction', wrong: ['souvenir', 'guidebook', 'postcard'], tag: 'tourism' },
      { no: 'Vi skal på en guidet utflukt til isbreen i morgen.', en: 'We are going on a guided excursion to the glacier tomorrow.', word: 'isbre', meaning: 'glacier', wrong: ['waterfall', 'valley', 'island'], tag: 'nature' },
      { no: 'Hele familien skal på ferie til Vestlandet i juli.', en: 'The whole family is going on holiday to Western Norway in July.', word: 'ferie', meaning: 'holiday', wrong: ['weekend', 'business trip', 'commute'], tag: 'British' },
      { no: 'Det er lurt å kjøpe billetter på nett på forhånd.', en: 'It is wise to buy tickets online in advance.', word: 'på forhånd', meaning: 'in advance', wrong: ['on the spot', 'afterwards', 'by chance'], tag: 'phrase' },
      { no: 'Utsikten fra toppen tok nesten pusten fra oss.', en: 'The view from the top almost took our breath away.', word: 'å ta pusten fra', meaning: 'to take one’s breath away', wrong: ['to tire someone out', 'to bore someone', 'to disappoint'], tag: 'idiom' },
      { no: 'Vi unngikk de største turistfellene og fant en rolig gate.', en: 'We avoided the biggest tourist traps and found a quiet street.', word: 'turistfelle', meaning: 'tourist trap', wrong: ['viewpoint', 'information desk', 'harbour'], tag: 'noun' },
      { no: 'Museet har gratis adgang på søndager.', en: 'The museum has free admission on Sundays.', word: 'adgang', meaning: 'admission / entry', wrong: ['parking', 'brochure', 'audio guide'], tag: 'noun' },
      { no: 'Jeg kjøpte med meg noen lokale postkort som minne.', en: 'I bought a few local postcards as a keepsake.', word: 'minne', meaning: 'keepsake / memory', wrong: ['bargain', 'present', 'receipt'], tag: 'noun' },
      { no: 'Det føles godt å komme seg litt bort fra hverdagen.', en: 'It feels good to get away from everyday life for a bit.', word: 'hverdag', meaning: 'everyday life', wrong: ['holiday', 'celebration', 'midnight'], tag: 'noun' },
      { no: 'Neste sommer har jeg lyst til å utforske Nord-Norge.', en: 'Next summer I feel like exploring Northern Norway.', word: 'å utforske', meaning: 'to explore', wrong: ['to photograph', 'to avoid', 'to remember'], tag: 'verb' },
    ]),
    buildLesson(7, 'Lost Items & Mix-ups', 'Lost property, missing wallets, and sorting things out', [
      { no: 'Jeg tror jeg har mistet lommeboka mi på bussen.', en: 'I think I have lost my wallet on the bus.', word: 'lommebok', meaning: 'wallet / purse', wrong: ['handbag', 'keychain', 'umbrella'], tag: 'noun' },
      { no: 'Du bør sjekke hittegodskontoret på stasjonen.', en: 'You ought to check the lost property office at the station.', word: 'hittegods', meaning: 'lost property', wrong: ['ticket machine', 'left luggage', 'information desk'], tag: 'British' },
      { no: 'Jeg finner ikke nøklene mine noen steder.', en: 'I cannot find my keys anywhere.', word: 'noen steder', meaning: 'anywhere', wrong: ['everywhere', 'nowhere', 'somewhere else'], tag: 'phrase' },
      { no: 'Heldigvis var det noen som leverte inn telefonen min.', en: 'Fortunately, somebody handed in my phone.', word: 'å levere inn', meaning: 'to hand in', wrong: ['to pick up', 'to switch off', 'to misplace'], tag: 'phrasal' },
      { no: 'Jeg må melde fra til banken og sperre kortet.', en: 'I must notify the bank and block the card.', word: 'å sperre', meaning: 'to block / freeze', wrong: ['to renew', 'to swipe', 'to top up'], tag: 'verb' },
      { no: 'Det skjedde en liten misforståelse ved innsjekkingen.', en: 'A small misunderstanding happened at check-in.', word: 'misforståelse', meaning: 'misunderstanding', wrong: ['delay', 'announcement', 'queue'], tag: 'noun' },
      { no: 'Kunne du hjelpe meg med å finne riktig perrong?', en: 'Could you help me find the right platform?', word: 'riktig', meaning: 'right / correct', wrong: ['nearest', 'crowded', 'empty'], tag: 'adjective' },
      { no: 'Batteriet på mobilen min er nesten helt tomt.', en: 'The battery on my mobile is almost completely flat.', word: 'tomt (batteri)', meaning: 'flat / empty (battery)', wrong: ['fully charged', 'cracked', 'muted'], tag: 'British' },
      { no: 'Vi må finne ut hvordan vi kommer oss tilbake til hotellet.', en: 'We must find out how we get back to the hotel.', word: 'å finne ut', meaning: 'to find out', wrong: ['to give up', 'to turn round', 'to hurry on'], tag: 'phrasal' },
      { no: 'Alt ordnet seg til slutt, heldigvis.', en: 'Everything sorted itself out in the end, luckily.', word: 'å ordne seg', meaning: 'to work out / sort itself out', wrong: ['to go wrong', 'to get worse', 'to drag on'], tag: 'reflexive' },
    ]),
    buildLesson(8, 'Cabin Trips & Nature', 'Trails, campfires, cabins, and outdoor peace', [
      { no: 'Vi skal tilbringe helgen på ei koselig hytte på fjellet.', en: 'We are going to spend the weekend at a cosy cabin in the mountains.', word: 'å tilbringe', meaning: 'to spend (time)', wrong: ['to waste', 'to book', 'to cancel'], tag: 'verb' },
      { no: 'Stien opp til toppen var bratt, men godt merket.', en: 'The path up to the summit was steep, but well marked.', word: 'bratt', meaning: 'steep', wrong: ['muddy', 'flat', 'narrow'], tag: 'adjective' },
      { no: 'Vi tente et lite bål og grillet pølser.', en: 'We lit a small campfire and grilled sausages.', word: 'bål', meaning: 'campfire / bonfire', wrong: ['tent', 'fireplace', 'lantern'], tag: 'nature' },
      { no: 'Husk å ta med nok vann og litt niste i sekken.', en: 'Remember to bring enough water and a packed lunch in your rucksack.', word: 'niste', meaning: 'packed lunch', wrong: ['raincoat', 'compass', 'blanket'], tag: 'culture' },
      { no: 'Det er ingen strøm på hytta, bare stearinlys og vedovn.', en: 'There is no electricity at the cabin, only candles and a wood-burning stove.', word: 'vedovn', meaning: 'wood-burning stove', wrong: ['radiator', 'gas hob', 'chimney'], tag: 'noun' },
      { no: 'Vi plukket blåbær langs veien tilbake.', en: 'We picked bilberries along the way back.', extraEn: ['We picked blueberries along the way back.'], word: 'å plukke', meaning: 'to pick / gather', wrong: ['to plant', 'to drop', 'to wash'], tag: 'verb' },
      { no: 'Stillheten ute i skogen er helt ubeskrivelig.', en: 'The silence out in the forest is completely indescribable.', word: 'stillhet', meaning: 'silence / stillness', wrong: ['darkness', 'echo', 'breeze'], tag: 'noun' },
      { no: 'Ut på tur, aldri sur!', en: 'Out on a walk, never grumpy!', word: 'sur', meaning: 'grumpy / sour', wrong: ['tired', 'hungry', 'soaked'], tag: 'saying' },
      { no: 'Det begynte å skumre før vi nådde fram.', en: 'It started to get dusk before we arrived.', word: 'å skumre', meaning: 'to grow dusk', wrong: ['to dawn', 'to snow', 'to clear up'], tag: 'verb' },
      { no: 'Neste gang blir vi minst én natt til.', en: 'Next time we will stay at least one more night.', word: 'minst', meaning: 'at least', wrong: ['at most', 'roughly', 'barely'], tag: 'adverb' },
    ]),
    topic2StoryLesson,
    topic2PronunciationLesson,
    conversationLesson(T, 11),
  ],
};
