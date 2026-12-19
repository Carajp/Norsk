import { Lesson } from '../types';
import { pronunciation, storyQa } from './builders';

const T = 'topic-7';
const L9 = `${T}-l9`;
const L10 = `${T}-l10`;

export const topic7StoryLesson: Lesson = {
  id: L9,
  topicId: T,
  number: 9,
  kind: 'story',
  title: 'Story Time',
  subtitle: 'A longer B1 tech-and-AI story from Topic 7, followed by 5 comprehension questions',
  questionCount: 5,
  story: {
    title: 'Knuts store digitale sammenbrudd',
    englishSubtitle: 'A Tuesday morning of Wi-Fi rage, autocorrect disaster, and twenty imaginary penguins',
    paragraphs: [
      'Det begynte en tirsdag morgen da Knut bestemte seg for å gjennomføre en grundig digital opprydding på hjemmekontoret. Både laptopen og mobilen var overfylte av ubrukte apper, og skjermtidsrapporten viste et skremmende gjennomsnitt på seks timer daglig. Knut satte seg godt til rette med en rykende kopp kaffe for å starte arbeidsdagen, men oppdaget straks at Wi-Fi-signalet falt ut hvert femte minutt. Ruteren i gangen blinket illsinnet rødt. Han krabbet under skrivebordet, trakk ut nettverkskabelen, ventet ti sekunder og startet modemet på nytt før forbindelsen endelig stabiliserte seg.',
      'Idet nettet vendte tilbake, tikket det inn et illevarslende sikkerhetsvarsel i innboksen. E-posten så ut som et offisielt krav om BankID-bekreftelse, men Knut avslørte raskt at det var et utspekulert phishing-forsøk fra en ukjent svindler. Han rapporterte meldingen til IT-brukerstøtte og oppdaterte det personlige passordet sitt i passordprogrammet for sikkerhets skyld. Likevel var hodet hans så distré etter hendelsen at han snublet stygt i autokorrekturen da han skulle videresende et viktig vedlegg til sjefen. I stedet for å skrive «Her er regnearket med kvartalstallene», sendte mobilen: «Her er rekesalaten med kveldsballene». Før han rakk å sende en oppklarende melding, krasjet e-postprogrammet med en uforståelig feilkode på skjermen.',
      'Knut trengte en sårt tiltrengt pause fra kaoset. Han tok på seg de støydempende hodetelefonene for å strømme en ny episode av favorittpodkasten sin om maskinlæring, men lyden hakket ustanselig fordi en automatisk systemoppdatering plutselig overtok hele båndbredden. For å spare dyrebar tid ba han derfor en populær KI-chatbot om å oppsummere et internt strateginotat på tjue sider. Resultatet var imponerende velskrevet, men Knut oppdaget til sin store forferdelse en bisarr hallusinasjon midt i teksten: Modellen påsto hardnakket at selskapets administrerende direktør hadde feiret fjorårets overskudd med å importere tjue levende pingviner til pauserommet.',
      'Nå var begeret fullt. Knut innså at teknologien som skulle forenkle livet hans, i stedet tappet ham fullstendig for energi. Han slo av alle push-varsler, aktiverte flymodus på smarttelefonen og la enhetene trygt ned i ei skrivebordsskuff for å innføre en urokkelig skjermfri ettermiddag. Deretter tok han på seg turskoene, forlot leiligheten uten verken smartklokke eller trådløse ørepropper, og nøt den uforstyrrede stillheten i Oslomarka med ekte, analog tilstedeværelse.',
    ],
  },
  questions: [
    storyQa(
      `${L9}-sq-1`,
      T,
      L9,
      'Hvor mange timer daglig viste skjermtidsrapporten at Knut brukte på enhetene sine?',
      'Six hours daily.',
      [[["six","6"]],[["hour","hrs"]]]
    ),
    storyQa(
      `${L9}-sq-2`,
      T,
      L9,
      'Hva gjorde Knut for å få Wi-Fi-ruteren i gangen til å fungere igjen?',
      'Unplugged the network cable, waited ten seconds, and restarted the modem.',
      [[["unplug","pulled out","disconnect","took out"],["cable","cord","wire"]],[["restart","reboot","reset","turned off and on"],["modem","router"]]]
    ),
    storyQa(
      `${L9}-sq-3`,
      T,
      L9,
      'Hva slags mistenkelig e-post mottok Knut i innboksen sin?',
      'A phishing attempt demanding BankID confirmation.',
      [[["phishing","scam","fraud","fake"]],[["bankid","bank id","confirmation","verify","verification"]]]
    ),
    storyQa(
      `${L9}-sq-4`,
      T,
      L9,
      'Hva gjorde Knut etter at han oppdaget svindelforsøket?',
      'Reported it to IT support and updated his password in the password manager.',
      [[["report","told","contact","flagged"],["it","support","helpdesk"]],[["update","change","reset","new"],["password"]]]
    ),
    storyQa(
      `${L9}-sq-5`,
      T,
      L9,
      'Hva endret autokorrekturen Knuts melding til sjefen til?',
      '\'Her er rekesalaten med kveldsballene\' (\'Here is the prawn salad with the evening balls\').',
      [[["rekesalaten","prawn salad","shrimp salad"]],[["kveldsballene","evening balls","night balls"]]]
    ),
    storyQa(
      `${L9}-sq-6`,
      T,
      L9,
      'Hva skjedde med e-postprogrammet rett etter at meldingen ble sendt?',
      'It crashed with an incomprehensible error code on screen.',
      [[["crash","froze","stopped","died","shut down"]]]
    ),
    storyQa(
      `${L9}-sq-7`,
      T,
      L9,
      'Hva slags hodetelefoner tok Knut på seg da han ville høre på podkast?',
      'Noise-cancelling headphones.',
      [[["noise cancelling","noise canceling","noise-cancelling","noise-canceling","cancelling","canceling"]]]
    ),
    storyQa(
      `${L9}-sq-8`,
      T,
      L9,
      'Hvorfor hakket lyden på podkasten da han prøvde å lytte?',
      'An automatic system update took over the broadband bandwidth.',
      [[["update"]],[["bandwidth","internet","connection","broadband","took over","hogged","used up","stole"]]]
    ),
    storyQa(
      `${L9}-sq-9`,
      T,
      L9,
      'Hva ba Knut den kunstige intelligensen om å gjøre?',
      'To summarise a twenty-page internal strategy note.',
      [[["summarise","summarize","summary","sum up"]],[["strategy","note","document","memo","report","twenty","20"]]]
    ),
    storyQa(
      `${L9}-sq-10`,
      T,
      L9,
      'Hvilken KI-hallusinasjon sto skrevet i sammendraget?',
      'That the managing director imported twenty live penguins into the staff room.',
      [[["penguin"]],[["twenty","20","staff room","break room","import","live","alive"]]]
    ),
    storyQa(
      `${L9}-sq-11`,
      T,
      L9,
      'Hva innså Knut om teknologien som skulle gjøre hverdagen enklere?',
      'That it drained him completely of energy instead.',
      [[["drain","exhaust","tire","tired","sapped","took his energy","no energy","energy"]]]
    ),
    storyQa(
      `${L9}-sq-12`,
      T,
      L9,
      'Hvilke to ting gjorde Knut med smarttelefonen sin før han la den bort?',
      'Switched off push notifications and activated flight mode.',
      [[["push","notification"]],[["flight mode","airplane mode","aeroplane mode","plane mode"]]]
    ),
    storyQa(
      `${L9}-sq-13`,
      T,
      L9,
      'Hvor oppbevarte Knut dingsene sine under den skjermfrie ettermiddagen?',
      'In a desk drawer.',
      [[["drawer"]]]
    ),
    storyQa(
      `${L9}-sq-14`,
      T,
      L9,
      'Hvor dro Knut på tur etter å ha koblet av alle apparatene?',
      'Into the Oslo forest (Oslomarka).',
      [[["oslomarka","oslo forest","forest","woods","walk","hike"]]]
    ),
    storyQa(
      `${L9}-sq-15`,
      T,
      L9,
      'Hvilke elektroniske gjenstander la han igjen hjemme da han gikk tur?',
      'His smartwatch and wireless earbuds.',
      [[["smartwatch","smart watch","watch"]],[["earbud","earphone","earpod","headphone","airpod","wireless"]]]
    ),
  ],
};

