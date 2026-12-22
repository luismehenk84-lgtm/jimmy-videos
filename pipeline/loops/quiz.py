#!/usr/bin/env python3
"""Nur 1 % schaffen alle 10: 10-question play-along quiz with 3 s countdown each.
usage: quiz.py QUESTIONS.json OUTDIR  -> OUTDIR/frames.mp4, OUTDIR/sfx.wav
QUESTIONS.json: {"title":"...", "hue":0.6, "q":[{"f":"Frage?","a":["A","B","C"],"r":1}, ...10]}"""
import sys, json, math, os, subprocess, colorsys, wave
import numpy as np, cairocffi as cairo

Q = json.load(open(sys.argv[1])); OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
W, H, FPS = 1080, 1920, 30
QT, RV = 3.0, 1.1          # countdown, reveal
SEG = QT + RV
N = len(Q['q']); END = 3.0
TOTAL = N * SEG + END
HUE = Q.get('hue', 0.62)

def col(h, l=.55, s=.85): return colorsys.hls_to_rgb(h % 1, l, s)
def font(ctx, size, bold=True):
    ctx.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL); ctx.set_font_size(size)
def ctext(ctx, s, x, y, size, rgb=(1, 1, 1), outline=0):
    font(ctx, size); e = ctx.text_extents(s); ctx.move_to(x - e[2] / 2 - e[0], y)
    if outline:
        ctx.text_path(s); ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(outline); ctx.stroke_preserve(); ctx.set_source_rgb(*rgb); ctx.fill()
    else: ctx.set_source_rgb(*rgb); ctx.show_text(s)
def wrap(ctx, s, size, maxw):
    font(ctx, size); words = s.split(); lines = ['']
    for w in words:
        test = (lines[-1] + ' ' + w).strip()
        if ctx.text_extents(test)[2] > maxw and lines[-1]: lines.append(w)
        else: lines[-1] = test
    return lines
def rrect(ctx, x, y, w, h, r):
    ctx.new_path(); ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0); ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi); ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); ctx.close_path()

surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); ctx = cairo.Context(surf)
bg = cairo.LinearGradient(0, 0, 0, H); c1 = col(HUE, .16, .6); c2 = col(HUE + .08, .05, .5)
bg.add_color_stop_rgb(0, *c1); bg.add_color_stop_rgb(1, *c2)
tmp = os.path.join(OUT, 'frames.tmp.mp4')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
LET = 'ABC'
for fi in range(int(TOTAL * FPS)):
    t = fi / FPS
    ctx.set_source(bg); ctx.paint()
    ctext(ctx, Q.get('title', 'NUR 1 % SCHAFFEN'), 540, 210, 70, (1, 1, 1), 10)
    ctext(ctx, 'ALLE 10 RICHTIG', 540, 295, 70, (1, .82, .1), 10)
    qi = int(t // SEG)
    if qi < N:
        q = Q['q'][qi]; lt = t - qi * SEG; rev = lt >= QT
        # progress dots
        for i in range(N):
            ctx.new_path(); ctx.arc(540 + (i - (N - 1) / 2) * 62, 390, 14 if i == qi else 10, 0, math.tau)
            ctx.set_source_rgb(*((1, .82, .1) if i == qi else (.9, .9, .95) if i < qi else (.35, .37, .45))); ctx.fill()
        ctext(ctx, f'Frage {qi + 1} von {N}', 540, 470, 40, (.8, .85, 1))
        # question (pop in)
        k = min(1, lt / .18); sc = .85 + .15 * k
        lines = wrap(ctx, q['f'], 64, 900)
        y0 = 640 - (len(lines) - 1) * 40
        ctx.save(); ctx.translate(540, 620); ctx.scale(sc, sc); ctx.translate(-540, -620)
        for i, l in enumerate(lines): ctext(ctx, l, 540, y0 + i * 80, 64, (1, 1, 1), 8)
        ctx.restore()
        # options
        for i, a in enumerate(q['a']):
            y = 860 + i * 175; ok = i == q['r']
            ak = min(1, max(0, (lt - .1 - i * .08) / .15))
            if ak <= 0: continue
            x = 110 + (1 - ak) * 60
            fill = (.16, .72, .36) if (rev and ok) else (.18, .19, .26) if rev else col(HUE, .3, .4)
            rrect(ctx, x, y, 860, 140, 34); ctx.set_source_rgb(*fill); ctx.fill_preserve()
            ctx.set_line_width(5); ctx.set_source_rgb(*((1, 1, 1) if (rev and ok) else col(HUE, .6, .7))); ctx.stroke()
            ctx.new_path(); ctx.arc(x + 75, y + 70, 42, 0, math.tau); ctx.set_source_rgba(1, 1, 1, .15); ctx.fill()
            ctext(ctx, LET[i], x + 75, y + 87, 48, (1, 1, 1))
            al = (1, 1, 1) if (not rev or ok) else (.55, .57, .65)
            for j, l in enumerate(wrap(ctx, a, 50, 640)[:2]):
                font(ctx, 50); ctx.move_to(x + 145, y + 87 + (j - (len(wrap(ctx, a, 50, 640)[:2]) - 1) / 2) * 56); ctx.set_source_rgb(*al); ctx.show_text(l)
            if rev and ok: ctext(ctx, 'RICHTIG', x + 760, y + 84, 34, (1, 1, 1))
        # countdown ring
        if not rev:
            rem = QT - lt; frac = rem / QT
            ctx.new_path(); ctx.set_line_width(16); ctx.set_source_rgba(1, 1, 1, .15); ctx.arc(540, 1500, 80, 0, math.tau); ctx.stroke()
            ctx.new_path(); ctx.set_source_rgb(*((1, .3, .3) if rem < 1 else (1, .82, .1))); ctx.arc(540, 1500, 80, -math.pi / 2, -math.pi / 2 + math.tau * frac); ctx.stroke()
            ctext(ctx, str(int(math.ceil(rem))), 540, 1528, 80, (1, 1, 1))
        else:
            ctext(ctx, 'Punkt für dich?', 540, 1520, 50, (.8, .85, 1))
    else:
        lt = t - N * SEG; k = min(1, lt / .3)
        ctext(ctx, 'Wie viele', 540, 860, int(100 * (.7 + .3 * k)), (1, 1, 1), 12)
        ctext(ctx, 'hattest du?', 540, 980, int(100 * (.7 + .3 * k)), (1, .82, .1), 12)
        ctext(ctx, 'Schreib deine Punkte in die Kommentare!', 540, 1160, 42, (1, 1, 1), 7)
        ctext(ctx, '10/10 = Genie   7/10 = stark   5/10 = okay', 540, 1260, 38, (.8, .85, 1))
    ff.stdin.write(bytes(surf.get_data()))
ff.stdin.close(); ff.wait(); os.replace(tmp, os.path.join(OUT, 'frames.mp4'))

# sound: tick each second of countdown, ding on reveal, tiny whoosh on new question, outro chord
SR = 44100; out = np.zeros(int(SR * TOTAL))
def add(t, s, g):
    i = int(t * SR); n = min(len(s), len(out) - i)
    if n > 0: out[i:i + n] += s[:n] * g
x = lambda d: np.arange(int(SR * d)) / SR
for qi in range(N):
    t0 = qi * SEG
    for s in range(3):
        xx = x(.06); add(t0 + s, np.sin(2 * np.pi * (1500 if s < 2 else 1900) * xx) * np.exp(-xx * 70), .35)
    xx = x(.9)
    for f in (880, 1318.5): add(t0 + QT, np.sin(2 * np.pi * f * xx) * np.exp(-xx * 5), .3)
    xx = x(.2); add(t0, np.random.randn(len(xx)) * np.exp(-((xx - .08) / .05) ** 2) * .5, .12)
for j, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
    xx = x(1.4 if j == 3 else .35); add(N * SEG + j * .12, (np.sin(2 * np.pi * f * xx) + .3 * np.sin(4 * np.pi * f * xx)) * np.exp(-xx * (3 if j == 3 else 8)), .3)
out = out / np.abs(out).max() * .85
w = wave.open(os.path.join(OUT, 'sfx.wav'), 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('done', TOTAL)
