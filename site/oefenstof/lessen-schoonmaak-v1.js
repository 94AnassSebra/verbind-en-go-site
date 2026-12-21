/* Verbind&GO — lessen schoonmaak v1 (21 december 2026).
   Kleurcodes verschillen per bedrijf; de lessen zeggen steeds: vraag welke kleuren jouw werk gebruikt.
   Laten nakijken door NT2-docent en iemand uit de schoonmaakbranche. */
(function () {
'use strict';
const X = window.LESSEN; if (!X) return;
const S = X.S, ACC = X.ACC, LICHT = X.LICHT;
const doek = (kleur, rand) => S('<path d="M12 18c8-4 32-4 40 0l-4 34c-10 4-22 4-32 0z" fill="' + kleur + '" stroke="' + rand + '"/><path d="M18 26c8 3 20 3 28 0M17 36c8 3 22 3 30 0" stroke="' + rand + '" opacity=".6"/>');
const P = {
  emmer: S('<path d="M14 20h36l-4 34H18z" fill="' + LICHT + '"/><path d="M14 20c0-8 36-8 36 0" /><path d="M20 28h24" stroke="#7FB6E8"/>'),
  doekrood: doek('#F28B82', '#C5392F'), doekgeel: doek('#FFE07A', '#B58B00'), doekblauw: doek('#8EC3F0', '#2167A8'), doekgroen: doek('#9ED9A8', '#2E8B44'),
  mop: S('<path d="M40 6L26 40" stroke-width="3.2"/><path d="M12 42h30l4 12H8z" fill="' + LICHT + '"/><path d="M14 54v4M22 54v4M30 54v4M38 54v4" stroke="' + ACC + '"/>'),
  spray: S('<path d="M22 24h16v32H22z" fill="' + LICHT + '"/><path d="M26 24v-8h12l6 4M44 14l6-2M44 20h6M44 26l6 2" /><path d="M26 34h8" stroke="' + ACC + '"/>'),
  kar: S('<rect x="12" y="14" width="34" height="30" rx="3" fill="' + LICHT + '"/><path d="M12 26h34M29 14v30M46 20h8"/><circle cx="18" cy="52" r="4"/><circle cx="42" cy="52" r="4"/><path d="M16 8h8v6h-8z" fill="#FFE07A"/><path d="M34 8h8v6h-8z" fill="#8EC3F0"/>'),
  wc: S('<path d="M18 10h16v18H18z" fill="' + LICHT + '"/><path d="M12 30h32c0 10-6 16-16 16h-2l2 10H20l2-10c-6-2-10-8-10-16z" fill="' + LICHT + '"/><path d="M14 30h28" stroke="#C5392F" stroke-width="3"/>'),
  wastafel: S('<path d="M8 30h48c0 10-8 18-24 18S8 40 8 30z" fill="' + LICHT + '"/><path d="M32 30V16h10v4" /><path d="M42 20v4" stroke="#7FB6E8"/><path d="M26 48v8h12v-8"/>'),
  bureau: S('<rect x="8" y="24" width="48" height="6" fill="' + LICHT + '"/><path d="M12 30v24M52 30v24M38 30v14h14"/><rect x="20" y="10" width="18" height="12" rx="2" stroke="#2167A8"/>'),
  keuken: S('<rect x="8" y="26" width="48" height="28" fill="' + LICHT + '"/><path d="M8 34h48M24 34v20M40 34v20"/><path d="M18 26v-8h10" stroke="#2E8B44"/><circle cx="44" cy="18" r="6" stroke="#2E8B44"/>'),
  natbord: S('<path d="M32 4l14 50H18z" fill="#FFD23F" stroke="#1B2A2A"/><circle cx="32" cy="22" r="3" fill="#1B2A2A" stroke="none"/><path d="M32 26l-4 10 6 2M28 36l-6 4M34 38l4 8" stroke="#1B2A2A"/><path d="M14 58h36" />'),
  maatbeker: S('<path d="M18 12h28l-4 44H22z" fill="' + LICHT + '"/><path d="M22 22h8M22 32h12M22 42h8" /><path d="M20 30h24l-2 26H22z" fill="#8EC3F0" stroke="none" opacity=".7"/>'),
  afval: S('<rect x="6" y="20" width="16" height="34" rx="2" fill="#8EC3F0" stroke="#2167A8"/><rect x="24" y="20" width="16" height="34" rx="2" fill="#FFB347" stroke="' + ACC + '"/><rect x="42" y="20" width="16" height="34" rx="2" fill="#B9C7C4" stroke="#5E6E6C"/><path d="M6 16h16M24 16h16M42 16h16"/>'),
  kraan: S('<path d="M10 22h26a8 8 0 0 1 8 8v4h-8v-4H10z" fill="' + LICHT + '"/><path d="M22 22v-8M16 14h12"/><path d="M40 40c-3 5-3 8 0 10s3-5 0-10zM40 54h0" stroke="#2167A8" fill="#8EC3F0"/>'),
  zeep: S('<rect x="18" y="24" width="28" height="32" rx="6" fill="' + LICHT + '"/><path d="M28 24v-8h10M38 16h8"/><circle cx="50" cy="30" r="3" stroke="#7FB6E8"/><circle cx="54" cy="22" r="2" stroke="#7FB6E8"/>'),
  klant: S('<circle cx="32" cy="18" r="8" fill="' + LICHT + '"/><path d="M16 56c0-12 7-20 16-20s16 8 16 20"/><path d="M26 40l6 6 6-6" stroke="' + ACC + '"/>'),
  desinfectie: S('<rect x="20" y="20" width="24" height="36" rx="4" fill="' + LICHT + '"/><path d="M26 20v-8h12v8"/><path d="M32 30v14M25 37h14" stroke="#2E8B44" stroke-width="4"/>'),
  schoonvuil: S('<path d="M8 32h40M40 24l8 8-8 8" stroke="' + ACC + '"/><circle cx="12" cy="18" r="4" fill="#9ED9A8"/><path d="M52 14l4 4M56 14l-4 4" stroke="#C5392F"/><path d="M8 50h48" /><path d="M20 46v-6M32 46v-10M44 46v-14" stroke="#7FB6E8"/>'),
  hooglaag: S('<path d="M32 8v44M24 44l8 8 8-8" stroke="' + ACC + '"/><rect x="40" y="10" width="16" height="10" fill="' + LICHT + '"/><path d="M8 56h48"/>'),
  mengen: S('<rect x="8" y="22" width="16" height="30" rx="3" fill="#FFE07A"/><rect x="40" y="22" width="16" height="30" rx="3" fill="#8EC3F0"/><path d="M20 12l24 24M44 12L20 36" stroke="#D8372C" stroke-width="5"/>'),
  takenlijst: S('<rect x="12" y="6" width="40" height="52" rx="4" fill="' + LICHT + '"/><path d="M20 20l3 3 6-6M20 34l3 3 6-6" stroke="' + ACC + '"/><path d="M34 20h12M34 34h12M20 48h26"/><rect x="18" y="44" width="8" height="8" />')
};
const L = {}, F = {};

L['SCH-A1-1'] = { m: 'schoonmaak', niv: 'A1', p: 'kar', sit: 'Je eerste dag als schoonmaker. Je collega laat je schoonmaakkar zien.',
  w: [['emmer', 'de', 'emmers', 'emmer', 'Vul de emmer met water.'], ['doek', 'de', 'doeken', 'doekblauw', 'Pak een schone doek.'], ['mop', 'de', 'moppen', 'mop', 'Met de mop maak je de vloer schoon.'], ['spray', 'de', 'sprays', 'spray', 'Spray het middel op de doek.'], ['schoonmaakkar', 'de', 'schoonmaakkarren', 'kar', 'Alles staat op de schoonmaakkar.']],
  z: [['Waar is de emmer?', 'Je zoekt iets.', 'emmer'], ['Mag ik een schone doek?', 'Je hebt iets nodig.', 'doekblauw']],
  o: [['gat', 'Met de [mop] maak je de vloer schoon.', ['mop', 'spray', 'emmer'], 'De mop is voor de vloer.', '#mop'],
      ['gat', 'Vul de [emmer] met water.', ['emmer', 'doek', 'mop'], 'Water doe je in de emmer.', '#emmer'],
      ['mc', 'Waar leg je de vieze doeken?', '', ['apart van de schone doeken', 'bij de schone doeken', 'op het bureau van de klant'], 'Schoon en vies apart: zo verspreid je geen vuil.', 'kar'],
      ['sit', 'Je spray is leeg. Wat zeg je?', ['Mijn spray is leeg. Waar kan ik hem vullen?', 'Niets, ik werk zonder.', 'Ik neem de spray van een collega.'], 'Vraag waar je het kunt vullen. Gebruik nooit zomaar een ander middel.', '#spray'],
      ['bouw', 'Mag ik een schone doek?', 'Mag ik + …?']],
  t: ['Je kar inrichten', 'Zet samen met je begeleider een schoonmaakkar klaar (of wijs aan op plaatjes). Noem elk ding met de of het: "de emmer, de mop …" Vraag één keer: "Waar is …?"'] };
F['SCH-A1-1'] = ['Je schoonmaakkar', [['Mo', 'Sam, dit is je schoonmaakkar.'], ['Mo', 'Hier is de emmer. Daar zijn de doeken, in vier kleuren.'], ['Sam', 'En wat is dit?'], ['Mo', 'Dat is de mop, voor de vloer. En dit is de spray met schoonmaakmiddel.'], ['Mo', 'Vieze doeken doe je in deze zak.']],
  [['Wat laat Mo zien?', ['de schoonmaakkar', 'de kantine', 'het rooster'], '"Dit is je schoonmaakkar."'], ['Waarvoor is de mop?', ['voor de vloer', 'voor de ramen', 'voor het bureau'], '"Dat is de mop, voor de vloer."'], ['Waar gaan de vieze doeken?', ['in de zak', 'in de emmer', 'in de prullenbak van de klant'], '"Vieze doeken doe je in deze zak."']]];

L['SCH-A1-2'] = { m: 'schoonmaak', niv: 'A1', p: 'doekrood', sit: 'Doeken hebben kleuren. Elke kleur is voor een andere plek. Zo komen bacteriën van de wc niet op het bureau.',
  w: [['rood', '', '', 'doekrood', 'Rood is vaak voor de wc.'], ['geel', '', '', 'doekgeel', 'Geel is vaak voor de wastafel en de douche.'], ['blauw', '', '', 'doekblauw', 'Blauw is vaak voor bureaus en tafels.'], ['groen', '', '', 'doekgroen', 'Groen is vaak voor de keuken.']],
  z: [['Welke kleur doek is voor de wc?', 'Je vraagt welke kleur.', 'doekrood'], ['Welke kleuren gebruiken jullie hier?', 'Je vraagt het op een nieuw werk.', 'vraag']],
  o: [['mc', 'Je maakt de wc schoon. Welke kleur doek gebruik je vaak?', '', ['rood', 'blauw', 'groen'], 'Veel bedrijven gebruiken rood voor de wc. Vraag het altijd op je werk.', 'wc'],
      ['mc', 'Je maakt een bureau schoon. Welke kleur doek gebruik je vaak?', '', ['blauw', 'rood', 'geel'], 'Blauw is vaak voor meubels en bureaus.', 'bureau'],
      ['mc', 'Je maakt de keuken schoon. Welke kleur doek gebruik je vaak?', '', ['groen', 'rood', 'geel'], 'Groen is vaak voor de keuken.', 'keuken'],
      ['mc', 'Waarom gebruik je kleuren?', '', ['zodat bacteriën van de wc niet naar andere plekken gaan', 'omdat het mooi is', 'om doeken te tellen'], 'Kleuren voorkomen dat vuil en bacteriën verspreiden.', 'doekrood'],
      ['sit', 'Je begint op een nieuw adres. Wat vraag je?', ['Welke kleuren gebruiken jullie hier?', 'Hoe laat is de pauze?', 'Niets, kleuren zijn overal hetzelfde.'], 'Kleurcodes verschillen per bedrijf. Vraag het altijd.', '#vraag']],
  t: ['Kleuren kiezen', 'Je begeleider noemt plekken (wc, bureau, keuken, wastafel). Wijs steeds de goede kleur doek aan en zeg: "Voor de wc gebruik ik rood."'] };
F['SCH-A1-2'] = ['Welke kleur?', [['Sam', 'Mo, welke doek gebruik ik voor de wc?'], ['Mo', 'De rode. Rood is alleen voor de wc.'], ['Sam', 'En voor de wastafel?'], ['Mo', 'Geel. Blauw is voor de bureaus. En groen is voor de keuken.'], ['Sam', 'Rood wc, geel wastafel, blauw bureau, groen keuken.']],
  [['Welke doek is voor de wc?', ['rood', 'blauw', 'groen'], '"De rode."'], ['Welke doek is voor de wastafel?', ['geel', 'rood', 'blauw'], '"Geel."'], ['Wat doet Sam aan het eind?', ['Hij herhaalt alle kleuren.', 'Hij gaat naar huis.', 'Hij pakt koffie.'], 'Herhalen helpt om het te onthouden.']]];

L['SCH-A1-3'] = { m: 'schoonmaak', niv: 'A1', p: 'schoonvuil', sit: 'Je werkt in een vaste volgorde: van schoon naar vuil en van hoog naar laag. De vloer doe je als laatste.',
  w: [['schoon', '', '', 'schoonvuil', 'Begin met het schoonste.'], ['vuil', '', '', 'schoonvuil', 'Eindig met het vieste.'], ['hoog', '', '', 'hooglaag', 'Begin hoog.'], ['laag', '', '', 'hooglaag', 'Eindig laag.'], ['vloer', 'de', 'vloeren', 'mop', 'De vloer doe je als laatste.']],
  z: [['Eerst de wastafel, dan de wc.', 'Van schoon naar vuil.', 'wastafel'], ['Eerst de tafels, dan de vloer.', 'Van hoog naar laag.', 'hooglaag']],
  o: [['mc', 'Wat doe je eerst?', '', ['de wastafel', 'de wc', 'het maakt niet uit'], 'Van schoon naar vuil: eerst de wastafel.', 'wastafel'],
      ['mc', 'Wanneer doe je de vloer?', '', ['als laatste', 'als eerste', 'nooit'], 'Van hoog naar laag: de vloer als laatste.', 'mop'],
      ['volg', 'Een toiletruimte schoonmaken', ['Spiegel en wastafel', 'De wc', 'De vloer'], 'Schoon → vuil, hoog → laag.'],
      ['gat', 'Eerst de tafels, dan de [vloer].', ['vloer', 'lamp', 'deur'], 'Hoog → laag.', '#hooglaag'],
      ['bouw', 'Eerst de wastafel, dan de wc.', 'Eerst …, dan …']],
  t: ['Volgorde uitleggen', 'Kies samen een ruimte (wc, kantine of kantoor). Vertel in welke volgorde je schoonmaakt en waarom: "Eerst …, dan …, de vloer als laatste."'] };
F['SCH-A1-3'] = ['Welke volgorde?', [['Mo', 'Sam, waar begin je in de toiletruimte?'], ['Sam', 'Bij de wc?'], ['Mo', 'Nee, eerst de spiegel en de wastafel. Van schoon naar vuil. Dan de wc.'], ['Sam', 'En de vloer?'], ['Mo', 'Die doe je als laatste. Van hoog naar laag.']],
  [['Waar begint Sam eerst?', ['bij de spiegel en de wastafel', 'bij de wc', 'bij de vloer'], 'Van schoon naar vuil.'], ['Wat doet Sam na de wastafel?', ['de wc', 'de vloer', 'de ramen'], '"Dan de wc."'], ['Wanneer doet Sam de vloer?', ['als laatste', 'als eerste', 'morgen'], 'Van hoog naar laag.']]];

L['SCH-A1-4'] = { m: 'schoonmaak', niv: 'A1', p: 'natbord', sit: 'Een natte vloer is glad. Zet altijd een geel bord neer voordat je gaat dweilen.',
  w: [['nat', '', '', 'natbord', 'De vloer is nat.'], ['glad', '', '', 'natbord', 'Pas op, het is glad.'], ['bord', 'het', 'borden', 'natbord', 'Zet het bord neer.'], ['droog', '', '', 'mop', 'De vloer is droog.'], ['dweilen', '', '', 'mop', 'Ik ga de vloer dweilen.']],
  z: [['Pas op, de vloer is nat!', 'Je waarschuwt iemand.', 'natbord'], ['Loop hier maar langs.', 'Je wijst een droge weg.', 'looproute']],
  o: [['mc', 'Wanneer zet je het bord neer?', '', ['voordat ik ga dweilen', 'als iemand gevallen is', 'aan het eind van de dag'], 'Eerst het bord, dan dweilen.', 'natbord'],
      ['mc', 'Wanneer haal je het bord weg?', '', ['als de vloer droog is', 'meteen na het dweilen', 'nooit'], 'Pas als de vloer droog is, is het veilig.', 'mop'],
      ['luister', 'Luister. Wat roept Sam?', 'Pas op, de vloer is nat!', ['De vloer is nat.', 'De vloer is vies.', 'De deur is dicht.'], 'Nat = er ligt water. Dan is het glad.'],
      ['sit', 'Iemand wil over de natte vloer lopen. Wat zeg je?', ['Pas op, de vloer is nat! Loop hier maar langs.', 'Niets.', 'Je mag hier niet komen!'], 'Vriendelijk waarschuwen en een droge weg wijzen.', '#natbord'],
      ['bouw', 'Pas op, de vloer is nat!', 'Kort en vriendelijk.']],
  t: ['Een gang dweilen', 'Doe het samen voor: bord neerzetten, de helft dweilen zodat er een droog pad blijft, iemand waarschuwen die langskomt, bord weghalen als het droog is.'] };
F['SCH-A1-4'] = ['Natte vloer', [['Sam', 'Ik ga de gang dweilen. Eerst zet ik het gele bord neer.'], ['Collega', 'Mag ik erlangs?'], ['Sam', 'Pas op, de vloer is nat! Loop hier maar langs, aan de droge kant.'], ['Collega', 'Dank je.'], ['Sam', 'Als de vloer droog is, haal ik het bord weg.']],
  [['Wat doet Sam eerst?', ['het gele bord neerzetten', 'dweilen', 'koffie halen'], '"Eerst zet ik het gele bord neer."'], ['Waar moet de collega lopen?', ['aan de droge kant', 'door het water', 'nergens'], '"Loop hier maar langs, aan de droge kant."'], ['Wanneer haalt Sam het bord weg?', ['als de vloer droog is', 'meteen', 'morgen'], '"Als de vloer droog is."']]];

L['SCH-A2-1'] = { m: 'schoonmaak', niv: 'A2', p: 'maatbeker', sit: 'Op het etiket staat waarvoor het middel is, hoeveel je gebruikt en welke gevaren er zijn. Meer middel is niet beter.',
  w: [['etiket', 'het', 'etiketten', 'etiket', 'Lees eerst het etiket.'], ['dosering', 'de', 'doseringen', 'maatbeker', 'De dosering is 20 ml op 5 liter water.'], ['maatbeker', 'de', 'maatbekers', 'maatbeker', 'Meet het af met de maatbeker.'], ['middel', 'het', 'middelen', 'spray', 'Dit middel is voor de vloer.'], ['liter', 'de', 'liters', 'emmer', 'Vul de emmer met 5 liter water.']],
  z: [['Hoeveel middel moet ik gebruiken?', 'Je weet de dosering niet.', 'maatbeker'], ['Ik meet het af met de maatbeker.', 'Je vertelt wat je doet.', 'maatbeker']],
  o: [['mc', 'Wat is dosering?', '', ['hoeveel middel je gebruikt', 'de kleur van het middel', 'de prijs'], 'Dosering = de juiste hoeveelheid.', 'maatbeker'],
      ['mc', 'Is meer middel beter?', '', ['Nee, het geeft strepen en is slecht voor je huid.', 'Ja, altijd.', 'Ja, op maandag.'], 'Gebruik precies de dosering van het etiket.', 'spray'],
      ['luister', 'Luister. Hoeveel middel?', 'Twintig milliliter op vijf liter water.', ['20 ml op 5 liter', '5 ml op 20 liter', '12 ml op 5 liter'], 'Twintig = 20. Vijf = 5.'],
      ['typ', 'De dosering is 10 ml op 1 liter. Je hebt 5 liter water. Hoeveel ml?', 'Schrijf het getal.', '50', '5 × 10 = 50 ml.', ''],
      ['gat', 'Ik [meet] het af met de maatbeker.', ['meet', 'meten', 'gemeten'], 'Ik + stam: ik meet.', '#maatbeker']],
  t: ['Een emmer klaarmaken', 'Maak samen een emmer klaar volgens een (echt of nagemaakt) etiket. Lees de dosering hardop, meet af en vertel wat je doet.'] };
F['SCH-A2-1'] = ['Hoeveel middel?', [['Sam', 'Mo, hoeveel middel doe ik in de emmer?'], ['Mo', 'Kijk op het etiket. Daar staat: twintig milliliter op vijf liter water.'], ['Sam', 'Dus vijf liter water en twintig milliliter middel.'], ['Mo', 'Ja. Meet het af met de maatbeker. Niet zomaar een scheut, dan krijg je strepen.']],
  [['Waar staat de dosering?', ['op het etiket', 'in de kantine', 'op de emmer'], '"Kijk op het etiket."'], ['Hoeveel water?', ['vijf liter', 'twintig liter', 'één liter'], '"Twintig milliliter op vijf liter water."'], ['Waarom geen "scheut"?', ['Dan krijg je strepen.', 'Dan is het te duur.', 'Dan ruikt het lekker.'], 'Te veel middel geeft strepen.']]];

L['SCH-A2-2'] = { m: 'schoonmaak', niv: 'A2', p: 'takenlijst', sit: 'Op je werkbriefje of takenlijst staat welke ruimtes je doet en hoe vaak. Je vinkt af wat klaar is en meldt wat niet lukte.',
  w: [['takenlijst', 'de', 'takenlijsten', 'takenlijst', 'Kijk op de takenlijst.'], ['dagelijks', '', '', 'kalender', 'De wc’s doe je dagelijks.'], ['wekelijks', '', '', 'kalender', 'De ramen doe je wekelijks.'], ['aftekenen', '', '', 'klaar', 'Teken af wat klaar is.'], ['op slot', '', '', 'verbod', 'Kamer 2.14 was op slot.']],
  z: [['Kamer 2.14 was op slot.', 'Iets lukte niet.', 'verbod'], ['Ik heb alles afgetekend.', 'Je bent klaar.', 'klaar']],
  o: [['mc', 'Wat betekent "wekelijks"?', '', ['één keer per week', 'elke dag', 'één keer per jaar'], 'Wekelijks = elke week.', 'kalender'],
      ['sit', 'Een ruimte was op slot. Wat doe je?', ['Ik schrijf het op en meld het.', 'Ik zet toch een vinkje.', 'Ik doe niets.'], 'Eerlijk melden: dan weet de klant wat er gebeurd is.', '#takenlijst'],
      ['gat', 'Kamer 2.14 [was] op slot.', ['was', 'is', 'waren'], 'Verleden tijd: was (bij één kamer).', '#verbod'],
      ['luister', 'Luister. Hoe vaak moet je de ramen doen?', 'De ramen doe je elke week, op dinsdag.', ['wekelijks, op dinsdag', 'dagelijks', 'elke maand'], 'Elke week = wekelijks.'],
      ['bouw', 'Ik heb alles afgetekend.', 'Ik + heb + … + deelwoord achteraan.']],
  t: ['Een takenlijst afwerken', 'Je begeleider maakt een korte takenlijst van 4 ruimtes. Werk hem (in gedachten of echt) af, vink af en meld één ruimte die niet lukte.'] };
F['SCH-A2-2'] = ['Het werkbriefje', [['Linda', 'Sam, hoe ging je ronde?'], ['Sam', 'Goed. Ik heb alles afgetekend, behalve kamer 2.14.'], ['Linda', 'Wat was er?'], ['Sam', 'Kamer 2.14 was op slot. Ik heb het op het briefje geschreven.'], ['Linda', 'Prima, ik vraag de sleutel aan de receptie.']],
  [['Wat heeft Sam afgetekend?', ['alles, behalve kamer 2.14', 'niets', 'alleen kamer 2.14'], '"Ik heb alles afgetekend, behalve kamer 2.14."'], ['Waarom lukte kamer 2.14 niet?', ['De kamer was op slot.', 'Sam was ziek.', 'De mop was kapot.'], '"Kamer 2.14 was op slot."'], ['Wat doet Linda?', ['Ze vraagt de sleutel aan de receptie.', 'Ze wordt boos.', 'Ze maakt de kamer zelf schoon.'], 'Melden zorgt dat het opgelost wordt.']]];

L['SCH-A2-3'] = { m: 'schoonmaak', niv: 'A2', p: 'mengen', sit: 'Meng nooit twee schoonmaakmiddelen. Sommige middelen samen maken giftig gas.',
  w: [['mengen', '', '', 'mengen', 'Meng nooit middelen.'], ['chloor', 'de', '', 'ghsbijtend', 'Chloor is een sterk middel.'], ['gas', 'het', 'gassen', 'ghsgif', 'Mengen kan giftig gas geven.'], ['frisse lucht', 'de', '', 'nooduitgang', 'Ga naar de frisse lucht.'], ['duizelig', '', '', 'ziek', 'Ik word duizelig.']],
  z: [['Ik word duizelig. Ik ga even naar buiten.', 'Je voelt je niet goed.', 'ziek'], ['Mag ik deze twee middelen samen gebruiken?', 'Je twijfelt.', 'vraag']],
  o: [['mc', 'Mag je chloor mengen met een ander middel?', '', ['Nee, dat kan giftig gas geven.', 'Ja, dan wordt het sterker.', 'Ja, als je een raam opent.'], 'Mengen kan giftig gas maken. Nooit doen.', 'mengen'],
      ['sit', 'Je wordt duizelig van een middel. Wat doe je?', ['Ik ga naar de frisse lucht en meld het.', 'Ik werk door.', 'Ik gebruik meer middel.'], 'Eerst frisse lucht, dan melden.', '#ziek'],
      ['mc', 'Je wilt een ander middel gebruiken. Wat doe je met de emmer?', '', ['De emmer eerst goed omspoelen.', 'Het nieuwe middel erbij doen.', 'Niets.'], 'Eén middel per emmer. Spoel om.', 'emmer'],
      ['gat', 'Meng [nooit] twee middelen.', ['nooit', 'soms', 'altijd'], 'Nooit = op geen enkel moment.', '#mengen'],
      ['bouw', 'Mag ik deze twee middelen samen gebruiken?', 'Mag ik + … + gebruiken?']],
  t: ['Veilig met middelen', 'Je begeleider zet twee (lege) flessen neer en vraagt of je ze samen mag gebruiken. Leg uit waarom niet, en wat je doet als je duizelig wordt.'] };
F['SCH-A2-3'] = ['Niet mengen!', [['Collega', 'Sam, doe er wat chloor bij. Dan wordt het sterker.'], ['Sam', 'Nee, dat mag niet. Chloor met een ander middel kan giftig gas geven.'], ['Collega', 'O, dat wist ik niet.'], ['Sam', 'Eén middel per emmer. En als je duizelig wordt, ga je meteen naar buiten.']],
  [['Wat wil de collega?', ['chloor erbij doen', 'de emmer leeggooien', 'pauze houden'], '"Doe er wat chloor bij."'], ['Waarom zegt Sam nee?', ['Het kan giftig gas geven.', 'Chloor is duur.', 'Chloor ruikt lekker.'], 'Mengen kan giftig gas geven.'], ['Wat doe je als je duizelig wordt?', ['meteen naar buiten', 'doorwerken', 'meer middel pakken'], 'Frisse lucht, en melden.']]];

L['SCH-A2-4'] = { m: 'schoonmaak', niv: 'A2', p: 'afval', sit: 'Op veel werkplekken scheid je afval: papier, plastic en restafval. Gevaarlijke dingen pak je nooit met je handen.',
  w: [['papier', 'het', '', 'afval', 'Karton gaat bij het papier.'], ['plastic', 'het', '', 'afval', 'Flesjes gaan bij het plastic.'], ['restafval', 'het', '', 'afval', 'De rest gaat bij het restafval.'], ['naald', 'de', 'naalden', 'waarschuwing', 'Pak een naald nooit met je handen.'], ['prullenbak', 'de', 'prullenbakken', 'afval', 'Leeg de prullenbak.']],
  z: [['Waar moet dit heen?', 'Je twijfelt bij afval.', 'vraag'], ['Ik heb een naald gevonden.', 'Je meldt iets gevaarlijks.', 'waarschuwing']],
  o: [['mc', 'Waar gaat een lege kartonnen doos?', '', ['bij het papier', 'bij het restafval', 'bij het plastic'], 'Karton gaat bij papier.', 'afval'],
      ['mc', 'Waar gaat een leeg plastic flesje?', '', ['bij het plastic', 'bij het papier', 'in de wc'], 'Flesjes gaan bij het plastic (of zoals jouw werk het zegt).', 'afval'],
      ['sit', 'Je vindt een naald in de prullenbak. Wat doe je?', ['Ik pak hem niet met mijn handen en meld het.', 'Ik gooi hem bij het papier.', 'Ik pak hem op.'], 'Naalden kunnen gevaarlijk zijn. Niet aanraken, melden.', '#waarschuwing'],
      ['gat', 'Karton gaat bij het [papier].', ['papier', 'plastic', 'glas'], 'Karton = papier.', '#afval'],
      ['bouw', 'Waar moet dit heen?', 'Waar + moet + dit + heen?']],
  t: ['Afval sorteren', 'Je begeleider legt (schone) voorbeelden of plaatjes neer: karton, flesje, papiertje, blikje, etensrest. Sorteer ze en zeg waar elk ding heen gaat.'] };
F['SCH-A2-4'] = ['Waar moet dit heen?', [['Sam', 'Mo, waar moet deze doos heen?'], ['Mo', 'Karton gaat bij het papier. De blauwe bak.'], ['Sam', 'En dit flesje?'], ['Mo', 'Bij het plastic, de oranje bak. De rest gaat in de grijze bak.'], ['Sam', 'Kijk, er ligt een naald in de prullenbak.'], ['Mo', 'Niet aanraken! We melden het aan Linda.']],
  [['Waar gaat de doos?', ['bij het papier, de blauwe bak', 'bij het plastic', 'bij het restafval'], 'Karton = papier.'], ['Welke kleur is de bak voor plastic?', ['oranje', 'blauw', 'grijs'], '"Bij het plastic, de oranje bak." Kleuren verschillen per werk.'], ['Wat doen ze met de naald?', ['niet aanraken en melden', 'weggooien', 'meenemen'], '"Niet aanraken! We melden het aan Linda."']]];

L['SCH-A2-5'] = { m: 'schoonmaak', niv: 'A2', p: 'kraan', sit: 'Is de zeep op of is er iets kapot? Vul aan als dat jouw taak is. Kun je het niet oplossen? Meld het met de plek erbij.',
  w: [['op', '', '', 'zeep', 'De zeep is op.'], ['aanvullen', '', '', 'zeep', 'Ik vul de zeep aan.'], ['lekken', '', '', 'kraan', 'De kraan lekt.'], ['verdieping', 'de', 'verdiepingen', 'gang', 'Op de tweede verdieping.']],
  z: [['Op de tweede verdieping lekt de kraan.', 'Je meldt iets kapots.', 'kraan'], ['Ik heb de zeep aangevuld.', 'Je vertelt wat je deed.', 'zeep']],
  o: [['sit', 'De kraan lekt. Wat doe je?', ['Ik meld het met de plek erbij.', 'Ik repareer hem zelf met tape.', 'Ik zeg niets.'], 'Meld het met de plek: dan kan iemand het maken.', '#kraan'],
      ['mc', 'Welke melding is het duidelijkst?', '', ['Op de tweede verdieping lekt de kraan in het damestoilet.', 'Er lekt iets.', 'Kraan kapot.'], 'Waar precies en wat er is.', 'kraan'],
      ['gat', 'Ik heb de zeep [aangevuld].', ['aangevuld', 'aanvullen', 'vul aan'], 'Aanvullen: ik heb aangevuld (ge in het midden).', '#zeep'],
      ['luister', 'Luister. Wat is op?', 'Het wc-papier is op in de herentoiletten.', ['het wc-papier', 'de zeep', 'de handdoeken'], '"Het wc-papier is op."'],
      ['bouw', 'Op de tweede verdieping lekt de kraan.', 'Plek vooraan, dan het werkwoord.']],
  t: ['Melden', 'Je begeleider noemt drie problemen (zeep op, lamp kapot, kraan lekt). Zeg bij elk: kun je het zelf oplossen? Zo niet, meld het met de plek erbij.'] };
F['SCH-A2-5'] = ['Er lekt iets', [['Sam', 'Linda, op de tweede verdieping lekt de kraan in het damestoilet.'], ['Linda', 'Dank je. Lekt het veel?'], ['Sam', 'Een beetje. Ik heb een emmer eronder gezet. En de zeep was op, die heb ik aangevuld.'], ['Linda', 'Top. Ik bel de monteur.']],
  [['Waar lekt de kraan?', ['op de tweede verdieping, in het damestoilet', 'in de kantine', 'in de kelder'], 'Sam noemt de plek precies.'], ['Wat heeft Sam onder de kraan gezet?', ['een emmer', 'een bord', 'een doek'], '"Ik heb een emmer eronder gezet."'], ['Wat heeft Sam aangevuld?', ['de zeep', 'het wc-papier', 'de handdoeken'], '"De zeep was op, die heb ik aangevuld."']]];

L['SCH-B1-1'] = { m: 'schoonmaak', niv: 'B1', p: 'desinfectie', sit: 'Reinigen is vuil weghalen. Desinfecteren is bacteriën en virussen doden. Eerst reinig je, daarna desinfecteer je als dat nodig is.',
  w: [['reinigen', '', '', 'spray', 'Eerst reinig ik het oppervlak.'], ['desinfecteren', '', '', 'desinfectie', 'Daarna desinfecteer ik.'], ['oppervlak', 'het', 'oppervlakken', 'bureau', 'Het oppervlak moet schoon zijn.'], ['inwerktijd', 'de', '', 'klok', 'Houd de inwerktijd aan.']],
  z: [['Eerst reinigen, daarna desinfecteren.', 'De volgorde.', 'desinfectie'], ['Het middel moet vijf minuten inwerken.', 'De inwerktijd.', 'klok']],
  o: [['mc', 'Wat doe je eerst?', '', ['reinigen', 'desinfecteren', 'allebei tegelijk mengen'], 'Eerst reinigen, dan desinfecteren. Een desinfectiemiddel werkt niet goed op vuil.', 'desinfectie'],
      ['mc', 'Wat is de inwerktijd?', '', ['hoe lang het middel moet blijven zitten om te werken', 'je werktijd', 'de pauze'], 'De inwerktijd staat op het etiket.', 'klok'],
      ['gat', 'Ik desinfecteer pas [nadat] ik heb gereinigd.', ['nadat', 'voordat', 'omdat'], 'Nadat = na iets anders. Eerst reinigen, daarna desinfecteren.'],
      ['typ', 'Ik heb het oppervlak ___ . (reinigen)', 'Schrijf de goede vorm.', 'gereinigd', 'reinigen → gereinigd (stam reinig, g → -d).', 'Begint met: ge…'],
      ['schrijf', 'Leg in eigen woorden uit wat het verschil is tussen reinigen en desinfecteren, en wanneer je desinfecteert.', 'Je begeleider leest mee.']],
  t: ['Uitleggen aan een collega', 'Leg aan je begeleider (als nieuwe collega) uit hoe je een deurklink in de zorg of na ziekte schoonmaakt: reinigen, desinfecteren, inwerktijd.'] };
F['SCH-B1-1'] = ['Reinigen of desinfecteren?', [['Nieuwe collega', 'Moet ik deze tafels desinfecteren?'], ['Sam', 'Eerst reinigen. Haal het vuil weg met water en middel.'], ['Sam', 'Daarna desinfecteer je. Het middel moet vijf minuten inwerken, dat staat op het etiket.'], ['Nieuwe collega', 'Waarom niet meteen desinfecteren?'], ['Sam', 'Omdat het middel niet goed werkt op een vies oppervlak.']],
  [['Wat doe je eerst?', ['reinigen', 'desinfecteren', 'drogen'], '"Eerst reinigen."'], ['Hoe lang is de inwerktijd?', ['vijf minuten', 'een uur', 'één seconde'], '"Het middel moet vijf minuten inwerken."'], ['Waarom niet meteen desinfecteren?', ['Het middel werkt niet goed op vuil.', 'Het is te duur.', 'Het mag niet van de klant.'], '"Omdat het middel niet goed werkt op een vies oppervlak."']]];

L['SCH-B1-2'] = { m: 'schoonmaak', niv: 'B1', p: 'klant', sit: 'Een klant spreekt je aan. Je vertelt vriendelijk wat je hebt gedaan of waarom iets niet lukte, en wat je gaat doen.',
  w: [['klant', 'de', 'klanten', 'klant', 'De klant heeft een vraag.'], ['vergaderzaal', 'de', 'vergaderzalen', 'bureau', 'De vergaderzaal was bezet.'], ['bezet', '', '', 'verbod', 'De zaal was bezet.'], ['beloven', '', '', 'duim', 'Beloof niets wat je niet kunt regelen.']],
  z: [['De zaal was bezet. Ik doe hem morgen als eerste.', 'Je legt uit en spreekt iets af.', 'klok'], ['Ik geef het door aan mijn leidinggevende.', 'Je kunt het niet zelf regelen.', 'telefoon']],
  o: [['mc', 'Welke zin is goed?', '', ['De zaal was bezet. Ik doe hem morgen als eerste.', 'Niet mijn schuld.', 'Weet ik veel.'], 'Je legt uit waarom en wat je gaat doen.', 'klant'],
      ['sit', 'Een klant vraagt iets wat jij niet kunt regelen. Wat zeg je?', ['Dat kan ik niet zelf regelen. Ik geef het door aan mijn leidinggevende.', 'Ja hoor, ik regel het.', 'Nee.'], 'Beloof niets wat je niet zelf kunt doen; geef het door.', '#klant'],
      ['gat', 'Ik kon de zaal niet doen, [omdat] er een vergadering was.', ['omdat', 'dus', 'maar'], 'Omdat geeft de reden; werkwoord achteraan.', '#klok'],
      ['luister', 'Luister. Wat vraagt de klant?', 'Kunt u de prullenbakken in kamer drie ook legen?', ['de prullenbakken in kamer 3 legen', 'kamer 3 dweilen', 'de ramen lappen'], 'Legen = leeg maken.'],
      ['bouw', 'Ik geef het door aan mijn leidinggevende.', 'Doorgeven: Ik geef het door …']],
  t: ['Klantgesprek', 'Je begeleider speelt een klant met drie vragen of opmerkingen. Reageer vriendelijk en kort. Leg uit, spreek iets af, of geef het door.'] };
F['SCH-B1-2'] = ['De vergaderzaal', [['Klant', 'Goedemorgen. De vergaderzaal is niet schoongemaakt, toch?'], ['Sam', 'Klopt. Gisteren was er tot zes uur een vergadering. Ik doe de zaal vandaag als eerste.'], ['Klant', 'Prima. En kunt u ook de koffieautomaat schoonmaken?'], ['Sam', 'Dat hoort niet bij mijn taken. Ik geef het door aan mijn leidinggevende.'], ['Klant', 'Dank u.']],
  [['Waarom was de zaal niet schoongemaakt?', ['Er was tot zes uur een vergadering.', 'Sam was ziek.', 'De deur was kapot.'], 'Sam legt de reden uit.'], ['Wat spreekt Sam af?', ['Hij doet de zaal vandaag als eerste.', 'Hij doet de zaal volgende week.', 'Niets.'], '"Ik doe de zaal vandaag als eerste."'], ['Wat doet Sam met de vraag over de koffieautomaat?', ['Hij geeft het door aan zijn leidinggevende.', 'Hij belooft het.', 'Hij zegt nee en loopt weg.'], 'Niet zijn taak: doorgeven.']]];

L['SCH-B1-3'] = { m: 'schoonmaak', niv: 'B1', p: 'oneens', sit: 'Een klant heeft een klacht. Je blijft rustig, je luistert, je vat samen en je zegt wat je gaat doen.',
  w: [['klacht', 'de', 'klachten', 'oneens', 'De klant heeft een klacht.'], ['samenvatten', '', '', 'checklist', 'Ik vat samen wat ik hoor.'], ['rustig', '', '', 'duim', 'Blijf rustig.'], ['excuses', 'de', '', 'hulp', 'Excuses daarvoor.']],
  z: [['Dus de prullenbakken in kamer 3 zijn niet geleegd?', 'Je vat samen.', 'afval'], ['Excuses daarvoor. Ik doe het meteen.', 'Je lost het op.', 'klaar'], ['Bedankt dat u het zegt.', 'Je bedankt de klant.', 'duim']],
  o: [['mc', 'Wat doe je eerst bij een klacht?', '', ['rustig luisteren', 'terugpraten', 'weglopen'], 'Luisteren laat zien dat je de klant serieus neemt.', 'oor'],
      ['mc', 'Welke zin vat de klacht samen?', '', ['Dus de prullenbakken in kamer 3 zijn niet geleegd?', 'Daar heb ik niets mee te maken.', 'Altijd klagen jullie.'], 'Samenvatten = controleren of je het goed begrijpt.', 'afval'],
      ['volg', 'Een klacht aannemen', ['Luister rustig.', 'Vat samen wat je hoort.', 'Zeg wat je gaat doen.', 'Bedank de klant.'], 'Zo blijft het gesprek rustig en duidelijk.'],
      ['gat', 'Bedankt [dat] u het zegt.', ['dat', 'omdat', 'of'], 'Vaste zin: Bedankt dat u het zegt.', '#duim'],
      ['schrijf', 'Schrijf een kort bericht aan je leidinggevende over een klacht van een klant: wat was de klacht en wat heb je gedaan?', 'Je begeleider leest je bericht.']],
  t: ['Klacht oefenen', 'Je begeleider speelt een boze klant. Luister, vat samen, zeg wat je doet en bedank. Blijf rustig, ook als de klant ongeduldig is.'] };
F['SCH-B1-3'] = ['Een klacht', [['Klant', 'Ik heb een klacht. De prullenbakken in kamer 3 zijn al twee dagen niet geleegd!'], ['Sam', 'Dus de prullenbakken in kamer 3 zijn twee dagen niet geleegd?'], ['Klant', 'Ja. Het ruikt niet lekker.'], ['Sam', 'Excuses daarvoor. Ik doe het meteen en ik geef het door aan mijn leidinggevende. Bedankt dat u het zegt.']],
  [['Wat is de klacht?', ['De prullenbakken in kamer 3 zijn niet geleegd.', 'De vloer is nat.', 'De schoonmaker is te laat.'], 'De klant noemt de prullenbakken.'], ['Hoe lang al?', ['twee dagen', 'een week', 'een uur'], '"Al twee dagen."'], ['Wat doet Sam als eerste in zijn antwoord?', ['Hij vat de klacht samen.', 'Hij wordt boos.', 'Hij loopt weg.'], 'Samenvatten laat zien dat je luistert.']]];

L['SCH-B1-4'] = { m: 'schoonmaak', niv: 'B1', p: 'klok', sit: 'Soms heb je minder tijd. Dan kies je wat het belangrijkst is: hygiëne en veiligheid eerst. Je overlegt wat mag blijven liggen.',
  w: [['spoedklus', 'de', 'spoedklussen', 'klok', 'Er is een spoedklus.'], ['hygiëne', 'de', '', 'desinfectie', 'Hygiëne gaat voor.'], ['prioriteit', 'de', 'prioriteiten', 'checklist', 'Wat heeft prioriteit?'], ['blijven liggen', '', '', 'takenlijst', 'De ramen mogen blijven liggen.']],
  z: [['Ik heb minder tijd. Wat heeft prioriteit?', 'Je overlegt.', 'checklist'], ['De ramen heb ik niet gedaan, omdat …', 'Je meldt wat bleef liggen.', 'takenlijst']],
  o: [['mc', 'Je hebt minder tijd. Wat doe je eerst?', '', ['toiletten en keuken', 'ramen lappen', 'de plantjes'], 'Hygiëne gaat voor.', 'wc'],
      ['sit', 'Je hebt maar de helft van de tijd. Wat doe je?', ['Ik overleg met mijn leidinggevende wat mag blijven liggen.', 'Ik doe alles half.', 'Ik zeg niets en ga eerder weg.'], 'Overleg en meld wat blijft liggen.', '#telefoon'],
      ['gat', 'De ramen heb ik niet gedaan, [omdat] er een spoedklus was.', ['omdat', 'dus', 'maar'], 'Omdat + werkwoord achteraan.', '#takenlijst'],
      ['volg', 'Plannen met minder tijd', ['Kijk wat er moet.', 'Kies wat het belangrijkst is.', 'Overleg met je leidinggevende.', 'Doe eerst hygiëne en veiligheid.', 'Meld wat is blijven liggen.'], 'Eerst plannen, dan pas beginnen.'],
      ['schrijf', 'Je had vandaag maar twee uur in plaats van drie. Schrijf aan je leidinggevende wat je hebt gedaan, wat is blijven liggen en waarom.', 'Je begeleider leest mee.']],
  t: ['Prioriteiten stellen', 'Je begeleider geeft je een takenlijst van 6 taken en zegt: je hebt maar tijd voor 4. Kies, leg uit waarom en meld wat blijft liggen.'] };
F['SCH-B1-4'] = ['Minder tijd', [['Linda', 'Sam, er is een spoedklus bij de receptie. Je hebt vandaag een uur minder voor je ronde.'], ['Sam', 'Oké. Wat heeft prioriteit?'], ['Linda', 'De toiletten en de keuken moeten. De ramen mogen blijven liggen.'], ['Sam', 'Dan doe ik eerst de toiletten en de keuken. De ramen doe ik morgen. Ik zet het op het briefje.']],
  [['Waarom heeft Sam minder tijd?', ['Er is een spoedklus.', 'Hij is ziek.', 'Het is vrijdag.'], '"Er is een spoedklus bij de receptie."'], ['Wat moet zeker gebeuren?', ['de toiletten en de keuken', 'de ramen', 'de plantjes'], 'Hygiëne gaat voor.'], ['Wanneer doet Sam de ramen?', ['morgen', 'vandaag', 'nooit'], '"De ramen doe ik morgen."']]];

X.voegToe(L, F, P);
})();
