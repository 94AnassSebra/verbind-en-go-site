/* Verbind&GO — lessen v1 (13 december 2026)
   Eén les per leerdoel, in vaste fasen: Situatie → Woorden → Zinnen → Oefenen → Toepassen.
   Didactiek: taakgericht NT2, input vóór output, chunks vóór grammatica, één goed antwoord,
   geloofwaardige foute antwoorden (geen nepwoorden), feedback met uitleg.
   Proef: Logistiek en magazijn. Geschreven door Claude in de rol van NT2-/vakdocent; nog laten nakijken.
   Geen persoonsgegevens. */
(function () {
'use strict';

/* ---------- Pictogrammen (eigen, eenvoudige lijnstijl) ---------- */
const S = (inner) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="#1F5D5A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
const ACC = '#F0862B', LICHT = '#DCEFEA';
const PICTO = {
  pallet: S('<rect x="8" y="34" width="48" height="6" rx="1" fill="' + LICHT + '"/><rect x="8" y="46" width="48" height="5" rx="1" fill="' + LICHT + '"/><path d="M12 40v6M32 40v6M52 40v6"/>'),
  doos: S('<path d="M10 24l22-10 22 10v24L32 58 10 48z" fill="' + LICHT + '"/><path d="M10 24l22 10 22-10M32 34v24"/><path d="M21 19l22 10" stroke="' + ACC + '"/>'),
  stelling: S('<path d="M10 8v50M54 8v50M10 22h44M10 38h44M10 54h44"/><rect x="15" y="12" width="12" height="10" fill="' + LICHT + '"/><rect x="34" y="28" width="14" height="10" fill="' + LICHT + '"/><rect x="18" y="44" width="16" height="10" fill="' + LICHT + '"/>'),
  scanner: S('<path d="M16 14h22l6 14-8 4-4-6H20z" fill="' + LICHT + '"/><path d="M26 26l-4 26h10l4-20"/><path d="M48 16l8-4M50 24h8M48 32l8 4" stroke="' + ACC + '"/>'),
  pallettruck: S('<path d="M14 10l8 26"/><path d="M10 10h8"/><path d="M22 36h32v8H20z" fill="' + LICHT + '"/><circle cx="24" cy="50" r="4"/><circle cx="50" cy="50" r="4"/>'),
  heftruck: S('<path d="M8 44V24h16l6 12v8z" fill="' + LICHT + '"/><path d="M12 24V12h10l2 12"/><path d="M36 8v40M36 44h20" stroke="' + ACC + '"/><circle cx="14" cy="48" r="5"/><circle cx="28" cy="48" r="5"/>'),
  hesje: S('<path d="M20 8l-8 8v40h40V16l-8-8-6 10h-12z" fill="#FFE29A"/><path d="M14 34h36M14 42h36" stroke="#8A8F98"/>'),
  schoenen: S('<path d="M8 40V20h14v12l22 4c6 1 10 4 10 8v4H8z" fill="' + LICHT + '"/><path d="M8 48h46"/><path d="M40 36c0 4 4 8 8 8" stroke="' + ACC + '"/>'),
  looproute: S('<path d="M18 6v52M46 6v52" stroke="#E2B33B" stroke-dasharray="6 5"/><circle cx="32" cy="16" r="4" fill="' + LICHT + '"/><path d="M32 20v14l-6 12M32 34l6 12M24 28h16"/>'),
  gang: S('<path d="M8 8v48M24 8v48M40 8v48M56 8v48"/><path d="M8 24h16M8 40h16M40 24h16M40 40h16"/><path d="M32 52V20M27 25l5-5 5 5" stroke="' + ACC + '"/>'),
  vak: S('<rect x="8" y="10" width="48" height="44"/><path d="M8 32h48M32 10v44"/><rect x="34" y="12" width="20" height="18" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  locatie: S('<rect x="8" y="18" width="48" height="26" rx="4" fill="' + LICHT + '"/><path d="M15 31h6M25 31h6M35 31h5" stroke-width="4"/><path d="M46 26v10" stroke="' + ACC + '" stroke-width="4"/>'),
  aantal: S('<rect x="8" y="12" width="48" height="40" rx="6" fill="' + LICHT + '"/><path d="M18 26h28M18 38h20"/><path d="M44 44l4 4 8-10" stroke="' + ACC + '"/>'),
  lijst: S('<rect x="14" y="8" width="36" height="48" rx="3" fill="' + LICHT + '"/><path d="M22 20h20M22 30h20M22 40h14"/><path d="M19 20h0M19 30h0M19 40h0" stroke-width="4"/>'),
  kapot: S('<path d="M10 24l22-10 22 10v24L32 58 10 48z" fill="' + LICHT + '"/><path d="M30 16l4 10-6 6 6 8-4 12" stroke="' + ACC + '"/>'),
  leeg: S('<rect x="8" y="10" width="48" height="44"/><path d="M8 32h48"/><path d="M20 20l12 0M20 44h12" stroke="#B9C7C4" stroke-dasharray="3 4"/>'),
  fifo: S('<rect x="6" y="22" width="14" height="20" fill="' + LICHT + '"/><rect x="25" y="22" width="14" height="20" fill="' + LICHT + '"/><rect x="44" y="22" width="14" height="20" fill="#FFE5CC" stroke="' + ACC + '"/><path d="M8 52h48M50 48l6 4-6 4"/>'),
  datum: S('<rect x="10" y="12" width="44" height="42" rx="4" fill="' + LICHT + '"/><path d="M10 24h44M20 8v8M44 8v8"/><path d="M20 34h8M36 34h8M20 44h8" stroke="' + ACC + '"/>'),
  folie: S('<rect x="14" y="16" width="36" height="34" fill="' + LICHT + '"/><path d="M10 22l44 6M10 32l44 6M10 42l44 6" stroke="#7FB6E8"/>'),
  stapel: S('<rect x="10" y="40" width="20" height="12" fill="' + LICHT + '"/><rect x="34" y="40" width="20" height="12" fill="' + LICHT + '"/><rect x="20" y="26" width="24" height="12" fill="' + LICHT + '"/><rect x="24" y="14" width="16" height="10"/><path d="M8 54h48"/>'),
  zwaar: S('<path d="M18 22h28l6 32H12z" fill="' + LICHT + '"/><circle cx="32" cy="15" r="6"/><path d="M24 40h16" stroke="' + ACC + '" stroke-width="4"/>'),
  controle: S('<rect x="10" y="10" width="44" height="44" rx="8" fill="' + LICHT + '"/><path d="M20 33l8 8 16-18" stroke="' + ACC + '" stroke-width="4"/>'),
  etiket: S('<path d="M10 14h30l14 18-14 18H10z" fill="' + LICHT + '"/><path d="M16 26v12M20 26v12M25 26v12M29 26v12M33 26v12" /><circle cx="44" cy="32" r="3" stroke="' + ACC + '"/>'),
  pakbon: S('<path d="M14 6h28l8 8v44H14z" fill="' + LICHT + '"/><path d="M42 6v8h8"/><path d="M20 24h24M20 32h24M20 40h16"/><path d="M34 50l4 4 8-8" stroke="' + ACC + '"/>'),
  vrachtwagen: S('<rect x="6" y="18" width="34" height="24" fill="' + LICHT + '"/><path d="M40 26h10l8 8v8H40z"/><circle cx="16" cy="46" r="5"/><circle cx="48" cy="46" r="5"/>'),
  collega: S('<circle cx="22" cy="18" r="7" fill="' + LICHT + '"/><path d="M10 50c0-10 6-16 12-16s12 6 12 16"/><circle cx="44" cy="22" r="6"/><path d="M34 50c0-8 5-13 10-13s10 5 10 13"/><path d="M30 12c4-4 10-4 14 0" stroke="' + ACC + '"/>'),
  overleg: S('<path d="M8 14h30v18H20l-8 8v-8H8z" fill="' + LICHT + '"/><path d="M28 36h10l8 8v-8h10V20H44" stroke="' + ACC + '"/>'),
  probleem: S('<path d="M32 8l26 46H6z" fill="#FFE29A"/><path d="M32 26v12"/><path d="M32 46h0" stroke-width="4"/>'),
  idee: S('<path d="M22 36a14 14 0 1 1 20 0c-2 2-3 5-3 8H25c0-3-1-6-3-8z" fill="#FFE29A"/><path d="M26 50h12M28 56h8"/>'),
  stop: S('<path d="M22 8h20l14 14v20L42 56H22L8 42V22z" fill="#E4574B" stroke="#B83A30"/><path d="M20 32h24" stroke="#FFFFFF" stroke-width="5"/>'),
  oog: S('<path d="M6 32s10-16 26-16 26 16 26 16-10 16-26 16S6 32 6 32z" fill="' + LICHT + '"/><circle cx="32" cy="32" r="7" stroke="' + ACC + '"/>'),
  telefoon: S('<rect x="20" y="6" width="24" height="52" rx="4" fill="' + LICHT + '"/><path d="M28 50h8"/>'),
  schade: S('<rect x="10" y="18" width="44" height="32" fill="' + LICHT + '"/><path d="M30 18l-4 12 8 4-6 16" stroke="' + ACC + '"/>'),
  samen: S('<circle cx="22" cy="20" r="7" fill="' + LICHT + '"/><circle cx="42" cy="20" r="7" fill="#FFE5CC" stroke="' + ACC + '"/><path d="M10 52c0-10 5-17 12-17 4 0 7 2 10 6 3-4 6-6 10-6 7 0 12 7 12 17"/><path d="M28 44l4 4 4-4" stroke="' + ACC + '"/>'),
  laden: S('<rect x="28" y="16" width="30" height="30" fill="' + LICHT + '"/><path d="M6 32h18M18 26l6 6-6 6" stroke="' + ACC + '"/>')
};
const EIGEN = {}; /* eigen beelden (bijv. ChatGPT), sleutel → url */
const STANDAARD = {}; /* vaste beeldbank in de site (oefenstof/beelden) */
const pictoUrl = (k) => EIGEN[k] || STANDAARD[k] || (PICTO[k] ? 'data:image/svg+xml;utf8,' + encodeURIComponent(PICTO[k]) : '');

/* ---------- Lessen ----------
   w: [woord, lidwoord ('' bij geen), meervoud, pictogram, voorbeeldzin]
   z: [zin, wanneer gebruik je hem]
   o: oefeningen, in volgorde. Eerste antwoord = goed (wordt geschud).
     ['gat', zin met [woord], [goed, fout, fout], uitleg]
     ['bouw', zin, uitleg]
     ['mc', vraag, context, [goed, fout, fout], uitleg, pictogram?]
     ['sit', situatie, [goed, fout, fout], uitleg]
     ['luister', vraag, wat je hoort, [goed, fout, fout], uitleg]
     ['volg', titel, [stap1..stapN], uitleg]
     ['typ', vraag, context, goed, uitleg, hint]
     ['schrijf', opdracht, uitleg]
   t: toepassen [titel, opdracht]  */
const L = {};

L['LOG-A1-1'] = { m: 'logistiek', niv: 'A1', p: 'stelling',
  sit: 'Je eerste dag in het magazijn. Je teamleider laat alles zien. Je leert de namen van de dingen.',
  w: [['pallet', 'de', 'pallets', 'pallet', 'De dozen staan op de pallet.'], ['doos', 'de', 'dozen', 'doos', 'Pak de doos.'], ['stelling', 'de', 'stellingen', 'stelling', 'De doos staat in de stelling.'],
      ['scanner', 'de', 'scanners', 'scanner', 'Scan de doos met de scanner.'], ['pallettruck', 'de', 'pallettrucks', 'pallettruck', 'Met de pallettruck rijd je de pallet weg.'], ['heftruck', 'de', 'heftrucks', 'heftruck', 'Pas op, de heftruck!']],
  z: [['Wat is dit?', 'Je weet de naam niet.'], ['Waar is de scanner?', 'Je zoekt iets.'], ['Hier is de doos.', 'Je geeft iets aan een collega.']],
  o: [['gat', 'Scan de doos met de [scanner].', ['scanner', 'pallet', 'stelling'], 'Met de scanner lees je de code op de doos.'],
      ['gat', 'De dozen staan op de [pallet].', ['pallet', 'scanner', 'doos'], 'De dozen staan op de pallet. De pallet is van hout of plastic.'],
      ['bouw', 'Waar is de scanner?', 'Een vraag begint met het vraagwoord: Waar … ?'],
      ['sit', 'Je weet de naam van een ding niet. Wat zeg je?', ['Sorry, wat is dit?', 'Geef dat ding.', 'Ik weet het.'], 'Vraag het gewoon. "Sorry, wat is dit?" is beleefd en duidelijk.'],
      ['sit', 'Je wilt de heftruck pakken. Je hebt geen heftruckcertificaat. Wat zeg je?', ['Ik mag niet op de heftruck. Kun jij helpen?', 'Ik rijd zelf wel even.', 'Waar is de sleutel van de heftruck?'], 'Zonder certificaat mag je niet op de heftruck. Vraag een collega met een certificaat.']],
  t: ['Loop samen door het magazijn', 'Loop met je begeleider door het magazijn, of kijk samen naar de plaatjes. Wijs aan en zeg: "Dit is de pallet." Vraag één keer: "Wat is dit?"'] };

L['LOG-A1-2'] = { m: 'logistiek', niv: 'A1', p: 'locatie',
  sit: 'Op je scanner staat een code: 12-03-B. Dat is een plek in het magazijn. Waar moet je naartoe?',
  w: [['gang', 'de', 'gangen', 'gang', 'Ga naar gang 12.'], ['vak', 'het', 'vakken', 'vak', 'Pak de doos uit vak 3.'], ['locatie', 'de', 'locaties', 'locatie', 'Scan de locatie.'], ['boven', '', '', 'stelling', 'De doos staat boven.'], ['onder', '', '', 'stelling', 'De doos staat onder.']],
  z: [['Waar is gang 12?', 'Je zoekt de gang.'], ['Is het hier?', 'Je twijfelt.'], ['Ik kan de locatie niet vinden.', 'Je vindt de plek niet.']],
  o: [['mc', 'De code is 12-03-B. Welke gang?', '12-03-B', ['gang 12', 'gang 3', 'gang B'], 'Het eerste getal is de gang: 12. Vraag op je werk hoe jullie codes werken; elk magazijn is anders.', 'locatie'],
      ['mc', 'De code is 12-03-B. Welk vak?', '12-03-B', ['vak 3', 'vak 12', 'vak B'], 'Het tweede getal is het vak: 03, dus vak 3.', 'vak'],
      ['luister', 'Luister. Welke gang?', 'Ga naar gang zeventien.', ['gang 17', 'gang 70', 'gang 7'], 'Zeventien = 17. Zeventig = 70. Luister goed naar het eind: -tien of -tig.'],
      ['luister', 'Luister. Welke gang?', 'Ga naar gang dertig.', ['gang 30', 'gang 13', 'gang 3'], 'Dertig = 30. Dertien = 13.'],
      ['bouw', 'Ik kan de locatie niet vinden.', 'Zeg het meteen als je iets niet vindt. Zo verlies je geen tijd.'],
      ['sit', 'Je zoekt gang 12, maar je vindt hem niet. Wat doe je?', ['Ik vraag een collega: "Waar is gang 12?"', 'Ik zet de doos ergens anders neer.', 'Ik wacht tot iemand mij ziet.'], 'Vragen is goed. Zet nooit iets op een andere plek: dan kan niemand het meer vinden.']],
  t: ['Zoek drie locaties', 'Je begeleider zegt drie codes. Zeg hardop welke gang en welk vak het is, en loop ernaartoe (of wijs het aan op een plattegrond).'] };

L['LOG-A1-3'] = { m: 'logistiek', niv: 'A1', p: 'aantal',
  sit: 'Je pakt producten voor een klant. Het aantal moet kloppen. Je scant elk product.',
  w: [['tellen', '', '', 'aantal', 'Ik tel de flessen.'], ['scannen', '', '', 'scanner', 'Ik scan de doos.'], ['stuk', 'het', 'stuks', 'doos', 'Pak zes stuks.'], ['code', 'de', 'codes', 'etiket', 'De code staat op het etiket.'], ['etiket', 'het', 'etiketten', 'etiket', 'Scan het etiket.']],
  z: [['Hoeveel stuks?', 'Je wilt het aantal weten.'], ['Het zijn er zes.', 'Je zegt het aantal.'], ['De scanner piept niet.', 'Er is een probleem met scannen.']],
  o: [['luister', 'Luister. Hoeveel stuks?', 'Pak zestien stuks.', ['16', '60', '6'], 'Zestien = 16. Zestig = 60.'],
      ['luister', 'Luister. Hoeveel stuks?', 'Pak veertig stuks.', ['40', '14', '4'], 'Veertig = 40. Veertien = 14.'],
      ['typ', 'Schrijf het getal.', 'twaalf', '12', 'Twaalf = 12.', ''],
      ['mc', 'Op de lijst staat 16. In het vak liggen 12 stuks. Wat zeg je?', '', ['Er zijn maar twaalf stuks.', 'Alles klopt.', 'Er zijn zestien stuks.'], 'Zeg wat je ziet: twaalf stuks. Dan kan je teamleider het oplossen.', 'aantal'],
      ['sit', 'De scanner piept niet. Wat doe je?', ['Ik scan opnieuw. Lukt het niet? Ik vraag hulp.', 'Ik neem het product mee zonder scan.', 'Ik schrijf de code op mijn hand.'], 'Zonder scan klopt de voorraad niet. Probeer opnieuw en vraag hulp als het niet lukt.'],
      ['bouw', 'Hoeveel stuks moet ik pakken?', 'Bij een vraag staat het werkwoord vooraan of na het vraagwoord: Hoeveel stuks moet ik …'] ],
  t: ['Tel en zeg het aantal', 'Je begeleider legt een aantal dingen neer (bijvoorbeeld 13, 16 of 30). Tel hardop en zeg: "Het zijn er …". Daarna zegt je begeleider een getal en jij pakt dat aantal.'] };

L['LOG-A1-4'] = { m: 'logistiek', niv: 'A1', p: 'looproute',
  sit: 'In het magazijn rijden heftrucks. Daarom loop je op de looproute. Je draagt een hesje en veiligheidsschoenen.',
  w: [['looproute', 'de', 'looproutes', 'looproute', 'Loop op de looproute.'], ['hesje', 'het', 'hesjes', 'hesje', 'Draag je hesje.'], ['veiligheidsschoenen', 'de', '', 'schoenen', 'Ik draag veiligheidsschoenen.'], ['heftruck', 'de', 'heftrucks', 'heftruck', 'De heftruck rijdt.'], ['stop', '', '', 'stop', 'Stop! Een heftruck!']],
  z: [['Pas op!', 'Er is gevaar.'], ['Stop!', 'Iemand moet meteen stoppen.'], ['Mag ik oversteken?', 'Je wilt naar de andere kant.']],
  o: [['mc', 'Wat moet je dragen?', '', ['een hesje en veiligheidsschoenen', 'een pet en slippers', 'een jas en sportschoenen'], 'In het magazijn draag je een hesje (zichtbaar) en veiligheidsschoenen (harde neus).', 'hesje'],
      ['luister', 'Luister. Wat roept je collega?', 'Pas op!', ['Pas op!', 'Pak op!', 'Pas aan!'], '"Pas op!" betekent: er is gevaar. Stop en kijk om je heen.'],
      ['sit', 'Een heftruck komt eraan. Je wilt oversteken. Wat doe je?', ['Ik wacht en kijk de chauffeur aan.', 'Ik ren snel voor de heftruck langs.', 'Ik loop door en kijk op mijn telefoon.'], 'Wacht en maak oogcontact. Dan weet je dat de chauffeur je ziet.'],
      ['gat', 'Loop op de [looproute].', ['looproute', 'pallet', 'heftruck'], 'De looproute is de veilige weg voor mensen die lopen.'],
      ['bouw', 'Pas op, een heftruck!', 'Waarschuw je collega kort en hard.']],
  t: ['Veilig lopen', 'Loop met je begeleider een stukje over de looproute. Bij een kruising stop je, kijk je en zeg je: "Mag ik oversteken?" Je begeleider roept één keer "Stop!": jij stopt meteen.'] };

L['LOG-A2-1'] = { m: 'logistiek', niv: 'A2', p: 'lijst',
  sit: 'Je krijgt een order. Op de orderlijst (of de scanner) staat: de locatie, het product en het aantal. Jij pakt de producten. Dat heet orderpicken.',
  w: [['order', 'de', 'orders', 'lijst', 'Ik pick een order.'], ['orderlijst', 'de', 'orderlijsten', 'lijst', 'Op de orderlijst staan de producten.'], ['product', 'het', 'producten', 'doos', 'Pak het product uit vak 3.'], ['picken', '', '', 'scanner', 'Ik pick zes flessen.'], ['bevestigen', '', '', 'controle', 'Bevestig op de scanner.']],
  z: [['Ik ben klaar met deze order.', 'Je bent klaar.'], ['Welke order moet ik nu doen?', 'Je wilt verder.'], ['Er mist een product.', 'Iets klopt niet.']],
  o: [['volg', 'Een order picken', ['Lees de locatie.', 'Loop naar de locatie.', 'Scan het vak.', 'Pak het juiste aantal.', 'Bevestig op de scanner.'], 'Altijd in deze volgorde: lezen, lopen, scannen, pakken, bevestigen.'],
      ['gat', 'Ik [pak] zes flessen.', ['pak', 'pakt', 'pakken'], 'Bij "ik" gebruik je de stam: ik pak. Bij "hij/zij": hij pakt.'],
      ['gat', 'Hij [scant] de doos.', ['scant', 'scan', 'scannen'], 'Bij "hij" en "zij": stam + t. Hij scant.'],
      ['mc', 'Wat staat er op een orderlijst?', '', ['de locatie, het product en het aantal', 'de naam van je collega', 'je werktijden'], 'Met locatie, product en aantal kun je picken.', 'lijst'],
      ['typ', 'Eén doos, twee …', 'Schrijf het meervoud.', 'dozen', 'De doos → de dozen. De s wordt een z.', 'Begint met: do…'],
      ['sit', 'Je bent klaar met de order. Wat zeg je tegen de teamleider?', ['Ik ben klaar met deze order. Welke order moet ik nu doen?', 'Klaar.', 'Ik ga pauze houden.'], 'Zeg dat je klaar bent én vraag wat je nu moet doen. Dat laat zien dat je mee werkt.']],
  t: ['Pick een order', 'Je begeleider maakt een korte orderlijst met 3 regels (locatie, product, aantal). Pick de order hardop: "Ik loop naar gang 4. Ik pak drie dozen." Zeg aan het eind: "Ik ben klaar met deze order."'] };

L['LOG-A2-2'] = { m: 'logistiek', niv: 'A2', p: 'fifo',
  sit: 'Producten met een datum gaan op volgorde weg. Wat het eerst binnenkwam, gaat het eerst weg. Dat heet FIFO: First In, First Out.',
  w: [['datum', 'de', 'data', 'datum', 'Kijk naar de datum op de doos.'], ['voor', '', '', 'fifo', 'De oude dozen staan voor.'], ['achter', '', '', 'fifo', 'Zet de nieuwe dozen achter.'], ['oud', '', '', 'datum', 'Pak eerst de oude doos.'], ['nieuw', '', '', 'datum', 'De nieuwe doos gaat achteraan.']],
  z: [['Eerst in, eerst uit.', 'De regel van FIFO.'], ['Welke datum is het oudst?', 'Je twijfelt welke eerst moet.']],
  o: [['mc', 'Je zet nieuwe dozen in het vak. Waar zet je ze?', '', ['achter de oude dozen', 'voor de oude dozen', 'op de vloer'], 'De oude dozen moeten eerst weg. Dus de nieuwe gaan erachter.', 'fifo'],
      ['mc', 'Welke doos pak je eerst?', 'Doos A: 3 mei. Doos B: 20 april. Doos C: 15 mei.', ['doos B (20 april)', 'doos A (3 mei)', 'doos C (15 mei)'], '20 april is het oudst. Die gaat eerst weg.', 'datum'],
      ['gat', 'Zet de nieuwe dozen [achter] de oude dozen.', ['achter', 'voor', 'op'], 'Nieuw achter, oud voor.'],
      ['bouw', 'Ik pak eerst de oude doos.', 'Na "Ik" komt het werkwoord: Ik pak …'],
      ['sit', 'Je ziet een doos met een oude datum achter in het vak. Wat zeg je?', ['Deze doos is ouder. Zal ik hem naar voren zetten?', 'Niks, het is niet mijn vak.', 'Ik gooi hem weg.'], 'Meld het en stel een oplossing voor. Gooi nooit zelf iets weg.']],
  t: ['FIFO in het vak', 'Leg samen 4 dozen (of kaartjes) met verschillende datums neer. Zet ze in de goede volgorde en leg uit: "Deze is het oudst. Die gaat eerst."'] };

L['LOG-A2-3'] = { m: 'logistiek', niv: 'A2', p: 'kapot',
  sit: 'Soms klopt er iets niet: een product is kapot, het vak is leeg of het aantal is anders. Dat heet een afwijking. Je lost het niet zelf op: je meldt het.',
  w: [['kapot', '', '', 'kapot', 'De doos is kapot.'], ['leeg', '', '', 'leeg', 'Het vak is leeg.'], ['afwijking', 'de', 'afwijkingen', 'probleem', 'Ik meld een afwijking.'], ['melden', '', '', 'telefoon', 'Ik meld het bij de teamleider.'], ['teamleider', 'de', 'teamleiders', 'collega', 'De teamleider helpt.']],
  z: [['Het vak is leeg.', 'Er is niets.'], ['Er zijn maar vier stuks. Op de lijst staan er zes.', 'Het aantal klopt niet.'], ['Deze doos is kapot. Wat moet ik doen?', 'Er is schade.']],
  o: [['sit', 'Je komt bij het vak. Het vak is leeg. Wat doe je?', ['Ik meld het: "Vak 12-03-B is leeg."', 'Ik pak iets anders.', 'Ik sla de regel over en zeg niets.'], 'Meld het met de locatie. Dan kan de voorraad weer kloppen.'],
      ['mc', 'Welke melding is het duidelijkst?', '', ['Op 12-03-B zijn vier stuks; op de lijst staan er zes.', 'Er is iets mis.', 'Het klopt niet ergens.'], 'Een goede melding zegt: waar, en wat er anders is.', 'probleem'],
      ['gat', 'Ik [meld] een afwijking.', ['meld', 'meldt', 'melden'], 'Ik + stam: ik meld. Let op: de stam van melden is meld (met d).'],
      ['bouw', 'Deze doos is kapot. Wat moet ik doen?', 'Eerst zeg je wat er is, dan stel je een vraag.'],
      ['luister', 'Luister. Wat is het probleem?', 'In vak vier liggen maar drie stuks.', ['Er zijn te weinig stuks.', 'De doos is kapot.', 'Het vak is leeg.'], 'Maar drie stuks: dat is te weinig.']],
  t: ['Meld een afwijking', 'Je begeleider speelt teamleider. Kies een kaartje (leeg vak / kapotte doos / verkeerd aantal) en meld het in één of twee zinnen. Noem altijd de locatie.'] };

L['LOG-A2-4'] = { m: 'logistiek', niv: 'A2', p: 'pallettruck',
  sit: 'Met een handpallettruck verplaats je een pallet. Dat moet rustig en veilig.',
  w: [['pallettruck', 'de', 'pallettrucks', 'pallettruck', 'Pak de pallettruck.'], ['vork', 'de', 'vorken', 'pallettruck', 'Zet de vorken onder de pallet.'], ['pompen', '', '', 'pallettruck', 'Pomp de pallet een beetje omhoog.'], ['zakken', '', '', 'pallettruck', 'Laat de vorken zakken.'], ['zwaar', '', '', 'zwaar', 'De pallet is te zwaar.']],
  z: [['Is deze pallet niet te zwaar?', 'Je twijfelt over het gewicht.'], ['Kun je even helpen?', 'Je hebt hulp nodig.']],
  o: [['volg', 'Een pallet verplaatsen', ['Kijk of de pallet niet te zwaar is.', 'Zet de vorken helemaal onder de pallet.', 'Pomp de pallet een beetje omhoog.', 'Rij rustig en kijk vooruit.', 'Laat de vorken zakken.'], 'Eerst controleren, dan langzaam werken, en aan het eind de vorken omlaag.'],
      ['gat', '[Laat] de vorken zakken.', ['Laat', 'Laten', 'Gelaten'], 'Een opdracht begint met de stam: Laat …, Pak …, Zet …'],
      ['mc', 'Mag je op de pallettruck staan?', '', ['Nee, nooit.', 'Ja, als het snel moet.', 'Ja, op een rechte vloer.'], 'Op de pallettruck staan is gevaarlijk. Je kunt vallen.', 'pallettruck'],
      ['sit', 'De pallet is heel zwaar. Hij beweegt bijna niet. Wat doe je?', ['Ik stop en vraag: "Kun je even helpen?"', 'Ik trek zo hard als ik kan.', 'Ik laat de pallet in de gang staan.'], 'Te zwaar? Stop en vraag hulp, of gebruik een elektrische truck als je daarvoor bent opgeleid.']],
  t: ['Uitleggen terwijl je het doet', 'Verplaats samen met je begeleider een (lege) pallet. Zeg bij elke stap wat je doet: "Ik zet de vorken onder de pallet. Ik pomp. Ik laat de vorken zakken."'] };

L['LOG-A2-5'] = { m: 'logistiek', niv: 'A2', p: 'stapel',
  sit: 'Een pallet moet stevig zijn. Anders vallen de dozen. Zwaar onder, licht boven, en niets over de rand.',
  w: [['stapelen', '', '', 'stapel', 'Ik stapel de dozen.'], ['zwaar', '', '', 'zwaar', 'Zware dozen onderop.'], ['licht', '', '', 'doos', 'Lichte dozen bovenop.'], ['rand', 'de', 'randen', 'pallet', 'Niet over de rand.'], ['folie', 'de', 'folies', 'folie', 'Wikkel de pallet in met folie.']],
  z: [['Zwaar onder, licht boven.', 'De regel bij stapelen.'], ['Hoe hoog mag de pallet?', 'Je weet de maximale hoogte niet.']],
  o: [['mc', 'Waar zet je de zware dozen?', '', ['onderop', 'bovenop', 'ernaast op de vloer'], 'Zwaar onder: dan staat de stapel stevig.', 'stapel'],
      ['gat', 'Zet de lichte dozen [bovenop].', ['bovenop', 'onderop', 'ernaast'], 'Licht boven, zwaar onder.'],
      ['mc', 'Mogen dozen over de rand van de pallet?', '', ['Nee', 'Ja', 'Alleen lege dozen'], 'Over de rand kan vallen en beschadigen.', 'pallet'],
      ['typ', 'Eén rand, twee …', 'Schrijf het meervoud.', 'randen', 'De rand → de randen. Meervoud is vaak: woord + en.', 'Begint met: ra…'],
      ['bouw', 'Hoe hoog mag de pallet?', 'Vraagwoord + werkwoord: Hoe hoog mag …']],
  t: ['Stapel en leg uit', 'Stapel samen 6 dozen (of blokken) op een pallet. Leg uit wat je doet: "Deze is zwaar, die zet ik onderop."'] };

L['LOG-B1-1'] = { m: 'logistiek', niv: 'B1', p: 'controle',
  sit: 'Voordat een order weggaat, controleer je hem. Daarna vertel je je teamleider wat je hebt gecontroleerd.',
  w: [['controleren', '', '', 'controle', 'Ik heb de order gecontroleerd.'], ['beschadigd', '', '', 'schade', 'Er is niets beschadigd.'], ['kloppen', '', '', 'controle', 'Alle aantallen kloppen.'], ['verzenden', '', '', 'vrachtwagen', 'De order wordt vandaag verzonden.']],
  z: [['Ik heb de aantallen geteld en de etiketten gescand. Alles klopt.', 'Je vertelt wat je hebt gedaan.'], ['Eén doos is beschadigd, dus ik heb hem vervangen.', 'Je vertelt een probleem én wat je hebt gedaan.']],
  o: [['volg', 'Een order controleren', ['Controleer het artikel.', 'Tel het aantal.', 'Kijk of er schade is.', 'Scan het etiket.', 'Meld dat de order klaar is.'], 'Vaste volgorde: artikel, aantal, schade, etiket, melden.'],
      ['gat', 'Ik [heb] de etiketten gescand.', ['heb', 'ben', 'is'], 'Bij de meeste werkwoorden gebruik je "heb" in de voltooide tijd: ik heb gescand.'],
      ['typ', 'Ik heb de dozen ___ . (tellen)', 'Schrijf de goede vorm van tellen.', 'geteld', 'tellen → geteld. De stam eindigt op l, dus -d (\'t kofschip: l staat er niet in).', 'Begint met: ge…'],
      ['gat', 'Eén doos is beschadigd, [dus] ik heb hem vervangen.', ['dus', 'omdat', 'hoewel'], '"Dus" geeft het gevolg: de doos is kapot → dus vervangen.'],
      ['sit', 'Je teamleider vraagt: "Is order 2041 klaar?" Wat zeg je?', ['Ja, ik heb alles gecontroleerd. Alleen één doos was beschadigd; die heb ik vervangen.', 'Ja.', 'Weet ik niet, kijk zelf maar.'], 'Een goede terugkoppeling zegt wat je hebt gedaan en of er iets bijzonders was.']],
  t: ['Terugkoppelen', 'Controleer samen een (nep)order. Vertel daarna in 2–3 zinnen aan je begeleider wat je hebt gecontroleerd. Gebruik: ik heb … geteld / gescand / gecontroleerd.'] };

L['LOG-B1-2'] = { m: 'logistiek', niv: 'B1', p: 'collega',
  sit: 'Er is een nieuwe collega. Jij legt hem een taak uit. Je gebruikt woorden voor de volgorde: eerst, daarna, dan, tot slot.',
  w: [['eerst', '', '', 'lijst', 'Eerst maak je de folie vast.'], ['daarna', '', '', 'lijst', 'Daarna loop je drie keer rond.'], ['tot slot', '', '', 'controle', 'Tot slot scheur je de folie af.'], ['voordoen', '', '', 'collega', 'Ik doe het even voor.']],
  z: [['Ik doe het even voor.', 'Je laat het zien.'], ['Wil je het even herhalen?', 'Je controleert of het begrepen is.'], ['Heb je nog vragen?', 'Je sluit af.']],
  o: [['volg', 'Een pallet inwikkelen met folie (uitleg aan een collega)', ['Eerst maak je de folie vast aan de onderkant.', 'Daarna loop je drie keer rond onderaan.', 'Dan ga je langzaam omhoog.', 'Tot slot scheur je de folie af en druk je hem vast.'], 'Volgordewoorden maken een uitleg duidelijk.'],
      ['gat', '[Daarna] loop je drie keer rond.', ['Daarna', 'Omdat', 'Maar'], 'Daarna = na die stap. Let op: na "Daarna" komt eerst het werkwoord: Daarna loop je …'],
      ['bouw', 'Eerst maak je de folie vast.', 'Na "Eerst" komt het werkwoord op de tweede plaats: Eerst maak je …'],
      ['sit', 'Je hebt een taak uitgelegd. Hoe weet je of je collega het begrijpt?', ['Ik vraag: "Wil je het even herhalen of voordoen?"', 'Ik vraag: "Snap je het?" en loop weg.', 'Ik ga ervan uit dat het goed is.'], 'Herhalen of voordoen laat zien wat echt begrepen is. "Snap je het?" krijgt bijna altijd "ja".']],
  t: ['Leg een taak uit', 'Kies een taak die je goed kent (picken, stapelen, inwikkelen). Leg hem uit aan je begeleider in 4 stappen met eerst, daarna, dan en tot slot. Vraag aan het eind: "Wil je het even herhalen?"'] };

L['LOG-B1-3'] = { m: 'logistiek', niv: 'B1', p: 'idee',
  sit: 'Je ziet dat iets steeds misgaat. Je meldt het probleem in het werkoverleg en je doet een voorstel.',
  w: [['probleem', 'het', 'problemen', 'probleem', 'Ik zie een probleem bij de inpaktafel.'], ['gevolg', 'het', 'gevolgen', 'probleem', 'Het gevolg is dat we wachten.'], ['voorstel', 'het', 'voorstellen', 'idee', 'Mijn voorstel is: …'], ['oplossen', '', '', 'idee', 'Zo lossen we het op.']],
  z: [['Mag ik iets zeggen?', 'Je wilt iets inbrengen in het overleg.'], ['Daardoor moeten we vaak wachten.', 'Je noemt het gevolg.'], ['Zullen we … ?', 'Je doet een voorstel.']],
  o: [['mc', 'Wat hoort bij een goede melding in het overleg?', '', ['het probleem, het gevolg en een voorstel', 'alleen klagen', 'zeggen wie de schuld heeft'], 'Probleem → gevolg → voorstel. Dan kan het team iets doen.', 'overleg'],
      ['gat', 'Er liggen te weinig dozen bij de tafel. [Daardoor] lopen we steeds heen en weer.', ['Daardoor', 'Hoewel', 'Toch'], '"Daardoor" noemt het gevolg van het probleem.'],
      ['gat', 'Ik stel voor dat we elke ochtend dozen klaarzetten, [omdat] we dan minder lopen.', ['omdat', 'maar', 'dus'], '"Omdat" geeft de reden. Na omdat staat het werkwoord achteraan: omdat we dan minder lopen.'],
      ['bouw', 'Zullen we elke ochtend dozen klaarzetten?', 'Een voorstel: Zullen we + … + hele werkwoord achteraan.'],
      ['sit', 'In het overleg wil je iets zeggen, maar je collega praat nog. Wat doe je?', ['Ik wacht tot hij klaar is en zeg: "Mag ik iets zeggen?"', 'Ik praat er meteen doorheen.', 'Ik zeg niets en vertel het later aan een collega.'], 'Laat iemand uitpraten en vraag dan het woord.'],
      ['schrijf', 'Schrijf in 3 zinnen wat je in het overleg wilt zeggen: het probleem, het gevolg en je voorstel. Kies zelf een probleem uit je werk.', 'Je begeleider leest je tekst en geeft tips.']],
  t: ['Breng het in', 'Speel een kort werkoverleg met je begeleider. Noem één echt probleem uit je werk, het gevolg en je voorstel. Begin met: "Mag ik iets zeggen?"'] };

L['LOG-B1-4'] = { m: 'logistiek', niv: 'B1', p: 'pakbon',
  sit: 'Een vrachtwagen brengt pallets. Je controleert de lading met de pakbon of vrachtbrief. Zie je schade of een verschil? Dan schrijf je dat op vóór je tekent.',
  w: [['pakbon', 'de', 'pakbonnen', 'pakbon', 'Op de pakbon staat wat er geleverd wordt.'], ['vrachtbrief', 'de', 'vrachtbrieven', 'pakbon', 'De chauffeur geeft de vrachtbrief.'], ['lossen', '', '', 'laden', 'We lossen de vrachtwagen.'], ['tekenen', '', '', 'pakbon', 'Ik teken voor ontvangst.'], ['schade', 'de', '', 'schade', 'Er is schade aan één pallet.']],
  z: [['Er zijn twaalf pallets geleverd, maar op de vrachtbrief staan er dertien.', 'Je meldt een verschil.'], ['Ik schrijf de schade op voordat ik teken.', 'Je zegt wat je doet.']],
  o: [['mc', 'Je ziet schade bij het lossen. Wat doe je vóór je tekent?', '', ['De schade op de vrachtbrief schrijven en melden', 'Snel tekenen', 'Niets'], 'Na je handtekening is het moeilijk om schade te melden.', 'schade'],
      ['gat', 'Er zijn twaalf pallets geleverd, [maar] op de vrachtbrief staan er dertien.', ['maar', 'omdat', 'dus'], '"Maar" geeft een tegenstelling: het klopt niet met elkaar.'],
      ['gat', 'Ik schrijf de schade op [voordat] ik teken.', ['voordat', 'nadat', 'omdat'], 'Eerst opschrijven, dan tekenen: voordat ik teken.'],
      ['typ', 'De chauffeur heeft de pallets ___ . (lossen)', 'Schrijf de goede vorm van lossen.', 'gelost', 'lossen → gelost: stam los eindigt op s (\'t kofschip), dus -t.', 'Begint met: ge…'],
      ['sit', 'De chauffeur heeft haast en zegt: "Teken maar, het klopt wel." Je hebt nog niet geteld. Wat zeg je?', ['Ik tel het even. Daarna teken ik.', 'Oké, ik teken.', 'Teken zelf maar.'], 'Blijf vriendelijk maar duidelijk: eerst controleren, dan tekenen.'],
      ['schrijf', 'Schrijf een korte melding aan je teamleider: wat is er geleverd, wat klopt er niet en wat heb je gedaan?', 'Je begeleider leest je melding en geeft tips.']],
  t: ['Controleer een levering', 'Je begeleider speelt chauffeur, met een (nep)vrachtbrief. Tel, vind het verschil of de schade, zeg het tegen de chauffeur en schrijf het op de vrachtbrief.'] };


/* ---------- Intro: luister- of kijkfragment met vragen ----------
   f: [titel, [[spreker, tekst], ...], [[vraag, [goed, fout, fout], uitleg], ...]]
   Eerst globaal luisteren, dan vragen (eerst waar het over gaat, dan details).
   Dit gesprek is ook het draaiboek voor een eigen video bij dit leerdoel. */
const F = {
'LOG-A1-1': ['Eerste dag in het magazijn', [['Teamleider', 'Welkom, Sam. Dit is het magazijn.'], ['Teamleider', 'Hier staan de stellingen. In de stellingen staan dozen.'], ['Sam', 'Wat is dit?'], ['Teamleider', 'Dat is een scanner. Daarmee scan je de dozen.'], ['Teamleider', 'En pas op: daar rijdt een heftruck.']],
  [['Waar zijn Sam en de teamleider?', ['in het magazijn', 'in de kantine', 'op kantoor'], 'De teamleider zegt: "Dit is het magazijn."'],
   ['Wat vraagt Sam?', ['Wat is dit?', 'Waar is de wc?', 'Hoe laat is het?'], 'Sam weet de naam niet. Hij vraagt: "Wat is dit?"'],
   ['Waarvoor is de scanner?', ['om dozen te scannen', 'om te bellen', 'om mee te rijden'], '"Daarmee scan je de dozen."']]],
'LOG-A1-2': ['Waar is 12-03-B?', [['Teamleider', 'Sam, haal je een doos uit 12-03-B?'], ['Sam', 'Sorry, waar is dat?'], ['Teamleider', 'Gang 12. Vak 3. En B is de tweede plank.'], ['Sam', 'Gang 12, vak 3, plank B. Oké!']],
  [['Wat weet Sam eerst niet?', ['waar de locatie is', 'hoe laat het is', 'wie de teamleider is'], 'Sam vraagt: "Sorry, waar is dat?"'],
   ['Welke gang?', ['gang 12', 'gang 3', 'gang 2'], 'Gang 12. Het eerste getal is de gang.'],
   ['Wat doet Sam aan het eind?', ['Hij herhaalt de locatie.', 'Hij gaat naar huis.', 'Hij zegt niets.'], 'Sam herhaalt: "Gang 12, vak 3, plank B." Zo controleert hij of het klopt.']]],
'LOG-A1-3': ['Zestien of zestig?', [['Teamleider', 'Pak je zestien flessen uit vak 5?'], ['Sam', 'Zestien of zestig?'], ['Teamleider', 'Zestien. Een, zes.'], ['Sam', 'Er liggen maar twaalf flessen.'], ['Teamleider', 'Goed dat je het zegt. Ik kijk even.']],
  [['Hoeveel flessen moet Sam pakken?', ['16', '60', '12'], 'Zestien: een, zes. Sam vraagt het na, omdat zestien en zestig op elkaar lijken.'],
   ['Hoeveel flessen liggen er?', ['12', '16', '6'], '"Er liggen maar twaalf flessen."'],
   ['Wat doet Sam goed?', ['Hij vraagt het na en zegt wat niet klopt.', 'Hij pakt snel iets anders.', 'Hij zegt niets.'], 'Navragen en melden: zo voorkom je fouten.']]],
'LOG-A1-4': ['Pas op, een heftruck!', [['Collega', 'Pas op! Stop!'], ['Sam', 'Oh, sorry!'], ['Collega', 'Er komt een heftruck. Loop op de looproute, tussen de gele lijnen.'], ['Sam', 'Oké. Mag ik nu oversteken?'], ['Collega', 'Ja. De chauffeur heeft je gezien.']],
  [['Waarom roept de collega "Stop!"?', ['Er komt een heftruck.', 'Het is pauze.', 'Sam is te laat.'], 'Er komt een heftruck aan. "Stop!" betekent: meteen stilstaan.'],
   ['Waar moet Sam lopen?', ['op de looproute, tussen de gele lijnen', 'naast de heftruck', 'door de stelling'], 'De looproute is de veilige weg voor voetgangers.'],
   ['Wanneer steekt Sam over?', ['als de chauffeur hem heeft gezien', 'meteen', 'als het druk is'], 'Pas oversteken als de chauffeur je heeft gezien.']]],
'LOG-A2-1': ['Een order van drie regels', [['Teamleider', 'Sam, hier is je order. Het zijn drie regels.'], ['Teamleider', 'Eerst gang 4: drie dozen koffie. Dan gang 9: zes pakken suiker. Tot slot gang 2: één doos thee.'], ['Teamleider', 'Scan elk product en bevestig op de scanner.'], ['Sam', 'Ik ben klaar met deze order. Welke order moet ik nu doen?']],
  [['Wat doet Sam?', ['Hij pickt een order.', 'Hij laadt een vrachtwagen.', 'Hij maakt schoon.'], 'Sam pakt producten voor een order: orderpicken.'],
   ['Wat haalt Sam in gang 9?', ['zes pakken suiker', 'drie dozen koffie', 'één doos thee'], 'Gang 9: zes pakken suiker.'],
   ['Wat zegt Sam als hij klaar is?', ['Ik ben klaar. Welke order moet ik nu doen?', 'Ik ga naar huis.', 'Waar is gang 9?'], 'Hij meldt dat hij klaar is en vraagt wat hij nu moet doen.']]],
'LOG-A2-2': ['Nieuwe melk in het vak', [['Teamleider', 'Sam, je zet de nieuwe melk in het vak. Hoe doe je dat?'], ['Sam', 'Ik zet de nieuwe melk vooraan?'], ['Teamleider', 'Nee, achteraan. Kijk naar de datum. De oude melk moet eerst weg.'], ['Sam', 'O ja: eerst in, eerst uit.']],
  [['Waar moet de nieuwe melk staan?', ['achteraan', 'vooraan', 'op de vloer'], 'De teamleider zegt: "Nee, achteraan."'],
   ['Waarom?', ['De oude melk moet eerst weg.', 'Achteraan is meer plek.', 'De nieuwe melk is zwaar.'], 'Zo gaat er niets over de datum.'],
   ['Wat leert Sam?', ['Eerst in, eerst uit.', 'Eerst nieuw, dan oud.', 'Datums zijn niet belangrijk.'], 'FIFO: eerst in, eerst uit.']]],
'LOG-A2-3': ['Een afwijking melden', [['Sam', 'Linda, ik heb een probleem. Op locatie 7-02-A liggen maar vier stuks. Op de lijst staan er zes.'], ['Linda', 'Dank je. Is er ook iets kapot?'], ['Sam', 'Ja, één doos is nat en kapot.'], ['Linda', 'Zet de kapotte doos apart. Ik pas de voorraad aan.']],
  [['Wat is het probleem?', ['Er liggen minder stuks dan op de lijst.', 'De scanner is kapot.', 'Sam is te laat.'], 'Vier stuks in het vak, zes op de lijst.'],
   ['Hoeveel stuks liggen er?', ['vier', 'zes', 'zeven'], '"Maar vier stuks." Zeven is het getal van de gang.'],
   ['Wat moet Sam doen met de kapotte doos?', ['apart zetten', 'weggooien', 'terugzetten in het vak'], 'Linda zegt: "Zet de kapotte doos apart."']]],
'LOG-A2-4': ['Een pallet naar dock 2', [['Collega', 'Sam, kun jij deze pallet naar dock 2 brengen?'], ['Sam', 'Is hij niet te zwaar?'], ['Collega', 'Nee, vierhonderd kilo. De pallettruck kan tweeduizend kilo.'], ['Sam', 'Oké. Ik zet de vorken helemaal onder de pallet en pomp hem een beetje omhoog.'], ['Collega', 'Goed. En bij dock 2 laat je de vorken zakken.']],
  [['Waar moet de pallet naartoe?', ['naar dock 2', 'naar gang 2', 'naar de kantine'], '"Naar dock 2." Een dock is de plek waar vrachtwagens laden en lossen.'],
   ['Hoe zwaar is de pallet?', ['400 kilo', '2000 kilo', '40 kilo'], 'Vierhonderd kilo. Tweeduizend kilo is wat de pallettruck maximaal kan.'],
   ['Wat doet Sam bij dock 2?', ['de vorken laten zakken', 'op de truck gaan staan', 'de pallet openmaken'], '"Bij dock 2 laat je de vorken zakken."']]],
'LOG-A2-5': ['Een pallet klaarmaken', [['Teamleider', 'Sam, je maakt deze pallet klaar. Welke dozen zet je onderop?'], ['Sam', 'De zware dozen. Met de flessen.'], ['Teamleider', 'Goed. En de chips?'], ['Sam', 'Die zijn licht. Die zet ik bovenop. En niets over de rand.'], ['Teamleider', 'Perfect. Daarna wikkel je hem in met folie.']],
  [['Wat zet Sam onderop?', ['de dozen met flessen', 'de chips', 'de folie'], 'De zware dozen met flessen gaan onderop.'],
   ['Waarom gaat de chips bovenop?', ['Chips is licht.', 'Chips is zwaar.', 'Chips is duur.'], 'Licht boven, zwaar onder.'],
   ['Wat doet Sam daarna?', ['de pallet inwikkelen met folie', 'de pallet met de heftruck wegbrengen', 'pauze houden'], '"Daarna wikkel je hem in met folie."']]],
'LOG-B1-1': ['Is de order klaar?', [['Teamleider', 'Sam, is order 2041 klaar om te verzenden?'], ['Sam', 'Bijna. Ik heb de aantallen geteld en de etiketten gescand. Alles klopt, maar één doos was beschadigd.'], ['Teamleider', 'Wat heb je gedaan?'], ['Sam', 'Ik heb hem vervangen door een nieuwe doos en de schade gemeld.'], ['Teamleider', 'Prima. Dan gaat hij vanmiddag mee.']],
  [['Waar gaat het gesprek over?', ['de controle van een order', 'een vrije dag', 'een nieuwe collega'], 'De teamleider vraagt of de order klaar is om te verzenden.'],
   ['Wat was er mis?', ['Eén doos was beschadigd.', 'Er misten tien dozen.', 'Het etiket was weg.'], '"Alles klopt, maar één doos was beschadigd."'],
   ['Wat heeft Sam gedaan?', ['De doos vervangen en de schade gemeld.', 'Niets, de klant merkt het niet.', 'De order tegengehouden tot morgen.'], 'Sam lost het op én meldt het. Dat is een goede terugkoppeling.']]],
'LOG-B1-2': ['Een nieuwe collega inwerken', [['Sam', 'Ik leg even uit hoe je een pallet inwikkelt. Eerst maak je de folie vast aan de onderkant.'], ['Sam', 'Daarna loop je drie keer rond onderaan. Dan ga je langzaam omhoog.'], ['Sam', 'Tot slot scheur je de folie af en druk je hem vast. Wil je het even herhalen?'], ['Nieuwe collega', 'Eerst vastmaken onderaan, drie keer rond, omhoog, en dan afscheuren.'], ['Sam', 'Precies!']],
  [['Wat legt Sam uit?', ['hoe je een pallet inwikkelt', 'hoe je een order pickt', 'hoe je een heftruck bestuurt'], 'Sam legt uit hoe je een pallet met folie inwikkelt.'],
   ['Hoe vaak loop je rond onderaan?', ['drie keer', 'één keer', 'tien keer'], '"Daarna loop je drie keer rond onderaan."'],
   ['Hoe controleert Sam of de collega het begrijpt?', ['Hij vraagt de collega om het te herhalen.', 'Hij vraagt: "Snap je het?"', 'Hij controleert het niet.'], 'Herhalen laat zien wat echt begrepen is.']]],
'LOG-B1-3': ['Werkoverleg', [['Teamleider', 'Heeft iemand nog een punt?'], ['Sam', 'Mag ik iets zeggen? Bij de inpaktafel liggen vaak te weinig dozen. Daardoor lopen we steeds heen en weer naar het magazijn.'], ['Teamleider', 'Dat herken ik. Wat stel je voor?'], ['Sam', 'Zullen we elke ochtend een stapel dozen klaarzetten? Dan lopen we minder.'], ['Teamleider', 'Goed idee. Sam, wil jij dat deze week regelen?']],
  [['Wat is het probleem?', ['Er liggen te weinig dozen bij de inpaktafel.', 'De inpaktafel is kapot.', 'Er zijn te veel collega’s.'], 'Te weinig dozen bij de inpaktafel.'],
   ['Wat is het gevolg?', ['Ze lopen steeds heen en weer.', 'Ze hebben langer pauze.', 'De klant belt boos op.'], '"Daardoor lopen we steeds heen en weer." Daardoor = het gevolg.'],
   ['Wat stelt Sam voor?', ['elke ochtend een stapel dozen klaarzetten', 'een nieuwe tafel kopen', 'minder orders doen'], '"Zullen we elke ochtend een stapel dozen klaarzetten?"']]],
'LOG-B1-4': ['Een levering controleren', [['Chauffeur', 'Goedemiddag. Dertien pallets voor jullie. Wil je even tekenen? Ik heb haast.'], ['Sam', 'Goedemiddag. Ik tel het even, dan teken ik.'], ['Sam', 'Ik tel er twaalf, niet dertien. En deze pallet is aan de zijkant beschadigd.'], ['Chauffeur', 'Hm, oké. Schrijf het maar op de vrachtbrief.'], ['Sam', 'Ik schrijf op: twaalf pallets ontvangen, één pallet met schade. Dan teken ik.']],
  [['Hoeveel pallets staan er op de vrachtbrief?', ['dertien', 'twaalf', 'dertig'], 'De chauffeur zegt: "Dertien pallets."'],
   ['Waarom tekent Sam niet meteen?', ['Hij wil eerst tellen en controleren.', 'Hij heeft geen pen.', 'Hij mag niet tekenen.'], 'Eerst controleren, dan tekenen. Ook als iemand haast heeft.'],
   ['Wat schrijft Sam op de vrachtbrief?', ['twaalf ontvangen, één pallet met schade', 'dertien ontvangen, alles goed', 'niets'], 'Hij schrijft het verschil en de schade op, vóór hij tekent.']]]
};

/* ---------- Stappen bouwen ---------- */
const rand = (seed) => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; }; };
const schud = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((r ? r() : Math.random()) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tok = (zin) => { const m = zin.match(/^(.*?)([.?!]?)$/); return { tokens: m[1].split(/\s+/).filter(Boolean), eind: m[2] || '' }; };
const woordNaam = (w) => (w[1] ? w[1] + ' ' : '') + w[0];
const FASEN = ['Kijken en luisteren', 'Woorden', 'Zinnen', 'Oefenen', 'Toepassen'];

const norm = (t) => String(t || '').toLowerCase();
/* Elke vraag krijgt een beeld: eigen pictogram (#sleutel), anders het pictogram van een lesswoord dat in de vraag staat, anders het pictogram van de les. */
function beeldVoor(les, teksten, eigen) {
  if (eigen && PICTO[eigen]) return pictoUrl(eigen);
  const t = norm(teksten.join(' '));
  const w = les.w.slice().sort((a, b) => b[0].length - a[0].length).find(x => PICTO[x[3]] && t.indexOf(norm(x[0])) >= 0);
  return pictoUrl(w ? w[3] : les.p);
}
function oefenStappen(code, les, r, spreken) {
  const uit = []; let n = 0; const key = () => 'les:' + code + ':' + (n++);
  const ws = les.w;
  /* 1. herkennen: beeld → woord (alleen woorden met een eigen pictogram) */
  /* Herkennen alleen met concrete zelfstandige naamwoorden (met lidwoord) die elk een eigen pictogram hebben. */
  const metBeeld = ws.filter(w => w[1] && ws.filter(x => x[3] === w[3]).length === 1);
  metBeeld.slice(0, 3).forEach(w => {
    const fout = schud(metBeeld.filter(x => x !== w), r).slice(0, 2).map(woordNaam);
    if (fout.length < 2) return;
    uit.push({ key: key(), fase: 'Oefenen', soort: 'Herkennen', type: 'mc', vraag: 'Wat is dit?', img: pictoUrl(w[3]), imgAlt: 'Pictogram', opts: schud([woordNaam(w)].concat(fout), r), goed: woordNaam(w), uitleg: 'Dit is ' + woordNaam(w) + '. ' + w[4] });
  });
  /* 2. luisteren: woord → beeld */
  if (spreken) metBeeld.slice(0, 2).forEach(w => {
    const fout = schud(metBeeld.filter(x => x !== w), r).slice(0, 2);
    if (fout.length < 2) return;
    const opts = schud([w].concat(fout), r);
    uit.push({ key: key(), fase: 'Oefenen', soort: 'Luisteren', type: 'mc', vraag: 'Luister. Welk plaatje hoort erbij?', luister: woordNaam(w), opts: opts.map(woordNaam), optBeeld: opts.map(x => pictoUrl(x[3])), alleenBeeld: true, goed: woordNaam(w), uitleg: 'Je hoorde: ' + woordNaam(w) + '.' });
  });
  /* 3. geschreven oefeningen */
  les.o.forEach(o0 => {
    let eigen = null; let o = o0; if (typeof o0[o0.length - 1] === 'string' && o0[o0.length - 1].charAt(0) === '#') { eigen = o0[o0.length - 1].slice(1); o = o0.slice(0, -1); }
    const s = o[0]; const before = uit.length;
    if (s === 'gat') { const goed = o[1].match(/\[(.+?)\]/)[1]; uit.push({ key: key(), fase: 'Oefenen', soort: 'Zin aanvullen', type: 'mc', vraag: 'Welk woord past?', ctx: o[1].replace(/\[.+?\]/, '___'), opts: schud(o[2], r), goed, uitleg: o[3], luister: o[1].replace(/[[\]]/g, '') }); }
    else if (s === 'bouw') { const t = tok(o[1]); uit.push({ key: key(), fase: 'Oefenen', soort: 'Zin bouwen', type: 'order', vraag: 'Maak de zin. Tik de woorden in de goede volgorde.', tokens: t.tokens, eind: t.eind, pool: schud(t.tokens.map((x, j) => ({ k: j, t: x })), r), uitleg: o[2], luister: o[1] }); }
    else if (s === 'mc') uit.push({ key: key(), fase: 'Oefenen', soort: 'Begrijpen', type: 'mc', vraag: o[1], ctx: o[2], opts: schud(o[3], r), goed: o[3][0], uitleg: o[4], img: o[5] ? pictoUrl(o[5]) : '' });
    else if (s === 'sit') uit.push({ key: key(), fase: 'Oefenen', soort: 'Wat zeg of doe je?', type: 'mc', vraag: o[1], opts: schud(o[2], r), goed: o[2][0], uitleg: o[3] });
    else if (s === 'luister') { if (spreken) uit.push({ key: key(), fase: 'Oefenen', soort: 'Luisteren', type: 'mc', vraag: o[1], luister: o[2], opts: schud(o[3], r), goed: o[3][0], uitleg: o[4] + ' Je hoorde: "' + o[2] + '"' }); }
    else if (s === 'volg') uit.push({ key: key(), fase: 'Oefenen', soort: 'Werkinstructie', type: 'order', stappen: true, vraag: 'Zet de stappen in de goede volgorde: ' + o[1].toLowerCase(), tokens: o[2].slice(), pool: schud(o[2].map((x, j) => ({ k: j, t: x })), r), uitleg: o[3] });
    else if (s === 'typ') uit.push({ key: key(), fase: 'Oefenen', soort: 'Schrijven', type: 'type', vraag: o[1], ctx: o[2], goed: o[3], uitleg: o[4], hint: o[5] || '' });
    else if (s === 'schrijf') uit.push({ key: key(), fase: 'Oefenen', soort: 'Schrijfopdracht', type: 'write', vraag: 'Schrijfopdracht', ctx: o[1], uitleg: o[2] });
    for (let k = before; k < uit.length; k++) if (!uit[k].img) uit[k].img = beeldVoor(les, [uit[k].vraag, uit[k].ctx || '', uit[k].goed || '', (uit[k].tokens || []).join(' ')], eigen);
  });
  return uit;
}

function stappen(code, opties) {
  const les = L[code]; if (!les) return [];
  opties = opties || {}; const r = rand(opties.seed || Math.floor(Math.random() * 1e9)); const spreken = !!opties.spreken;
  const st = [];
  const f = F[code]; const video = opties.video && opties.video.src ? opties.video : null;
  if (f) {
    st.push({ key: 'les:' + code + ':frag', fase: 'Kijken en luisteren', soort: video ? 'Kijken' : 'Luisteren', type: 'fragment', vraag: f[0], ctx: les.sit, img: pictoUrl(les.p), regels: f[1], video, spreken });
    f[2].forEach((v, i) => { const r2 = schud(v[1], r); st.push({ key: 'les:' + code + ':f' + i, fase: 'Kijken en luisteren', soort: video ? 'Kijkvraag ' + (i + 1) + ' van ' + f[2].length : 'Luistervraag ' + (i + 1) + ' van ' + f[2].length, type: 'mc', vraag: v[0], opts: r2, goed: v[1][0], uitleg: v[2], regels: f[1], fragmentVraag: true, video, spreken, img: video ? '' : beeldVoor(les, [v[0], v[1][0]], v[3]) }); });
  } else st.push({ key: 'les:' + code + ':sit', fase: 'Kijken en luisteren', soort: 'Op het werk', type: 'kaart', vraag: 'Op het werk', ctx: les.sit, img: pictoUrl(les.p), luister: les.sit });
  les.w.forEach((w, i) => st.push({ key: 'les:' + code + ':w' + i, fase: 'Woorden', soort: 'Nieuw woord ' + (i + 1) + ' van ' + les.w.length, type: 'kaart', kaartSoort: 'woord',
    vraag: w[0], lw: w[1], mv: les.niv !== 'A1' && w[2] ? 'meervoud: ' + (w[1] ? 'de ' : '') + w[2] : '', ctx: w[4], img: pictoUrl(w[3]), luister: woordNaam(w) + '. ' + w[4] }));
  les.z.forEach((z, i) => st.push({ key: 'les:' + code + ':z' + i, fase: 'Zinnen', soort: 'Zin ' + (i + 1) + ' van ' + les.z.length, type: 'kaart', kaartSoort: 'zin', img: beeldVoor(les, [z[0], z[1]], z[2]), vraag: z[0], ctx: 'Wanneer zeg je dit? ' + z[1], luister: z[0], naZeggen: true }));
  oefenStappen(code, les, r, spreken).forEach(x => st.push(x));
  st.push({ key: 'les:' + code + ':toepas', fase: 'Toepassen', soort: les.t[0], type: 'toepas', vraag: les.t[0], ctx: les.t[1], img: pictoUrl('samen') || pictoUrl(les.p) });
  return st;
}

/* Herhalen: alleen oefenvragen uit lessen van dit niveau, wat fout ging eerst */
function herhaal(modId, niv, opties) {
  opties = opties || {}; const r = rand(opties.seed || Math.floor(Math.random() * 1e9)); const boxes = opties.boxes || {};
  let pool = [];
  Object.keys(L).filter(c => L[c].m === modId && L[c].niv === niv).forEach(c => { oefenStappen(c, L[c], r, !!opties.spreken).filter(q => q.type !== 'write').forEach(q => { q.soort = q.soort; q.lesCode = c; pool.push(q); }); });
  pool = schud(pool, r).sort((a, b) => (boxes[a.key] || 0) - (boxes[b.key] || 0));
  return pool.slice(0, opties.aantal || 10).map(q => Object.assign({}, q, { fase: '' }));
}

window.LESSEN = { versie: 'lessen-v1-2026-12', FASEN, zetBeelden: (map) => { Object.keys(EIGEN).forEach(k => delete EIGEN[k]); Object.assign(EIGEN, map || {}); }, pictogram: (k) => PICTO[k] ? 'data:image/svg+xml;utf8,' + encodeURIComponent(PICTO[k]) : '', heeftEigen: (k) => !!EIGEN[k], zetStandaard: (map) => { Object.assign(STANDAARD, map || {}); }, standaard: (k) => STANDAARD[k] || '', voegToe: (L2, F2, P2) => { Object.assign(PICTO, P2 || {}); Object.assign(L, L2 || {}); Object.assign(F, F2 || {}); }, S, ACC, LICHT, codes: (m, niv) => Object.keys(L).filter(c => L[c].m === m && (!niv || L[c].niv === niv)), duur: (code) => L[code] ? Math.round((L[code].w.length * 0.7 + L[code].z.length * 0.7 + L[code].o.length * 1.5 + 8)) : 0, titel: (code) => F[code] ? F[code][0] : '', heeft: (code) => !!L[code], heeftModule: (m) => Object.keys(L).some(c => L[c].m === m),
  stappen, herhaal, picto: pictoUrl, fragment: (code) => F[code] ? { titel: F[code][0], regels: F[code][1] } : null, info: (code) => L[code] ? { niv: L[code].niv, woorden: L[code].w.length, zinnen: L[code].z.length, oefeningen: L[code].o.length, toepassen: L[code].t[0] } : null,
  beeld: (code) => L[code] ? pictoUrl(L[code].p) : '', module: (code) => L[code] ? L[code].m : null, niveau: (code) => L[code] ? L[code].niv : null,
  zinnen: (m) => Object.keys(L).filter(c => L[c].m === m).flatMap(c => L[c].z.map(z => ({ niv: L[c].niv, zin: z[0], wanneer: z[1], img: beeldVoor(L[c], [z[0], z[1]], z[2]) }))),
  woorden: (m) => { const gezien = {}; return Object.keys(L).filter(c => L[c].m === m).flatMap(c => L[c].w.map(w => ({ niv: L[c].niv, lw: w[1], w: w[0], mv: w[2], zin: w[4], img: pictoUrl(w[3]) }))).filter(x => { const k = x.niv + x.lw + x.w; if (gezien[k]) return false; gezien[k] = 1; return true; }); } };
})();
