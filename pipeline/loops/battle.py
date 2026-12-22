#!/usr/bin/env python3
"""Kugel-Battle: country balls bounce inside a rotating ring with a gap. Out = eliminated. Last ball wins.
usage: battle.py OUTDIR SEED [Land1,Land2,...]  -> OUTDIR/frames.mp4 (silent), OUTDIR/events.json"""
import sys, json, math, os, subprocess, random
import numpy as np, cairocffi as cairo

OUT, SEED = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 7
os.makedirs(OUT, exist_ok=True)
W, H, FPS = 1080, 1920, 30
CX, CY = 540, 1060
R0 = 430
BR = 42
SUB = 8
FLAGS = {  # name: (orientation, colors) or special
 'Deutschland': ('h', ['#111111', '#dd0000', '#ffce00']), 'Frankreich': ('v', ['#0055a4', '#ffffff', '#ef4135']),
 'Italien': ('v', ['#009246', '#ffffff', '#ce2b37']), 'Österreich': ('h', ['#ed2939', '#ffffff', '#ed2939']),
 'Niederlande': ('h', ['#ae1c28', '#ffffff', '#21468b']), 'Belgien': ('v', ['#111111', '#fdda24', '#ef3340']),
 'Polen': ('h', ['#ffffff', '#dc143c']), 'Ukraine': ('h', ['#0057b7', '#ffd700']),
 'Spanien': ('h', ['#aa151b', '#f1bf00', '#f1bf00', '#aa151b']), 'Irland': ('v', ['#169b62', '#ffffff', '#ff883e']),
 'Schweden': ('cross', ['#006aa7', '#fecc00']), 'Schweiz': ('swiss', ['#da291c', '#ffffff']),
 'Japan': ('dot', ['#ffffff', '#bc002d']), 'Dänemark': ('cross', ['#c8102e', '#ffffff']),
 'Ungarn': ('h', ['#ce2939', '#ffffff', '#477050']), 'Rumänien': ('v', ['#002b7f', '#fcd116', '#ce1126']),
 'Litauen': ('h', ['#fdb913', '#006a44', '#c1272d']), 'Estland': ('h', ['#0072ce', '#111111', '#ffffff']),
 'Bulgarien': ('h', ['#ffffff', '#00966e', '#d62612']), 'Luxemburg': ('h', ['#ed2939', '#ffffff', '#00a1de']),
 'Finnland': ('cross', ['#ffffff', '#002f6c']), 'Kolumbien': ('h', ['#fcd116', '#fcd116', '#003893', '#ce1126']),
 'Nigeria': ('v', ['#008751', '#ffffff', '#008751']), 'Peru': ('v', ['#d91023', '#ffffff', '#d91023']),
 'Elfenbeinküste': ('v', ['#f77f00', '#ffffff', '#009e60']), 'Mali': ('v', ['#14b53a', '#fcd116', '#ce1126']),
 'Bolivien': ('h', ['#d52b1e', '#f9e300', '#007934']), 'Armenien': ('h', ['#d90012', '#0033a0', '#f2a800']),
 'Indonesien': ('h', ['#ce1126', '#ffffff']), 'Thailand': ('h', ['#a51931', '#f4f5f8', '#2d2a4a', '#2d2a4a', '#f4f5f8', '#a51931']),
 'Gabun': ('h', ['#009e60', '#fcd116', '#3a75c4']), 'Sierra Leone': ('h', ['#1eb53a', '#ffffff', '#0072c6']),
}
# Auto-seed: pick a seed whose race ends between 18 and 40 s (tries SEED, SEED+1000, ...)
import io, contextlib
_M1, _M2 = '# ---------- ' + 'simulate', '# ---------- ' + 'render'
_SRC = open(__file__).read().split(_M1 + ' ----------')[1].split(_M2 + ' ----------')[0]
for _try in range(30):
    rng = random.Random(SEED)
    NAMES = rng.sample(list(FLAGS), rng.randint(12, 16)) if len(sys.argv) < 4 else sys.argv[3].split(',')
    _g = dict(globals())
    with contextlib.redirect_stdout(io.StringIO()): exec(_SRC, _g)
    if _g['winner'] and 18 <= _g['end_t'] <= 40: break
    SEED += 1000
print('using seed', SEED)
rng = random.Random(SEED)
NAMES = rng.sample(list(FLAGS), rng.randint(12, 16)) if len(sys.argv) < 4 else sys.argv[3].split(',')

def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

# ---------- simulate ----------
balls = []
for i, n in enumerate(NAMES):
    a = rng.random() * math.tau; d = rng.random() * 220
    balls.append(dict(n=n, x=CX + math.cos(a) * d, y=CY + math.sin(a) * d - 60, vx=rng.uniform(-260, 260), vy=rng.uniform(-200, 120), alive=True, out_t=None, gone=False))
