# Macht aus den nummerierten Vorlagen (001.jpeg ... wie in der Rezepttabelle) die Bilder der Seite.
# Aufruf: python3 werkzeug/bilder.py <Ordner mit Vorlagen> werkzeug/bilder-nummern.json bilder
# Schneidet jedes Bild auf das Gericht zu (Seitenverhältnis 160:110) und speichert es groß und klein unter der Rezeptkennung.
import sys, json, os
from PIL import Image
src, mapf, out = sys.argv[1:4]
m = json.load(open(mapf))
os.makedirs(out + '/klein', exist_ok=True)
RATIO = 160 / 110
for n, rid in sorted(m.items(), key=lambda x: int(x[0])):
    im = Image.open('%s/%03d.jpeg' % (src, int(n))).convert('RGB')
    rand = sorted(im.crop((0, 0, 1200, 12)).convert('L').getdata())
    if rand[len(rand) // 2] < 250:  # Hintergrund nicht weiß: aufhellen, bis er weiß ist
        px = [im.getpixel(p) for p in ((5, 5), (1194, 5), (5, 1194), (1194, 1194))]
        im = Image.merge('RGB', [ch.point(lambda v, g=min(p[i] for p in px) - 5: min(255, round(v * 255 / g))) for i, ch in enumerate(im.split())])
    bw = im.convert('L').point(lambda v: 255 if v < 238 else 0)
    l, t, r, b = bw.getbbox()
    w, h = r - l, b - t
    cw = max(w * 1.16, h * 1.16 * RATIO, 800)
    ch = cw / RATIO
    cx, cy = (l + r) / 2, (t + b) / 2
    box = [round(cx - cw / 2), round(cy - ch / 2)]
    cw, ch = round(cw), round(ch)
    canvas = Image.new('RGB', (cw, ch), 'white')
    canvas.paste(im, (-box[0], -box[1]))
    gw = min(800, cw)
    canvas.resize((gw, round(gw / RATIO)), Image.LANCZOS).save('%s/%s.jpg' % (out, rid), quality=78, optimize=True, progressive=True)
    canvas.resize((480, 330), Image.LANCZOS).save('%s/klein/%s.jpg' % (out, rid), quality=78, optimize=True, progressive=True)
