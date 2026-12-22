#!/usr/bin/env python3
"""Maakt van drie foto's van Noor (verzonnen persoon, gemaakt met ChatGPT) een vloeiend bewegende mond.

    python3 tools/noor.py <map met basis.png, a.png (mond wijd open) en ogen.png (ogen dicht)>

Uit 'dicht' en 'wijd open' worden alle tussenstanden berekend: kaak, onderlip en bovenlip bewegen apart, de tanden
blijven vast aan de bovenkaak en verdwijnen achter de onderlip. Uitkomst in oefenstof/noor/:
basis.webp, ogen.webp en mond.webp (vellen met standen, volgorde in RIJEN hieronder en in coach-v1.js).
De punten hieronder horen bij deze foto's (1254 x 1254). Nodig: opencv-python-headless, scipy, pillow.
"""
import sys, pathlib, cv2, numpy as np
from scipy.interpolate import RBFInterpolator
from PIL import Image
SRC = pathlib.Path(sys.argv[1]); UIT = pathlib.Path(__file__).resolve().parents[1] / 'oefenstof' / 'noor'; UIT.mkdir(parents=True, exist_ok=True)
MAAT = 720
X0, Y0, X1, Y1 = 450, 480, 850, 800            # uitsnede van het bewegende deel
A = lambda *p: np.array(p, float)
# --- punten in de foto met open mond
OP = dict(hoek=A((582, 578), (715, 577)), boven=A((600, 556), (625, 542), (648, 541), (672, 542), (697, 556)),
          bin=A((590, 570), (607, 563), (625, 559), (648, 559), (672, 559), (690, 563), (706, 570)), lin=A((590, 592), (605, 612), (625, 628), (648, 632), (672, 628), (690, 612), (706, 592)),
          onder=A((600, 635), (622, 655), (648, 660), (675, 655), (697, 635)), kin=A((590, 687), (648, 690), (705, 687)), kaak=A((520, 650), (540, 670), (570, 700), (600, 725), (648, 738), (700, 728), (730, 708), (760, 672), (785, 640)))
# --- dezelfde punten met rustig gesloten mond (zonder glimlach)
DI = dict(hoek=A((579, 563), (718, 561)), boven=A((600, 552), (625, 543), (648, 542), (672, 543), (697, 551)),
          bin=A((590, 563), (607, 562), (625, 562), (648, 563), (672, 562), (690, 561), (706, 561)), lin=A((590, 563), (607, 562), (625, 562), (648, 563), (672, 562), (690, 561), (706, 561)),
          onder=A((602, 580), (624, 590), (648, 593), (673, 590), (695, 580)), kin=A((589, 637), (648, 641), (705, 637)), kaak=A((520, 645), (540, 657), (570, 675), (600, 690), (648, 700), (700, 692), (730, 675), (760, 655), (785, 635)))
# --- en in de basisfoto (glimlach)
LA = dict(hoek=A((570, 553), (732, 549)), boven=A((595, 547), (625, 541), (648, 540), (672, 541), (705, 546)), bin=A((585, 557), (607, 560), (625, 560), (648, 562), (672, 560), (692, 558), (715, 553)),
          onder=A((598, 580), (622, 589), (648, 593), (675, 590), (699, 580)), kin=DI['kin'], kaak=DI['kaak'])
VAST = A(*[(x, 505) for x in range(450, 851, 50)], *[(x, 800) for x in range(450, 851, 50)], *[(450, y) for y in range(540, 800, 50)], *[(850, y) for y in range(540, 800, 50)], (500, 560), (800, 560), (540, 520), (760, 520), (510, 740), (775, 740))
gx, gy = np.meshgrid(np.arange(X0, X1), np.arange(Y0, Y1)); RASTER = np.stack([gx.ravel(), gy.ravel()], 1).astype(float)