G = 1100.0
dt = 1 / FPS / SUB
t = 0.0
frames = []
events = []  # (t, kind, name)
winner = None
end_t = None
rot = 0.0
while True:
    # ring dynamics: gap widens + speeds up over time so it ends in ~45 s
    gap = 0.13 + min(0.6, t * 0.011)
    om = 0.9 + t * 0.012
    R = R0
    for _ in range(SUB):
        rot += om * dt
        alive = [b for b in balls if b['alive']]
        for b in balls:
            if b['gone']: continue
            b['vy'] += G * dt; b['x'] += b['vx'] * dt; b['y'] += b['vy'] * dt
            if not b['alive']:
                if b['y'] > H + 200: b['gone'] = True
                continue
            dx, dy = b['x'] - CX, b['y'] - CY; d = math.hypot(dx, dy)
            if d + BR > R:
                ang = (math.atan2(dy, dx) - rot) % math.tau
                in_gap = ang < gap or ang > math.tau - 0.02
                if in_gap and len(alive) > 1:
                    if d > R + BR * 0.2:
                        b['alive'] = False; b['out_t'] = t; events.append((round(t, 3), 'out', b['n']))
                else:
                    nx, ny = dx / d, dy / d; vn = b['vx'] * nx + b['vy'] * ny
                    if vn > 0:
                        b['vx'] -= 2 * vn * nx; b['vy'] -= 2 * vn * ny
                        sp = math.hypot(b['vx'], b['vy']); boost = max(1.0, 760 / max(sp, 1))
                        b['vx'] *= min(boost, 1.25); b['vy'] *= min(boost, 1.25)
                        tx, ty = -ny, nx; b['vx'] += tx * om * R * 0.08; b['vy'] += ty * om * R * 0.08
                        events.append((round(t, 3), 'bounce', b['n']))
                    b['x'] = CX + nx * (R - BR); b['y'] = CY + ny * (R - BR)
        # ball-ball
        al = [b for b in balls if b['alive']]
        for i in range(len(al)):
            for j in range(i + 1, len(al)):
                a, c = al[i], al[j]; dx, dy = c['x'] - a['x'], c['y'] - a['y']; d = math.hypot(dx, dy)
                if 0 < d < 2 * BR:
                    nx, ny = dx / d, dy / d; ov = 2 * BR - d
                    a['x'] -= nx * ov / 2; a['y'] -= ny * ov / 2; c['x'] += nx * ov / 2; c['y'] += ny * ov / 2
                    rv = (c['vx'] - a['vx']) * nx + (c['vy'] - a['vy']) * ny
                    if rv < 0:
                        a['vx'] += rv * nx; a['vy'] += rv * ny; c['vx'] -= rv * nx; c['vy'] -= rv * ny
                        events.append((round(t, 3), 'clack', a['n']))
        t += dt
    alive = [b for b in balls if b['alive']]
    frames.append(dict(t=t, rot=rot, gap=gap, R=R, balls=[(b['n'], b['x'], b['y'], b['alive'], b['out_t']) for b in balls if not b['gone']], alive=[b['n'] for b in alive]))
    if len(alive) == 1 and winner is None:
        winner = alive[0]['n']; end_t = t; events.append((round(t, 3), 'win', winner))
    if winner and t > end_t + 3.5: break
    if t > 75: break  # safety
print('winner', winner, 'at', round(end_t or -1, 1), 's; frames', len(frames))

# ---------- render ----------
def flag(ctx, name, x, y, r):
    kind, cols = FLAGS[name]
    ctx.save(); ctx.arc(x, y, r, 0, math.tau); ctx.clip()
    if kind in ('h', 'v'):
        n = len(cols)
        for i, c in enumerate(cols):
            ctx.set_source_rgb(*hexrgb(c))
            if kind == 'h': ctx.rectangle(x - r, y - r + 2 * r * i / n, 2 * r, 2 * r / n + 1)
            else: ctx.rectangle(x - r + 2 * r * i / n, y - r, 2 * r / n + 1, 2 * r)
            ctx.fill()
    elif kind == 'cross':
        ctx.set_source_rgb(*hexrgb(cols[0])); ctx.paint(); ctx.set_source_rgb(*hexrgb(cols[1]))
        ctx.rectangle(x - r * 0.35, y - r, r * 0.3, 2 * r); ctx.rectangle(x - r, y - r * 0.15, 2 * r, r * 0.3); ctx.fill()
    elif kind == 'swiss':
        ctx.set_source_rgb(*hexrgb(cols[0])); ctx.paint(); ctx.set_source_rgb(*hexrgb(cols[1]))
        ctx.rectangle(x - r * 0.12, y - r * 0.5, r * 0.24, r); ctx.rectangle(x - r * 0.5, y - r * 0.12, r, r * 0.24); ctx.fill()
    elif kind == 'dot':
        ctx.set_source_rgb(*hexrgb(cols[0])); ctx.paint(); ctx.set_source_rgb(*hexrgb(cols[1])); ctx.arc(x, y, r * 0.45, 0, math.tau); ctx.fill()
    # gloss
    g = cairo.RadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.add_color_stop_rgba(0, 1, 1, 1, 0.55); g.add_color_stop_rgba(0.5, 1, 1, 1, 0.0); g.add_color_stop_rgba(1, 0, 0, 0, 0.35)
    ctx.set_source(g); ctx.paint(); ctx.restore()
    ctx.set_line_width(3); ctx.set_source_rgb(0.05, 0.05, 0.08); ctx.arc(x, y, r, 0, math.tau); ctx.stroke()

