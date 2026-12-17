// ---------- Teil 4 props ----------
function note(x, y, s, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M0 0 V-60 L34 -70 V-12" fill="none" stroke="#ffd21a" stroke-width="7"/><ellipse cx="-8" cy="2" rx="13" ry="10" fill="#ffd21a" stroke="${INK}" stroke-width="3"/><ellipse cx="26" cy="-10" rx="13" ry="10" fill="#ffd21a" stroke="${INK}" stroke-width="3"/>`); }
function foilSheet(x, y, wd, h, r = 0, a = .5) { return g(`translate(${x} ${y}) rotate(${r})`, `<rect x="${-wd / 2}" y="${-h / 2}" width="${wd}" height="${h}" fill="rgba(215,238,255,${a})" stroke="${INK}" stroke-width="4"/><path d="M${-wd / 2 + 20} ${-h / 2 + 50} l${wd * 0.3} ${-wd * 0.3 + 10}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`); }
function bigPhone(x, y, s, t, ring = 0) { const r = ring ? Math.sin(t * 60) * 10 : 0; return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-40" y="-80" width="80" height="150" rx="14" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-30" y="-64" width="60" height="96" fill="#dfefff" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="50" r="8" fill="none" stroke="${INK}" stroke-width="4"/>`); }
function calendar(x, y, s, yr) { return g(`translate(${x} ${y}) scale(${s})`, `<rect x="-90" y="-80" width="180" height="160" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-90" y="-80" width="180" height="44" rx="10" fill="#e3262f" stroke="${INK}" stroke-width="6"/><text x="0" y="-48" text-anchor="middle" font-family="AB" font-size="26" fill="#fff">JAHR</text><text x="0" y="40" text-anchor="middle" font-family="AB" font-size="68" fill="${INK}">${yr}</text>`); }
function spaceBits(t) { return dino(160, 1040, 0.28, t, 1, 1) + kommode(540, 1040, 0.4, t, { veil: true }) + nightstand(620, 1040, 0.5, t); }
// ================= FRAME =================
const CLIP = inner => `<defs><clipPath id="pc4"><rect x="36" y="336" width="648" height="728"/></clipPath></defs><g clip-path="url(#pc4)">${inner}</g>`;
function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t);
  if (t < DREH) { // 14: turn the wardrobe 180°
    const rot = 180 * ease((t - SCHRANK) / (GRAD - SCHRANK + 0.6));
    const vib = t < SCHRANK ? Math.sin(t * 70) * 5 : 0;
    let inner = SPACE + stars(t, 3) + sqEarth(360, 1250, 1.2, 0) + spaceBits(t);
    inner += g(`translate(${330 + vib} 800) rotate(${rot} 0 -190)`, wardrobe(0, 0, 380)) + arrowC(330, 520, 150, 0);
    inner += `<text x="330" y="430" text-anchor="middle" font-family="AB" font-size="52" fill="#ffd21a" stroke="${INK}" stroke-width="2">180°</text>`;
    inner += man(560, 1010, 0.55, { armL: [140, 20], armR: [150, 30], beard: bd, sweat: t > SCHRANK ? 3 : 1, sym: '!' });
    if (t < 0.5) { sh = 0; shA = 30; inner += burst(330, 620, 120 + t * 700, '#ffd21a', 16); }
    if (t > GRAD && t < GRAD + 0.4) { sh = GRAD; shA = 16; }
    s = page('14', t, CLIP(inner)); cam(360, 720, 1.02 + t * 0.004);
  } else if (t < S15) { // the universe turns with it
    const k = t - DREH, rot = 180 * ease(k / 1.6);
    let inner = SPACE + g(`rotate(${rot * 1.4} 360 700)`, stars(t, 5) + stars(t, 9));
    inner += g(`rotate(${rot} 360 700)`, sqEarth(360, 1250, 1.2, 0) + spaceBits(t) + g(`translate(330 800) rotate(180 0 -190)`, wardrobe(0, 0, 380)) + man(560, 1010, 0.55, { armL: [170, 10], armR: [170, 10], beard: bd, sym: '!!' }));
    inner += earth(150, 460, 50, rot * 2) + g(`translate(560 470) rotate(${rot * 3})`, `<circle r="40" fill="#ffd21a" stroke="${INK}" stroke-width="6"/>`);
    if (k < 0.45) { sh = DREH; shA = 34; inner += burst(360, 700, 140 + k * 700, '#ffd21a', 18); }
    s = page('', t, CLIP(inner)); cam(360, 700, 1.0 + Math.sin(k * 3) * 0.02);
  } else if (t < FOL) { // 15: pull off the next protective foil
    const pf = clamp((t - ZIEH) / (FOL - ZIEH + 0.3));
    let inner = SPACE + stars(t, 6) + `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    inner += wardrobe(300, 1010, 520) + g(`translate(${300 + pf * 260} ${750 - pf * 120}) rotate(${pf * 35})`, foilSheet(0, 0, 300, 540, 0, 0.55));
    inner += man(560, 1010, 0.55, { armL: [120, 20], armR: [100, 20], beard: bd, sweat: 2 });
    if (t > ZIEH && t < ZIEH + 0.35) { sh = ZIEH; shA = 12; }
    s = page('15', t, CLIP(inner)); cam(360, 760, 1.04 + (t - S15) * 0.01);
  } else if (t < S16) { // 400 foils fly off, a smaller wardrobe appears
    const k = t - FOL, nf = Math.min(400, Math.floor(Math.max(0, t - F400 + 0.2) * 220));
    const shrink = lerp(1, 0.12, ease((t - F400) / (KLEIN - F400)));
    let inner = SPACE + stars(t, 7) + `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    // pile of foils growing
    for (let i = 0; i < Math.min(18, nf / 20); i++) inner += foilSheet(120 + (i % 3) * 30, 990 - i * 16, 200, 30, (rnd(i) - 0.5) * 20, 0.6);
    inner += wardrobe(330, 1010, 520 * shrink);
    for (let i = 0; i < 6; i++) { const ph = (t * 2.2 + i / 6) % 1; if (t > F400 - 0.2 && t < KLEIN) inner += g(`translate(${330 + (i % 2 ? 1 : -1) * ph * 420} ${760 - ph * 500}) rotate(${ph * 400 * (i % 2 ? 1 : -1)})`, foilSheet(0, 0, 260 * shrink + 60, 400 * shrink + 60, 0, 0.5)); }
    if (t > KLEIN) { const p = eob((t - KLEIN) / 0.35); inner += g(`translate(330 980) scale(${p})`, `<path d="M-40 -110 l40 -40 l40 40" fill="none" stroke="#e3262f" stroke-width="6"/>`) + man(540, 1010, 0.55, { armL: [30, 10], armR: [160, 40], beard: bd, sym: '?!' }); }
    else inner += man(540, 1010, 0.55, { armL: [140, 30], armR: [150, 40], beard: bd, shake: t });
    if (t > F400 && t < F400 + 0.45) { sh = F400; shA = 22; inner += burst(330, 760, 100 + (t - F400) * 500, '#ffd21a', 14); }
    if (t > KLEIN && t < KLEIN + 0.4) { sh = KLEIN; shA = 14; }
    s = page('', t, CLIP(inner)); cam(lerp(360, 340, ease((t - KLEIN) / 0.8)), lerp(760, 930, ease((t - KLEIN) / 0.8)), lerp(1.0, 1.6, ease((t - KLEIN) / 0.8)));
  } else if (t < HOT) { // 16: call the hotline
    const k = t - S16, ring = t > HOTL;
    let inner = SPACE + stars(t, 8) + `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    inner += wardrobe(160, 1010, 70) + dino(140, 1010, 0.3, t, 1, 1);
    inner += man(380, 1010, 0.7, { armL: [20, 10], armR: [150, 120], beard: bd, propR: phone });
    inner += bigPhone(560, 760, 1.3, t, ring) + (ring ? motionLines(640, 560, 60, 3, 1) + motionLines(480, 560, 60, 3, -1) : '');
    if (ring) inner += bubble(330, 560, '♪ BITTE WARTEN … ♪', 420);
    if (t > HOTL && t < HOTL + 0.35) { sh = HOTL; shA = 14; }
    s = page('16', t, CLIP(inner)); cam(360, 740, 1.0 + k * 0.02);
  } else { // waiting 43 years, dinos sing the hold music; end
    const k = t - HOT, yrs = Math.min(43, Math.floor(clamp((t - J43) / 1.4) * 43));
    const sing = t > DINOS, bb = Math.min(3.2, bd + clamp((t - J43) / 2) * 2.4);
    let inner = SPACE + stars(t, 10) + `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    inner += clock(150, 640, 70, t, t > J43 ? 14 : 1) + calendar(570, 640, 0.85, 2026 + yrs);
    inner += man(300, 1010, 0.55, { sit: true, armL: [20, 10], armR: [150, 120], beard: bb, propR: phone, sym: t > END ? '' : '…' });
    const dy = sing ? Math.abs(Math.sin(t * 6)) * 20 : 0;
    inner += dino(480, 1010 - dy, 0.42, t, 0, 1) + dino(620, 1010 - dy, 0.36, t, 2, 1, -1) + wardrobe(130, 1010, 60);
    if (sing) for (let i = 0; i < 5; i++) { const ph = (t * 0.8 + i / 5) % 1; inner += note(420 + i * 50 + Math.sin(t * 3 + i) * 20, 860 - ph * 300, 0.8, Math.sin(t * 4 + i) * 20); }
    if (t > J43 && t < J43 + 0.4) { sh = J43; shA = 18; }
    if (t > DINOS && t < DINOS + 0.4) { sh = DINOS; shA = 20; inner += burst(530, 820, 80 + (t - DINOS) * 300, '#ffd21a', 12); }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.006);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 14; ST.forEach((k, i) => { if (t >= k) n = 14 + i; });
  const at = ST[n - 14], kk = eob((t - at) / 0.3);
  const plan = t < J43 ? '66 MIO. J. + 2 TAGE' : '66 MIO. J. + 43 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < DREH) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ NICHT LOSLASSEN ⚠️</div>`);
  if (t >= DREH + 0.6 && t < S15) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - DREH - 0.6) / 0.3)})">🙃 Oben ist jetzt unten</div>`);
  if (t >= F400 && t < KLEIN) o.h.push(`<div class="pillx" style="top:360px;background:#111">🧻 Folie ${Math.min(400, Math.floor((t - F400) * 220) + 1)}/400</div>`);
  if (t >= KLEIN && t < S16) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - KLEIN) / 0.3)})">📦 Schrank 2: 3.000.000 Schritte</div>`);
  if (t >= J43 && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;font-size:24px">📞 Sie sind Anrufer Nr. 4.000.000.000</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: ❌ fehlt immer noch</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Welches Lied singen die Dinos? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 5 MORGEN</div>`);
  finishOverlay(t, o, [DREH, S15, FOL, S16, HOT, END], [DREH, F400, DINOS]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
