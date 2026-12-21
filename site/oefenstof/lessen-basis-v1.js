/* Verbind&GO — lessen basis v1 (21 december 2026): Werktaal en Veilig werken.
   Zelfde opbouw als lessen-v1.js. Personen in de gesprekken zijn verzonnen (Sam = deelnemer, Linda = leidinggevende, Mo = collega).
   Veiligheid: algemene kennis; de regels van de eigen werkgever gaan voor. Laten nakijken door NT2-docent en iemand met VCA-kennis. */
(function () {
'use strict';
const X = window.LESSEN; if (!X) return;
const S = X.S, ACC = X.ACC, LICHT = X.LICHT;
const P = {
  groet: S('<circle cx="24" cy="18" r="7" fill="' + LICHT + '"/><path d="M12 52c0-11 5-18 12-18s12 7 12 18"/><path d="M40 30l6-14 4 2-3 10 7-6 3 3-12 12" stroke="' + ACC + '" fill="#FFE5CC"/>'),
  naam: S('<rect x="8" y="16" width="48" height="32" rx="5" fill="' + LICHT + '"/><circle cx="22" cy="30" r="6"/><path d="M14 42c2-4 5-6 8-6s6 2 8 6M36 26h14M36 34h10"/><path d="M28 10h8v8h-8z" stroke="' + ACC + '"/>'),
  vraag: S('<circle cx="32" cy="32" r="24" fill="' + LICHT + '"/><path d="M24 26a8 8 0 1 1 11 7c-2 1-3 3-3 5v2" stroke="' + ACC + '" stroke-width="3.2"/><path d="M32 47h0" stroke="' + ACC + '" stroke-width="5"/>'),
  oor: S('<path d="M22 28a12 12 0 1 1 22 7c-3 4-6 5-6 10a6 6 0 0 1-12 0" fill="' + LICHT + '"/><path d="M30 30a4 4 0 1 1 6 3"/><path d="M50 18c3 4 3 10 0 14M54 14c5 6 5 16 0 22" stroke="' + ACC + '"/>'),
  voordoen: S('<circle cx="20" cy="16" r="6" fill="' + LICHT + '"/><path d="M20 22v18l-6 14M20 40l6 14M20 28l12 6"/><rect x="34" y="30" width="20" height="16" fill="#FFE5CC" stroke="' + ACC + '"/><path d="M44 22v6" stroke="' + ACC + '"/>'),
  hulp: S('<path d="M8 40c6-2 10-2 16 2l8 4c3 1 2 5-1 5H20" fill="' + LICHT + '"/><path d="M56 40c-6-2-10-2-16 2l-8 4"/><path d="M32 30c-6-5-10-8-10-13a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 5-4 8-10 13z" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  klaar: S('<circle cx="32" cy="32" r="24" fill="' + LICHT + '"/><path d="M20 33l8 8 16-18" stroke="' + ACC + '" stroke-width="4"/>'),
  ziek: S('<rect x="20" y="6" width="24" height="52" rx="4" fill="' + LICHT + '"/><path d="M28 50h8"/><path d="M32 18v14M25 25h14" stroke="#E4574B" stroke-width="4"/>'),
  klok: S('<circle cx="32" cy="32" r="24" fill="' + LICHT + '"/><path d="M32 18v14l10 6" stroke="' + ACC + '" stroke-width="3.2"/>'),
  kalender: S('<rect x="10" y="12" width="44" height="42" rx="4" fill="' + LICHT + '"/><path d="M10 24h44M20 8v8M44 8v8"/><rect x="34" y="34" width="10" height="10" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  pauze: S('<path d="M14 26h30v14a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" fill="' + LICHT + '"/><path d="M44 30h4a6 6 0 0 1 0 12h-6"/><path d="M22 10c-3 4 3 6 0 10M32 10c-3 4 3 6 0 10" stroke="' + ACC + '"/>'),
  bericht: S('<rect x="8" y="14" width="48" height="34" rx="4" fill="' + LICHT + '"/><path d="M8 18l24 16 24-16"/><path d="M40 44l6 6 10-12" stroke="' + ACC + '"/>'),
  duim: S('<path d="M18 30h8l6-14c4 0 6 3 5 7l-2 7h11c3 0 5 3 4 6l-4 12c-1 3-3 4-6 4H26V30" fill="' + LICHT + '"/><rect x="10" y="30" width="8" height="24" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  oneens: S('<path d="M8 14h28v18H18l-8 8v-8H8z" fill="' + LICHT + '"/><path d="M30 34h26v16h-4v8l-8-8H30z" fill="#FFE5CC" stroke="' + ACC + '"/><path d="M16 23h12M38 42h10"/>'),
  verbod: S('<circle cx="32" cy="32" r="24" fill="#FFFFFF" stroke="#D8372C" stroke-width="6"/><path d="M15 15l34 34" stroke="#D8372C" stroke-width="6"/><path d="M24 40l8-14 4 6 4-4" stroke="#1B2A2A" stroke-width="2.4"/>'),
  waarschuwing: S('<path d="M32 6l28 50H4z" fill="#FFD23F" stroke="#1B2A2A" stroke-width="3"/><path d="M32 24v16" stroke="#1B2A2A" stroke-width="4"/><path d="M32 47h0" stroke="#1B2A2A" stroke-width="5"/>'),
  gebod: S('<circle cx="32" cy="32" r="25" fill="#1F5FA8" stroke="#1F5FA8"/><path d="M18 40V28h10v6l14 2c4 1 6 2 6 5v3H18z" fill="#FFFFFF" stroke="#FFFFFF"/>'),
  nooduitgang: S('<rect x="4" y="12" width="56" height="40" rx="3" fill="#1E8E4F" stroke="#1E8E4F"/><circle cx="24" cy="20" r="3.5" fill="#FFFFFF" stroke="#FFFFFF"/><path d="M24 25l-4 10 6 4-2 9M20 35l-6 4M26 30l7 3" stroke="#FFFFFF" stroke-width="3"/><path d="M38 32h16M48 26l6 6-6 6" stroke="#FFFFFF" stroke-width="3"/>'),
  blusser: S('<rect x="4" y="4" width="56" height="56" rx="3" fill="#D8372C" stroke="#D8372C"/><rect x="24" y="22" width="14" height="30" rx="5" fill="#FFFFFF" stroke="#FFFFFF"/><path d="M30 22v-6h8l6 4" stroke="#FFFFFF" stroke-width="3"/>'),
  handschoen: S('<path d="M20 56V30l-4-12c-1-3 3-5 5-2l4 10V12c0-3 5-3 5 0v14-16c0-3 5-3 5 0v16-12c0-3 5-3 5 0v16c0 0 2-5 5-4s2 4 1 7l-6 15v10z" fill="#FFE29A"/><path d="M20 50h20"/>'),
  bril: S('<path d="M6 26h52" /><path d="M8 26c0 10 4 14 11 14s10-6 11-12M56 26c0 10-4 14-11 14s-10-6-11-12" fill="' + LICHT + '"/><path d="M30 28c1-2 3-2 4 0" />'),
  gehoor: S('<path d="M12 36V28a20 20 0 0 1 40 0v8"/><rect x="6" y="34" width="12" height="18" rx="5" fill="#FFE5CC" stroke="' + ACC + '"/><rect x="46" y="34" width="12" height="18" rx="5" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  verzamel: S('<rect x="4" y="8" width="56" height="48" rx="3" fill="#1E8E4F" stroke="#1E8E4F"/><g stroke="#FFFFFF" stroke-width="2.6"><path d="M20 20l6 6M44 20l-6 6M20 44l6-6M44 44l-6-6"/><circle cx="32" cy="32" r="3" fill="#FFFFFF"/></g>'),
  alarm: S('<path d="M20 44V30a12 12 0 0 1 24 0v14z" fill="#FFE5CC" stroke="' + ACC + '"/><path d="M14 44h36M28 50h8"/><path d="M10 22l-4-4M54 22l4-4M32 10V4" stroke="#D8372C"/>'),
  brand: S('<path d="M32 6c4 10 16 16 16 30a16 16 0 0 1-32 0c0-8 4-12 8-16 0 6 2 9 5 10-2-8 1-16 3-24z" fill="#FFB347" stroke="#D8372C"/>'),
  ghsvlam: S('<path d="M32 4l28 28-28 28L4 32z" fill="#FFFFFF" stroke="#D8372C" stroke-width="4"/><path d="M32 16c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-7 5-9 0 3 1 5 3 6-1-5 0-10 1-14zM22 44h20" stroke="#1B2A2A" fill="#1B2A2A"/>'),
  ghsbijtend: S('<path d="M32 4l28 28-28 28L4 32z" fill="#FFFFFF" stroke="#D8372C" stroke-width="4"/><path d="M20 22l4 6M30 22l-2 6M38 34h8l-2 6h-6zM18 36h12v6H18z" stroke="#1B2A2A"/><path d="M22 30v4M28 30v4" stroke="#1B2A2A"/>'),
  ghsuitroep: S('<path d="M32 4l28 28-28 28L4 32z" fill="#FFFFFF" stroke="#D8372C" stroke-width="4"/><path d="M32 18v18" stroke="#1B2A2A" stroke-width="5"/><path d="M32 44h0" stroke="#1B2A2A" stroke-width="6"/>'),
  ghsgif: S('<path d="M32 4l28 28-28 28L4 32z" fill="#FFFFFF" stroke="#D8372C" stroke-width="4"/><circle cx="32" cy="28" r="8" fill="#1B2A2A"/><path d="M22 42l20-6M22 36l20 6" stroke="#1B2A2A" stroke-width="3"/>'),
  tillen: S('<circle cx="22" cy="12" r="5" fill="' + LICHT + '"/><path d="M22 17v16l-8 6v12M22 33l8 6v12M22 22l12 8"/><rect x="32" y="28" width="18" height="16" fill="#FFE5CC" stroke="' + ACC + '"/>'),
  ongeval: S('<rect x="8" y="8" width="48" height="48" rx="8" fill="#1E8E4F" stroke="#1E8E4F"/><path d="M32 18v28M18 32h28" stroke="#FFFFFF" stroke-width="8"/>'),
  nummer112: S('<rect x="20" y="6" width="24" height="52" rx="4" fill="' + LICHT + '"/><text x="32" y="38" font-family="Arial" font-size="13" font-weight="700" text-anchor="middle" fill="#D8372C" stroke="none">112</text>'),
  checklist: S('<rect x="12" y="6" width="40" height="52" rx="4" fill="' + LICHT + '"/><path d="M20 20l3 3 6-6M20 34l3 3 6-6M20 48l3 3 6-6" stroke="' + ACC + '"/><path d="M34 20h12M34 34h12M34 48h12"/>'),
  ladder: S('<path d="M20 6l-6 52M44 6l6 52M18 18h28M16 32h32M15 46h34"/><path d="M40 20l6 10" stroke="#D8372C" stroke-width="3"/>'),
  waarom: S('<path d="M8 12h36v24H22l-10 8v-8H8z" fill="' + LICHT + '"/><path d="M20 20a5 5 0 1 1 7 5c-1 1-2 2-2 3" stroke="' + ACC + '"/><path d="M25 32h0" stroke="' + ACC + '" stroke-width="4"/><path d="M44 30h12v18h-4l-6 6v-6h-2" fill="#FFE5CC" stroke="' + ACC + '"/>')
};
const L = {}, F = {};

/* ======================== WERKTAAL ======================== */
L['WT-A1-1'] = { m: 'werktaal', niv: 'A1', p: 'groet', sit: 'Je komt op je werk. Je groet je collega’s. Als je naar huis gaat, zeg je gedag.',
  w: [['goedemorgen', '', '', 'groet', 'Goedemorgen, Mo!'], ['goedemiddag', '', '', 'klok', 'Goedemiddag! Na twaalf uur zeg je goedemiddag.'], ['tot morgen', '', '', 'groet', 'Doei, tot morgen!'], ['fijn weekend', '', '', 'kalender', 'Het is vrijdag. Fijn weekend!']],
  z: [['Goedemorgen! Hoe gaat het?', 'Je komt binnen.', 'groet'], ['Goed, dank je. En met jou?', 'Iemand vraagt hoe het gaat.', 'groet'], ['Doei, tot morgen!', 'Je gaat naar huis.', 'groet']],
  o: [['mc', 'Het is 8 uur. Je komt binnen. Wat zeg je?', '', ['Goedemorgen!', 'Goedenavond!', 'Welterusten!'], 'Tot 12 uur zeg je goedemorgen.', 'klok'],
      ['mc', 'Het is vrijdag. Je gaat naar huis. Wat zeg je?', '', ['Fijn weekend!', 'Goedemorgen!', 'Eet smakelijk!'], 'Op vrijdag wens je je collega’s een fijn weekend.', 'kalender'],
      ['gat', 'Goed, dank je. En met [jou]?', ['jou', 'jij', 'je'], 'Vaste zin: "En met jou?" Zo vraag je het terug.'],
      ['bouw', 'Goedemorgen! Hoe gaat het?', 'Eerst de groet, dan de vraag.'],
      ['sit', 'Je komt binnen. Je collega’s zitten in de kantine. Wat doe je?', ['Ik zeg: "Goedemorgen!" en kijk ze even aan.', 'Ik loop door en zeg niets.', 'Ik zwaai alleen naar mijn telefoon.'], 'In Nederland groet je collega’s als je binnenkomt. Niets zeggen vinden mensen onbeleefd.']],
  t: ['Groeten oefenen', 'Speel het begin en het eind van een werkdag met je begeleider. Groet bij binnenkomst, vraag hoe het gaat en zeg aan het eind gedag. Oefen ook de vrijdag: "Fijn weekend!"'] };
F['WT-A1-1'] = ['Goedemorgen!', [['Mo', 'Goedemorgen, Sam!'], ['Sam', 'Goedemorgen, Mo! Hoe gaat het?'], ['Mo', 'Goed, dank je. En met jou?'], ['Sam', 'Ook goed.'], ['Mo', 'Tot straks!']],
  [['Wanneer is dit gesprek?', ['in de ochtend', 'in de avond', 'in de nacht'], 'Ze zeggen "goedemorgen". Dat is in de ochtend.'], ['Hoe gaat het met Mo?', ['goed', 'slecht', 'Mo is ziek'], '"Goed, dank je."'], ['Wat vraagt Mo terug?', ['En met jou?', 'Hoe laat is het?', 'Waar is de koffie?'], 'Met "En met jou?" vraag je het terug.']]];

L['WT-A1-2'] = { m: 'werktaal', niv: 'A1', p: 'naam', sit: 'Je eerste werkdag. Je ontmoet nieuwe collega’s. Je zegt je naam en wat je doet.',
  w: [['naam', 'de', 'namen', 'naam', 'Mijn naam is Sam.'], ['collega', 'de', 'collega’s', 'collega', 'Mo is mijn collega.'], ['nieuw', '', '', 'naam', 'Ik ben nieuw.'], ['werken', '', '', 'stelling', 'Ik werk in het magazijn.']],
  z: [['Hallo, ik ben Sam. Ik ben nieuw.', 'Je stelt jezelf voor.', 'naam'], ['Hoe heet jij?', 'Je vraagt de naam.', 'vraag'], ['Sorry, hoe heet je ook alweer?', 'Je bent de naam vergeten.', 'vraag']],
  o: [['sit', 'Een nieuwe collega zegt: "Hoi, ik ben Mo." Wat zeg je?', ['Hoi Mo, ik ben Sam. Ik ben nieuw.', 'Ja.', 'Waar is de wc?'], 'Je zegt je eigen naam terug en vertelt dat je nieuw bent.', '#groet'],
      ['gat', 'Hallo, ik [ben] Sam.', ['ben', 'is', 'bent'], 'Ik ben, jij bent, hij is. Bij "ik" hoort "ben".', '#naam'],
      ['bouw', 'Hoe heet jij?', 'Vraagwoord vooraan: Hoe …?', '#vraag'],
      ['sit', 'Je weet de naam van een collega niet meer. Wat zeg je?', ['Sorry, hoe heet je ook alweer?', 'Hé jij!', 'Ik zeg niets meer tegen hem.'], 'Opnieuw vragen is beleefd en heel normaal.', '#vraag'],
      ['mc', 'Wat vertel je als je jezelf voorstelt op het werk?', '', ['je naam en wat je doet', 'je adres', 'hoeveel je verdient'], 'Op het werk is je naam en je functie genoeg.', 'naam']],
  t: ['Stel je voor', 'Stel jezelf voor aan je begeleider alsof het je eerste dag is: naam, dat je nieuw bent, waar je werkt. Vraag ook de naam van de ander. Doe het daarna nog een keer met een andere collega.'] };
F['WT-A1-2'] = ['Je eerste werkdag', [['Linda', 'Hallo, ik ben Linda. Ik ben de teamleider.'], ['Sam', 'Hallo Linda. Ik ben Sam. Ik ben nieuw.'], ['Linda', 'Welkom, Sam! Dit is Mo. Hij werkt ook in het magazijn.'], ['Mo', 'Hoi Sam.'], ['Sam', 'Hoi Mo. Leuk je te ontmoeten.']],
  [['Wie is Linda?', ['de teamleider', 'een klant', 'de chauffeur'], '"Ik ben de teamleider."'], ['Waar werkt Mo?', ['in het magazijn', 'in de keuken', 'op kantoor'], '"Hij werkt ook in het magazijn."'], ['Wat zegt Sam over zichzelf?', ['Ik ben nieuw.', 'Ik ben de baas.', 'Ik ben moe.'], 'Sam vertelt dat hij nieuw is.']]];

L['WT-A1-3'] = { m: 'werktaal', niv: 'A1', p: 'oor', sit: 'Je begrijpt een instructie niet. Dat is normaal. Je zegt het meteen en je vraagt om hulp.',
  w: [['begrijpen', '', '', 'oor', 'Ik begrijp het niet.'], ['herhalen', '', '', 'oor', 'Kun je het herhalen?'], ['langzaam', '', '', 'klok', 'Kun je langzamer praten?'], ['voordoen', '', '', 'voordoen', 'Kun je het voordoen?']],
  z: [['Sorry, dat begrijp ik niet.', 'Je begrijpt het niet.', 'vraag'], ['Kun je dat herhalen?', 'Je wilt het nog een keer horen.', 'oor'], ['Kun je het voordoen?', 'Je wilt het zien.', 'voordoen']],
  o: [['sit', 'Je leidinggevende praat snel. Je begrijpt het niet. Wat zeg je?', ['Kun je langzamer praten, alsjeblieft?', 'Oké, oké.', 'Ik begin gewoon.'], 'Vraag om langzamer te praten. Doe nooit alsof je het begrijpt.', '#oor'],
      ['gat', 'Kun je dat [herhalen]?', ['herhalen', 'begrijpen', 'pakken'], 'Herhalen = nog een keer zeggen.'],
      ['bouw', 'Kun je het voordoen?', 'Een vraag met "kun je" begint met het werkwoord.'],
      ['mc', 'Waarom is navragen goed?', '', ['Zo maak je minder fouten.', 'Dan hoef je niet te werken.', 'Dan ben je eerder klaar met je pauze.'], 'Navragen voorkomt fouten. Werkgevers vinden dat goed.', 'vraag'],
      ['sit', 'Je begrijpt de instructie half. Wat is het beste?', ['Ik zeg welk deel ik niet begrijp: "Waar moet de doos heen?"', 'Ik doe alsof ik het begrijp.', 'Ik vraag het later aan iemand anders.'], 'Vraag precies wat je niet begrijpt. Dan is het antwoord ook kort.']],
  t: ['Navragen in het echt', 'Je begeleider geeft je drie korte opdrachten, snel en met moeilijke woorden. Gebruik bij elke opdracht een zin: "Kun je dat herhalen?", "Kun je langzamer praten?" of "Kun je het voordoen?"'] };
F['WT-A1-3'] = ['Wat bedoel je?', [['Linda', 'Sam, wil je de dozen met de rode sticker op pallet drie zetten?'], ['Sam', 'Sorry, dat begrijp ik niet. Kun je het voordoen?'], ['Linda', 'Natuurlijk. Kijk: rode sticker, pallet drie.'], ['Sam', 'Dus de dozen met een rode sticker op pallet drie?'], ['Linda', 'Ja, precies.']],
  [['Wat vraagt Sam?', ['Kun je het voordoen?', 'Mag ik naar huis?', 'Hoe laat is het?'], 'Sam vraagt of Linda het wil voordoen.'], ['Waar moeten de dozen heen?', ['op pallet drie', 'op pallet één', 'in de vrachtwagen'], '"Rode sticker, pallet drie."'], ['Wat doet Sam aan het eind?', ['Hij herhaalt de opdracht.', 'Hij gaat weg.', 'Hij zegt niets.'], 'Met "Dus …?" controleert Sam of hij het goed begrijpt.']]];

L['WT-A1-4'] = { m: 'werktaal', niv: 'A1', p: 'hulp', sit: 'Op het werk krijg je korte opdrachten. Soms heb je hulp nodig. Ben je klaar? Dan vraag je wat je nu kunt doen.',
  w: [['pakken', '', '', 'doos', 'Pak de doos.'], ['brengen', '', '', 'pallettruck', 'Breng dit naar de kantine.'], ['helpen', '', '', 'hulp', 'Kun je me helpen?'], ['klaar', '', '', 'klaar', 'Ik ben klaar.']],
  z: [['Kun je me helpen?', 'Je hebt hulp nodig.', 'hulp'], ['Waar is …?', 'Je zoekt iets.', 'vraag'], ['Ik ben klaar. Wat kan ik nu doen?', 'Je bent klaar.', 'klaar']],
  o: [['sit', 'Je bent klaar met je taak. Wat zeg je?', ['Ik ben klaar. Wat kan ik nu doen?', 'Ik ga naar huis.', 'Ik weet het niet.'], 'Zo laat je zien dat je wilt werken.', '#klaar'],
      ['sit', 'De doos is te zwaar. Wat zeg je?', ['Kun je me helpen? De doos is te zwaar.', 'Ik laat de doos staan en zeg niets.', 'Ik til hem toch alleen.'], 'Vraag om hulp. Zo werk je veilig.', '#tillen'],
      ['gat', '[Pak] de doos.', ['Pak', 'Pakt', 'Pakken'], 'Een opdracht begint met de stam: Pak, Zet, Breng.', '#doos'],
      ['luister', 'Luister. Wat moet je doen?', 'Breng de doos naar de kantine.', ['de doos naar de kantine brengen', 'de doos openmaken', 'de doos weggooien'], 'Brengen = iets naar een andere plek dragen.'],
      ['bouw', 'Kun je me helpen?', 'Kun je + me + helpen?']],
  t: ['Opdrachten uitvoeren', 'Je begeleider geeft vijf korte opdrachten in het lokaal of op het werk (pak, zet, breng, geef, open). Voer ze uit. Bij één opdracht vraag je om hulp. Zeg aan het eind: "Ik ben klaar. Wat kan ik nu doen?"'] };
F['WT-A1-4'] = ['Klaar? Vraag wat je nu kunt doen', [['Linda', 'Sam, breng deze dozen naar gang 4.'], ['Sam', 'Oké.'], ['Sam', 'Linda, ik ben klaar. Wat kan ik nu doen?'], ['Linda', 'Goed zo. Kun je Mo helpen? Hij pakt een grote order.'], ['Sam', 'Ja, ik help Mo.']],
  [['Waar moet Sam de dozen naartoe brengen?', ['naar gang 4', 'naar de kantine', 'naar huis'], '"Breng deze dozen naar gang 4."'], ['Wat vraagt Sam als hij klaar is?', ['Wat kan ik nu doen?', 'Mag ik pauze?', 'Waar is Mo?'], 'Zo laat Sam zien dat hij wil werken.'], ['Wat gaat Sam daarna doen?', ['Mo helpen', 'naar huis gaan', 'pauze houden'], '"Kun je Mo helpen?"']]];

L['WT-A2-1'] = { m: 'werktaal', niv: 'A2', p: 'ziek', sit: 'Je bent ziek of je bent te laat. Je belt zelf je leidinggevende, vóór je dienst begint.',
  w: [['ziek', '', '', 'ziek', 'Ik ben ziek.'], ['zich ziek melden', '', '', 'ziek', 'Ik meld me ziek.'], ['te laat', '', '', 'klok', 'Ik ben tien minuten te laat.'], ['dienst', 'de', 'diensten', 'kalender', 'Mijn dienst begint om 7 uur.'], ['beterschap', '', '', 'hulp', 'Beterschap!']],
  z: [['Ik ben ziek. Ik kan vandaag niet komen.', 'Je meldt je ziek.', 'ziek'], ['Ik ben te laat. Ik ben er om half negen.', 'Je bent te laat.', 'klok'], ['Ik bel morgen weer.', 'Je spreekt af wanneer je belt.', 'telefoon']],
  o: [['mc', 'Je bent ziek. Wanneer bel je je leidinggevende?', '', ['vóór mijn dienst begint, zo vroeg mogelijk', 'morgen', 'ik bel niet, ik blijf thuis'], 'Bel vóór je dienst. Dan kan je werk iemand anders vragen.', 'klok'],
      ['mc', 'Moet je vertellen welke ziekte je hebt?', '', ['Nee, dat hoeft niet.', 'Ja, altijd precies.', 'Ja, met een brief van de dokter.'], 'Je werkgever mag niet vragen wat je hebt. Wel hoe lang je denkt weg te zijn.', 'ziek'],
      ['gat', 'Ik [ben] ziek. Ik kan vandaag niet komen.', ['ben', 'heb', 'is'], 'Ik ben ziek. Ik heb koorts. Ziek gaat met "ben".'],
      ['bouw', 'Ik ben er om half negen.', 'Tijd vertel je zo: om half negen.'],
      ['luister', 'Luister. Hoe laat is Sam er?', 'Ik ben er om kwart over acht.', ['8.15 uur', '7.45 uur', '8.30 uur'], 'Kwart over acht = 8.15. Kwart voor acht = 7.45.'],
      ['sit', 'Je bent ziek. Wat is de beste manier om het te melden?', ['Ik bel mijn leidinggevende zelf, zoals de regel op mijn werk is.', 'Ik vraag een vriend om het te zeggen.', 'Ik stuur niets en kom morgen weer.'], 'Volg de regel van je werk. Meestal: zelf bellen, vóór je dienst.']],
  t: ['Ziekmelden aan de telefoon', 'Bel je begeleider (of doe alsof). Meld je ziek: wie je bent, dat je niet kunt komen, wanneer je weer belt. Oefen daarna "te laat": hoe laat ben je er?'] };
F['WT-A2-1'] = ['Ziekmelden', [['Sam', 'Goedemorgen Linda, met Sam.'], ['Linda', 'Goedemorgen Sam.'], ['Sam', 'Ik ben ziek. Ik kan vandaag niet komen werken.'], ['Linda', 'Vervelend. Beterschap! Weet je hoe lang het duurt?'], ['Sam', 'Ik denk twee dagen. Ik bel morgen om zeven uur weer.']],
  [['Waarom belt Sam?', ['Hij is ziek.', 'Hij is te laat.', 'Hij wil vrij.'], '"Ik ben ziek."'], ['Hoe lang denkt Sam ziek te zijn?', ['twee dagen', 'een week', 'een dag'], '"Ik denk twee dagen."'], ['Wat spreekt Sam af?', ['Hij belt morgen om zeven uur weer.', 'Hij komt over een uur.', 'Hij stuurt een kaart.'], 'Een afspraak maken over wanneer je weer belt is netjes.']]];

L['WT-A2-2'] = { m: 'werktaal', niv: 'A2', p: 'oor', sit: 'Na een instructie herhaal je die in je eigen woorden. Zo weet je zeker dat je het goed begrijpt.',
  w: [['instructie', 'de', 'instructies', 'lijst', 'Ik luister naar de instructie.'], ['eerst', '', '', 'lijst', 'Eerst vegen.'], ['dan', '', '', 'lijst', 'Dan dweilen.'], ['bedoelen', '', '', 'vraag', 'Bedoel je de grote doos?']],
  z: [['Dus eerst … en dan …?', 'Je controleert de volgorde.', 'lijst'], ['Bedoel je dat ik …?', 'Je controleert wat iemand bedoelt.', 'vraag']],
  o: [['sit', 'De instructie is: "Eerst de vloer vegen, dan dweilen." Wat zeg je?', ['Dus eerst vegen en dan dweilen?', 'Dweilen is leuk.', 'Ja ja.'], 'Met "Dus eerst … en dan …?" controleer je de volgorde.', '#lijst'],
      ['gat', '[Bedoel] je de grote doos?', ['Bedoel', 'Bedoelt', 'Bedoelen'], 'In een vraag met "je" staat de stam vooraan: Bedoel je …?'],
      ['mc', 'Waarom herhaal je een instructie?', '', ['Om te controleren of ik het goed begrijp.', 'Omdat ik het niet wil doen.', 'Om tijd te winnen.'], 'Herhalen is een controle.', 'oor'],
      ['luister', 'Luister. Wat moet je eerst doen?', 'Eerst de prullenbakken legen, dan de tafels afnemen.', ['de prullenbakken legen', 'de tafels afnemen', 'de vloer dweilen'], 'Eerst = als eerste: de prullenbakken.'],
      ['bouw', 'Dus eerst vegen en dan dweilen?', 'Dus + eerst … + en dan …?']],
  t: ['Instructies herhalen', 'Je begeleider geeft drie instructies van twee of drie stappen. Herhaal elke instructie in je eigen woorden: "Dus eerst … en dan …?"'] };
F['WT-A2-2'] = ['Dus eerst …?', [['Linda', 'Sam, eerst ruim je de kantine op. Daarna maak je de tafels schoon en dan zet je de stoelen recht.'], ['Sam', 'Dus eerst opruimen, dan de tafels schoonmaken en dan de stoelen recht zetten?'], ['Linda', 'Ja, precies. En de prullenbak leeg je ook.'], ['Sam', 'Oké, de prullenbak ook.']],
  [['Wat moet Sam eerst doen?', ['de kantine opruimen', 'de stoelen recht zetten', 'de prullenbak legen'], '"Eerst ruim je de kantine op."'], ['Wat doet Sam na de instructie?', ['Hij herhaalt de stappen.', 'Hij gaat koffie halen.', 'Hij vraagt om vrij.'], 'Sam controleert met "Dus eerst … dan …?"'], ['Wat moet Sam nog meer doen?', ['de prullenbak legen', 'de ramen lappen', 'de vloer dweilen'], 'Linda zegt: "En de prullenbak leeg je ook."']]];

L['WT-A2-3'] = { m: 'werktaal', niv: 'A2', p: 'checklist', sit: 'Je leidinggevende vraagt: "Hoe ver ben je?" Je vertelt wat klaar is en wat je nog moet doen.',
  w: [['klaar', '', '', 'klaar', 'De toiletten zijn klaar.'], ['nog', '', '', 'checklist', 'Ik moet de kantine nog doen.'], ['gedaan', '', '', 'klaar', 'Ik heb gang 3 gedaan.'], ['bijna', '', '', 'klok', 'Ik ben bijna klaar.']],
  z: [['Ik heb … gedaan.', 'Je vertelt wat klaar is.', 'klaar'], ['Ik moet … nog doen.', 'Je vertelt wat nog moet.', 'checklist'], ['Ik ben bijna klaar.', 'Je bent bijna klaar.', 'klok']],
  o: [['sit', 'De toiletten zijn klaar. De kantine nog niet. Wat zeg je?', ['Ik heb de toiletten schoongemaakt. Ik moet de kantine nog doen.', 'Ik maak toiletten.', 'Kantine klaar.'], 'Eerst wat klaar is (heb + voltooid deelwoord), dan wat nog moet.', '#checklist'],
      ['gat', 'Ik [heb] de dozen ingepakt.', ['heb', 'ben', 'is'], 'Inpakken: ik heb ingepakt.', '#doos'],
      ['gat', 'Ik heb tien orders [gepickt].', ['gepickt', 'pick', 'picken'], 'Na "heb" komt het voltooid deelwoord: ge- … -t/-d.', '#lijst'],
      ['luister', 'Luister. Wat moet Sam nog doen?', 'Ik heb gang drie gedaan. Ik moet gang vier nog doen.', ['gang 4', 'gang 3', 'niets meer'], '"Ik moet gang vier nog doen."'],
      ['bouw', 'Ik moet de kantine nog doen.', 'Moet + … + hele werkwoord achteraan: doen.']],
  t: ['Hoe ver ben je?', 'Je begeleider vraagt drie keer "Hoe ver ben je?" Vertel elke keer wat je hebt gedaan en wat je nog moet doen. Gebruik "Ik heb … gedaan" en "Ik moet … nog".'] };
F['WT-A2-3'] = ['Hoe ver ben je?', [['Linda', 'Sam, hoe ver ben je?'], ['Sam', 'Ik heb de toiletten schoongemaakt en de prullenbakken geleegd.'], ['Sam', 'Ik moet de kantine nog doen.'], ['Linda', 'Prima. Lukt het voor twaalf uur?'], ['Sam', 'Ja, ik ben bijna klaar.']],
  [['Wat heeft Sam al gedaan?', ['de toiletten en de prullenbakken', 'de kantine', 'niets'], '"Ik heb de toiletten schoongemaakt en de prullenbakken geleegd."'], ['Wat moet Sam nog doen?', ['de kantine', 'de toiletten', 'de ramen'], '"Ik moet de kantine nog doen."'], ['Lukt het voor twaalf uur?', ['ja', 'nee', 'dat weet Sam niet'], '"Ja, ik ben bijna klaar."']]];

L['WT-A2-4'] = { m: 'werktaal', niv: 'A2', p: 'kalender', sit: 'Je wilt een dag vrij. Je vraagt het op tijd aan je leidinggevende.',
  w: [['vrij', '', '', 'kalender', 'Mag ik vrijdag vrij?'], ['vrije dag', 'de', 'vrije dagen', 'kalender', 'Ik wil een vrije dag.'], ['rooster', 'het', 'roosters', 'lijst', 'Kijk op het rooster.'], ['afspraak', 'de', 'afspraken', 'klok', 'Ik heb een afspraak bij de gemeente.']],
  z: [['Mag ik op 12 maart een vrije dag?', 'Je vraagt een vrije dag.', 'kalender'], ['Kan het ook een andere dag?', 'Het antwoord is nee.', 'vraag']],
  o: [['sit', 'Je wilt op 3 mei vrij. Wat zeg je?', ['Mag ik op 3 mei een vrije dag?', 'Ik ben 3 mei niet hier.', 'Ik neem 3 mei vrij.'], 'Je vraagt het: "Mag ik …?" Je werkgever beslist.', '#kalender'],
      ['mc', 'Wanneer vraag je een vrije dag?', '', ['op tijd, een paar weken van tevoren', 'op de dag zelf', 'na de vrije dag'], 'Op tijd vragen helpt je werkgever met het rooster.', 'kalender'],
      ['gat', '[Mag] ik vrijdag vrij?', ['Mag', 'Moet', 'Wil'], 'Toestemming vragen doe je met "Mag ik …?"'],
      ['luister', 'Luister. Op welke dag wil Sam vrij?', 'Mag ik op dinsdag de vijftiende vrij?', ['dinsdag de 15e', 'donderdag de 15e', 'dinsdag de 50e'], 'Dinsdag. Vijftien = 15.'],
      ['bouw', 'Kan het ook een andere dag?', 'Kan + het + ook + …?']],
  t: ['Een vrije dag vragen', 'Vraag je begeleider om een vrije dag (verzin een datum en een reden als je wilt). Je begeleider zegt eerst nee. Vraag dan of het een andere dag kan.'] };
F['WT-A2-4'] = ['Een vrije dag vragen', [['Sam', 'Linda, mag ik op vrijdag 12 maart een vrije dag?'], ['Linda', 'Hm, die vrijdag is het druk. Waarom wil je vrij?'], ['Sam', 'Ik heb een afspraak bij de gemeente.'], ['Linda', 'Kan het ook donderdag?'], ['Sam', 'Ja, ik vraag of de afspraak op donderdag kan.']],
  [['Wanneer wil Sam eerst vrij?', ['vrijdag 12 maart', 'donderdag 11 maart', 'maandag 12 maart'], '"Vrijdag 12 maart."'], ['Waarom wil Sam vrij?', ['Hij heeft een afspraak bij de gemeente.', 'Hij is ziek.', 'Hij gaat op vakantie.'], '"Ik heb een afspraak bij de gemeente."'], ['Wat stelt Linda voor?', ['donderdag', 'zaterdag', 'volgende maand'], '"Kan het ook donderdag?"']]];

L['WT-A2-5'] = { m: 'werktaal', niv: 'A2', p: 'pauze', sit: 'In de pauze praten collega’s over gewone dingen. Een kort praatje helpt om collega’s te leren kennen.',
  w: [['pauze', 'de', 'pauzes', 'pauze', 'Om twaalf uur is het pauze.'], ['weekend', 'het', 'weekenden', 'kalender', 'Wat ga je dit weekend doen?'], ['het weer', '', '', 'pauze', 'Het weer is mooi vandaag.'], ['lekker', '', '', 'pauze', 'Lekker broodje!']],
  z: [['Wat ga je dit weekend doen?', 'Je begint een praatje.', 'kalender'], ['Leuk! En jij?', 'Je vraagt terug.', 'groet'], ['Wat een weer, hè?', 'Een praatje over het weer.', 'pauze']],
  o: [['mc', 'Welke vraag past goed in de pauze?', '', ['Wat ga je dit weekend doen?', 'Hoeveel verdien jij?', 'Op welke partij stem jij?'], 'Het weekend is een gewoon, vriendelijk onderwerp. Over geld en politiek praten veel mensen liever niet op het werk.', 'pauze'],
      ['sit', 'Een collega vertelt over haar weekend. Wat doe je?', ['Ik luister en stel een vraag terug.', 'Ik pak mijn telefoon.', 'Ik loop weg.'], 'Luisteren en terugvragen maakt een goed gesprek.', '#collega'],
      ['gat', 'Leuk! En [jij]?', ['jij', 'jou', 'je'], 'Vaste zin: "En jij?"'],
      ['luister', 'Luister. Wat gaat Mo dit weekend doen?', 'Ik ga zaterdag voetballen met mijn zoon.', ['voetballen', 'werken', 'naar zijn moeder'], '"Ik ga zaterdag voetballen."'],
      ['bouw', 'Wat ga je dit weekend doen?', 'Vraagwoord + werkwoord + je …?']],
  t: ['Een praatje maken', 'Maak een praatje van één minuut met je begeleider, alsof het pauze is. Begin met het weer of het weekend. Stel minstens één vraag terug.'] };
F['WT-A2-5'] = ['In de pauze', [['Mo', 'Wat een weer, hè? Eindelijk zon.'], ['Sam', 'Ja, lekker! Wat ga je dit weekend doen?'], ['Mo', 'Ik ga zaterdag voetballen met mijn zoon. En jij?'], ['Sam', 'Ik ga naar de markt en ik kook voor mijn familie.'], ['Mo', 'Leuk! Wat kook je?']],
  [['Hoe is het weer?', ['zonnig', 'regen', 'koud en wind'], '"Eindelijk zon."'], ['Wat gaat Mo zaterdag doen?', ['voetballen met zijn zoon', 'werken', 'naar de markt'], '"Ik ga zaterdag voetballen met mijn zoon."'], ['Wat gaat Sam doen?', ['naar de markt en koken', 'voetballen', 'slapen'], '"Ik ga naar de markt en ik kook voor mijn familie."']]];

L['WT-B1-1'] = { m: 'werktaal', niv: 'B1', p: 'overleg', sit: 'In het werkoverleg mag iedereen iets zeggen. Je noemt een probleem, wat het gevolg is en wat je voorstelt.',
  w: [['werkoverleg', 'het', 'werkoverleggen', 'overleg', 'Op maandag is er werkoverleg.'], ['punt', 'het', 'punten', 'checklist', 'Ik heb een punt.'], ['voorstel', 'het', 'voorstellen', 'idee', 'Mijn voorstel is …'], ['afspreken', '', '', 'kalender', 'Wat spreken we af?']],
  z: [['Mag ik iets zeggen?', 'Je wilt iets inbrengen.', 'overleg'], ['Daardoor moeten we vaak wachten.', 'Je noemt het gevolg.', 'klok'], ['Mijn voorstel is om …', 'Je doet een voorstel.', 'idee']],
  o: [['mc', 'Wat hoort bij een goed punt in het overleg?', '', ['het probleem, het gevolg en een voorstel', 'alleen klagen', 'zeggen wie de schuld heeft'], 'Probleem → gevolg → voorstel. Dan kan het team iets doen.', 'overleg'],
      ['gat', 'De scanner valt vaak uit. [Daardoor] moeten we wachten.', ['Daardoor', 'Hoewel', 'Toch'], '"Daardoor" geeft het gevolg.', '#scanner'],
      ['gat', 'Mijn voorstel is om een reservebatterij [te] kopen.', ['te', 'om', 'en'], 'Na "om" komt "te" + hele werkwoord: om … te kopen.', '#idee'],
      ['sit', 'Je collega praat nog. Je wilt iets zeggen. Wat doe je?', ['Ik wacht tot hij klaar is en zeg: "Mag ik iets zeggen?"', 'Ik praat er meteen doorheen.', 'Ik zeg niets en vertel het later.'], 'Laat iemand uitpraten en vraag dan het woord.', '#overleg'],
      ['schrijf', 'Schrijf je punt voor het werkoverleg in drie zinnen: het probleem, het gevolg en je voorstel.', 'Je begeleider leest je tekst en geeft tips.']],
  t: ['Een punt inbrengen', 'Speel een werkoverleg met je begeleider. Breng één echt punt in: probleem, gevolg, voorstel. Begin met "Mag ik iets zeggen?" en sluit af met "Wat vinden jullie?"'] };
F['WT-B1-1'] = ['Het werkoverleg', [['Linda', 'Zijn er nog punten?'], ['Sam', 'Mag ik iets zeggen? De scanner in gang 2 valt vaak uit. Daardoor moeten we wachten.'], ['Linda', 'Dat is vervelend. Heb je een voorstel?'], ['Sam', 'Mijn voorstel is om een reservebatterij bij de balie te leggen.'], ['Linda', 'Goed idee. Ik regel het deze week.']],
  [['Wat is het probleem?', ['De scanner valt vaak uit.', 'Er zijn te veel dozen.', 'Het is te koud.'], '"De scanner in gang 2 valt vaak uit."'], ['Wat is het gevolg?', ['Ze moeten wachten.', 'Ze gaan eerder naar huis.', 'De klant is blij.'], '"Daardoor moeten we wachten."'], ['Wat stelt Sam voor?', ['een reservebatterij bij de balie', 'een nieuwe collega', 'een langere pauze'], 'Een concreet voorstel: een reservebatterij.']]];

L['WT-B1-2'] = { m: 'werktaal', niv: 'B1', p: 'oneens', sit: 'Je bent het niet eens met een collega of leidinggevende. Je zegt het rustig en je legt uit waarom.',
  w: [['het eens zijn', '', '', 'duim', 'Ik ben het met je eens.'], ['het oneens zijn', '', '', 'oneens', 'Ik ben het er niet mee eens.'], ['eerlijk', '', '', 'duim', 'Eerlijk gezegd vind ik …'], ['oplossing', 'de', 'oplossingen', 'idee', 'Kunnen we samen een oplossing zoeken?']],
  z: [['Ik begrijp wat je bedoelt, maar …', 'Je bent het niet eens.', 'oneens'], ['Ik zie het anders, omdat …', 'Je legt uit waarom.', 'oneens'], ['Kunnen we het samen bekijken?', 'Je zoekt een oplossing.', 'idee']],
  o: [['mc', 'Welke zin is beleefd én duidelijk?', '', ['Ik begrijp wat je bedoelt, maar ik zie het anders, omdat het onveilig is.', 'Jij weet het nooit.', 'Doe het zelf maar.'], 'Je erkent de ander en legt uit waarom je het anders ziet.', 'oneens'],
      ['gat', 'Ik zie het anders, omdat de pallet te zwaar [is].', ['is', 'zijn', 'wordt'], 'Na "omdat" staat het werkwoord achteraan: omdat de pallet te zwaar is.', '#zwaar'],
      ['mc', 'Een collega zegt direct: "Dit is niet goed." Wat betekent dat meestal?', '', ['Het gaat over het werk, niet over jou.', 'Hij is boos op jou.', 'Je wordt ontslagen.'], 'Nederlanders zijn vaak direct. Het gaat meestal over het werk.', 'collega'],
      ['sit', 'Je leidinggevende wil dat je een pallet van 30 dozen alleen tilt. Je vindt dat onveilig. Wat zeg je?', ['Ik begrijp dat het snel moet, maar alleen is het onveilig. Kan Mo helpen?', 'Nee.', 'Oké, ik doe het wel.'], 'Rustig, met reden, en met een oplossing.', '#tillen'],
      ['bouw', 'Kunnen we het samen bekijken?', 'Kunnen + we + … + bekijken?']],
  t: ['Het oneens zijn', 'Je begeleider geeft je drie stellingen of opdrachten waar je het niet mee eens bent. Reageer rustig: erken de ander, zeg wat je anders ziet en waarom, en stel een oplossing voor.'] };
F['WT-B1-2'] = ['Niet mee eens', [['Linda', 'Sam, wil jij die pallet even alleen afladen? We hebben haast.'], ['Sam', 'Ik begrijp dat het snel moet, maar alleen is het onveilig. De dozen zijn heel zwaar.'], ['Linda', 'Hm. Wat stel je voor?'], ['Sam', 'Kan Mo tien minuten helpen? Dan zijn we samen sneller klaar.'], ['Linda', 'Goed, ik vraag het Mo.']],
  [['Waarom wil Sam het niet alleen doen?', ['Het is onveilig.', 'Hij heeft pauze.', 'Hij is moe.'], '"Alleen is het onveilig. De dozen zijn heel zwaar."'], ['Hoe begint Sam zijn antwoord?', ['Ik begrijp dat het snel moet, maar …', 'Nee, dat doe ik niet.', 'Doe het zelf.'], 'Eerst erkent hij Linda, dan zegt hij wat hij anders ziet.'], ['Wat stelt Sam voor?', ['dat Mo tien minuten helpt', 'morgen afladen', 'niets'], '"Kan Mo tien minuten helpen?"']]];

L['WT-B1-3'] = { m: 'werktaal', niv: 'B1', p: 'bericht', sit: 'Je schrijft een kort bericht aan je leidinggevende of collega. Kort, duidelijk en beleefd.',
  w: [['bericht', 'het', 'berichten', 'bericht', 'Ik stuur een bericht.'], ['groet', 'de', 'groeten', 'groet', 'Met vriendelijke groet, Sam.'], ['melden', '', '', 'telefoon', 'Ik meld een probleem.'], ['afzetten', '', '', 'waarschuwing', 'Ik heb de plek afgezet.']],
  z: [['Hoi Linda,', 'Je begint een bericht aan een collega.', 'bericht'], ['Kan iemand van onderhoud kijken?', 'Je vraagt iets.', 'vraag'], ['Groet, Sam', 'Je sluit af.', 'groet']],
  o: [['mc', 'Wat hoort in een goed werkbericht?', '', ['wat er is, wat je hebt gedaan en wat je vraagt', 'een lang verhaal over je weekend', 'alleen emoji’s'], 'Kort: situatie, actie, vraag.', 'bericht'],
      ['volg', 'Een werkbericht', ['Hoi Linda,', 'In gang 4 is een stelling beschadigd.', 'Ik heb de plek afgezet.', 'Kan iemand van onderhoud kijken?', 'Groet, Sam'], 'Groet → wat er is → wat je deed → je vraag → afsluiting.'],
      ['gat', 'Ik [heb] de plek afgezet.', ['heb', 'ben', 'word'], 'Afzetten: ik heb afgezet.', '#waarschuwing'],
      ['typ', 'Ik heb de kapotte doos ___ . (melden)', 'Schrijf de goede vorm van melden.', 'gemeld', 'melden → gemeld. Stam meld eindigt op d, dus ge- + meld.', 'Begint met: ge…'],
      ['schrijf', 'Schrijf een bericht aan je leidinggevende: de koffieautomaat in de kantine lekt. Zeg wat je zag, wat je hebt gedaan en wat je vraagt.', 'Je begeleider leest je bericht en geeft tips.']],
  t: ['Een echt bericht', 'Schrijf samen met je begeleider een bericht in de app of mail die jullie op het werk gebruiken (of op papier). Kies een echte situatie: te laat, iets kapot, een vraag over je rooster.'] };
F['WT-B1-3'] = ['Een bericht over een kapotte stelling', [['Mo', 'Sam, die stelling in gang 4 is scheef. Moet je niet even iets laten weten?'], ['Sam', 'Ja. Ik zet de plek af en ik stuur Linda een bericht.'], ['Sam', 'Ik schrijf: Hoi Linda, in gang 4 is een stelling beschadigd. Ik heb de plek afgezet. Kan iemand van onderhoud kijken? Groet, Sam.'], ['Mo', 'Duidelijk. Kort en goed.']],
  [['Wat is er aan de hand?', ['Een stelling is beschadigd.', 'Een collega is ziek.', 'De vrachtwagen is te laat.'], '"In gang 4 is een stelling beschadigd."'], ['Wat heeft Sam al gedaan?', ['de plek afgezet', 'de stelling gerepareerd', 'niets'], '"Ik heb de plek afgezet."'], ['Wat vraagt Sam aan Linda?', ['of iemand van onderhoud kan kijken', 'of hij vrij mag', 'of hij naar huis mag'], '"Kan iemand van onderhoud kijken?"']]];

L['WT-B1-4'] = { m: 'werktaal', niv: 'B1', p: 'duim', sit: 'Je krijgt feedback op je werk. Je luistert, je vraagt door en je bedankt de ander.',
  w: [['feedback', 'de', '', 'duim', 'Ik krijg feedback.'], ['verbeteren', '', '', 'idee', 'Wat kan ik verbeteren?'], ['tip', 'de', 'tips', 'idee', 'Bedankt voor de tip.'], ['de volgende keer', '', '', 'kalender', 'De volgende keer doe ik het anders.']],
  z: [['Wat kan ik de volgende keer anders doen?', 'Je vraagt door.', 'idee'], ['Bedankt voor de tip.', 'Je bedankt de ander.', 'duim']],
  o: [['sit', 'Je krijgt feedback. Wat zeg je?', ['Dank je. Wat kan ik de volgende keer anders doen?', 'Dat is niet waar!', 'Ik stop ermee.'], 'Doorvragen laat zien dat je wilt leren.', '#duim'],
      ['mc', 'Wat is feedback?', '', ['informatie over je werk, zodat je kunt groeien', 'een straf', 'een loonsverhoging'], 'Feedback helpt je beter te worden.', 'duim'],
      ['gat', 'De volgende keer [controleer] ik het etiket eerst.', ['controleer', 'controleert', 'gecontroleerd'], 'Na "De volgende keer" komt eerst het werkwoord, dan "ik": … controleer ik.', '#etiket'],
      ['luister', 'Luister. Wat moet Sam beter doen?', 'Je werkt snel, maar je moet de etiketten beter controleren.', ['de etiketten beter controleren', 'sneller werken', 'minder praten'], 'Eerst een compliment (snel), dan het verbeterpunt (etiketten).'],
      ['bouw', 'Bedankt voor de tip.', 'Bedankt + voor + …']],
  t: ['Feedback ontvangen', 'Je begeleider geeft je eerlijke feedback op een taak die je net hebt gedaan. Luister, vat samen, vraag door ("Wat kan ik anders doen?") en bedank.'] };
F['WT-B1-4'] = ['Feedback van Linda', [['Linda', 'Sam, heb je even? Je werkt snel en netjes. Dat is fijn.'], ['Linda', 'Eén ding: twee keer stond er een verkeerd etiket op een doos. Wil je beter controleren?'], ['Sam', 'Dank je. Wat kan ik de volgende keer anders doen?'], ['Linda', 'Scan het etiket voordat je de doos dichtmaakt.'], ['Sam', 'Duidelijk. Bedankt voor de tip.']],
  [['Wat vindt Linda goed?', ['Sam werkt snel en netjes.', 'Sam is altijd te laat.', 'Sam praat veel.'], 'Linda begint met een compliment.'], ['Wat ging er mis?', ['Er stond een verkeerd etiket op een doos.', 'Sam was ziek.', 'De scanner was kapot.'], '"Twee keer stond er een verkeerd etiket op een doos."'], ['Wat is de tip?', ['het etiket scannen voordat je de doos dichtmaakt', 'langzamer werken', 'een collega vragen'], '"Scan het etiket voordat je de doos dichtmaakt."']]];

/* ======================== VEILIG WERKEN ======================== */
L['VW-A1-1'] = { m: 'veilig-werken', niv: 'A1', p: 'waarschuwing', sit: 'Op het werk hangen borden. De kleur en de vorm vertellen wat het betekent.',
  w: [['verbod', 'het', 'verboden', 'verbod', 'Rood met een streep: het mag niet.'], ['waarschuwing', 'de', 'waarschuwingen', 'waarschuwing', 'Geel: pas op, gevaar.'], ['gebod', 'het', 'geboden', 'gebod', 'Blauw: dit moet je doen.'], ['nooduitgang', 'de', 'nooduitgangen', 'nooduitgang', 'Groen: hier is het veilig.'], ['brandblusser', 'de', 'brandblussers', 'blusser', 'Rood vierkant: hier hangt de brandblusser.']],
  z: [['Dit bord betekent: verboden.', 'Je legt een bord uit.', 'verbod'], ['Wat betekent dit bord?', 'Je weet het niet.', 'vraag']],
  o: [['mc', 'Wat betekent dit bord?', '', ['Pas op, gevaar!', 'Hier is de nooduitgang.', 'Hier mag je roken.'], 'Geel met een driehoek = waarschuwing: pas op.', 'waarschuwing'],
      ['mc', 'Wat betekent dit bord?', '', ['Dit moet je doen of dragen.', 'Dit mag niet.', 'Hier is eerste hulp.'], 'Blauw en rond = gebod: dit moet.', 'gebod'],
      ['mc', 'Wat betekent dit bord?', '', ['Hier is de nooduitgang.', 'Pas op, heftruck.', 'Niet roken.'], 'Groen = veilig: nooduitgang, eerste hulp, verzamelplaats.', 'nooduitgang'],
      ['mc', 'Wat betekent een rood rond bord met een streep?', '', ['Het mag niet.', 'Het moet.', 'Het is veilig.'], 'Rood met een streep = verbod.', 'verbod'],
      ['sit', 'Je ziet een bord. Je weet niet wat het betekent. Wat doe je?', ['Ik vraag: "Wat betekent dit bord?"', 'Ik doe niets.', 'Ik haal het bord weg.'], 'Vraag het. Borden gaan over jouw veiligheid.', '#vraag']],
  t: ['Borden zoeken', 'Loop met je begeleider door het gebouw. Zoek vijf borden. Zeg bij elk bord de kleur en wat het betekent: "Dit bord is blauw. Ik moet een bril dragen."'] };
F['VW-A1-1'] = ['Borden op het werk', [['Linda', 'Sam, kijk. Dit bord is geel. Dat betekent: pas op.'], ['Linda', 'Dit bord is blauw. Hier moet je veiligheidsschoenen dragen.'], ['Sam', 'En dit rode bord met een streep?'], ['Linda', 'Dat betekent: verboden. Hier mag je niet roken.'], ['Linda', 'En het groene bord is de nooduitgang.']],
  [['Wat betekent het gele bord?', ['pas op', 'verboden', 'nooduitgang'], 'Geel = pas op.'], ['Wat moet je dragen bij het blauwe bord?', ['veiligheidsschoenen', 'een pet', 'een bril'], '"Hier moet je veiligheidsschoenen dragen."'], ['Wat betekent het rode bord met een streep?', ['verboden: niet roken', 'nooduitgang', 'pas op'], '"Hier mag je niet roken."']]];

L['VW-A1-2'] = { m: 'veilig-werken', niv: 'A1', p: 'hesje', sit: 'Je werkgever geeft je beschermingsmiddelen. Je draagt ze altijd als dat moet.',
  w: [['veiligheidsschoenen', 'de', '', 'schoenen', 'Ik draag veiligheidsschoenen.'], ['handschoen', 'de', 'handschoenen', 'handschoen', 'Draag handschoenen.'], ['veiligheidsbril', 'de', 'veiligheidsbrillen', 'bril', 'Zet je veiligheidsbril op.'], ['gehoorbescherming', 'de', '', 'gehoor', 'Het is hier lawaai. Draag gehoorbescherming.'], ['hesje', 'het', 'hesjes', 'hesje', 'Trek je hesje aan.']],
  z: [['Mijn handschoen is kapot. Mag ik een nieuwe?', 'Iets is kapot.', 'handschoen'], ['Wat moet ik hier dragen?', 'Je weet het niet.', 'vraag']],
  o: [['sit', 'Je handschoen is kapot. Wat doe je?', ['Ik meld het en vraag een nieuwe.', 'Ik werk zonder handschoen.', 'Ik plak hem met tape.'], 'Kapotte beschermingsmiddelen beschermen niet.', '#handschoen'],
      ['mc', 'Het is heel lawaaierig. Wat draag je?', '', ['gehoorbescherming', 'een hesje', 'een pet'], 'Bij lawaai bescherm je je oren.', 'gehoor'],
      ['mc', 'Er kunnen spatten in je ogen komen. Wat draag je?', '', ['een veiligheidsbril', 'handschoenen', 'een hesje'], 'Een veiligheidsbril beschermt je ogen.', 'bril'],
      ['gat', 'Trek je [hesje] aan.', ['hesje', 'bril', 'handschoen'], 'Een hesje trek je aan. Een bril zet je op.', '#hesje'],
      ['bouw', 'Wat moet ik hier dragen?', 'Vraagwoord + moet + ik …?']],
  t: ['Klaar om te beginnen', 'Laat je begeleider zien welke beschermingsmiddelen je op jouw werk nodig hebt (of wijs ze aan op plaatjes). Zeg bij elk middel: "Dit is … Ik draag het als …"'] };
F['VW-A1-2'] = ['Wat draag je?', [['Linda', 'Sam, heb je je veiligheidsschoenen aan?'], ['Sam', 'Ja. Maar mijn handschoen is kapot. Mag ik een nieuwe?'], ['Linda', 'Natuurlijk, ze liggen in de kast. En zet je bril op bij de machine.'], ['Sam', 'Oké, schoenen, nieuwe handschoenen en een bril.']],
  [['Wat is er kapot?', ['een handschoen', 'een schoen', 'de bril'], '"Mijn handschoen is kapot."'], ['Waar liggen de nieuwe handschoenen?', ['in de kast', 'in de auto', 'bij de machine'], '"Ze liggen in de kast."'], ['Wanneer zet Sam een bril op?', ['bij de machine', 'in de kantine', 'thuis'], '"Zet je bril op bij de machine."']]];

L['VW-A1-3'] = { m: 'veilig-werken', niv: 'A1', p: 'nooduitgang', sit: 'Bij brand of een alarm moet je snel naar buiten. Weet waar de nooduitgang en de verzamelplaats zijn.',
  w: [['nooduitgang', 'de', 'nooduitgangen', 'nooduitgang', 'Volg de groene bordjes naar de nooduitgang.'], ['verzamelplaats', 'de', 'verzamelplaatsen', 'verzamel', 'Ga naar de verzamelplaats.'], ['alarm', 'het', 'alarmen', 'alarm', 'Het alarm gaat.'], ['vrij', '', '', 'nooduitgang', 'De nooduitgang moet vrij zijn.']],
  z: [['Waar is de nooduitgang?', 'Je zoekt de uitgang.', 'nooduitgang'], ['Waar is de verzamelplaats?', 'Je wilt weten waar je heen moet.', 'verzamel']],
  o: [['mc', 'Waar ga je heen als het alarm gaat?', '', ['naar de verzamelplaats', 'naar de kantine', 'naar mijn auto'], 'Op de verzamelplaats tellen ze of iedereen buiten is.', 'verzamel'],
      ['mc', 'Mag je een pallet voor de nooduitgang zetten?', '', ['Nee, nooit.', 'Ja, even.', 'Ja, als hij leeg is.'], 'De nooduitgang moet altijd vrij zijn.', 'nooduitgang'],
      ['gat', 'Volg de [groene] bordjes naar buiten.', ['groene', 'rode', 'blauwe'], 'De nooduitgang heeft groene bordjes.', '#nooduitgang'],
      ['sit', 'Het is je eerste dag. Wat vraag je?', ['Waar is de nooduitgang en waar is de verzamelplaats?', 'Hoe laat is de pauze?', 'Niets.'], 'Dit moet je weten voordat er iets gebeurt.', '#verzamel'],
      ['bouw', 'Waar is de verzamelplaats?', 'Waar + is + …?']],
  t: ['De vluchtroute lopen', 'Loop met je begeleider van je werkplek naar de dichtstbijzijnde nooduitgang en naar de verzamelplaats. Zeg onderweg wat je ziet: "Hier is een groen bordje. Ik ga naar links."'] };
F['VW-A1-3'] = ['Waar is de nooduitgang?', [['Sam', 'Linda, waar is de nooduitgang?'], ['Linda', 'Volg de groene bordjes. Daar, achter gang 6.'], ['Sam', 'En waar moet ik heen als het alarm gaat?'], ['Linda', 'Naar de verzamelplaats. Dat is op het parkeerterrein, bij de grote boom.']],
  [['Hoe vind je de nooduitgang?', ['Volg de groene bordjes.', 'Volg de rode lijn.', 'Vraag de klant.'], '"Volg de groene bordjes."'], ['Waar is de nooduitgang?', ['achter gang 6', 'in de kantine', 'bij de wc'], '"Daar, achter gang 6."'], ['Waar is de verzamelplaats?', ['op het parkeerterrein, bij de grote boom', 'in de kantine', 'bij de nooduitgang'], '"Op het parkeerterrein, bij de grote boom."']]];

L['VW-A1-4'] = { m: 'veilig-werken', niv: 'A1', p: 'stop', sit: 'Bij gevaar hoor je korte woorden. Stop meteen en kijk om je heen. Zie je zelf gevaar? Roep het hard.',
  w: [['stop', '', '', 'stop', 'Stop!'], ['pas op', '', '', 'waarschuwing', 'Pas op!'], ['niet aanraken', '', '', 'verbod', 'Niet aanraken!'], ['achteruit', '', '', 'heftruck', 'Achteruit!'], ['gevaar', 'het', '', 'waarschuwing', 'Er is gevaar.']],
  z: [['Stop!', 'Iemand moet meteen stoppen.', 'stop'], ['Pas op, een heftruck!', 'Je waarschuwt een collega.', 'heftruck'], ['Niet aanraken, het is heet!', 'Iets is gevaarlijk.', 'verbod']],
  o: [['luister', 'Luister. Wat roept je collega?', 'Pas op!', ['Pas op!', 'Pak op!', 'Pas aan!'], '"Pas op!" = er is gevaar. Stop en kijk om je heen.'],
      ['luister', 'Luister. Wat roept je collega?', 'Niet aanraken!', ['Niet aanraken!', 'Niet aanrijden!', 'Niet aanmelden!'], '"Niet aanraken" = je mag het niet vastpakken.'],
      ['sit', 'Iemand roept: "Stop!" Wat doe je?', ['Ik stop meteen en kijk om me heen.', 'Ik loop snel door.', 'Ik vraag eerst waarom.'], 'Eerst stoppen, dan vragen.', '#stop'],
      ['mc', 'Mag jij als nieuwe medewerker "Stop!" roepen bij gevaar?', '', ['Ja, iedereen mag dat.', 'Nee, alleen de baas.', 'Alleen na een jaar.'], 'Veiligheid is van iedereen.', 'stop'],
      ['bouw', 'Pas op, een heftruck!', 'Kort en hard roepen.']],
  t: ['Stop-spel', 'Je begeleider roept tijdens een taak plotseling "Stop!", "Pas op!" of "Niet aanraken!". Reageer meteen. Daarna roep jij één keer een waarschuwing bij een (gespeelde) gevaarlijke situatie.'] };
F['VW-A1-4'] = ['Stop!', [['Mo', 'Sam, stop! Pas op!'], ['Sam', 'Wat is er?'], ['Mo', 'Daar komt een heftruck achteruit. De chauffeur ziet je niet.'], ['Sam', 'Oh! Dank je, Mo.'], ['Mo', 'Altijd even kijken, hè.']],
  [['Wat roept Mo?', ['Stop! Pas op!', 'Kom hier!', 'Goedemorgen!'], 'Mo waarschuwt Sam.'], ['Waarom roept Mo?', ['Er komt een heftruck achteruit.', 'Het is pauze.', 'Sam is te laat.'], '"Daar komt een heftruck achteruit."'], ['Wat zegt Sam?', ['Dank je, Mo.', 'Bemoei je met jezelf.', 'Niets.'], 'Sam bedankt Mo. Elkaar waarschuwen is normaal.']]];

L['VW-A2-1'] = { m: 'veilig-werken', niv: 'A2', p: 'probleem', sit: 'Je ziet iets onveiligs. Maak het eerst veilig als dat kan. Meld het dan: wat, waar en wat je hebt gedaan.',
  w: [['onveilig', '', '', 'waarschuwing', 'Dit is onveilig.'], ['olie', 'de', '', 'schade', 'Er ligt olie op de vloer.'], ['afzetten', '', '', 'waarschuwing', 'Zet de plek af met lint.'], ['melden', '', '', 'telefoon', 'Ik meld het aan Linda.']],
  z: [['In gang 5 ligt olie op de vloer.', 'Je zegt wat en waar.', 'waarschuwing'], ['Ik heb er een bord neergezet.', 'Je zegt wat je hebt gedaan.', 'waarschuwing']],
  o: [['sit', 'Je ziet olie op de vloer. Wat doe je eerst?', ['Ik zet er een bord of lint bij en meld het.', 'Ik loop eromheen en zeg niets.', 'Ik wacht tot iemand valt.'], 'Eerst veilig maken, dan melden.', '#waarschuwing'],
      ['mc', 'Welke melding is het best?', '', ['In gang 5 ligt olie op de vloer. Ik heb er een bord neergezet.', 'Er is iets.', 'Het is vies.'], 'Wat, waar en wat je hebt gedaan.', 'telefoon'],
      ['gat', 'Ik [heb] er een bord neergezet.', ['heb', 'ben', 'is'], 'Neerzetten: ik heb neergezet.', '#waarschuwing'],
      ['luister', 'Luister. Waar is het probleem?', 'Bij de nooduitgang staan dozen.', ['bij de nooduitgang', 'in de kantine', 'in gang 5'], 'Dozen voor de nooduitgang zijn gevaarlijk: de uitgang moet vrij zijn.'],
      ['bouw', 'In gang 5 ligt olie op de vloer.', 'Plek vooraan, dan het werkwoord: In gang 5 ligt …']],
  t: ['Melden', 'Je begeleider laat drie onveilige situaties zien (foto’s of in het echt). Meld elke situatie in twee zinnen: wat en waar, en wat je hebt gedaan.'] };
F['VW-A2-1'] = ['Olie op de vloer', [['Sam', 'Linda, in gang 5 ligt olie op de vloer.'], ['Linda', 'O, dat is gevaarlijk. Wat heb je gedaan?'], ['Sam', 'Ik heb er een geel bord neergezet.'], ['Linda', 'Goed zo. Ik stuur iemand om het schoon te maken.']],
  [['Wat is het probleem?', ['olie op de vloer', 'een kapotte stelling', 'een open deur'], '"In gang 5 ligt olie op de vloer."'], ['Wat heeft Sam gedaan?', ['een geel bord neergezet', 'de olie opgeruimd', 'niets'], '"Ik heb er een geel bord neergezet."'], ['Wat doet Linda?', ['Ze stuurt iemand om het schoon te maken.', 'Ze gaat naar huis.', 'Ze belt 112.'], '"Ik stuur iemand om het schoon te maken."']]];

L['VW-A2-2'] = { m: 'veilig-werken', niv: 'A2', p: 'alarm', sit: 'Het alarm gaat. Je stopt met werken en gaat via de nooduitgang naar de verzamelplaats.',
  w: [['brand', 'de', 'branden', 'brand', 'Er is brand!'], ['alarm', 'het', 'alarmen', 'alarm', 'Het alarm gaat.'], ['lift', 'de', 'liften', 'verbod', 'Neem geen lift.'], ['BHV’er', 'de', 'BHV’ers', 'hesje', 'De BHV’er helpt bij een ontruiming.'], ['ontruiming', 'de', 'ontruimingen', 'nooduitgang', 'Bij een ontruiming gaat iedereen naar buiten.']],
  z: [['Het alarm gaat. Naar buiten!', 'Je waarschuwt collega’s.', 'alarm'], ['Neem de trap, niet de lift.', 'Je helpt een collega.', 'nooduitgang']],
  o: [['volg', 'Wat doe je bij het alarm?', ['Stop met werken.', 'Zet de machine uit als dat veilig kan.', 'Loop naar de nooduitgang.', 'Ga naar de verzamelplaats.', 'Blijf daar tot de BHV’er zegt dat het veilig is.'], 'Rustig, in deze volgorde. Ga niet terug voor spullen.'],
      ['mc', 'Het alarm gaat. Wat doe je NIET?', '', ['de lift nemen', 'naar de verzamelplaats gaan', 'via de nooduitgang naar buiten gaan'], 'Bij brand neem je nooit de lift.', 'verbod'],
      ['mc', 'Wie volg je bij een ontruiming?', '', ['de BHV’er', 'de klant', 'niemand'], 'De BHV’er (bedrijfshulpverlener) helpt bij een ontruiming.', 'hesje'],
      ['sit', 'Je staat buiten. Je telefoon ligt nog binnen. Wat doe je?', ['Ik blijf op de verzamelplaats.', 'Ik ga snel terug.', 'Ik vraag een collega om hem te halen.'], 'Ga nooit terug naar binnen. Spullen zijn niet belangrijk.', '#verzamel'],
      ['luister', 'Luister. Wat moet je doen?', 'Neem de trap, niet de lift.', ['de trap nemen', 'de lift nemen', 'blijven staan'], 'Bij brand: altijd de trap.']],
  t: ['Ontruiming oefenen', 'Doe samen een ontruiming na: je begeleider zegt "Het alarm gaat!" Vertel en doe elke stap. Eindig op de verzamelplaats en meld je bij de "BHV’er": "Ik ben Sam, ik ben buiten."'] };
F['VW-A2-2'] = ['Het alarm gaat', [['BHV’er', 'Het alarm gaat! Iedereen naar buiten!'], ['Sam', 'Mo, zet de machine uit. We gaan.'], ['Mo', 'De lift is daar.'], ['Sam', 'Nee, neem de trap, niet de lift!'], ['BHV’er', 'Iedereen naar de verzamelplaats. Ik tel of jullie er allemaal zijn.']],
  [['Wat moet Mo uitzetten?', ['de machine', 'de lamp', 'zijn telefoon'], '"Zet de machine uit."'], ['Waarom zegt Sam "Neem de trap"?', ['Bij brand neem je geen lift.', 'De trap is sneller.', 'De lift is vies.'], 'Bij brand kan de lift stoppen. Neem altijd de trap.'], ['Wat doet de BHV’er op de verzamelplaats?', ['Hij telt of iedereen er is.', 'Hij gaat naar huis.', 'Hij haalt koffie.'], '"Ik tel of jullie er allemaal zijn."']]];

L['VW-A2-3'] = { m: 'veilig-werken', niv: 'A2', p: 'ghsuitroep', sit: 'Op gevaarlijke producten staat een ruit met een rode rand. Het symbool zegt wat het gevaar is.',
  w: [['brandbaar', '', '', 'ghsvlam', 'Brandbaar: weg van vuur.'], ['bijtend', '', '', 'ghsbijtend', 'Bijtend: het beschadigt je huid.'], ['schadelijk', '', '', 'ghsuitroep', 'Schadelijk of irriterend.'], ['giftig', '', '', 'ghsgif', 'Giftig: heel gevaarlijk.'], ['etiket', 'het', 'etiketten', 'etiket', 'Lees het etiket.']],
  z: [['Wat betekent dit symbool?', 'Je weet het niet.', 'vraag'], ['Ik draag handschoenen, want het is bijtend.', 'Je legt uit waarom je iets draagt.', 'handschoen']],
  o: [['mc', 'Wat betekent dit symbool?', '', ['brandbaar', 'bijtend', 'giftig'], 'De vlam = brandbaar. Weg van vuur en hitte.', 'ghsvlam'],
      ['mc', 'Wat betekent dit symbool?', '', ['bijtend: het kan je huid beschadigen', 'koud bewaren', 'breekbaar'], 'Druppels op een hand = bijtend. Draag handschoenen en een bril.', 'ghsbijtend'],
      ['mc', 'Wat betekent dit symbool?', '', ['schadelijk of irriterend', 'nooduitgang', 'water drinken'], 'Het uitroepteken = schadelijk of irriterend.', 'ghsuitroep'],
      ['mc', 'Wat betekent dit symbool?', '', ['giftig', 'brandbaar', 'onder druk'], 'Het doodshoofd = giftig.', 'ghsgif'],
      ['gat', 'Ik draag handschoenen, [want] het is bijtend.', ['want', 'maar', 'of'], '"Want" geeft de reden.', '#handschoen']],
  t: ['Etiketten lezen', 'Je begeleider laat drie (lege) verpakkingen of foto’s van etiketten zien. Wijs het gevaarsymbool aan en zeg wat het betekent en wat je draagt.'] };
F['VW-A2-3'] = ['Wat staat er op de fles?', [['Sam', 'Mo, wat betekent dit symbool? Een hand met druppels.'], ['Mo', 'Dat is bijtend. Het kan je huid verbranden.'], ['Sam', 'Dus ik draag handschoenen?'], ['Mo', 'Ja, en een bril. En die fles met de vlam is brandbaar. Zet hem niet bij de verwarming.']],
  [['Wat betekent de hand met druppels?', ['bijtend', 'brandbaar', 'giftig'], '"Dat is bijtend."'], ['Wat draagt Sam?', ['handschoenen en een bril', 'alleen een hesje', 'niets'], '"Ja, en een bril."'], ['Waar mag de fles met de vlam niet staan?', ['bij de verwarming', 'in de kast', 'op de grond'], 'Brandbaar: weg van hitte.']]];

L['VW-A2-4'] = { m: 'veilig-werken', niv: 'A2', p: 'tillen', sit: 'Til met je benen, niet met je rug. Te zwaar? Vraag hulp of gebruik een hulpmiddel.',
  w: [['tillen', '', '', 'tillen', 'Til met je benen.'], ['zwaar', '', '', 'zwaar', 'De doos is te zwaar.'], ['rug', 'de', 'ruggen', 'tillen', 'Houd je rug recht.'], ['knieën', 'de', '', 'tillen', 'Buig door je knieën.'], ['hulpmiddel', 'het', 'hulpmiddelen', 'pallettruck', 'Gebruik een hulpmiddel.']],
  z: [['Kun je even helpen tillen?', 'Iets is te zwaar.', 'hulp'], ['Deze is te zwaar voor mij alleen.', 'Je zegt eerlijk dat het niet lukt.', 'zwaar']],
  o: [['volg', 'Veilig tillen', ['Ga dichtbij de last staan.', 'Buig door je knieën.', 'Houd je rug recht.', 'Til de last dicht bij je lichaam.', 'Draai met je voeten, niet met je rug.'], 'Til met je benen. Je rug blijft recht.'],
      ['mc', 'Hoe til je goed?', '', ['door de knieën, rug recht, last dicht bij je lichaam', 'benen gestrekt, rug krom', 'snel en met een draai'], 'Til met je benen en houd je rug recht.', 'tillen'],
      ['sit', 'De doos is te zwaar. Wat doe je?', ['Ik vraag hulp of gebruik een hulpmiddel.', 'Ik til hem toch alleen.', 'Ik schop de doos vooruit.'], 'Te zwaar? Samen tillen of een karretje gebruiken.', '#zwaar'],
      ['gat', '[Buig] door je knieën.', ['Buig', 'Buigt', 'Gebogen'], 'Een instructie begint met de stam: Buig, Houd, Til.'],
      ['bouw', 'Kun je even helpen tillen?', 'Kun je + even + helpen tillen?']],
  t: ['Til en vertel', 'Til samen met je begeleider een doos op de goede manier. Zeg bij elke stap wat je doet. Kies daarna een te zware doos en vraag om hulp.'] };
F['VW-A2-4'] = ['Hoe til je?', [['Mo', 'Sam, wacht. Zo til je met je rug. Dat is slecht.'], ['Sam', 'Hoe moet het dan?'], ['Mo', 'Ga dichtbij staan. Buig door je knieën en houd je rug recht. Til de doos dicht bij je lichaam.'], ['Sam', 'Zo? Deze is wel zwaar.'], ['Mo', 'Dan tillen we hem samen.']],
  [['Wat doet Sam eerst fout?', ['Hij tilt met zijn rug.', 'Hij tilt te langzaam.', 'Hij draagt geen hesje.'], '"Zo til je met je rug. Dat is slecht."'], ['Wat moet Sam doen met zijn knieën?', ['erdoor buigen', 'gestrekt houden', 'niets'], '"Buig door je knieën."'], ['Wat doen ze met de zware doos?', ['samen tillen', 'laten staan', 'gooien'], '"Dan tillen we hem samen."']]];

L['VW-A2-5'] = { m: 'veilig-werken', niv: 'A2', p: 'ongeval', sit: 'Bij een ongeval: eerst zelf veilig, dan hulp halen, en daarna melden. Bij levensgevaar bel je 112.',
  w: [['ongeval', 'het', 'ongevallen', 'ongeval', 'Er is een ongeval.'], ['112', '', '', 'nummer112', 'Bij levensgevaar bel je 112.'], ['gewond', '', '', 'ongeval', 'Mo is gewond.'], ['EHBO', 'de', '', 'ongeval', 'De EHBO-doos hangt bij de kantine.']],
  z: [['Help! Er is iemand gewond!', 'Je haalt hulp.', 'ongeval'], ['Bel 112!', 'Er is levensgevaar.', 'nummer112'], ['Ik blijf bij hem.', 'Je helpt het slachtoffer.', 'hulp']],
  o: [['volg', 'Bij een ongeval', ['Zorg dat je zelf veilig bent.', 'Roep hulp: een BHV’er of collega.', 'Bel 112 bij levensgevaar.', 'Blijf bij de gewonde als dat veilig is.', 'Meld het ongeval bij je leidinggevende.'], 'Eerst je eigen veiligheid. Anders zijn er twee slachtoffers.'],
      ['mc', 'Welk nummer bel je bij levensgevaar?', '', ['112', '0800', '911'], 'In Nederland is het alarmnummer 112.', 'nummer112'],
      ['mc', 'Een klein ongeluk, niemand is erg gewond. Meld je het?', '', ['Ja, altijd melden.', 'Nee, dat is niet nodig.', 'Alleen als de baas het ziet.'], 'Ook kleine ongevallen meld je. Zo voorkom je grote.', 'telefoon'],
      ['luister', 'Luister. Wat roept Sam?', 'Help! Er is iemand gewond!', ['Er is iemand gewond.', 'Er is brand.', 'Het is pauze.'], '"Gewond" = iemand heeft pijn of bloedt.'],
      ['bouw', 'Help! Er is iemand gewond!', 'Kort en duidelijk roepen.']],
  t: ['Een ongeval melden', 'Speel een ongeval na met je begeleider (je begeleider is gewond). Doe de stappen: veilig, hulp roepen, (doen alsof) 112 bellen, blijven, melden. Zeg bij 112: wat er is gebeurd en waar je bent.'] };
F['VW-A2-5'] = ['Er is iemand gewond', [['Sam', 'Help! Mo is gevallen. Hij is gewond!'], ['BHV’er', 'Ik kom eraan. Is hij aanspreekbaar?'], ['Sam', 'Ja, maar zijn arm doet veel pijn.'], ['BHV’er', 'Blijf bij hem. Ik pak de EHBO-doos. Linda, wil je het ongeval melden?']],
  [['Wat is er gebeurd?', ['Mo is gevallen.', 'Er is brand.', 'Sam is te laat.'], '"Mo is gevallen. Hij is gewond."'], ['Wat doet pijn?', ['zijn arm', 'zijn hoofd', 'zijn rug'], '"Zijn arm doet veel pijn."'], ['Wat moet Sam doen?', ['bij Mo blijven', 'naar huis gaan', '112 bellen'], '"Blijf bij hem." Mo is aanspreekbaar; de BHV’er helpt.']]];

L['VW-B1-1'] = { m: 'veilig-werken', niv: 'B1', p: 'checklist', sit: 'Voor je aan een klus begint, doe je een LMRA: een Laatste Minuut Risico Analyse. Drie vragen, één minuut.',
  w: [['LMRA', 'de', '', 'checklist', 'Ik doe een LMRA.'], ['risico', 'het', 'risico’s', 'waarschuwing', 'Wat is het risico?'], ['voorkomen', '', '', 'idee', 'Hoe voorkom ik dat?'], ['beschadigd', '', '', 'ladder', 'De ladder is beschadigd.']],
  z: [['Wat kan er misgaan?', 'Vraag 1 van de LMRA.', 'waarschuwing'], ['Hoe voorkom ik dat?', 'Vraag 2.', 'idee'], ['Kan ik veilig beginnen?', 'Vraag 3.', 'checklist']],
  o: [['volg', 'De drie vragen van de LMRA', ['Wat kan er misgaan?', 'Hoe voorkom ik dat?', 'Kan ik veilig beginnen?'], 'Eerst risico’s zien, dan maatregelen, dan pas beginnen.'],
      ['sit', 'De uitkomst van je LMRA is: niet veilig. Wat doe je?', ['Ik begin niet en overleg met mijn leidinggevende.', 'Ik begin toch, maar snel.', 'Ik vraag een collega het te doen.'], 'Stoppen is altijd toegestaan als het niet veilig is.', '#stop'],
      ['gat', 'Ik begin niet, [omdat] de ladder beschadigd is.', ['omdat', 'maar', 'dus'], '"Omdat" geeft de reden; het werkwoord staat achteraan.', '#ladder'],
      ['typ', 'Ik heb de ladder ___ . (controleren)', 'Schrijf de goede vorm.', 'gecontroleerd', 'controleren → gecontroleerd (stam controleer, op r → -d).', 'Begint met: ge…'],
      ['schrijf', 'Beschrijf een LMRA voor een klus uit je werk: wat kan er misgaan, hoe voorkom je dat, en kun je veilig beginnen?', 'Je begeleider leest mee en geeft tips.']],
  t: ['LMRA hardop', 'Kies met je begeleider een klus (bijvoorbeeld dozen hoog in een stelling zetten). Doe de LMRA hardop, met de drie vragen. Je begeleider verzint één risico dat je moet zien.'] };
F['VW-B1-1'] = ['Even stilstaan', [['Sam', 'Voor ik begin, doe ik een LMRA. Wat kan er misgaan?'], ['Sam', 'De ladder heeft een beschadigde trede. Ik kan vallen.'], ['Sam', 'Hoe voorkom ik dat? Ik pak een andere ladder.'], ['Sam', 'Kan ik veilig beginnen? Ja, met de andere ladder. Ik meld de kapotte ladder bij Linda.']],
  [['Wat doet Sam voordat hij begint?', ['een LMRA', 'koffie halen', 'zijn telefoon pakken'], 'Hij doet een Laatste Minuut Risico Analyse.'], ['Wat is het risico?', ['De ladder is beschadigd.', 'Het regent.', 'Er is geen licht.'], '"De ladder heeft een beschadigde trede."'], ['Wat doet Sam met de kapotte ladder?', ['Hij meldt hem bij Linda.', 'Hij gebruikt hem toch.', 'Hij gooit hem weg.'], 'Kapot gereedschap meld je.']]];

L['VW-B1-2'] = { m: 'veilig-werken', niv: 'B1', p: 'bericht', sit: 'Ook een bijna-ongeval meld je. Je beschrijft feiten: wat, waar, wanneer en wie erbij was.',
  w: [['bijna-ongeval', 'het', 'bijna-ongevallen', 'waarschuwing', 'Dat was een bijna-ongeval.'], ['feit', 'het', 'feiten', 'checklist', 'Schrijf alleen feiten op.'], ['vallen', '', '', 'doos', 'Er viel een doos uit de stelling.'], ['raken', '', '', 'ongeval', 'Niemand is geraakt.']],
  z: [['Om 10.15 uur viel er een doos uit stelling B4.', 'Je beschrijft wat en wanneer.', 'doos'], ['Niemand is geraakt.', 'Je zegt het gevolg.', 'ongeval']],
  o: [['mc', 'Wat is een bijna-ongeval?', '', ['iets wat bijna misging, zonder letsel', 'een ongeval in het weekend', 'een ongeval met een dokter'], 'Bijna-ongevallen melden voorkomt echte ongevallen.', 'waarschuwing'],
      ['mc', 'Welke zin is een feit?', '', ['Om 10.15 uur viel er een doos uit stelling B4.', 'Mo is altijd onvoorzichtig.', 'Dit bedrijf is gevaarlijk.'], 'Een melding bevat feiten, geen mening.', 'checklist'],
      ['gat', 'Er [viel] een doos uit de stelling.', ['viel', 'valt', 'gevallen'], 'Verleden tijd van vallen: viel (sterk werkwoord).', '#doos'],
      ['volg', 'Een melding schrijven', ['Wat is er gebeurd?', 'Waar was het?', 'Wanneer was het?', 'Wie was erbij?', 'Wat heb je meteen gedaan?'], 'Wat, waar, wanneer, wie, actie.'],
      ['schrijf', 'Schrijf een melding van een bijna-ongeval: er viel bijna een pallet van een heftruck in gang 3. Gebruik wat, waar, wanneer, wie en wat je deed.', 'Je begeleider leest je melding en geeft tips.']],
  t: ['Een melding maken', 'Je begeleider vertelt een bijna-ongeval. Vul daarna samen het meldformulier van het bedrijf in (of op papier). Alleen feiten, geen mening.'] };
F['VW-B1-2'] = ['Bijna mis', [['Linda', 'Sam, ik hoorde dat er iets gebeurd is?'], ['Sam', 'Ja. Om tien over tien viel er een doos uit stelling B4. Mo liep er net langs.'], ['Linda', 'Is hij geraakt?'], ['Sam', 'Nee, niemand is geraakt. Ik heb de stelling afgezet. De doos stond niet goed in het vak.'], ['Linda', 'Goed dat je het zegt. Wil je het ook op het formulier zetten?']],
  [['Hoe laat gebeurde het?', ['tien over tien', 'tien voor tien', 'half tien'], 'Tien over tien = 10.10 uur.'], ['Is er iemand gewond?', ['nee, niemand', 'ja, Mo', 'ja, Sam'], '"Niemand is geraakt." Het is een bijna-ongeval.'], ['Wat vraagt Linda aan het eind?', ['Het op het formulier zetten.', 'Naar huis gaan.', 'De doos weggooien.'], 'Ook bijna-ongevallen worden schriftelijk gemeld.']]];

L['VW-B1-3'] = { m: 'veilig-werken', niv: 'B1', p: 'waarom', sit: 'Elke veiligheidsregel heeft een reden. Als je de reden weet, kun je de regel ook uitleggen aan een nieuwe collega.',
  w: [['regel', 'de', 'regels', 'checklist', 'Dat is een regel.'], ['reden', 'de', 'redenen', 'waarom', 'Wat is de reden?'], ['omdat', '', '', 'waarom', 'We dragen een bril, omdat er spatten komen.'], ['zodat', '', '', 'idee', 'We lopen op de looproute, zodat de heftruck ons ziet.']],
  z: [['We doen dit, omdat …', 'Je geeft de reden.', 'waarom'], ['Anders kan …', 'Je zegt wat er kan gebeuren.', 'waarschuwing']],
  o: [['gat', 'We dragen een bril, [omdat] er spatten kunnen komen.', ['omdat', 'dus', 'maar'], 'Omdat = de reden.', '#bril'],
      ['gat', 'We lopen op de looproute, [zodat] de heftruck ons niet raakt.', ['zodat', 'omdat', 'hoewel'], 'Zodat = het doel.', '#looproute'],
      ['mc', 'Waarom moet de nooduitgang vrij blijven?', '', ['Zodat iedereen snel naar buiten kan.', 'Omdat het mooi is.', 'Omdat de baas het zegt.'], 'Een regel uitleggen = de echte reden noemen.', 'nooduitgang'],
      ['sit', 'Een nieuwe collega vraagt: "Waarom moet ik die schoenen aan?" Wat zeg je?', ['Omdat er dozen op je voeten kunnen vallen. De neus beschermt je tenen.', 'Het moet gewoon.', 'Weet ik niet.'], 'Met de reden onthoudt je collega de regel beter.', '#schoenen'],
      ['schrijf', 'Kies twee veiligheidsregels van je werk. Schrijf bij elke regel de reden, met "omdat" of "zodat".', 'Je begeleider leest mee.']],
  t: ['Uitleggen aan een nieuwe collega', 'Je begeleider speelt een nieuwe collega die steeds "Waarom?" vraagt. Leg drie veiligheidsregels uit, met de reden.'] };
F['VW-B1-3'] = ['Waarom moet dat?', [['Nieuwe collega', 'Waarom moet ik dit hesje aan? Het is zo warm.'], ['Sam', 'Omdat de heftruckchauffeurs je dan beter zien.'], ['Nieuwe collega', 'En waarom moet ik op de looproute lopen?'], ['Sam', 'Zodat je niet tussen de heftrucks loopt. Anders kun je aangereden worden.']],
  [['Waarom moet het hesje aan?', ['Zodat de chauffeurs je beter zien.', 'Omdat het mooi is.', 'Omdat het koud is.'], '"Omdat de heftruckchauffeurs je dan beter zien."'], ['Waarom loop je op de looproute?', ['zodat je niet tussen de heftrucks loopt', 'omdat het korter is', 'omdat daar koffie is'], 'Zodat = het doel van de regel.'], ['Wat kan er anders gebeuren?', ['Je kunt aangereden worden.', 'Je bent te laat.', 'Niets.'], '"Anders kun je aangereden worden."']]];

L['VW-B1-4'] = { m: 'veilig-werken', niv: 'B1', p: 'collega', sit: 'Een collega doet iets onveiligs. Je spreekt hem rustig aan: wat je ziet, waarom het gevaarlijk is, en een vraag.',
  w: [['aanspreken', '', '', 'collega', 'Ik spreek mijn collega aan.'], ['gedrag', 'het', '', 'waarschuwing', 'Onveilig gedrag.'], ['verwijt', 'het', 'verwijten', 'oneens', 'Geef geen verwijt.'], ['bedanken', '', '', 'duim', 'Bedank je collega.']],
  z: [['Hé, ik zie dat je …', 'Je zegt wat je ziet.', 'oor'], ['Dat is gevaarlijk, want …', 'Je zegt waarom.', 'waarschuwing'], ['Zet je hem even op?', 'Je vraagt het vriendelijk.', 'vraag']],
  o: [['mc', 'Welke zin is goed?', '', ['Je draagt geen bril. Er kunnen spatten komen, zet je hem even op?', 'Ben je gek?!', 'Ik zeg het tegen de baas.'], 'Rustig: wat je ziet, waarom, een vraag.', 'bril'],
      ['sit', 'Een collega spreekt jou aan op je veiligheid. Wat zeg je?', ['Bedankt, je hebt gelijk.', 'Bemoei je met jezelf.', 'Ik doe wat ik wil.'], 'Aanspreken is zorg voor elkaar.', '#duim'],
      ['gat', 'Dat is gevaarlijk, [want] er rijden heftrucks.', ['want', 'dus', 'toch'], 'Want = de reden. Na want gewone volgorde: want er rijden …', '#heftruck'],
      ['volg', 'Een collega aanspreken', ['Zeg wat je ziet.', 'Zeg waarom het gevaarlijk is.', 'Vraag of hij het anders wil doen.', 'Bedank als hij het doet.'], 'Zo blijft het vriendelijk en duidelijk.'],
      ['bouw', 'Zet je hem even op?', 'Een vriendelijke vraag met "even".']],
  t: ['Aanspreken oefenen', 'Je begeleider doet drie onveilige dingen (geen bril, rennen, op de pallettruck staan). Spreek hem steeds rustig aan. Daarna draaien jullie om.'] };
F['VW-B1-4'] = ['Mo, je bril', [['Sam', 'Hé Mo, ik zie dat je geen bril draagt bij de machine.'], ['Mo', 'Ach, het is maar even.'], ['Sam', 'Toch is het gevaarlijk, want er kunnen splinters in je ogen komen. Zet je hem even op?'], ['Mo', 'Ja, je hebt gelijk. Bedankt.']],
  [['Wat doet Mo fout?', ['Hij draagt geen bril.', 'Hij rent.', 'Hij rookt.'], '"Je draagt geen bril bij de machine."'], ['Waarom is het gevaarlijk?', ['Er kunnen splinters in zijn ogen komen.', 'Het is koud.', 'De machine is kapot.'], 'Sam geeft de reden met "want".'], ['Hoe reageert Mo?', ['Hij bedankt Sam.', 'Hij wordt boos.', 'Hij gaat naar huis.'], 'Rustig aanspreken werkt meestal goed.']]];

X.voegToe(L, F, P);
})();