def lees(n): return cv2.imread(str(SRC / (n + '.png'))).astype(np.float32)
def gelijk(B, f, vak):
    y0, y1, x0, x1 = vak; g = lambda i: np.float32(cv2.cvtColor(i[y0:y1, x0:x1].astype(np.uint8), cv2.COLOR_BGR2GRAY))
    (dx, dy), _ = cv2.phaseCorrelate(g(B), g(f), cv2.createHanningWindow((x1 - x0, y1 - y0), cv2.CV_32F))
    f = cv2.warpAffine(f, np.float32([[1, 0, -dx], [0, 1, -dy]]), f.shape[1::-1], flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    return np.clip(f + B[y0:y1, x0:x1].reshape(-1, 3).mean(0) - f[y0:y1, x0:x1].reshape(-1, 3).mean(0), 0, 255)
def vervorm(img, naar, van):
    """Beeld waarin de punten 'van' op 'naar' liggen."""
    n = np.vstack([naar, VAST]); v = np.vstack([van, VAST]); d = RBFInterpolator(n, v - n, kernel='thin_plate_spline', smoothing=2.0)(RASTER)
    m = (RASTER + d).astype(np.float32).reshape(Y1 - Y0, X1 - X0, 2); return cv2.remap(img, m[..., 0], m[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def vlak(pts, zacht):
    m = np.zeros((Y1 - Y0, X1 - X0), np.uint8); cv2.fillPoly(m, [np.int32(np.round((pts - (X0, Y0)) * 16))], 255, cv2.LINE_AA, 4); return cv2.GaussianBlur(m, (0, 0), zacht).astype(np.float32)[..., None] / 255
def glad(p, n=48):
    from scipy.interpolate import PchipInterpolator
    x = np.linspace(p[0, 0], p[-1, 0], n); return np.stack([x, PchipInterpolator(p[:, 0], p[:, 1])(x)], 1)
def vorm(t, b, lip=0.0):
    """t = hoe open (0-1), b = breedte (1 = gewoon), lip = lippen naar voren."""
    s = {k: DI[k] + (OP[k] - DI[k]) * t for k in OP}
    for k in ('hoek', 'boven', 'bin', 'lin', 'onder'):
        q = s[k].copy(); q[:, 0] = 648 + (q[:, 0] - 648) * b
        if k == 'boven': q[:, 1] -= 2.5 * lip
        if k == 'onder': q[:, 1] += 3.5 * lip
        if k == 'hoek': q[:, 1] -= 26 * max(0, b - 1)
        s[k] = q
    return s
def stand(O, t, b, lip=0.0):
    s = vorm(t, b, lip); huid = ('hoek', 'boven', 'lin', 'onder', 'kin', 'kaak'); mond = ('hoek', 'boven', 'bin')
    H = vervorm(O, np.vstack([s[k] for k in huid]), np.vstack([OP[k] for k in huid])); M = vervorm(O, np.vstack([s[k] for k in mond]), np.vstack([OP[k] for k in mond]))
    boven = glad(np.vstack([s['hoek'][:1], s['bin'], s['hoek'][1:]])); onder = glad(np.vstack([s['hoek'][:1], s['lin'], s['hoek'][1:]]))
    top = glad(np.vstack([s['hoek'][:1], s['boven'], s['hoek'][1:]])); onder[:, 1] = np.maximum(onder[:, 1], boven[:, 1])
    # binnenkant: donkerder als de mond maar een beetje open is, met schaduw onder de bovenlip
    diep = np.clip((gy - np.interp(gx, boven[:, 0], boven[:, 1])) / 26, 0, 1)[..., None]; M2 = M * (0.62 + 0.38 * min(1, t / .8)) * (0.80 + 0.20 * (1 - np.abs(diep - .35)))
    uit = H * (1 - vlak(np.vstack([top, boven[::-1]]), 1.0)) + M * vlak(np.vstack([top, boven[::-1]]), 1.0)
    if t > .01: g = vlak(np.vstack([boven, onder[::-1]]), .9); uit = uit * (1 - g) + M2 * g
    else:       # lippen op elkaar: zachte donkere lijn
        l = np.zeros((Y1 - Y0, X1 - X0), np.uint8); cv2.polylines(l, [np.int32((boven - (X0, Y0)) * 16)], False, 255, 2, cv2.LINE_AA, 4); uit = uit * (1 - .42 * cv2.GaussianBlur(l, (0, 0), 1.1).astype(np.float32)[..., None] / 255)
    return uit

B = lees('basis'); O = gelijk(B, lees('a'), (340, 505, 480, 810)); BU = B[Y0:Y1, X0:X1]
rand = np.zeros((Y1 - Y0, X1 - X0), np.uint8); cv2.ellipse(rand, (650 - X0, 628 - Y0), (172, 138), 0, 0, 360, 255, -1); rand[:518 - Y0] = 0
RAND = cv2.GaussianBlur(rand, (0, 0), 11).astype(np.float32)[..., None] / 255
OPEN = [0, .05, .1, .16, .22, .29, .36, .44, .53, .63, .75]            # kolommen
RIJEN = [(.74, 1.0), (.87, .5), (1.0, 0), (1.09, 0)]                    # breedte: oo, tussen, gewoon, ie
bladen = [[stand(O, t, b, lip) for t in OPEN] for b, lip in RIJEN]
# overgang van glimlach naar rustig gesloten
N0 = bladen[2][0]; NUL = vorm(0, 1.0); vol = np.zeros_like(B); vol[Y0:Y1, X0:X1] = N0; pk = ('hoek', 'boven', 'bin', 'onder'); over = []
for k in range(1, len(OPEN) + 1):
    u = k / (len(OPEN) + 1); u = u * u * (3 - 2 * u); m = np.vstack([LA[q] + (NUL[q] - LA[q]) * u for q in pk])
    over.append(vervorm(B, m, np.vstack([LA[q] for q in pk])) * (1 - u) + vervorm(vol, m, np.vstack([NUL[q] for q in pk])) * u)
bladen.append(over)
s = MAAT / 1254; w, h = round((X1 - X0) * s), round((Y1 - Y0) * s)
vel = Image.new('RGB', (w * len(OPEN), h * len(bladen)))
for r, rij in enumerate(bladen):
    for c, f in enumerate(rij):
        f = np.clip(f * RAND + BU * (1 - RAND), 0, 255).astype(np.uint8); vel.paste(Image.fromarray(cv2.cvtColor(f, cv2.COLOR_BGR2RGB)).resize((w, h), Image.LANCZOS), (c * w, r * h))
vel.save(UIT / 'mond.webp', quality=88, method=6)
Image.fromarray(cv2.cvtColor(B.astype(np.uint8), cv2.COLOR_BGR2RGB)).resize((MAAT, MAAT), Image.LANCZOS).save(UIT / 'basis.webp', quality=88)
G = gelijk(B, lees('ogen'), (170, 330, 500, 790)); m = np.zeros(B.shape[:2], np.uint8)
for x in (554, 736): cv2.ellipse(m, (x, 378), (66, 42), 0, 0, 360, 255, -1)
Image.fromarray(np.dstack([cv2.cvtColor(G.astype(np.uint8), cv2.COLOR_BGR2RGB), cv2.GaussianBlur(m, (0, 0), 9)]), 'RGBA').resize((MAAT, MAAT), Image.LANCZOS).save(UIT / 'ogen.webp', quality=88)
print('vel', vel.size, 'vak', (w, h), 'plek %', [round(v / 1254 * 100, 3) for v in (X0, Y0, X1 - X0, Y1 - Y0)], (UIT / 'mond.webp').stat().st_size // 1024, 'kB')