def text(ctx, s, x, y, size, rgb=(1, 1, 1), weight=cairo.FONT_WEIGHT_BOLD, align='c', outline=0):
    ctx.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, weight); ctx.set_font_size(size)
    e = ctx.text_extents(s); xx = x - e[2] / 2 - e[0] if align == 'c' else x
    ctx.move_to(xx, y)
    if outline:
        ctx.text_path(s); ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(outline); ctx.stroke_preserve(); ctx.set_source_rgb(*rgb); ctx.fill()
    else:
        ctx.set_source_rgb(*rgb); ctx.show_text(s)

surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
ctx = cairo.Context(surf)
bg = cairo.LinearGradient(0, 0, 0, H); bg.add_color_stop_rgb(0, 0.06, 0.07, 0.16); bg.add_color_stop_rgb(1, 0.02, 0.02, 0.06)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', os.path.join(OUT, 'frames.mp4.tmp.mp4')], stdin=subprocess.PIPE)
hue0 = 0
for fi, F in enumerate(frames):
    t = F['t']
    ctx.set_source(bg); ctx.paint()
    # ring (rainbow glow), gap drawn as missing arc
    R = F['R']; rot = F['rot']; gap = F['gap']
    for wdt, alpha in ((26, 0.18), (12, 1.0)):
        ctx.set_line_width(wdt)
        steps = 90
        for k in range(steps):
            a0 = rot + gap + (math.tau - gap - 0.02) * k / steps; a1 = rot + gap + (math.tau - gap - 0.02) * (k + 1) / steps
            hcol = (k / steps + t * 0.05) % 1
            r_, g_, b_ = [0.5 + 0.5 * math.cos(math.tau * (hcol + o)) for o in (0, 0.33, 0.67)]
            ctx.set_source_rgba(r_, g_, b_, alpha); ctx.new_path(); ctx.arc(CX, CY, R, a0, a1 + 0.002); ctx.stroke()
    # balls
    for (n, x, y, alive, out_t) in ([] if (winner and t >= end_t + 0.3) else F['balls']):
        flag(ctx, n, x, y, BR)
        if not alive and out_t is not None and t - out_t < 1.2:
            text(ctx, 'RAUS!', x, y - BR - 14, 34, (1, 0.3, 0.3), outline=6)
    # header
    text(ctx, 'WELCHES LAND', CX, 230, 76, (1, 1, 1), outline=10)
    text(ctx, 'GEWINNT?', CX, 320, 76, (1, 0.82, 0.1), outline=10)
    text(ctx, f'Noch {len(F["alive"])} von {len(NAMES)} im Ring', CX, 400, 38, (0.75, 0.85, 1))
    # eliminated list (last 3)
    outs = [e for e in events if e[1] == 'out' and e[0] <= t]
    for k, e in enumerate(outs[-3:][::-1]):
        text(ctx, f'raus: {e[2]}', CX, 1640 + k * 52, 36, (1, 0.55, 0.55) if k == 0 else (0.6, 0.6, 0.7))
    if winner and t >= end_t:
        k = min(1, (t - end_t) / 0.4)
        ctx.set_source_rgba(0, 0, 0, 0.55 * k); ctx.paint()
        flag(ctx, winner, CX, CY - 60, 70 + 90 * k)
        text(ctx, 'SIEGER', CX, CY + 160, 72, (1, 0.82, 0.1), outline=10)
        text(ctx, winner.upper(), CX, CY + 250, 84, (1, 1, 1), outline=12)
        text(ctx, 'Hattest du richtig getippt?', CX, 1540, 44, (1, 1, 1), outline=8)
    elif t < 3.5:
        text(ctx, 'Tipp jetzt in die Kommentare!', CX, 1540, 42, (1, 1, 1), outline=8)
    ff.stdin.write(bytes(surf.get_data()))
ff.stdin.close(); ff.wait()
os.replace(os.path.join(OUT, 'frames.mp4.tmp.mp4'), os.path.join(OUT, 'frames.mp4'))
json.dump(dict(events=events, winner=winner, end_t=end_t, total=frames[-1]['t'], names=NAMES), open(os.path.join(OUT, 'events.json'), 'w'))
print('done', len(frames) / FPS)
