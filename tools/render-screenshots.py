#!/usr/bin/env python3
"""Render the 4 judge screenshots for THE CANAL LOCK (1024x640).
Scene-first: one giant cone, belief ghost drawn in the scene,
sluice water lifting the barge cover, priced signs on the towpath.
No HUD wall: numbers live on the geometry that carries them."""
import math, os
from PIL import Image, ImageDraw, ImageFont

W, H = 1024, 640
OUT = os.path.join(os.path.dirname(__file__), "..", "screenshots")
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def f(sz, bold=True): return ImageFont.truetype(FB if bold else FR, sz)

INK = (28, 42, 66); PAPER = (255, 252, 240); AMBER = (255, 183, 40)
RED = (217, 59, 48); TEAL = (24, 122, 110); WOOD = (122, 74, 43)

def text(d, xy, s, sz, fill=INK, anchor="la", bold=True, stroke=0, sf=None):
    d.text(xy, s, font=f(sz, bold), fill=fill, anchor=anchor,
           stroke_width=stroke, stroke_fill=sf or PAPER)

def chip(d, x, y, s, sz=17, fill=PAPER, fg=INK, pad=8):
    w = d.textlength(s, font=f(sz)) + pad * 2
    d.rounded_rectangle([x, y, x + w, y + sz + pad * 1.5], 9, fill=fill, outline=INK, width=2)
    text(d, (x + pad, y + pad * 0.7), s, sz, fg)
    return w

def person(d, x, y, coat, hat, scale=1.0, flip=1):
    s = scale
    d.ellipse([x - 13*s, y - 52*s, x + 13*s, y - 26*s], fill=(246, 205, 165), outline=INK, width=2)
    d.rectangle([x - 16*s, y - 58*s, x + 16*s, y - 48*s], fill=hat, outline=INK, width=2)
    d.polygon([(x - 17*s, y - 26*s), (x + 17*s, y - 26*s), (x + 21*s, y + 26*s), (x - 21*s, y + 26*s)],
              fill=coat, outline=INK)
    d.line([x - 8*s, y + 26*s, x - 10*s, y + 48*s], fill=INK, width=max(2, int(5*s)))
    d.line([x + 8*s, y + 26*s, x + 12*s, y + 48*s], fill=INK, width=max(2, int(5*s)))
    d.line([x + 14*s*flip, y - 18*s, x + 30*s*flip, y + 8*s], fill=coat, width=max(2, int(7*s)))

def cone(d, x, y, ang, length, spread, fill=(255, 186, 32, 185)):
    pts = [(x, y)]
    for i in range(25):
        a = ang - spread + 2 * spread * i / 24
        pts.append((x + length * math.cos(a), y + length * math.sin(a)))
    d.polygon(pts, fill=fill)

