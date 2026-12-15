import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-2';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic2StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A quirky B1 travel anecdote from Topic 2, followed by 5 playful questions',
  questionCount: 5,
  story: {
    title: 'Kofferten med trekkspillet',
    englishSubtitle: 'A rail replacement bus, a scenic detour, and an unexpected suitcase mix-up',
    paragraphs: [
      'Fredag ettermiddag skulle jeg reise med toget til Vestlandet for å tilbringe helgen på ei koselig hytte ved fjorden. Jeg hadde kjøpt billetten på nett på forhånd og var ute i god tid på stasjonen. Men rett før avgang fra spor fire kom det en beskjed over høyttaleren: på grunn av signalfeil var det dessverre buss for tog hele veien til Drammen.',
      'Jeg sukket, tok den blå kofferten min og gikk om bord i bussen. Det var tett trafikk ut av byen i rushtiden, og vi ble nesten en time forsinket. Da jeg endelig kom fram til et lite gjestehus jeg hadde bestilt for første natt, var det allerede begynt å skumre. Personalet i resepsjonen var utrolig imøtekommende, og frokost var inkludert i prisen per natt.',
      'Rommet var lyst, rent og overraskende stille, med utsikt mot sjøen. Jeg var sliten etter den lange reisen og åpnet kofferten min for å finne tannbørsten og en varm genser. Men da jeg løftet lokket, ble jeg stående helt stille. Inni kofferten lå det ingen ullgenser og ingen tursko. I stedet lå det et blankt, rødt trekkspill, tre par stripete sokker og et laminert kart over alle kirkene på Vestlandet.',
      'Jeg sjekket merkelappen på håndtaket. Der sto det «Sigurd Solberg, Voss» — ikke navnet mitt i det hele tatt! På bussen måtte jeg ha tatt feil koffert i bagasjerommet, for Sigurd hadde tydeligvis en helt maken blå koffert. Batteriet på mobilen min var nesten helt tomt, så jeg skyndte meg ned i resepsjonen og spurte om de kunne hjelpe meg med å finne ut hva jeg skulle gjøre.',
      'Heldigvis var det et telefonnummer på baksiden av merkelappen. Resepsjonisten ringte med en gang, og etter to ring svarte en munter stemme. Sigurd lo godt da han hørte historien. Han bodde faktisk på et hotell bare fem minutters gange tvers over gata fra rådhuset, og han hadde nettopp oppdaget at han hadde min niste, regnjakke og et par ullsokker i stedet for instrumentet sitt.',
      'Vi møttes i en rolig gate utenfor apoteket og byttet kofferter under gatelyktene. Som takk for at jeg hadde passet godt på trekkspillet hans, spilte Sigurd en kort, livlig vals midt på fortauet — til stor glede for to forbipasserende og en nysgjerrig hund.',
      'Dagen etter tok jeg en liten avstikker langs stien ved elva og videre opp på fjellet, der utsikten nesten tok pusten fra meg. Alt ordnet seg til slutt, og selv om starten på turen var litt kaotisk, var reisen verdt hver eneste krone.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvorfor måtte fortelleren ta buss for tog til Drammen?',
      'Because of a signalling fault.',
      [[['signal', 'signalling', 'signaling', 'fault']]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Fra hvilket spor skulle toget egentlig gå?',
      'Platform four.',
      [[['four', '4']]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hvilken farge hadde kofferten til fortelleren?',
      'Blue.',
      [[['blue']]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Var frokost inkludert i prisen på gjestehuset?',
      'Yes, breakfast was included.',
      [[['yes', 'included', 'it was']]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hva var utsikten fra rommet på gjestehuset?',
      'A view of the sea.',
      [[['sea', 'ocean', 'water']]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hvilket musikkinstrument lå inni den feile kofferten?',
      'A shiny red accordion.',
      [[['accordion', 'accordian', 'squeezebox']]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hvilken farge hadde trekkspillet?',
      'Red.',
      [[['red']]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hva het mannen som eide den andre kofferten?',
      'Sigurd (Solberg).',
      [[['sigurd']], [['solberg']]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hvor kom Sigurd fra, ifølge merkelappen?',
      'Voss.',
      [[['voss']]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hva var problemet med mobilen til fortelleren?',
      'The battery was almost completely flat.',
      [[['battery', 'flat', 'dead', 'empty', 'low', 'out of charge']]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hvor langt unna bodde Sigurd?',
      'Only a five-minute walk away, across from the town hall.',
      [[['five', '5']], [['across', 'town hall', 'nearby', 'close']]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hva fant Sigurd i fortellerens koffert?',
      'Packed lunch, a raincoat, and a pair of woollen socks.',
      [
        [['lunch', 'food', 'sandwiches', 'niste']],
        [['raincoat', 'jacket', 'coat']],
        [['socks']],
      ]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hvor møttes de for å bytte kofferter?',
      'In a quiet street outside the chemist.',
      [[['chemist', 'pharmacy', 'apotek']], [['street', 'outside']]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hva gjorde Sigurd som takk etter at de byttet kofferter?',
      'He played a short lively waltz on the accordion on the pavement.',
      [[['played', 'play', 'waltz', 'tune', 'song', 'music', 'accordion']]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hva annet enn sokker og trekkspillet lå i Sigurds koffert?',
      'A laminated map of all the churches in Western Norway.',
      [[['map']], [['church', 'churches']]]
    ),
  ],
};

export const topic2PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 2 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Vi må bytte tog i Drammen før vi kommer fram.', 'We have to change trains in Drammen before we arrive.', 'trains'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Toget til Bergen går fra spor nummer fire.', 'The train to Bergen leaves from platform number four.', 'trains'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Er det ledige seter i den stille vogna?', 'Are there free seats in the quiet carriage?', 'trains'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Bussen kjører hvert kvarter hele dagen.', 'The bus runs every quarter of an hour all day.', 'trains'),
    pronunciation(`${L10}-pr-5`, T, L10, 'På grunn av signalfeil er det dessverre buss for tog.', 'Due to a signalling fault, there is unfortunately a rail replacement bus.', 'trains'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Turen langs fjorden var verdt hver eneste krone.', 'The journey along the fjord was worth every single krone.', 'trains'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Ta til venstre i rundkjøringen etter brua.', 'Turn left at the roundabout after the bridge.', 'driving'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Det var tett trafikk inn mot byen i rushtiden.', 'There was heavy traffic heading into town during rush hour.', 'driving'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Fartsgrensen her er åtti kilometer i timen.', 'The speed limit here is eighty kilometres per hour.', 'driving'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Legg bagasjen i bagasjerommet bak.', 'Put the luggage in the boot at the back.', 'driving'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Vi tok en liten avstikker for å se den gamle kirka.', 'We took a little detour to see the old church.', 'driving'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Er frokost inkludert i prisen per natt?', 'Is breakfast included in the price per night?', 'hotels'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Jeg har bestilt et dobbeltrom med utsikt mot sjøen.', 'I have booked a double room with a view towards the sea.', 'hotels'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Kan vi legge igjen koffertene i resepsjonen noen timer?', 'Can we leave our suitcases at reception for a few hours?', 'hotels'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Rommet var lyst, rent og overraskende stille.', 'The room was bright, clean and surprisingly quiet.', 'hotels'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Gå rett fram til du kommer til lyskrysset.', 'Go straight ahead until you reach the traffic lights.', 'directions'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Det er en liten snarvei gjennom parken.', 'There is a little shortcut through the park.', 'directions'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Jeg tror vi har gått oss litt vill i gamlebyen.', 'I think we have got a bit lost in the old town.', 'directions'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Det er bare fem minutters gange herfra.', 'It is only a five-minute walk from here.', 'directions'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Følg stien langs elva til du ser ei trebru.', 'Follow the path along the river until you see a wooden bridge.', 'directions'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Hvor mye håndbagasje har jeg lov til å ta med?', 'How much hand luggage am I allowed to bring?', 'airports'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Vi har en kort mellomlanding i København.', 'We have a short stopover in Copenhagen.', 'airports'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Heldigvis dukket kofferten opp på båndet til slutt.', 'Fortunately, the suitcase turned up on the belt in the end.', 'airports'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Det er lurt å kjøpe billetter på nett på forhånd.', 'It is wise to buy tickets online in advance.', 'holidays'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Utsikten fra toppen tok nesten pusten fra oss.', 'The view from the top almost took our breath away.', 'holidays'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Museet har gratis adgang på søndager.', 'The museum has free admission on Sundays.', 'holidays'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Jeg tror jeg har mistet lommeboka mi på bussen.', 'I think I have lost my wallet on the bus.', 'lost'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Alt ordnet seg til slutt, heldigvis.', 'Everything sorted itself out in the end, luckily.', 'lost'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Husk å ta med nok vann og litt niste i sekken.', 'Remember to bring enough water and a packed lunch in your rucksack.', 'cabin'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Ut på tur, aldri sur!', 'Out on a walk, never grumpy!', 'cabin'),
  ],
};
