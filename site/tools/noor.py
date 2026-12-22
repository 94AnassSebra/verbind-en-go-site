#!/usr/bin/env python3
"""Maakt van de foto's van Noor (gemaakt met ChatGPT, verzonnen persoon) lagen voor de coach.

    python3 tools/noor.py <map met basis.png, a.png, ogen.png, klein.png, e.png, o.png, dicht.png, blij.png>

Legt elke foto precies op de basis, maakt licht en kleur gelijk en bewaart alleen het deel dat beweegt
(mond en kin, of ogen) met een zachte rand. Verandert het gezicht zelf niet. Nodig: opencv-python-headless, pillow.
"""
import sys, pathlib, cv2, numpy as np
from PIL import Image
SRC = pathlib.Path(sys.argv[1]); UIT = pathlib.Path(__file__).resolve().parents[1] / 'oefenstof' / 'noor'; UIT.mkdir(parents=True, exist_ok=True)
B = cv2.imread(str(SRC / 'basis.png')); H, W = B.shape[:2]; K = W / 1254; MAAT = 720
def masker(soort):
    m = np.zeros((H, W), np.uint8); p = lambda *q: tuple(int(v * K) for v in q)
    if soort == 'ogen':
        for x in (554, 736): cv2.ellipse(m, p(x, 378), p(66, 42), 0, 0, 360, 255, -1)
        z = 9
    else:
        cv2.ellipse(m, p(650, 610), p(178, 142), 0, 0, 360, 255, -1); m[:int(505 * K)] = 0; z = 13
    return cv2.GaussianBlur(m, (0, 0), z * K).astype(np.float32) / 255
def lijn_uit(f, soort):
    """Verschuiving meten op een deel dat niet beweegt, dichtbij de laag."""
    y0, y1, x0, x1 = [int(v * K) for v in ((170, 330, 500, 790) if soort == 'ogen' else (340, 505, 480, 810))]
    g = lambda i: np.float32(cv2.cvtColor(i[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY))
    (dx, dy), _ = cv2.phaseCorrelate(g(B), g(f), cv2.createHanningWindow((x1 - x0, y1 - y0), cv2.CV_32F))
    if max(abs(dx), abs(dy)) > 12 * K: print('  let op: foto staat', round(dx), round(dy), 'pixels anders; controleer')
    f = cv2.warpAffine(f, np.float32([[1, 0, -dx], [0, 1, -dy]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    kleur = B[y0:y1, x0:x1].reshape(-1, 3).mean(0) - f[y0:y1, x0:x1].reshape(-1, 3).mean(0)
    return np.clip(f.astype(np.float32) + kleur, 0, 255), (dx, dy)
Image.fromarray(cv2.cvtColor(B, cv2.COLOR_BGR2RGB)).resize((MAAT, MAAT), Image.LANCZOS).save(UIT / 'basis.webp', quality=86)
for n in ('a', 'klein', 'e', 'o', 'dicht', 'blij', 'ogen'):
    f = SRC / (n + '.png')
    if not f.exists(): print(n, 'ontbreekt nog'); continue
    i = cv2.imread(str(f)); i = cv2.resize(i, (W, H), interpolation=cv2.INTER_AREA) if i.shape[:2] != (H, W) else i
    i, d = lijn_uit(i, n); a = masker(n)
    rgba = np.dstack([cv2.cvtColor(i.astype(np.uint8), cv2.COLOR_BGR2RGB), (a * 255).astype(np.uint8)])
    Image.fromarray(rgba, 'RGBA').resize((MAAT, MAAT), Image.LANCZOS).save(UIT / (n + '.webp'), quality=86); print(n, 'klaar, verschuiving', [round(v, 1) for v in d])