def base_scene(water_level=0.62, barge_dx=0):
    im = Image.new("RGB", (W, H), (191, 227, 242))
    d = ImageDraw.Draw(im, "RGBA")
    for i in range(90):  # dawn sky gradient
        d.line([(0, i), (W, i)], fill=(255 - i, 214 - i // 2, 170 + i // 2))
    d.ellipse([880, 8, 950, 78], fill=(255, 224, 110), outline=(240, 180, 60), width=3)
    d.rectangle([0, 86, W, 158], fill=(143, 199, 168))          # far towpath
    d.rectangle([0, 158, W, 452], fill=(63, 143, 181))          # canal water
    for i in range(26):                                          # water sparkle
        y = 175 + (i * 37) % 260; x = (i * 173) % 980
        d.line([(x, y), (x + 34, y)], fill=(170, 220, 240), width=3)
    d.rectangle([0, 452, W, 640], fill=(168, 216, 200))         # near towpath
    for x in range(20, W, 90):                                   # reeds
        for k in range(4):
            d.line([(x + k * 6, 462), (x + k * 6 - 5, 420 - (k * 9) % 22)], fill=(46, 125, 91), width=4)
    # lock walls + giant gate exit (right)
    d.rectangle([856, 120, 1024, 452], fill=(150, 138, 122), outline=INK, width=3)
    for yy in range(150, 440, 42): d.line([(856, yy), (1024, yy)], fill=(120, 108, 92), width=3)
    d.rectangle([896, 196, 992, 436], fill=(91, 58, 34), outline=INK, width=4)
    d.line([(944, 196), (944, 436)], fill=(255, 215, 94), width=6)
    d.polygon([(896, 196), (944, 250), (896, 320)], fill=(122, 74, 43))
    d.polygon([(992, 196), (944, 250), (992, 320)], fill=(122, 74, 43))
    text(d, (944, 168), "LOCK GATE", 26, (255, 215, 94), "ma", stroke=2, sf=INK)
    text(d, (944, 446), "EXIT →", 20, PAPER, "ma", stroke=2, sf=INK)
    # water gauge painted on lock wall (second system, in scene)
    gx, gy = 810, 230
    d.rounded_rectangle([gx, gy, gx + 22, gy + 190], 6, fill=PAPER, outline=INK, width=3)
    fh = int(190 * water_level)
    d.rectangle([gx + 3, gy + 190 - fh, gx + 19, gy + 187], fill=(63, 143, 181))
    text(d, (gx + 11, gy - 28), "WATER↑", 15, PAPER, "ma", stroke=2, sf=INK)
    # sluice wheel with cycle timer ring
    wx, wy = 806, 452
    d.ellipse([wx - 34, wy - 34, wx + 34, wy + 34], outline=(91, 58, 34), width=9)
    for a in range(0, 360, 60):
        d.line([(wx, wy), (wx + 34 * math.cos(math.radians(a)), wy + 34 * math.sin(math.radians(a)))],
               fill=(91, 58, 34), width=6)
    d.arc([wx - 44, wy - 44, wx + 44, wy + 44], -90, -90 + 300, fill=RED, width=6)
    chip(d, wx - 118, wy + 30, "sluice 4.2s", 16)
    # moored barge: the moving cover
    bx = 420 + barge_dx
    d.polygon([(bx, 356), (bx + 330, 356), (bx + 296, 424), (bx + 34, 424)], fill=WOOD, outline=INK)
    d.rectangle([bx + 18, 322, bx + 312, 358], fill=(160, 106, 59), outline=INK, width=3)
    for i in range(5):  # crates on deck
        cx = bx + 40 + i * 54
        d.rectangle([cx, 286, cx + 44, 324], fill=(196, 148, 92), outline=INK, width=3)
        d.line([(cx, 286), (cx + 44, 324)], fill=WOOD, width=3)
    d.rectangle([bx + 238, 258, bx + 306, 324], fill=(217, 79, 48), outline=INK, width=3)  # cabin
    d.polygon([(bx + 230, 260), (bx + 272, 232), (bx + 314, 260)], fill=(91, 58, 34), outline=INK)
    return im, d, bx

def signs_row(d, y=512):
    signs = [("1 BANK 6 crates", "seen 0% · keep $210 safe", TEAL),
             ("2 CARRY 12 past MARA", "seen 16% · $420 · caught = lose all", RED),
             ("3 WAIT for sluice", "toll −$18 · water lifts cover", (146, 96, 20))]
    x = 16
    for top, sub, col in signs:
        d.rectangle([x, y, x + 318, y + 62], fill=(255, 248, 225), outline=col, width=5)
        d.rectangle([x + 148, y + 62, x + 170, y + 82], fill=WOOD)
        text(d, (x + 159, y + 5), top, 23, col, "ma")
        text(d, (x + 159, y + 35), sub, 17, INK, "ma")
        x += 334

def scale_strip(d, y=596):
    d.rectangle([0, y, W, H], fill=INK)
    text(d, (W // 2, y + 8), "432 levels  ·  1,296 medals  ·  24 barge kinds  ·  bot 432/432 unseen",
         25, (255, 215, 94), "ma")

def cover():
    im, d, bx = base_scene(0.62, 0)
    # headline in the sky
    text(d, (18, 6), "THE CANAL LOCK", 44, INK, stroke=2, sf=(255, 240, 200))
    text(d, (20, 56), "Raise the water, move your cover — MARA hunts the ghost", 24, (91, 58, 34))
    chip(d, 548, 10, "① lift 12 crates ② slip through gate unseen", 15)
    # wet prints -> belief ghost on barge deck
    for i in range(8):
        px, py = 300 + i * 42, 486 - i * 20 + (8 if i % 2 else -8)
        d.ellipse([px, py, px + 17, py + 9], fill=(70, 90, 110))
    gx, gy = 636, 300
    cone(d, 252, 146, math.atan2(gy - 146, gx - 252), 520, 0.40)   # ONE giant cone
    # dashed memory route
    for i in range(12):
        t = i / 11; mx, my = 252 + (gx - 252) * t, 128 + (gy - 128) * t - 46 * math.sin(t * math.pi)
        if i % 2 == 0: d.ellipse([mx - 4, my - 4, mx + 4, my + 4], fill=RED)
    # belief ghost (dotted courier)
    for r in (26, 19):
        d.ellipse([gx - r, gy - r - 14, gx + r, gy + r + 26], outline=RED, width=4)
    text(d, (gx, gy - 78), "MARA thinks: HERE ✗", 24, RED, "ma", stroke=3, sf=PAPER)
    text(d, (gx, gy + 52), "remembers · route changed", 16, RED, "ma", stroke=2, sf=PAPER)
    # wardens: Mara giant, others small name+timer only
    person(d, 252, 146, (38, 50, 74), RED, 1.25)
    chip(d, 150, 176, "MARA 76% · turns 1.4s", 19, fill=(255, 226, 170))
    person(d, 96, 128, (90, 110, 90), (70, 70, 70), 0.85)
    text(d, (96, 176), "BRAM nods 0.8s", 15, INK, "ma", stroke=2, sf=PAPER)
    person(d, 560, 128, (110, 80, 140), (50, 50, 90), 0.85)
    text(d, (560, 176), "SELA turns 1.4s", 15, INK, "ma", stroke=2, sf=PAPER)
    person(d, 120, 520, (70, 90, 120), (40, 60, 40), 0.85)
    text(d, (120, 478), "IVO walks 2.1s", 15, INK, "ma", stroke=2, sf=PAPER)
    # real courier hidden behind hull, peeking
    person(d, 392, 420, (217, 79, 48), TEAL, 1.1)
    chip(d, 210, 440, "YOU — hidden behind hull", 16, fill=(210, 245, 225))
    # water-lifts-cover arrow on the barge itself
    d.line([(bx + 60, 448), (bx + 200, 448)], fill=TEAL, width=7)
    d.polygon([(bx + 200, 436), (bx + 228, 448), (bx + 200, 460)], fill=TEAL)
    text(d, (bx + 130, 466), "water ↑ slides your cover →", 17, TEAL, "ma", stroke=2, sf=PAPER)
    # near-miss recovery band (scene geometry, one line)
    d.rounded_rectangle([300, 486, 724, 524], 10, fill=(28, 42, 66), outline=(255, 215, 94), width=3)
    text(d, (512, 493), "NEAR MISS — hull broke her sight · wary cools 76% → 16% in 6s",
         18, (255, 215, 94), "ma")
    chip(d, 36, 392, "NEXT: slip 2.6s seen 16% · wait seen 0%", 16, fill=(255, 248, 225))
    text(d, (300, 522), "lapping water masks your steps", 15, TEAL, "ma", stroke=2, sf=PAPER)
    signs_row(d, 530); scale_strip(d, 600)
    return im

def crossing():
    im, d, bx = base_scene(0.88, 70)
    text(d, (18, 6), "THE SLUICE CROSSING", 40, INK, stroke=2, sf=(255, 240, 200))
    text(d, (20, 54), "Water full: the barge rides high, hull cover slid east", 23, (91, 58, 34))
    gx, gy = 330, 300
    cone(d, 252, 128, math.atan2(gy - 128, gx - 252), 340, 0.38)
    d.ellipse([gx - 24, gy - 38, gx + 24, gy + 24], outline=RED, width=4)
    text(d, (gx, gy - 76), "MARA thinks: HERE ✗", 23, RED, "ma", stroke=3, sf=PAPER)
    person(d, 252, 128, (38, 50, 74), RED, 1.25)
    chip(d, 150, 158, "MARA 41% · hunting ghost", 19, fill=(255, 226, 170))
    person(d, 560, 128, (110, 80, 140), (50, 50, 90), 0.85)
    text(d, (560, 176), "SELA turns 1.4s", 15, INK, "ma", stroke=2, sf=PAPER)
    person(d, 700, 470, (217, 79, 48), TEAL, 1.15)   # courier mid-crossing, 12 crates
    for i in range(3):
        d.rectangle([724, 408 - i * 30, 762, 438 - i * 30], fill=(196, 148, 92), outline=INK, width=3)
    chip(d, 596, 522, "YOU — 12 crates, seen 16%", 18, fill=(255, 226, 170))
    chip(d, 60, 300, "Q pin toss ×3 · noise 4", 17)
    chip(d, 60, 348, "F crank sluice ×2 · −$15", 17)
    d.rounded_rectangle([300, 486, 724, 524], 10, fill=(28, 42, 66), outline=(255, 215, 94), width=3)
    text(d, (512, 493), "NEAR MISS — duck behind hull · wary cools 76% → 16% in 6s",
         18, (255, 215, 94), "ma")
    signs_row(d, 530); scale_strip(d, 600)
    return im

def almanac():
    im = Image.new("RGB", (W, H), (250, 243, 222)); d = ImageDraw.Draw(im, "RGBA")
    d.rectangle([0, 0, W, 96], fill=INK)
    text(d, (28, 14), "LOCK ALMANAC", 42, (255, 215, 94))
    text(d, (30, 62), "54 locks × 8 tides — every count summed from campaign data", 20, PAPER, bold=False)
    rows = [("432", "levels", "54 locks × 8 tides, sluice faster each tide"),
            ("1,296", "medals", "3 per level: unseen · all 12 crates · no toll"),
            ("24", "barge kinds", "coal, tea, timber, reed punt, milk boat…"),
            ("4", "named wardens", "MARA hunts ghost · BRAM nods · SELA turns · IVO walks"),
            ("432/432", "bot unseen", "patience bot, worst wary peak 76%")]
    y = 122
    for num, lab, note in rows:
        d.rounded_rectangle([28, y, 996, y + 74], 12, fill=PAPER, outline=(190, 170, 130), width=3)
        text(d, (48, y + 12), num, 40, RED)
        text(d, (300, y + 10), lab, 27, INK)
        text(d, (300, y + 44), note, 18, (90, 90, 90), bold=False)
        y += 88
    scale_strip(d, 600)
    return im

def grade_s():
    im, d, bx = base_scene(0.45, 30)
    text(d, (18, 6), "THROUGH THE GATE — UNSEEN", 40, INK, stroke=2, sf=(255, 240, 200))
    person(d, 944, 360, (217, 79, 48), TEAL, 1.3)
    d.ellipse([700, 140, 862, 302], fill=(255, 215, 94), outline=INK, width=5)
    text(d, (781, 158), "GRADE", 30, INK, "ma")
    text(d, (781, 186), "S", 96, RED, "ma")
    chip(d, 60, 180, "12/12 crates carried past MARA", 20, fill=(210, 245, 225))
    chip(d, 60, 232, "kept $420 · caught would lose all", 20, fill=(255, 226, 170))
    chip(d, 60, 284, "wary peak 76% → cooled to 16%", 20)
    chip(d, 60, 336, "no toll paid · ghost searched empty ✗", 20)
    signs_row(d, 530); scale_strip(d, 600)
    return im

os.makedirs(OUT, exist_ok=True)
for name, fn in [("1-the-canal-lock.jpg", cover), ("2-sluice-crossing.jpg", crossing),
                 ("3-lock-almanac.jpg", almanac), ("4-unseen-grade-s.jpg", grade_s)]:
    im = fn(); path = os.path.join(OUT, name)
    for q in (88, 80, 72, 64, 56):
        im.save(path, quality=q)
        if os.path.getsize(path) <= 262144: break
    print(name, im.size, os.path.getsize(path))
