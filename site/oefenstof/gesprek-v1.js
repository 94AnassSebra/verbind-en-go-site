/* Verbind&GO — gesprekspartner v1 (22 december 2026)
   12 kerntaken: de belangrijkste zinnen op het werk begrijpen en zeggen. Eigen tekst, geen methodeteksten.
   Didactiek: eerst luisteren en kijken, dan nazeggen, dan samen (kiezen, bouwen), dan zelf.
   Deze versie werkt zonder AI. Vrij praten met AI loopt via de serverfunctie 'gesprek'.
   Nog laten nakijken door de NT2-docent. Geen persoonsgegevens: de deelnemer speelt Sam.

   Stappen (b):
     ['doe', wat Noor zegt, [[beeld, label, aantal?], ...], extra?]   eerste keuze = goed
     ['na', zin, beeld]                                              nazeggen
     ['kies', wat Noor zegt, [goed, fout, fout], beeld, uitleg]
     ['bouw', zin, beeld, wat Noor zegt]
     ['vrij', wat Noor zegt, eisen, voorbeeld, fout voor A0, beeld, uitleg?]
        eisen: per groep moet minstens één van de woorden in het antwoord staan. */
(function () {
'use strict';
const K = [
{ nr: 1, titel: 'Hallo zeggen', kan: 'Ik kan hallo zeggen en mijn naam zeggen.', img: 'groet', intro: 'We oefenen: hallo zeggen. Jij heet vandaag Sam.', b: () => [
  ['na', 'Goedemorgen. Ik ben Sam.', 'groet'],
  ['kies', 'Goedemorgen! Hoe heet je?', ['Ik ben Sam.', 'Ik ben klaar.', 'Tot morgen.'], 'naam', 'Je zegt je naam: Ik ben Sam.'],
  ['bouw', 'Ik ben nieuw hier.', 'collega', 'Ik ken jou niet. Vertel eens.'],
  ['vrij', 'Hallo! Ben jij de nieuwe collega?', [['ja', 'klopt', 'hallo', 'goedemorgen', 'dag', 'hoi'], ['ik ben', 'ik heet', 'mijn naam']], 'Ja, hallo. Ik ben Sam.', 'Nee, tot morgen.', 'collega']] },
{ nr: 2, titel: 'Een opdracht doen', kan: 'Ik kan een opdracht begrijpen en doen.', img: 'doos', intro: 'We oefenen: een opdracht doen. Luister goed. Tik op het goede plaatje.', b: s => s === 'schoonmaak' ? [
  ['doe', 'Pak de emmer.', [['emmer', 'emmer'], ['mop', 'mop'], ['spray', 'spray']]],
  ['doe', 'Pak twee blauwe doeken.', [['doekblauw', 'blauw', 2], ['doekrood', 'rood', 2], ['doekblauw', 'blauw', 5]]],
  ['doe', 'Maak de wastafel schoon.', [['wastafel', 'wastafel'], ['wc', 'wc'], ['bureau', 'bureau']]],
  ['doe', 'Eerst de wastafel, dan de wc.', [['wastafel', 'eerst dit'], ['wc', 'eerst dit']]]] : s === 'logistiek' ? [
  ['doe', 'Pak de scanner.', [['scanner', 'scanner'], ['doos', 'doos'], ['pallettruck', 'pallettruck']]],
  ['doe', 'Pak drie dozen.', [['doos', 'dozen', 3], ['doos', 'dozen', 2], ['doos', 'dozen', 5]]],
  ['doe', 'Ga naar gang vier.', [['gang', 'gang 4'], ['gang', 'gang 14'], ['gang', 'gang 40']]],
  ['doe', 'Pak drie dozen uit gang vier.', [['doos', 'gang 4', 3], ['doos', 'gang 14', 3], ['doos', 'gang 4', 6]]]] : [
  ['doe', 'Pak de doos.', [['doos', 'doos'], ['telefoon', 'telefoon'], ['handschoen', 'handschoenen']]],
  ['doe', 'Pak drie dozen.', [['doos', 'dozen', 3], ['doos', 'dozen', 2], ['doos', 'dozen', 5]]],
  ['doe', 'Breng de doos naar de keuken.', [['keuken', 'keuken'], ['wc', 'wc'], ['bureau', 'kantoor']]],
  ['doe', 'Eerst de handschoenen, dan de doos.', [['handschoen', 'eerst dit'], ['doos', 'eerst dit']]]] },
{ nr: 3, titel: 'Ik begrijp het niet', kan: 'Ik kan zeggen dat ik iets niet begrijp.', img: 'vraag', intro: 'We oefenen: je begrijpt iets niet. Dat is niet erg. Vraag het!', b: () => [
  ['na', 'Kunt u dat herhalen?', 'oor'],
  ['kies', 'Breng de pallet even naar de laadkade en meld je daarna bij Mo.', ['Kunt u dat herhalen?', 'Ja, goed.', 'Tot morgen.'], 'vraag', 'Dit was heel snel. Dan vraag je: Kunt u dat herhalen?', { snel: true }],
  ['na', 'Langzaam, alstublieft.', 'oor'],
  ['bouw', 'Ik begrijp het niet.', 'vraag', 'Begrijp je het woord steekwagen?'],
  ['vrij', 'Pak de steekwagen.', [['wat betekent', 'wat is', 'begrijp', 'snap', 'herhalen', 'uitleggen', 'langzaam', 'weet niet', 'ken', 'nog een keer']], 'Wat betekent steekwagen?', 'Fijn weekend.', 'vraag', 'Ken je het woord niet? Vraag: Wat betekent …?']] },
{ nr: 4, titel: 'De opdracht terugzeggen', kan: 'Ik kan een opdracht terugzeggen.', img: 'overleg', intro: 'We oefenen: de opdracht terugzeggen. Dan weet je zeker dat het goed is.', b: s => [
  s === 'schoonmaak' ? ['na', 'Oké. Twee blauwe doeken.', 'doekblauw'] : ['na', 'Oké. Drie dozen uit gang vier.', 'doos'],
  ['kies', 'Breng de doos naar Mo.', ['Oké. De doos naar Mo.', 'Oké. De doos naar Linda.', 'Fijn weekend.'], 'doos', 'Je zegt de opdracht kort terug: de doos, naar Mo.'],
  ['bouw', 'Oké. Ik kom om tien uur.', 'klok', 'Kom om tien uur.'],
  ['vrij', 'Pak vijf dozen.', [['vijf', '5'], ['dozen', 'doos']], 'Oké. Vijf dozen.', 'Oké. Twee dozen.', 'doos', 'Zeg het aantal en het ding: vijf dozen.']] },
{ nr: 5, titel: 'Om hulp vragen', kan: 'Ik kan om spullen en om hulp vragen.', img: 'hulp', intro: 'We oefenen: vragen om spullen en om hulp.', b: s => [
  s === 'schoonmaak' ? ['na', 'Waar is de emmer?', 'emmer'] : s === 'logistiek' ? ['na', 'Waar is de scanner?', 'scanner'] : ['na', 'Waar is de telefoon?', 'telefoon'],
  ['bouw', 'Ik heb handschoenen nodig.', 'handschoen', 'Wat heb je nodig?'],
  ['kies', 'De doos is zwaar. Wat vraag je?', ['Kunt u mij helpen?', 'Hoe heet je?', 'Hoe laat is de pauze?'], 'zwaar', 'Is iets te zwaar? Vraag om hulp.'],
  ['vrij', 'Je hebt geen handschoenen. Wat vraag je?', [['handschoen']], 'Ik heb handschoenen nodig.', 'Ik ben klaar.', 'handschoen']] },
{ nr: 6, titel: 'Klaar melden', kan: 'Ik kan zeggen dat ik klaar ben en vragen wat ik nu moet doen.', img: 'klaar', intro: 'We oefenen: je bent klaar met je werk. Wat zeg je dan?', b: s => [
  ['na', 'Ik ben klaar.', 'klaar'],
  ['bouw', 'Wat moet ik nu doen?', 'takenlijst', 'Goed zo. Je bent klaar.'],
  ['kies', 'Ben je klaar?', ['Ja. Wat moet ik nu doen?', 'Ja. Tot morgen!', 'Ik ben Sam.'], 'klaar', 'Je bent klaar, maar de dag is nog niet voorbij. Vraag wat je nu moet doen.'],
  s === 'schoonmaak' ? ['doe', 'Goed zo. Maak nu het bureau schoon.', [['bureau', 'bureau'], ['wc', 'wc'], ['keuken', 'keuken']]] : ['doe', 'Goed zo. Ga nu naar de vrachtwagen.', [['vrachtwagen', 'vrachtwagen'], ['stelling', 'stelling'], ['keuken', 'keuken']]],
  ['vrij', 'Je werk is af. Wat zeg je?', [['klaar', 'af']], 'Ik ben klaar. Wat moet ik nu doen?', 'Ik ben ziek.', 'klaar']] },
{ nr: 7, titel: 'Een probleem melden', kan: 'Ik kan een probleem melden.', img: 'kapot', intro: 'We oefenen: er is een probleem. Wat zeg je?', b: s => [
  ['na', 'De doos is kapot.', 'kapot'],
  s === 'schoonmaak' ? ['bouw', 'De kraan is kapot.', 'kraan', 'Wat is er aan de hand?'] : ['bouw', 'De scanner doet het niet.', 'scanner', 'Wat is er aan de hand?'],
  s === 'schoonmaak' ? ['kies', 'Is er een probleem?', ['Ja. De zeep is op.', 'Nee. Tot morgen.', 'Ja. Ik ben Sam.'], 'zeep', 'Er is geen zeep meer. Dan zeg je: De zeep is op.'] : ['kies', 'Is er een probleem?', ['Ja. Het product is op.', 'Nee. Tot morgen.', 'Ja. Ik ben Sam.'], 'leeg', 'Het vak is leeg. Dan zeg je: Het product is op.'],
  ['vrij', 'Kijk naar de doos. Wat is het probleem?', [['doos', 'hij', 'die', 'deze', 'dit'], ['kapot', 'stuk', 'schade', 'beschadigd', 'gescheurd', 'open']], 'De doos is kapot.', 'De doos is goed.', 'kapot']] },
{ nr: 8, titel: 'Veilig werken', kan: 'Ik kan waarschuwen en een gevaar melden.', img: 'probleem', intro: 'We oefenen: veilig werken. Luister goed.', b: () => [
  ['doe', 'Stop! Een heftruck!', [['stop', 'Ik stop.'], ['looproute', 'Ik loop door.'], ['doos', 'Ik pak een doos.']]],
  ['doe', 'Draag je hesje.', [['hesje', 'hesje'], ['schoenen', 'schoenen'], ['handschoen', 'handschoenen']]],
  ['na', 'Pas op!', 'probleem'],
  ['bouw', 'Hier ligt iets op de vloer.', 'probleem', 'Wat zie je?'],
  ['kies', 'Gaat het? Wat is er?', ['Ik heb me pijn gedaan.', 'Ik ben nieuw.', 'Ik kom om tien uur.'], 'ongeval', 'Heb je pijn? Zeg het meteen.'],
  ['vrij', 'De vloer is nat. Mo komt eraan. Wat zeg je?', [['pas op', 'kijk uit', 'voorzichtig', 'let op', 'stop', 'nat', 'glad']], 'Pas op! De vloer is nat.', 'Goedemorgen!', 'mop']] },
{ nr: 9, titel: 'Tijd en pauze', kan: 'Ik kan over tijd en pauze praten.', img: 'klok', intro: 'We oefenen: de tijd en de pauze.', b: () => [
  ['doe', 'Je begint om zeven uur.', [['klok', '07:00'], ['klok', '11:00'], ['klok', '09:00']], { alleenTekst: true }],
  ['na', 'Hoe laat is de pauze?', 'pauze'],
  ['kies', 'De pauze is om tien uur. Goed?', ['Ja. Om tien uur.', 'Ja. Om twee uur.', 'Ik ben Sam.'], 'pauze', 'Je zegt de tijd terug: om tien uur.'],
  ['bouw', 'Sorry, ik ben te laat.', 'klok', 'Het is half acht. We zijn om zeven uur begonnen.'],
  ['vrij', 'Je wilt weten wanneer de pauze is. Wat vraag je?', [['pauze'], ['hoe laat', 'wanneer', 'is', 'begint', 'hebben']], 'Hoe laat is de pauze?', 'Waar is de doos?', 'pauze']] },
{ nr: 10, titel: 'Ziek melden', kan: 'Ik kan mij ziek melden.', img: 'ziek', intro: 'We oefenen: je bent ziek. Je belt naar je werk.', b: () => [
  ['na', 'Ik ben ziek.', 'ziek'],
  ['bouw', 'Ik kom vandaag niet.', 'kalender', 'Kom je vandaag werken?'],
  ['kies', 'Wanneer kom je weer?', ['Ik weet het nog niet. Ik bel morgen.', 'Ik ben klaar.', 'Ik heb handschoenen nodig.'], 'telefoon', 'Weet je het nog niet? Zeg wanneer je weer belt.'],
  ['vrij', 'Goedemorgen, met Linda. Zeg het maar.', [['ziek', 'niet lekker', 'beter'], ['niet', 'thuis', 'vandaag']], 'Ik ben ziek. Ik kom vandaag niet.', 'Ik ben ziek. Tot zo.', 'telefoon', 'Zeg twee dingen: je bent ziek, en je komt niet. Je hoeft niet te vertellen wat je hebt.']] },
{ nr: 11, titel: 'Een order lezen', kan: 'Ik kan een order of werkbriefje lezen.', img: 'pakbon', intro: 'We oefenen: een briefje lezen. Kijk goed en luister naar de vraag.', b: s => { const brief = s === 'schoonmaak' ? [['Ruimte', 'keuken'], ['Taak', 'vloer dweilen'], ['Tijd', '14:00']] : [['Artikel', 'dozen'], ['Aantal', '6'], ['Locatie', '12-03']];
  return s === 'schoonmaak' ? [
  ['doe', 'Welke ruimte is het?', [['keuken', 'keuken'], ['wc', 'wc'], ['bureau', 'kantoor']], { brief }],
  ['doe', 'Hoe laat begin je?', [['klok', '14:00'], ['klok', '04:00'], ['klok', '12:00']], { brief, alleenTekst: true }],
  ['na', 'Welke ruimte is het?', 'takenlijst'],
  ['vrij', 'Je weet niet welke ruimte het is. Wat vraag je?', [['ruimte', 'waar', 'welke', 'plek']], 'Welke ruimte is het?', 'Ik ben klaar.', 'takenlijst']] : [
  ['doe', 'Hoeveel moet je pakken?', [['aantal', '6'], ['aantal', '12'], ['aantal', '3']], { brief, alleenTekst: true }],
  ['doe', 'Welke locatie is het?', [['locatie', '12-03'], ['locatie', '03-12'], ['locatie', '12-30']], { brief, alleenTekst: true }],
  ['na', 'Welke locatie is het?', 'locatie'],
  ['bouw', 'Hoeveel moet ik pakken?', 'aantal', 'Vraag het aantal.'],
  ['vrij', 'Je kunt het aantal niet lezen. Wat vraag je?', [['hoeveel', 'aantal']], 'Hoeveel moet ik pakken?', 'Waar is de wc?', 'pakbon']]; } },
{ nr: 12, titel: 'Reageren op uitleg', kan: 'Ik kan reageren als iets anders moet.', img: 'voordoen', intro: 'We oefenen: iets moet anders. Fouten maken mag. Zo leer je.', b: () => [
  ['na', 'Oké, ik snap het.', 'duim'],
  ['kies', 'Dit moet anders. Kijk, zo doe je het.', ['Oké, ik snap het.', 'Nee, dat doe ik niet.', 'Tot morgen.'], 'voordoen', 'Je laat horen dat je het begrijpt.'],
  ['bouw', 'Kunt u het voordoen?', 'voordoen', 'Begrijp je het nog niet? Vraag het.'],
  ['vrij', 'Dit is nog niet goed. Wat zeg je?', [['snap', 'begrijp', 'voordoen', 'laten zien', 'uitleggen', 'oke', 'sorry', 'opnieuw', 'nog een keer', 'anders', 'goed']], 'Kunt u het voordoen?', 'Fijn weekend.', 'voordoen']] }
];
/* Extra gesprekken per thema (aanvullend op de kerntaken). De indeling volgt de thema's die Anass aanleverde (22 dec 2026);
   alle tekst is eigen tekst en legt steeds een link met werk. kt = verwante kerntaak. Alleen met AI (vrij praten). */
const TH = {
  A1: [['Hallo', 'groet', 1], ['De school', 'lijst', 0], ['Wonen', 'locatie', 0], ['Eten en drinken', 'pauze', 9], ['De dokter', 'telefoon', 10], ['De kleren', 'hesje', 8], ['Reizen', 'klok', 9], ['Vrije tijd', 'kalender', 0]],
  A2: [['Verhuizen', 'doos', 0], ['Nederland', 'overleg', 0], ['Kinderen', 'kalender', 9], ['Winkels', 'klant', 5], ['Opleidingen', 'lijst', 0], ['Werk zoeken', 'bericht', 1], ['Werken', 'collega', 2], ['De gemeente', 'bureau', 9]],
  B1: [['Wie ben jij?', 'naam', 1], ['Gezondheid', 'tillen', 10], ['Omgeving', 'locatie', 0], ['Geld', 'bericht', 0], ['Werk', 'collega', 12], ['Opleiding', 'lijst', 0], ['Veiligheid', 'probleem', 8], ['Samenleven', 'overleg', 0], ['Aan het werk', 'takenlijst', 12], ['Media', 'telefoon', 0]]
};
const THEMAS = Object.keys(TH).flatMap(n => TH[n].map((t, i) => ({ code: n + '-' + (i + 1), niveau: n, nr: i + 1, titel: t[0], img: t[1], kerntaak: t[2] })));
const per = {}; K.forEach(k => { per[k.nr] = k; });

const VAST = { zegNa: 'Zeg het na. Twee keer.', kies: 'Wat zeg jij? Kies een zin.', bouw: 'Maak de zin. Tik op de woorden.', vrij: 'Nu jij. Zeg het hardop. Schrijf het daarna op.', vrijKies: 'Nu jij. Wat zeg je?', doe: 'Luister en tik op het goede plaatje.', bijna: 'Bijna. Luister nog een keer.', beginMet: 'Het begint met:', ditIsGoed: 'Dit is een goede zin:', nogEens: 'Probeer het in het Nederlands. Ik help je.', priv: 'Dit hoef je hier niet te zeggen. We oefenen alleen zinnen voor het werk.' };
const GOED = ['Goed zo!', 'Heel goed!', 'Ja, dat klopt!', 'Mooi gezegd!'];

const schud = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
/* Eén typefout mag bij woorden van 5 letters of meer. */
const lijkt = (a, b) => { if (a === b) return true; if (b.length < 5 || Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, f = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++f > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return f + (a.length - i) + (b.length - j) <= 1; };
const bevat = (zin, frase) => { const z = zin.split(' '), f = norm(frase).split(' '); for (let i = 0; i + f.length <= z.length; i++) if (f.every((w, k) => lijkt(z[i + k], w) || (f.length === 1 && w.length >= 5 && z[i + k].indexOf(w) === 0))) return true; return false; };
/* Gegevens die hier niet horen: lange cijferreeksen (BSN, telefoon, rekening), e-mail. */
const prive = t => /\S+@\S+\.\S+/.test(t) || /(?:\d[\s.-]?){8,}/.test(t) || /\bNL\d{2}\s?[A-Z]{4}/i.test(t);
function beoordeel(stap, tekst) {
  const t = String(tekst || '').trim(); if (!t) return 'leeg';
  if (prive(t)) return 'prive';
  const letters = (t.match(/\p{L}/gu) || []).length, latijn = (t.match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
  if (letters && latijn / letters < 0.6) return 'taal';
  const z = norm(t); if (stap.nietGoed && norm(stap.nietGoed) === z) return 'bijna';
  return stap.eisen.every(g => g.some(w => bevat(z, w))) ? 'goed' : 'bijna';
}

function maakStap(b, k, niveau) {
  const s = b[0];
  if (s === 'doe') return Object.assign({ soort: 'doe', zeg: b[1], opdracht: VAST.doe, opties: schud(b[2].map((o, i) => ({ img: o[0], label: o[1], aantal: o[2] || 0, goed: i === 0 }))), telt: true, k }, b[3] || {});
  if (s === 'na') return { soort: 'na', zeg: b[1], zin: b[1], img: b[2], opdracht: VAST.zegNa, k };
  if (s === 'kies') return Object.assign({ soort: 'kies', zeg: b[1], opdracht: VAST.kies, img: b[3], opties: schud(b[2].map((t, i) => ({ tekst: t, goed: i === 0 }))), zin: b[2][0], uitleg: b[4], telt: true, k }, b[5] || {});
  if (s === 'bouw') { const w = b[1].split(' '); return { soort: 'bouw', zeg: b[3], zin: b[1], img: b[2], opdracht: VAST.bouw, woorden: w, pool: schud(w.map((t, i) => ({ t: t.replace(/[.?!,]$/, ''), i }))), telt: true, k }; }
  /* vrij: op A0 kiest de deelnemer uit twee zinnen en zegt de zin daarna na */
  if (niveau === 'A0') return { soort: 'kies', zeg: b[1], opdracht: VAST.vrijKies, img: b[5], opties: schud([{ tekst: b[3], goed: true }, { tekst: b[4], goed: false }]), zin: b[3], uitleg: b[6] || '', telt: true, naKiezenZeggen: true, k };
  return { soort: 'vrij', zeg: b[1], opdracht: VAST.vrij, eisen: b[2], zin: b[3], nietGoed: b[4], img: b[5], uitleg: b[6] || '', telt: true, k };
}
function gesprek(nr, o) {
  o = o || {}; const k = per[nr]; if (!k) return null;
  return { nr, titel: k.titel, kan: k.kan, vorm: o.vorm || 'oefenen', niveau: o.niveau || 'A0', intro: k.intro, img: k.img, stappen: k.b(o.sector || '').map(b => maakStap(b, nr, o.niveau || 'A0')) };
}
/* Een hele werkdag: aankomen, opdracht, niet begrijpen, probleem, pauze, klaar. */
function werkdag(o) {
  o = o || {}; const n = o.niveau || 'A1'; const pak = (nr, welke) => { const b = per[nr].b(o.sector || ''); return welke.map(i => maakStap(b[i < 0 ? b.length + i : i], nr, n)); };
  return { nr: 0, titel: 'Een hele werkdag', kan: '', vorm: 'werkdag', niveau: n, img: 'kalender', intro: 'We doen een hele werkdag. Van goedemorgen tot klaar.', stappen: [].concat(pak(1, [-1]), pak(2, [-2]), pak(3, [-1]), pak(4, [-1]), pak(7, [-1]), pak(9, [-1]), pak(6, [-1])) };
}
const vertaalLijst = () => { const uit = new Set(); const v = t => t && uit.add(t); Object.values(VAST).forEach(v); ['', 'logistiek', 'schoonmaak'].forEach(s => K.forEach(k => { v(k.intro); v(k.kan); k.b(s).forEach(b => { if (b[0] === 'doe') v(b[1]); if (b[0] === 'na') v(b[1]); if (b[0] === 'kies') { v(b[1]); v(b[2][0]); } if (b[0] === 'bouw') { v(b[1]); v(b[3]); } if (b[0] === 'vrij') { v(b[1]); v(b[3]); } }); })); v('We doen een hele werkdag. Van goedemorgen tot klaar.'); return [...uit]; };
window.GESPREK = { versie: 'gesprek-v1-2026-12', KERNTAKEN: K.map(k => ({ nr: k.nr, titel: k.titel, kan: k.kan, img: k.img })), THEMAS, VAST, GOED, gesprek, werkdag, beoordeel, prive, norm, vertaalLijst };
})();