export const topic7PronunciationLesson: Lesson = {
  id: L10,
  topicId: T,
  number: 10,
  kind: 'pronunciation',
  title: 'Pronunciation',
  subtitle: 'Read 10 Topic 7 phrases aloud — judged for clear intelligibility, not accent',
  questionCount: 10,
  questions: [
    pronunciation(`${L10}-pr-1`, T, L10, 'Du må huske å lade telefonen før batteriet går helt tomt for strøm.', 'You must remember to charge the phone before the battery runs completely flat.'),
    pronunciation(`${L10}-pr-2`, T, L10, 'Wi-Fi-ruteren i gangen må startes på nytt fordi nettet faller ut hele tiden.', 'The Wi-Fi router in the hall must be restarted because the internet keeps dropping out.'),
    pronunciation(`${L10}-pr-3`, T, L10, 'To-trinnsbekreftelse gjør det mye vanskeligere for hackere å stjele kontoen din.', 'Two-step verification makes it much harder for hackers to steal your account.'),
    pronunciation(`${L10}-pr-4`, T, L10, 'Kunstig intelligens kan skrive sammendrag av lange tekster på få sekunder.', 'Artificial intelligence can write summaries of long texts in a few seconds.'),
    pronunciation(`${L10}-pr-5`, T, L10, 'Jeg glemte å legge ved den viktige PDF-filen i e-posten til saksbehandleren.', 'I forgot to attach the important PDF file to the email to the caseworker.'),
    pronunciation(`${L10}-pr-6`, T, L10, 'Har du sjekket hvor mye skjermtid du faktisk bruker på sosiale medier hver uke?', 'Have you checked how much screen time you actually spend on social media each week?'),
    pronunciation(`${L10}-pr-7`, T, L10, 'Den nye oppdateringen løste den irriterende programvarefeilen i regnearket mitt.', 'The new update resolved the annoying software bug in my spreadsheet.'),
    pronunciation(`${L10}-pr-8`, T, L10, 'Ikke klikk på ukjente lenker som du mottar fra mistenkelige numre på SMS.', 'Do not click on unknown links that you receive from suspicious numbers by SMS.'),
    pronunciation(`${L10}-pr-9`, T, L10, 'Lydkvaliteten på denne podkasten er utmerket når jeg bruker gode hodetelefoner.', 'The sound quality of this podcast is excellent when I use good headphones.'),
    pronunciation(`${L10}-pr-10`, T, L10, 'Det trådløse tastaturet kobler seg automatisk til laptopen via Bluetooth.', 'The wireless keyboard connects automatically to the laptop via Bluetooth.'),
    pronunciation(`${L10}-pr-11`, T, L10, 'Modellen produserte en merkelig hallusinasjon da jeg spurte om historiske årstall.', 'The model produced a strange hallucination when I asked about historical dates.'),
    pronunciation(`${L10}-pr-12`, T, L10, 'Han glemte passordet sitt og måtte identifisere seg på nytt med BankID.', 'He forgot his password and had to identify himself again using BankID.'),
    pronunciation(`${L10}-pr-13`, T, L10, 'Skjermen dimmer automatisk ned for å spare batteri når det er mørkt i rommet.', 'The screen dims automatically to save battery when it is dark in the room.'),
    pronunciation(`${L10}-pr-14`, T, L10, 'Vi må rydde plass på harddisken før vi kan installere det tunge operativsystemet.', 'We must clear space on the hard drive before we can install the heavy operating system.'),
    pronunciation(`${L10}-pr-15`, T, L10, 'Talegjenkjenningen sliter litt med å forstå spesielle dialektord fra Vestlandet.', 'The speech recognition struggles slightly to understand particular dialect words from Western Norway.'),
    pronunciation(`${L10}-pr-16`, T, L10, 'Kundestøtten ba meg ta et skjermbilde av feilkoden og sende det på e-post.', 'Customer support asked me to take a screenshot of the error code and email it.'),
    pronunciation(`${L10}-pr-17`, T, L10, 'Å skrolle tankeløst på mobilen rett før leggetid ødelegger ofte nattesøvnen.', 'Scrolling mindlessly on your mobile right before bedtime often ruins your night\'s sleep.'),
    pronunciation(`${L10}-pr-18`, T, L10, 'Sikkerhetskopien lagres trygt i skyen slik at ingen familiebilder går tapt.', 'The backup is stored securely in the cloud so that no family photographs are lost.'),
    pronunciation(`${L10}-pr-19`, T, L10, 'Algoritmen analyserer lyttervanene mine for å skreddersy nye ukentlige spillelister.', 'The algorithm analyses my listening habits to tailor new weekly playlists.'),
    pronunciation(`${L10}-pr-20`, T, L10, 'Det oppsto et uventet problem under installasjonen av antivirusprogrammet.', 'An unexpected problem arose during the installation of the antivirus program.'),
    pronunciation(`${L10}-pr-21`, T, L10, 'Kan du videresende den invitasjonen til min private e-postadresse i kveld?', 'Can you forward that invitation to my private email address this evening?'),
    pronunciation(`${L10}-pr-22`, T, L10, 'Mange foreldre velger å innføre faste skjermfrie soner i hjemmet sitt.', 'Many parents choose to introduce fixed screen-free zones in their home.'),
    pronunciation(`${L10}-pr-23`, T, L10, 'Maskinlæring krever tilgang til enorme datasett for å gi nøyaktige resultater.', 'Machine learning requires access to enormous data sets to deliver accurate results.'),
    pronunciation(`${L10}-pr-24`, T, L10, 'Nettleseren min krasjet plutselig med femten åpne faner fulle av artikler.', 'My web browser suddenly crashed with fifteen open tabs full of articles.'),
    pronunciation(`${L10}-pr-25`, T, L10, 'Trykk på mikrofonikonet hvis du foretrekker å diktere meldingen med stemmen.', 'Tap the microphone icon if you prefer to dictate the message by voice.'),
    pronunciation(`${L10}-pr-26`, T, L10, 'Vær oppmerksom på falske profiler som forsøker å spre desinformasjon på nettet.', 'Watch out for fake profiles attempting to spread disinformation online.'),
    pronunciation(`${L10}-pr-27`, T, L10, 'Batterikapasiteten på denne gamle telefonen er dessverre kraftig redusert.', 'The battery capacity on this old phone is unfortunately severely reduced.'),
    pronunciation(`${L10}-pr-28`, T, L10, 'Han slo av alle unødvendige push-varsler for å gjenvinne arbeidsroen på kontoret.', 'He switched off all unnecessary push notifications to regain focus at the office.'),
    pronunciation(`${L10}-pr-29`, T, L10, 'Strømmingen stopper stadig opp fordi bredbåndshastigheten er altfor lav i kveld.', 'The stream keeps buffering because the broadband speed is far too low this evening.'),
    pronunciation(`${L10}-pr-30`, T, L10, 'Ledeteksten må formuleres klart og tydelig for at chatboten skal svare godt.', 'The prompt must be phrased clearly and concisely for the chatbot to answer well.'),
  ],
};
