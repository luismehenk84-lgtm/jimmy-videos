#!/usr/bin/env python3
"""Wird der Ball den Ring sprengen? Ball grows a bit with every bounce until it fills the ring -> ring explodes.
usage: grow.py OUTDIR SEED -> OUTDIR/frames.mp4, OUTDIR/events.json"""
import sys, json, math, os, subprocess, random, colorsys
import cairocffi as cairo

OUT, SEED = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1
os.makedirs(OUT, exist_ok=True)
rng = random.Random(SEED)
W, H, FPS, SUB = 1080, 1920, 30, 8
CX, CY, R = 540, 1060, 430
G = 1500.0
r = 26.0
GROW = rng.uniform(1.055, 1.07)
hue0 = rng.random()
x, y = CX + rng.uniform(-80, 80), CY - 200
vx, vy = rng.uniform(-420, 420), 0.0
t, dt = 0.0, 1 / FPS / SUB
events, frames, trail = [], [], []
boom_t = None
bounces = 0
while True:
    if boom_t is None:
        for _ in range(SUB):
            vy += G * dt; x += vx * dt; y += vy * dt
            dx, dy = x - CX, y - CY; d = math.hypot(dx, dy)
            if d + r > R:
                nx, ny = dx / d, dy / d; vn = vx * nx + vy * ny
                if vn > 0:
                    vx -= 2 * vn * nx; vy -= 2 * vn * ny
                    sp = math.hypot(vx, vy)
                    if sp < 900: vx *= 900 / sp; vy *= 900 / sp
                    vx += -ny * 60 * (1 if rng.random() < .5 else -1)
                    r = min(R, r * GROW + 0.6); bounces += 1
                    events.append((round(t, 3), 'bounce', bounces))
                    if r >= R - 6:
                        boom_t = t; events.append((round(t, 3), 'boom', bounces)); break
                x, y = CX + nx * (R - r), CY + ny * (R - r)
            t += dt
    else:
        t += 1 / FPS
    trail.append((x, y, r)); trail = trail[-14:]
    frames.append((t, x, y, r, bounces, list(trail)))
    if boom_t is not None and t > boom_t + 3.2: break
    if t > 70: break
print('bounces', bounces, 'boom at', round(boom_t or -1, 1))

def text(ctx, s, x, y, size, rgb=(1, 1, 1), outline=0):
    ctx.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); ctx.set_font_size(size)
    e = ctx.text_extents(s); ctx.move_to(x - e[2] / 2 - e[0], y)
    if outline:
        ctx.text_path(s); ctx.set_source_rgb(0, 0, 0); ctx.set_line_width(outline); ctx.stroke_preserve(); ctx.set_source_rgb(*rgb); ctx.fill()
    else:
        ctx.set_source_rgb(*rgb); ctx.show_text(s)

def col(h, l=0.55, s=0.9): return colorsys.hls_to_rgb(h % 1, l, s)

surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); ctx = cairo.Context(surf)
bg = cairo.LinearGradient(0, 0, 0, H); bg.add_color_stop_rgb(0, 0.05, 0.05, 0.12); bg.add_color_stop_rgb(1, 0.01, 0.01, 0.04)
tmp = os.path.join(OUT, 'frames.tmp.mp4')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
shards = None
for (t, x, y, r, b, tr) in frames:
    ctx.set_source(bg); ctx.paint()
    sh = 0
    if boom_t is not None and t >= boom_t:
        k = t - boom_t
        if shards is None:
            shards = [(a, rng.uniform(500, 1400), rng.uniform(-6, 6)) for a in [i * math.tau / 36 for i in range(36)]]
        sh = max(0, 1 - k * 2) * 24
        ctx.save(); ctx.translate(rng.uniform(-sh, sh), rng.uniform(-sh, sh))
        for (a, sp, rot) in shards:
            d = R + sp * k; px, py = CX + math.cos(a) * d, CY + math.sin(a) * d + 900 * k * k
            ctx.save(); ctx.translate(px, py); ctx.rotate(a + rot * k)
            ctx.set_source_rgb(*col(hue0 + a / math.tau, 0.6)); ctx.rectangle(-30, -7, 60, 14); ctx.fill(); ctx.restore()
        fl = max(0, 1 - k * 3)
        ctx.set_source_rgba(1, 1, 1, 0.8 * fl); ctx.paint()
        ctx.restore()
        ctx.set_source_rgba(0, 0, 0, min(0.5, k)); ctx.paint()
        text(ctx, 'GESPRENGT!', CX, CY - 20, 110, (1, 0.85, 0.15), outline=14)
        text(ctx, f'nach {b} Aufprallen', CX, CY + 80, 56, (1, 1, 1), outline=8)
        if k > 0.8: text(ctx, 'Wie viele hattest du getippt?', CX, 1540, 46, (1, 1, 1), outline=8)
    else:
        # ring
        ctx.new_path(); ctx.set_line_width(28); ctx.set_source_rgba(*col(hue0 + t * 0.03, 0.6), 0.18); ctx.arc(CX, CY, R + 6, 0, math.tau); ctx.stroke()
        ctx.new_path(); ctx.set_line_width(12); ctx.set_source_rgb(*col(hue0 + t * 0.03, 0.62)); ctx.arc(CX, CY, R + 6, 0, math.tau); ctx.stroke()
        # trail
        for i, (tx, ty, trr) in enumerate(tr[:-1]):
            a = (i + 1) / len(tr) * 0.35
            ctx.new_path(); ctx.set_source_rgba(*col(hue0 + 0.5 + b * 0.03), a); ctx.arc(tx, ty, trr, 0, math.tau); ctx.fill()
        # ball
        c = col(hue0 + 0.5 + b * 0.03)
        g = cairo.RadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r)
        g.add_color_stop_rgb(0, min(1, c[0] + .45), min(1, c[1] + .45), min(1, c[2] + .45)); g.add_color_stop_rgb(1, c[0] * .6, c[1] * .6, c[2] * .6)
        ctx.new_path(); ctx.set_source(g); ctx.arc(x, y, r, 0, math.tau); ctx.fill()
        ctx.new_path(); ctx.set_line_width(4); ctx.set_source_rgb(1, 1, 1); ctx.arc(x, y, r, 0, math.tau); ctx.stroke()
        if r > 70: text(ctx, str(b), x, y + r * 0.22, r * 0.6, (1, 1, 1), outline=max(4, r * 0.06))
        pct = int(min(99, (r / R) ** 2 * 100))
        text(ctx, f'Ring voll: {pct} %', CX, 1600, 44, (0.8, 0.88, 1))
        ctx.new_path(); ctx.set_source_rgba(1, 1, 1, .15); ctx.rectangle(240, 1630, 600, 18); ctx.fill()
        ctx.set_source_rgb(*col(hue0 + 0.5 + b * 0.03, .6)); ctx.rectangle(240, 1630, 600 * pct / 100, 18); ctx.fill()
        if t < 3.5: text(ctx, 'Tipp: nach wie vielen Aufprallen?', CX, 1530, 42, (1, 1, 1), outline=8)
    text(ctx, 'SPRENGT DER BALL', CX, 230, 72, (1, 1, 1), outline=10)
    text(ctx, 'DEN RING?', CX, 316, 72, (1, 0.82, 0.1), outline=10)
    text(ctx, f'Aufpralle: {b}', CX, 400, 44, (0.75, 0.85, 1))
    ff.stdin.write(bytes(surf.get_data()))
ff.stdin.close(); ff.wait(); os.replace(tmp, os.path.join(OUT, 'frames.mp4'))
json.dump(dict(events=events, total=frames[-1][0], bounces=bounces, boom_t=boom_t), open(os.path.join(OUT, 'events.json'), 'w'))
print('done', frames[-1][0])
