/* Verbind&GO — Noor, de zichtbare oefencoach v1 (22 december 2026)
   <vg-coach houding="rust|praat|luistert|blij|denkt|wijst"></vg-coach> — eigen tekening (SVG), geen echte persoon.
   COACH.zeg(tekst, {tempo}) spreekt met de Nederlandse stem van het apparaat en beweegt de mond mee.
   Een stem die op het apparaat zelf staat gaat voor; anders gebruikt de browser zijn eigen online stem.
   Neemt niets op en verstuurt zelf niets. */
(function () {
'use strict';
const HAAR = '#2B1D1A', HUID = '#D99A6C', SCHADUW = '#C28254', PETROL = '#1F5D5A', LICHT = '#2E7A74', ORANJE = '#F0862B';
/* mondvormen: dicht, klein open, a (wijd), e/i (breed), o/oe (rond) */
const MOND = {
  lach: '<path d="M138 176q22 17 44 0" fill="none" stroke="#7A2E22" stroke-width="4.5" stroke-linecap="round"/>',
  dicht: '<path d="M143 178q17 7 34 0" fill="none" stroke="#7A2E22" stroke-width="4.5" stroke-linecap="round"/>',
  klein: '<path d="M144 175q16-4 32 0q-3 11-16 11t-16-11z" fill="#6B1F1A"/><path d="M148 175.5q12-2.5 24 0v2.5h-24z" fill="#fff"/>',
  a: '<path d="M142 172q18-5 36 0q-1 22-18 22t-18-22z" fill="#6B1F1A"/><path d="M147 172.5q13-3 26 0v4h-26z" fill="#fff"/><path d="M150 188q10-6 20 0q-4 6-10 6t-10-6z" fill="#D46A5F"/>',
  e: '<path d="M138 173q22-4 44 0q-4 13-22 13t-22-13z" fill="#6B1F1A"/><path d="M143 173.5q17-3 34 0v4h-34z" fill="#fff"/>',
  o: '<ellipse cx="160" cy="180" rx="10" ry="11.5" fill="#6B1F1A"/><path d="M153 189q7-4 14 0q-3 3-7 3t-7-3z" fill="#D46A5F"/>'
};
const vorm = c => /[a]/.test(c) ? 'a' : /[eiyj]/.test(c) ? 'e' : /[ouw]/.test(c) ? 'o' : /[bmp.,!?]/.test(c) ? 'dicht' : /\s/.test(c) ? 'dicht' : 'klein';
const SVG = `<svg viewBox="0 0 320 320" role="img" aria-label="Noor, de oefencoach. Een getekend figuur."><defs><clipPath id="r"><circle cx="160" cy="160" r="156"/></clipPath></defs>
<circle cx="160" cy="160" r="156" fill="#DCEFEA"/><path d="M-10 236C70 180 120 300 200 232S300 170 340 200" fill="none" stroke="#BFE0D8" stroke-width="16" stroke-linecap="round" clip-path="url(#r)"/>
<g clip-path="url(#r)"><g class="lijf">
<path d="M52 330c0-62 38-88 108-88s108 26 108 88z" fill="${PETROL}"/><path d="M132 240l28 36 28-36-8-14h-40z" fill="#F7F4EE"/><path d="M124 238l36 44-20 14-26-46zM196 238l-36 44 20 14 26-46z" fill="${LICHT}"/>
<path d="M126 246l30 62M194 246l-30 62" stroke="${ORANJE}" stroke-width="5"/>
<g class="hoofd"><path d="M160 30c-58 0-78 44-76 96 1 40-8 62-14 78 20 16 48 12 60 0h60c12 12 40 16 60 0-6-16-15-38-14-78 2-52-18-96-76-96z" fill="${HAAR}"/>
<path d="M141 196h38v36q-19 20-38 0z" fill="${SCHADUW}"/><ellipse cx="103" cy="142" rx="9" ry="13" fill="${SCHADUW}"/><ellipse cx="217" cy="142" rx="9" ry="13" fill="${SCHADUW}"/>
<path d="M160 62c-40 0-57 28-57 70 0 48 26 80 57 80s57-32 57-80c0-42-17-70-57-70z" fill="${HUID}"/>
<path d="M99 134c0-52 24-80 62-80 40 0 60 28 60 80-10-12-14-30-16-42-24 8-62 4-82-12-4 22-14 40-24 54z" fill="${HAAR}"/>
<circle cx="102" cy="163" r="4" fill="${ORANJE}"/><circle cx="218" cy="163" r="4" fill="${ORANJE}"/>
<g class="wenk"><path d="M121 116q13-8 26-2M173 114q13-6 26 2" fill="none" stroke="${HAAR}" stroke-width="5" stroke-linecap="round"/></g>
<g class="ogen"><ellipse cx="135" cy="135" rx="11" ry="9.5" fill="#fff"/><ellipse cx="185" cy="135" rx="11" ry="9.5" fill="#fff"/><g class="kijk"><circle cx="135" cy="135.5" r="6" fill="#3A241B"/><circle cx="185" cy="135.5" r="6" fill="#3A241B"/><circle cx="137.5" cy="133" r="2" fill="#fff"/><circle cx="187.5" cy="133" r="2" fill="#fff"/></g><path d="M123 131q12-10 24 0M173 131q12-10 24 0" fill="none" stroke="${HAAR}" stroke-width="3.4" stroke-linecap="round"/></g>
<g class="dicht" style="display:none"><path d="M124 137q11 7 22 0M174 137q11 7 22 0" fill="none" stroke="${HAAR}" stroke-width="3.6" stroke-linecap="round"/></g>
<path d="M160 140q-5 14-4 18 3 4 8 2" fill="none" stroke="${SCHADUW}" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="121" cy="160" rx="9" ry="6" fill="#E07F5F" opacity=".32"/><ellipse cx="199" cy="160" rx="9" ry="6" fill="#E07F5F" opacity=".32"/>
<g class="mond">${MOND.lach}</g></g></g>
<g class="arm"><path d="M274 330c4-26 2-44-4-62" fill="none" stroke="${PETROL}" stroke-width="34" stroke-linecap="round"/><g class="hand"><path d="M256 252c-4-12 2-22 13-23 12-1 20 8 19 20-1 11-8 18-17 18s-13-7-15-15z" fill="${HUID}"/><path d="M262 236l-7-19M270 231l-2-22M279 233l4-20M286 241l9-15M257 250l-11-6" stroke="${HUID}" stroke-width="8.5" stroke-linecap="round"/></g></g></g></svg>`;
const CSS = `:host{display:block;aspect-ratio:1}svg{width:100%;height:100%;display:block;overflow:visible}
.hoofd{transform-origin:160px 220px;transition:transform .5s cubic-bezier(.3,.7,.3,1)}.arm{transform:translate(20px,130px);transition:transform .55s cubic-bezier(.2,.9,.3,1)}.hand{transform-origin:270px 262px}.wenk{transition:transform .3s}.kijk{transition:transform .3s}
:host([houding=luistert]) .hoofd{transform:rotate(5deg)}:host([houding=luistert]) .wenk{transform:translateY(-4px)}
:host([houding=denkt]) .hoofd{transform:rotate(-4deg)}:host([houding=denkt]) .kijk{transform:translate(3px,-4px)}
:host([houding=blij]) .arm,:host([houding=zwaait]) .arm{transform:none}:host([houding=blij]) .wenk{transform:translateY(-3px)}
@media (prefers-reduced-motion:no-preference){.lijf{animation:adem 4.6s ease-in-out infinite;transform-origin:160px 320px}:host([houding=blij]) .hoofd{animation:knik .5s ease 2}:host([houding=blij]) .hand,:host([houding=zwaait]) .hand{animation:zwaai .42s ease-in-out 5 alternate}:host([houding=praat]) .hoofd{animation:praat 2.6s ease-in-out infinite}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
@keyframes adem{50%{transform:scaleY(1.008)}}@keyframes knik{50%{transform:translateY(6px)}}@keyframes zwaai{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}@keyframes praat{30%{transform:rotate(1.6deg)}70%{transform:rotate(-1.4deg) translateY(1px)}}`;
/* Foto-Noor: lagen uit oefenstof/noor/ (tools/noor.py). Verzonnen persoon, gemaakt met AI. Ontbreekt een foto, dan blijft de tekening staan. */
const FOTO = Object.assign({ map: 'oefenstof/noor/', lagen: ['a', 'ogen'], v: '1' }, window.NOOR_FOTO || {});
const fotoUrl = n => (FOTO.data && FOTO.data[n]) || FOTO.map + n + '.webp?v=' + FOTO.v;
const FOTO_HTML = '<div class="foto" role="img" aria-label="Noor, de oefencoach. Beeld gemaakt met AI."><div class="kop"><img class="basis" alt="" src="' + fotoUrl('basis') + '">' + FOTO.lagen.map(n => '<img class="laag" alt="" data-n="' + n + '" src="' + fotoUrl(n) + '">').join('') + '</div></div>';
const FOTO_CSS = `.foto{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#E9E2D8;box-shadow:inset 0 0 0 1px rgba(13,53,52,.08)}.kop{position:absolute;inset:-2%;transform-origin:52% 78%;transition:transform .7s cubic-bezier(.3,.7,.3,1)}.kop img{position:absolute;inset:0;width:100%;height:100%;display:block}.laag{opacity:0;transition:opacity .07s linear}.laag.aan{opacity:1}
:host([houding=luistert]) .kop{transform:rotate(1.8deg) scale(1.02)}:host([houding=denkt]) .kop{transform:rotate(-1.6deg)}
@media (prefers-reduced-motion:no-preference){.basis{will-change:transform}.foto .kop{animation:fadem 5s ease-in-out infinite alternate}:host([houding=blij]) .kop{animation:fknik .55s ease 2}:host([houding=praat]) .kop{animation:fpraat 3.4s ease-in-out infinite}}
@keyframes fadem{from{transform:scale(1)}to{transform:scale(1.008)}}@keyframes fknik{45%{transform:translateY(1.6%)}}@keyframes fpraat{25%{transform:rotate(.7deg)}60%{transform:rotate(-.6deg) translateY(.4%)}}`;
const alle = new Set(); let mondNu = 'lach';
const zetMond = v => { if (v === mondNu) return; mondNu = v; alle.forEach(c => c.mond(v)); };
const rustig = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
class Coach extends HTMLElement {
  constructor() { super(); const r = this.attachShadow({ mode: 'open' }); r.innerHTML = '<style>' + CSS + '</style>' + SVG; this._m = r.querySelector('.mond'); this._o = r.querySelector('.ogen'); this._d = r.querySelector('.dicht');
    /* pas wisselen als alle foto's geladen zijn */
    const f = document.createElement('div'); f.innerHTML = '<style>' + FOTO_CSS + '</style>' + FOTO_HTML; const im = [...f.querySelectorAll('img')]; let n = 0;
    im.forEach(i => { const ok = () => { if (++n === im.length) { r.replaceChildren(...f.childNodes); r.host.shadowRoot.prepend(Object.assign(document.createElement('style'), { textContent: ':host{display:block;aspect-ratio:1}' })); this._f = {}; im.forEach(x => { if (x.dataset.n) this._f[x.dataset.n] = x; }); this.mond(mondNu); } }; if (i.complete && i.naturalWidth) ok(); else i.onload = ok; }); }
  connectedCallback() { alle.add(this); this.mond(mondNu); clearTimeout(this._k); if (!rustig()) this.knipper(); }
  disconnectedCallback() { alle.delete(this); clearTimeout(this._k); }
  mond(v) { if (this._f) { const kan = [v, { klein: 'a', e: 'klein', o: 'klein', lach: '' }[v], { e: 'a', o: 'a' }[v]].find(x => x && this._f[x]) || ''; Object.entries(this._f).forEach(([n, i]) => { if (n !== 'ogen') i.classList.toggle('aan', n === kan || (n === 'blij' && !kan && this.getAttribute('houding') === 'blij')); }); return; }
    this._m.innerHTML = MOND[v] || MOND.lach; }
  knipper() { this._k = setTimeout(() => { if (this._f) { const o = this._f.ogen; if (o) { o.classList.add('aan'); setTimeout(() => o.classList.remove('aan'), 120); } this.knipper(); return; } this._o.style.display = 'none'; this._d.style.display = ''; setTimeout(() => { this._o.style.display = ''; this._d.style.display = 'none'; if (this.isConnected) this.knipper(); }, 130); }, 2200 + Math.random() * 3200); }
}
if (!customElements.get('vg-coach')) customElements.define('vg-coach', Coach);

/* ---------- stem ---------- */
const VROUW = /fenna|ellen|claire|colette|dena|flo|nederlands|female|vrouw|lotte|sofie/i, MAN = /xander|maarten|frank|\bmale|man\b|ruben|bart/i;
const stemmen = () => { try { return (speechSynthesis.getVoices() || []).filter(v => /^nl/i.test(v.lang)); } catch (e) { return []; } };
const punten = v => (v.localService ? 8 : 0) + (/nl[-_]NL/i.test(v.lang) ? 4 : 0) + (VROUW.test(v.name) ? 2 : 0) - (MAN.test(v.name) ? 2 : 0) + (/enhanced|premium|natural|verbeterd/i.test(v.name) ? 1 : 0);
const stem = () => stemmen().sort((a, b) => punten(b) - punten(a))[0] || null;
let beurt = 0, klok = 0;
function stop() { beurt++; clearInterval(klok); try { speechSynthesis.cancel(); } catch (e) {} zetMond('lach'); }
function zeg(tekst, o) {
  o = o || {}; stop(); const mij = beurt; const t = String(tekst || '').replace(/…/g, ' '); const tempo = o.tempo || 0.85; if (!t.trim()) return Promise.resolve();
  const st = stem(); const perSec = 13.5 * tempo; let start = 0, basis = 0;
  const loop = () => { start = performance.now(); clearInterval(klok); klok = setInterval(() => { const i = Math.floor(basis + (performance.now() - start) / 1000 * perSec); zetMond(i >= t.length ? 'dicht' : rustig() ? (Math.floor(i / 5) % 2 ? 'klein' : 'dicht') : vorm(t[i].toLowerCase())); }, 85); };
  return new Promise(ok => {
    const klaar = () => { if (mij !== beurt) { ok(false); return; } clearInterval(klok); clearTimeout(rem); zetMond('lach'); mijKlaar = true; ok(true); }; let mijKlaar = false;
    const duur = t.length / perSec * 1000; let rem = setTimeout(() => { if (!mijKlaar) klaar(); }, st ? duur * 2 + 5000 : Math.min(6000, duur * .6 + 600));
    if (!st) { if (!o.stil) loop(); return; }
    const u = new SpeechSynthesisUtterance(t); u.voice = st; u.lang = st.lang; u.rate = tempo; u.pitch = o.toon || 1.05;
    u.onstart = () => { if (mij === beurt) loop(); };
    u.onboundary = e => { if (mij === beurt && typeof e.charIndex === 'number') { basis = e.charIndex; start = performance.now(); } };
    u.onend = klaar; u.onerror = klaar; try { speechSynthesis.speak(u); } catch (e) { klaar(); }
  });
}
/* Gesprek met twee stemmen (lessen) */
async function dialoog(regels) { const s = stemmen().sort((a, b) => punten(b) - punten(a)); if (!s.length) return; stop(); const mij = beurt; const wie = [...new Set(regels.map(r => r[0]))];
  for (const r of regels) { if (mij !== beurt) return; await new Promise(ok => { const k = wie.indexOf(r[0]); const u = new SpeechSynthesisUtterance(r[1]); u.voice = s[k % s.length]; u.lang = u.voice.lang; u.rate = .85; u.pitch = s.length > 1 ? 1 : (k % 2 ? .8 : 1.2); const t = setTimeout(ok, r[1].length * 160 + 4000); u.onend = u.onerror = () => { clearTimeout(t); ok(); }; speechSynthesis.speak(u); }); } }
/* ---------- jezelf terughoren: blijft op dit apparaat ---------- */
const Opname = { kan: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), rec: null, url: '', stroom: null,
  async start() { this.wis(); const s = await navigator.mediaDevices.getUserMedia({ audio: true }); this.stroom = s; const d = []; const r = this.rec = new MediaRecorder(s); r.ondataavailable = e => { if (e.data.size) d.push(e.data); }; this.af = new Promise(ok => { r.onstop = () => { s.getTracks().forEach(t => t.stop()); if (this.rec === r) { this.url = URL.createObjectURL(new Blob(d, { type: r.mimeType })); this.rec = null; } ok(this.url); }; }); r.start(); },
  stop() { if (this.rec && this.rec.state !== 'inactive') this.rec.stop(); return this.af || Promise.resolve(''); },
  speel() { if (this.url) { stop(); this.a = new Audio(this.url); this.a.play().catch(() => {}); } },
  wis() { const r = this.rec; this.rec = null; if (r && r.state !== 'inactive') r.stop(); if (this.a) this.a.pause(); if (this.url) URL.revokeObjectURL(this.url); this.url = ''; } };
window.COACH = { zeg, stop, dialoog, heeftStem: () => !!stem(), stemLokaal: () => { const s = stem(); return !!(s && s.localService); }, Opname };
})();
