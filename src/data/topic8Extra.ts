import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-8';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic8StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A longer B1 home-and-errands story from Topic 8, followed by 5 comprehension questions',
  questionCount: 5,
  story: {
    title: 'Lørdagens uovervinnelige ærender',
    englishSubtitle: 'One leaking kitchen tap, four bags of bottles, and a Saturday full of errands',
    paragraphs: [
      'Lørdag morgen i leiligheten på Torshov startet med store ambisjoner om grundig husarbeid og effektiv ærendsløping. Thomas våknet tidlig til en ubehagelig kald trekk fra den gamle balkongdøra og skrudde opp termostaten på panelovnen for å heve innetemperaturen. Deretter samlet han sammen alt skittentøyet, helte vaskepulver i skuffen og startet klesvasken på seksti grader. Men idet han fylte bøtta med såpevann for å vaske kjøkkengulvet, oppdaget han at kjøkkenkrana dryppet taktfast og hissig. Thomas hentet verktøykassa, fant fram en skiftenøkkel og forsøkte å stramme den løse mutteren under servanten, men kom i skade for å knekke pakningen slik at vannet fosset ut over linoleumen før han i panikk fikk vridd om hovedstoppekrana.',
      'Med en gjennomvåt mopp og et knust ego måtte Thomas forlate leiligheten for å utføre dagens lange liste med ærend. Første stopp var den lokale nærbutikken for å pante fire bæreposer fulle av tomflasker. Pantemaskinen i inngangspartiet slukte flaskene greit, men spyttet ut en klissete pantelapp som Thomas la i lommeboka sammen med kvitteringene sine. Like ved butikken sto den utendørs pakkeboksen. Thomas åpnet henteappen på mobilen, skannet strekkoden og hentet ut en stor pappeske med nye tursko før luken smekket igjen i den sure vinden.',
      'Turen gikk videre til kjøpesenteret, hvor han måtte hente en e-resept på øyedråper til faren sin på apoteket. Han trakk kølapp nummer førtiåtte og ventet tålmodig i tjue minutter før farmasøyten fant fram medisinen i skranken. Rett over gaten lå frisørsalongen der Thomas hadde bestilt time for å stusse slitte tupper og tynne ut luggen. Frisøren jobbet i et rasende tempo mens de to diskuterte strømprisene og fordelene med å opprette AvtaleGiro for faste regninger i nettbanken.',
      'På vei hjemover møtte han naboen Reidar borte ved fortauet. Reidar bar på grønne poser for matavfall og minnet Thomas vennlig på at den årlige høstdugnaden i borettslaget startet klokken ti neste lørdag. De slo av en koselig prat over hagegjerdet om borettslagets strenge kildesortering og behovet for etterisolering av vinduskarmene før vinteren. Da Thomas endelig låste seg inn i leiligheten, hang han det fuktige sengetøyet opp på tørkestativet, vel vitende om at en rørlegger måtte kontaktes på mandag, men at helgens praktiske plikter i det minste var vel overstått.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvorfor skrudde Thomas opp termostaten på panelovnen da han sto opp?',
      'There was an uncomfortably cold draught from the old balcony door.',
      [[["draught","draft","cold"]],[["balcony","door"]]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hvilken temperatur valgte Thomas på vaskemaskinen da han startet klesvasken?',
      'Sixty degrees.',
      [[["sixty","60"]]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hva var galt med kjøkkenkrana da han skulle fylle bøtta med såpevann?',
      'It was dripping steadily and fiercely.',
      [[["drip","dripping","dripped","leak","leaking","leaked"]]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hva skjedde da Thomas prøvde å stramme mutteren med skiftenøkkelen?',
      'The washer cracked and water gushed out across the linoleum.',
      [[["washer","gasket","seal","packing","cracked","broke","snapped"]],[["water","gush","pour","flood","leak","spray","floor","linoleum"]]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hva gjorde han for å stoppe den akutte vannlekkasjen?',
      'Shut off the main water stopcock.',
      [[["stopcock","stop cock","main valve","main water","shut off","turned off","water off","main tap","shutoff"]]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hvor mange bæreposer med tomgods hadde Thomas med seg til butikken?',
      'Four carrier bags.',
      [[["four","4"]],[["bag"]]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hva lå i pappesken som Thomas hentet i den automatiske pakkeboksen?',
      'New hiking boots.',
      [[["hiking","walking","boot","shoe","tursko"]]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hva skulle Thomas hente ut på apoteket, og til hvem?',
      'An electronic prescription for eye drops for his father.',
      [[["eye drop","eyedrop","prescription","e-resept","medicine"]],[["father","dad"]]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hvilket kølappnummer trakk Thomas på apoteket?',
      'Number forty-eight.',
      [[["forty-eight","forty eight","48"]]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hva ba Thomas frisøren om å gjøre med håret sitt?',
      'Trim the split ends and thin out his fringe.',
      [[["trim","cut","split end","end"]],[["fringe","bangs","thin"]]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva pratet Thomas og frisøren om mens han ble klippet?',
      'Electricity prices and setting up direct debits (AvtaleGiro) in online banking.',
      [[["electricity","power","energy"]],[["direct debit","avtalegiro","bill","online bank"]]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hva bar naboen Reidar på da Thomas møtte ham på fortauet?',
      'Green food waste bags.',
      [[["green","food waste","bag"]]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hva minnet naboen Thomas på under samtalen ved gjerdet?',
      'That the annual autumn communal clean-up (dugnad) started next Saturday at ten.',
      [[["dugnad","clean-up","cleanup","clean up","voluntary","communal"]],[["saturday","ten","10","next week"]]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hva hang Thomas opp på tørkestativet da han kom hjem til leiligheten?',
      'The damp bed linen.',
      [[["bed linen","bedding","sheet","duvet","linen","sengetøy"]]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvilken fagperson måtte Thomas kontakte på mandag?',
      'A plumber.',
      [[["plumber","rørlegger"]]]
    ),
  ],
};

export const topic8PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 8 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Husk å henge opp det fuktige sengetøyet på tørkestativet ute på balkongen.', 'Remember to hang up the damp bed linen on the clothes airer out on the balcony.'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Jeg må stikke innom apoteket i ettermiddag for å hente ut en ny resept.', 'I must pop into the chemist this afternoon to pick up a new prescription.'),
    pronunciation(`${L10}-pr-3`, T, L10, 'Hovedstoppekrana må stenges umiddelbart hvis det oppstår en akutt lekkasje.', 'The main water stopcock must be shut off immediately if an acute leak occurs.'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Kan du tømme oppvaskmaskinen og tørke av kjøkkenbenken med en ren klut?', 'Can you empty the dishwasher and wipe down the kitchen worktop with a clean cloth?'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Vi må levere de tomme flaskene i panteautomaten før vi handler dagligvarer.', 'We must return the empty bottles at the deposit machine before shopping for groceries.'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Termostaten på panelovnen sørger for en stabil innetemperatur på tjue grader.', 'The thermostat on the panel heater ensures a stable indoor temperature of twenty degrees.'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Pakken min ble levert i den automatiske pakkeboksen nede ved bensinstasjonen.', 'My parcel was delivered to the automated parcel locker down by the petrol station.'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Har du husket å betale strømregningen i nettbanken før forfallsdatoen?', 'Have you remembered to pay the electricity bill in online banking before the due date?'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Frisøren stusset de slitte tuppene og tynnet ut panneluggen min veldig pent.', 'The hairdresser trimmed the split ends and thinned out my fringe very nicely.'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Matavfallet skal alltid knytes igjen med dobbel knute i den grønne posen.', 'Food waste must always be tied shut with a double knot in the green bag.'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Det trekker ubehagelig kaldt fra sprekken under den gamle inngangsdøra.', 'There is an uncomfortably cold draught from the gap beneath the old front door.'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Naboene slo av en hyggelig prat over stakittet mens de luftet hundene sine.', 'The neighbours had a pleasant chat over the fence while walking their dogs.'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Bruk en skiftenøkkel til å stramme den løse mutteren under kjøkkenvasken.', 'Use an adjustable spanner to tighten the loose nut under the kitchen sink.'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Han måtte betale et gebyr fordi han glemte å avbestille timen hos tannlegen.', 'He had to pay a fee because he forgot to cancel his appointment at the dentist.'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Vi sparte mye penger på oppvarming etter at vi installerte ei ny varmepumpe.', 'We saved a lot of money on heating after we installed a new heat pump.'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Pappesker må brettes helt flate før de kastes i den blå papirdunken.', 'Cardboard boxes must be folded completely flat before being thrown into the blue paper bin.'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Jeg har opprettet AvtaleGiro slik at husleien trekkes automatisk hver måned.', 'I have set up a direct debit so that the rent is deducted automatically every month.'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Vaskemaskinen ristet voldsomt under sentrifugeringen fordi den sto litt skjevt.', 'The washing machine shook violently during the spin cycle because it stood unevenly.'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Husk å vise gyldig legitimasjon når du henter rekommandert post i butikken.', 'Remember to show valid ID when picking up registered mail at the shop counter.'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Det lukter deilig av nystekt gjærbakst fra det lokale bakeriet på hjørnet.', 'There is a lovely smell of freshly baked pastries from the local bakery on the corner.'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Vi må skrape og male vinduskarmene før høstregnet setter inn for alvor.', 'We must scrape and paint the window sills before the autumn rains set in properly.'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Salven må smøres forsiktig på huden to ganger om dagen etter behov.', 'The ointment must be applied gently to the skin twice a day as needed.'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Dugnaden starter klokken ti på lørdag, og styret stiller med kaffe og boller.', 'The communal clean-up starts at ten on Saturday, and the board provides coffee and buns.'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Det lønner seg å lufte med fullt gjennomtrekk i fem minutter i stedet for å la vinduet stå på gløtt.', 'It pays to air with full cross-draught for five minutes rather than leaving the window ajar.'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Farlig avfall som maling og løsemidler må aldri tømmes ut i avløpet.', 'Hazardous waste like paint and solvents must never be poured into the drain.'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Banken krevde at vi la fram dokumentasjon på fast inntekt før lånet ble innvilget.', 'The bank required us to present documentation of steady income before the loan was granted.'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Den sløve kokkekniven må slipes før vi begynner å skjære opp det seige kjøttet.', 'The blunt chef\'s knife must be sharpened before we start slicing the tough meat.'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Hun gikk bort til skranken og leverte inn den forhåndsbetalte returpakken.', 'She walked over to the counter and dropped off the prepaid return parcel.'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Å fyre med tørr ved i ovnen gir en herlig og lun varme på kalde vinterkvelder.', 'Burning dry firewood in the stove gives a wonderful and cosy warmth on cold winter evenings.'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Små ærend i nærområdet er en flott anledning til å treffe kjente fjes.', 'Running small errands in the local area is a great opportunity to meet familiar faces.'),
  ],
};
