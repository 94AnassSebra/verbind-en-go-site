#!/usr/bin/env python3
"""Vertalingen voor de vertaalknoppen.

    python3 tools/vertalingen.py            -> zet oefenstof/vertalingen/*.txt om naar oefenstof/vertaal-v1.js
    python3 tools/vertalingen.py ontbreekt  -> telt welke lesteksten nog geen vertaling hebben
    ANTHROPIC_API_KEY=... python3 tools/vertalingen.py vertaal A2   -> laat Claude de rest van dat niveau vertalen

Elke regel: nederlands|ar|ti|tr|uk|so|ku. Heeft een moedertaalspreker een taal nagekeken? Zet de code in
oefenstof/vertalingen/nagekeken.json (bijv. ["tr"]). Dan verdwijnt "nog niet nagekeken" bij die taal.
Alleen lesteksten; nooit teksten of gegevens van deelnemers.
"""
import json, os, pathlib, subprocess, sys, urllib.request
ROOT = pathlib.Path(__file__).resolve().parents[1]
MAP = ROOT / 'oefenstof' / 'vertalingen'
TALEN = ['ar', 'ti', 'tr', 'uk', 'so', 'ku']
NAAM = {'ar': 'eenvoudig Modern Standaard Arabisch', 'ti': 'Tigrinya', 'tr': 'Turks', 'uk': 'Oekraïens', 'so': 'Somalisch', 'ku': 'Koerdisch Kurmanji in Latijns schrift'}

def lees():
    uit = {}
    for f in sorted(MAP.glob('*.txt')):
        for nr, r in enumerate(f.read_text(encoding='utf-8').splitlines(), 1):
            if not r.strip() or r.startswith('#'): continue
            d = [x.strip() for x in r.split('|')]
            if len(d) != 7 or not all(d): sys.exit(f'{f.name} regel {nr}: verwacht 7 gevulde kolommen')
            uit.setdefault(d[0], d[1:])
    return uit

def teksten(niveau=None):
    js = """global.window={};const fs=require('fs');for(const f of ['lessen-v1','lessen-basis-v1','lessen-schoonmaak-v1','gesprek-v1'])eval(fs.readFileSync('oefenstof/'+f+'.js','utf8'));
const L=window.LESSEN,u=new Set();const niv=%s;for(const m of ['werktaal','veilig-werken','logistiek','schoonmaak'])for(const n of niv)for(const c of L.codes(m,n))for(const s of L.stappen(c,{spreken:true})){
if(s.type==='kaart'){u.add(s.kaartSoort==='woord'?((s.lw?s.lw+' ':'')+s.vraag):s.vraag);if(s.ctx)u.add(s.ctx)}else{u.add(s.vraag);if(s.ctx&&!s.ctx.includes('___'))u.add(s.ctx);if(s.uitleg)u.add(s.uitleg)}}
if(!%s)window.GESPREK.vertaalLijst().forEach(t=>u.add(t));console.log(JSON.stringify([...u]))""" % (json.dumps([niveau] if niveau else ['A1', 'A2', 'B1']), 'true' if niveau else 'false')
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))

def bouw():
    v = lees(); nf = MAP / 'nagekeken.json'
    ok = json.loads(nf.read_text()) if nf.exists() else []
    js = '/* Gemaakt door tools/vertalingen.py uit oefenstof/vertalingen/. Niet met de hand aanpassen. */\n(function(){\'use strict\';\nconst T=' + json.dumps(TALEN) + ',OK=' + json.dumps(ok) + ',D=' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) + ''';
const TALEN=[{id:'ar',naam:'العربية',nl:'Arabisch',richting:'rtl'},{id:'ti',naam:'ትግርኛ',nl:'Tigrinya',richting:'ltr'},{id:'tr',naam:'Türkçe',nl:'Turks',richting:'ltr'},{id:'uk',naam:'Українська',nl:'Oekraïens',richting:'ltr'},{id:'so',naam:'Soomaali',nl:'Somalisch',richting:'ltr'},{id:'ku',naam:'Kurdî (Kurmancî)',nl:'Koerdisch (Kurmanji)',richting:'ltr'}];
const geef=(t,taal)=>{const r=D[String(t||'').trim()],i=T.indexOf(taal);return r&&i>=0?r[i]:'';};
window.VERTAAL={TALEN,taal:id=>TALEN.find(t=>t.id===id)||null,geef,nagekeken:id=>OK.includes(id),aantal:Object.keys(D).length};
})();
'''
    (ROOT / 'oefenstof' / 'vertaal-v1.js').write_text(js, encoding='utf-8')
    print(len(v), 'teksten in 6 talen → oefenstof/vertaal-v1.js')

def ontbreekt(niveau=None):
    v = lees(); return [t for t in teksten(niveau) if t.strip() not in v and '|' not in t and '\n' not in t]

def vertaal(niveau):
    sleutel = os.environ.get('ANTHROPIC_API_KEY') or sys.exit('Zet eerst ANTHROPIC_API_KEY in je omgeving.')
    lijst = ontbreekt(niveau); print(len(lijst), 'teksten te vertalen')
    schema = {'type': 'object', 'additionalProperties': False, 'required': ['regels'], 'properties': {'regels': {'type': 'array', 'items': {'type': 'object', 'additionalProperties': False, 'required': ['nr'] + TALEN, 'properties': dict({'nr': {'type': 'integer'}}, **{t: {'type': 'string'} for t in TALEN})}}}}
    with (MAP / f'lessen-{niveau.lower()}-claude.txt').open('a', encoding='utf-8') as uit:
        for i in range(0, len(lijst), 25):
            deel = lijst[i:i + 25]
            body = {'model': os.environ.get('VERTAAL_MODEL', 'claude-sonnet-5-6'), 'max_tokens': 16000, 'output_config': {'format': {'type': 'json_schema', 'schema': schema}},
                    'system': 'Je vertaalt lesteksten over werken in Nederland voor mensen die net Nederlands leren. Vertaal kort, eenvoudig en natuurlijk, zoals een collega het zegt. Talen: ' + '; '.join(f'{k} = {n}' for k, n in NAAM.items()) + '. Namen (Sam, Linda, Mo) mag je in het eigen schrift zetten. Gebruik nooit het teken |. Laat het nummer gelijk.',
                    'messages': [{'role': 'user', 'content': json.dumps([{'nr': n, 'nl': t} for n, t in enumerate(deel)], ensure_ascii=False)}]}
            r = urllib.request.Request('https://api.anthropic.com/v1/messages', json.dumps(body).encode(), {'content-type': 'application/json', 'x-api-key': sleutel, 'anthropic-version': '2023-06-01'})
            antw = json.load(urllib.request.urlopen(r, timeout=300))
            for x in json.loads(next(b['text'] for b in antw['content'] if b['type'] == 'text'))['regels']:
                if 0 <= x['nr'] < len(deel) and all(x[t].strip() and '|' not in x[t] for t in TALEN):
                    uit.write('|'.join([deel[x['nr']]] + [' '.join(x[t].split()) for t in TALEN]) + '\n')
            uit.flush(); print(min(i + 25, len(lijst)), 'van', len(lijst))
    bouw()

if __name__ == '__main__':
    a = sys.argv[1:] or ['bouw']
    if a[0] == 'bouw': bouw()
    elif a[0] == 'ontbreekt':
        for n in ('A1', 'A2', 'B1'): print(n, len(ontbreekt(n)), 'van', len(teksten(n)), 'nog zonder vertaling')
    elif a[0] == 'vertaal' and len(a) > 1: vertaal(a[1])
    else: sys.exit(__doc__)
