// ================= TEIL 8 =================
RED = new Set(['8', '26', 'f', '1347', 'drachen', 'dino', 'verrostet', '27', 'hin', 'australien', '28', 'freund', 'weihnachtsbaum', 'selbstaufbauen', '2972']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const RIT = L[1], S27 = L[3], DOM = L[4], S28 = L[5], TAN = L[6], END = L[7];
const JAHR = w(0, 9), DRACH = w(1, 5), DINO = w(1, 7), JETZT = L[2], ROST = w(2, 6), HIN = w(3, 6), HAUS = w(4, 5), AUSTR = w(4, 7), FREUND = w(5, 5), BAUM = w(6, 3), SELBST = w(6, 5), ZAHL = w(7, 1), MORGEN = w(7, 4);
const ST = [0, S27, S28];
const SKY = `<rect x="36" y="336" width="648" height="728" fill="#bfe3ff"/>`;
const GRASS = `<rect x="36" y="1010" width="648" height="60" fill="#8fd16a" stroke="${INK}" stroke-width="6"/>`;
function portal(x, y, r, t) { let d = ''; for (let i = 0; i < 120; i++) { const a = i * 0.25 + t * 6, rr = r * i / 120; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr * 1.5).toFixed(1); } return `<path d="${d}" fill="none" stroke="#ff4fd8" stroke-width="9"/><path d="${d}" fill="none" stroke="#ffd21a" stroke-width="3"/>`; }
function doorWardrobe(x, y, h, open, t) { // wardrobe with right door swinging open (portal inside)
  const wd = h * 0.55; let o = `<rect x="${-wd / 2}" y="${-h}" width="${wd}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  if (open > 0) o += `<rect x="0" y="${-h + 6}" width="${wd / 2 - 4}" height="${h - 12}" fill="#2a0f3a"/>` + portal(wd / 4, -h / 2, wd / 4 - 10, t);
  o += `<circle cx="-12" cy="${-h / 2}" r="7" fill="${INK}"/><path d="M0 ${-h} V0" stroke="${INK}" stroke-width="5"/>`;
  const dw = (wd / 2) * Math.cos(open * 1.35); // right door
  o += `<path d="M${wd / 2} ${-h} L${wd / 2 + (wd / 2 - dw) * 0.9} ${-h - 24 * open} V${24 * open} L${wd / 2} 0Z" fill="#f0e2c2" stroke="${INK}" stroke-width="6" opacity="${open > 0.05 ? 1 : 0}"/>`;
  if (open <= 0.05) o += `<rect x="0" y="${-h}" width="${wd / 2}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="12" cy="${-h / 2}" r="7" fill="${INK}"/>`;
  return g(`translate(${x} ${y})`, o);
}
function castle(x, y, s) { let o = `<path d="M-200 0 V-220 h30 v-30 h30 v30 h30 v-30 h30 v30 h30 v-30 h30 v30 h30 v-30 h30 v30 h30 V0Z" fill="#d8d2c4" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-40 0 V-90 Q0 -130 40 -90 V0" fill="#7a5a3a" stroke="${INK}" stroke-width="6"/>`;
  o += `<path d="M-200 -220 V-330 h80 V-220" fill="#d8d2c4" stroke="${INK}" stroke-width="7"/><path d="M-210 -330 L-160 -400 L-110 -330Z" fill="#e3262f" stroke="${INK}" stroke-width="6"/><path d="M-160 -400 V-450 l40 12 l-40 12" fill="#ffd21a" stroke="${INK}" stroke-width="4"/>`;
  return g(`translate(${x} ${y}) scale(${s})`, o); }
function knight(x, y, s, t, o = {}) { const helm = `<path d="M-48 -250 Q-48 -310 0 -310 Q48 -310 48 -250 V-214 H-48Z" fill="#b9c0cc" stroke="${INK}" stroke-width="6"/><path d="M-36 -262 H36 M-36 -246 H36" stroke="${INK}" stroke-width="5"/><path d="M0 -310 Q10 -360 50 -370 Q30 -330 40 -300" fill="#e3262f" stroke="${INK}" stroke-width="5"/>`;
  return g(`translate(${x} ${y}) scale(${s})`, man(0, 0, 1, { screw: false, armL: o.armL || [20, 10], armR: o.armR || [20, 10], propR: o.propR || '' }) + `<path d="M-48 -200 Q-56 -140 -44 -88 H44 Q56 -140 48 -200 Q0 -218 -48 -200Z" fill="#cfd5de" stroke="${INK}" stroke-width="6"/><path d="M-30 -190 V-100 M0 -200 V-92 M30 -190 V-100" stroke="#9aa1ad" stroke-width="4"/>` + helm + (o.sym ? `<text x="52" y="-330" font-family="AB" font-size="64" fill="${INK}">${o.sym}</text>` : '')); }
const sword = `<path d="M0 0 V-150" stroke="#9aa1ad" stroke-width="12"/><path d="M-22 -4 H22" stroke="${INK}" stroke-width="8"/>`;
function santa(x, y, s, t) { return g(`translate(${x} ${y}) scale(${s})`, man(0, 0, 1, { screw: false, beard: 0.7, armL: [150 + Math.sin(t * 8) * 20, 30], armR: [40, 60] }) + `<path d="M-48 -200 Q-56 -140 -44 -88 H44 Q56 -140 48 -200 Q0 -218 -48 -200Z" fill="#e3262f" stroke="${INK}" stroke-width="6" opacity=".85"/><path d="M-46 -120 H46" stroke="${INK}" stroke-width="10"/><path d="M-46 -282 Q0 -380 70 -320 L50 -290 Q10 -320 -46 -282Z" fill="#e3262f" stroke="${INK}" stroke-width="6"/><circle cx="72" cy="-318" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-50 -282 H46" stroke="#fff" stroke-width="16"/><path d="M-50 -282 H46" stroke="${INK}" stroke-width="3" opacity=".4"/>`); }
function sleigh(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-130 -30 H120 Q150 -30 150 -80 L130 -110 H-100 Q-130 -100 -130 -30Z" fill="#e3262f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M-150 10 H130 Q170 10 170 -20 M-100 -30 V10 M80 -30 V10" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`); }
function bigBox(x, y, s, open, lab) { let o = `<path d="M-170 0 V-260 H170 V0Z" fill="#e8d2a8" stroke="${INK}" stroke-width="7"/><path d="M-170 -150 H170 M0 -260 V0" stroke="#b9945c" stroke-width="18" opacity=".7"/><text x="0" y="-40" text-anchor="middle" font-family="AB" font-size="${lab.length > 14 ? 24 : 30}" fill="${INK}">${lab}</text>`;
  const a = open * 110; o += g(`translate(-170 -260) rotate(${-a})`, `<rect x="0" y="-10" width="170" height="14" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`) + g(`translate(170 -260) rotate(${a})`, `<rect x="-170" y="-10" width="170" height="14" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`);
  return g(`translate(${x} ${y}) scale(${s})`, o); }
function sunglass(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<rect x="-60" y="-14" width="52" height="30" rx="10" fill="${INK}"/><rect x="8" y="-14" width="52" height="30" rx="10" fill="${INK}"/><path d="M-8 -4 H8" stroke="${INK}" stroke-width="6"/>`); }
function palm(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 0 Q-10 -120 20 -240" fill="none" stroke="#9a6b3a" stroke-width="22"/><path d="M20 -240 q-90 -20 -130 40 q60 -50 130 -40 q-40 -80 -110 -90 q90 10 110 90 q50 -90 120 -80 q-90 20 -120 80 q90 -20 130 40 q-60 -50 -130 -40Z" fill="#5cc35a" stroke="${INK}" stroke-width="6"/>`); }
function house(x, y, s, r = 0, col = '#fff') { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-60" y="-120" width="120" height="120" fill="${col}" stroke="${INK}" stroke-width="7"/><path d="M-76 -118 L0 -190 L76 -118Z" fill="#e3262f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-36" y="-90" width="30" height="30" fill="#bfe3ff" stroke="${INK}" stroke-width="4"/><rect x="12" y="-62" width="28" height="62" fill="#f0e2c2" stroke="${INK}" stroke-width="4"/>`); }
function tree(x, y, s, parts = 3) { let o = `<rect x="-14" y="-40" width="28" height="40" fill="#9a6b3a" stroke="${INK}" stroke-width="5"/>`; for (let i = 0; i < parts; i++) { const w = 120 - i * 30, yy = -40 - i * 70; o += `<path d="M${-w} ${yy} L0 ${yy - 110} L${w} ${yy}Z" fill="#3fae4a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`; } if (parts >= 3) o += `<path d="M0 -290 l10 22 l24 2 l-18 16 l6 24 l-22 -13 l-22 13 l6 -24 l-18 -16 l24 -2Z" fill="#ffd21a" stroke="${INK}" stroke-width="4"/>`; return g(`translate(${x} ${y}) scale(${s})`, o); }
function needles(x, y, k, n = 40) { let o = ''; for (let i = 0; i < n; i++) { const a = rnd(i * 3) * 6.28, v = 200 + rnd(i * 7) * 500, px = x + Math.cos(a) * v * k, py = y - Math.abs(Math.sin(a)) * v * k * 1.3 + 900 * k * k; o += `<path d="M${px} ${py} l${Math.cos(i) * 22} ${Math.sin(i) * 22}" stroke="#2e8b3a" stroke-width="7" stroke-linecap="round"/>`; } return o; }

function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t + 3.3);
  const DARK = SKY.replace('#bfe3ff', '#10143a');
  if (t < RIT) { // 26: portal bursts open at frame 1, Helmut gets sucked into 1347
    const suck = ease(clamp((t - JAHR + 0.5) / 0.9));
    let inner = DARK + stars(t, 31) + GROUND + doorWardrobe(380, 1010, 520, Math.min(1, t / 0.3), t);
    for (let i = 0; i < 4; i++) inner += `<path d="M${451} 750 L${120 + i * 40} ${560 + i * 120}" stroke="#ff4fd8" stroke-width="${10 - i * 2}" opacity="${0.4 + 0.4 * Math.sin(t * 20 + i)}"/>`;
    const mx = lerp(150, 451, suck), ms = lerp(0.5, 0.05, suck);
    inner += g(`rotate(${suck * 720} ${mx} ${1010 - suck * 260})`, man(mx, 1010 - suck * 260, ms, { armL: [150, 30], armR: [160, 20], beard: bd, sym: '!!', sweat: 1, tilt: -18 + Math.sin(t * 30) * 4 }));
    if (t < 0.7) { sh = 0; shA = 34; inner += burst(451, 750, 60 + t * 600, '#ff4fd8', 18); }
    s = page('26', t, CLIP(inner)); cam(lerp(360, 451, suck * 0.6), 760, 1.02 + suck * 0.8);
  } else if (t < JETZT - 0.3) { // 1347: knight wants a dragon, a dino will do
    const din = ease(clamp((t - DINO + 0.2) / 0.8)), trade = t > DINO + 0.6;
    let inner = SKY + `<circle cx="590" cy="440" r="50" fill="#ffd21a" stroke="${INK}" stroke-width="6"/>` + castle(470, 1010, 0.9) + GRASS;
    inner += `<text x="70" y="540" font-family="AB" font-size="54" fill="${INK}">ANNO 1347</text>`;
    inner += knight(430, 1010, 0.62, t, { armL: [30, 10], armR: [100, 40], propR: trade ? '' : g('rotate(-90)', bigScrew(0, 0, 1, 0, 'F', '#ffe680')) });
    if (t > DRACH - 0.2 && t < DINO) inner += bubble(470, 560, '🐉 = 🔩F', 220);
    inner += dino(lerp(-300, 150, din), 1010, 0.75, t, 0, 0, 1);
    inner += man(lerp(-150, 250, din), 1010, 0.42, { armL: [20, 10], armR: trade ? [150, 10] : [90, 30], beard: bd, sym: trade ? '!!' : '?', walk: t * 12, propR: trade ? g('rotate(-90)', bigScrew(0, 0, 0.8, 0, 'F', '#ffe680')) : '' });
    if (trade && t < DINO + 1.1) { sh = DINO + 0.6; shA = 20; inner += burst(250, 820, 30 + (t - DINO - 0.6) * 140, 'rgba(255,210,26,.6)', 14); }
    if (t - RIT < 0.4) { sh = RIT; shA = 24; inner += burst(360, 700, 60 + (t - RIT) * 1400, '#ff4fd8', 18); }
    s = page('', t, CLIP(inner)); cam(360, 780, 1.04);
  } else if (t < S27) { // back now: screw F rusts and crumbles
    const r = clamp((t - JETZT) / (ROST - JETZT + 0.4)), cr = clamp((t - ROST) / 0.8);
    let inner = DARK + stars(t, 32) + GROUND + wardrobe(520, 1010, 360);
    const col = `rgb(${Math.round(lerp(255, 160, r))},${Math.round(lerp(230, 82, r))},${Math.round(lerp(128, 30, r))})`;
    inner += man(250, 1010, 0.55, { armL: [20, 10], armR: [160, 10], beard: bd + 0.3, sym: cr > 0 ? '😐' : '!!', propR: cr < 1 ? g(`rotate(-90) scale(${1 - cr * 0.7})`, bigScrew(0, 0, 1.1, 0, 'F', col)) : '' });
    if (cr > 0) for (let i = 0; i < 22; i++) inner += `<circle cx="${330 + (rnd(i) - 0.5) * 120}" cy="${Math.min(1000, 640 + cr * (200 + rnd(i + 5) * 400))}" r="${4 + rnd(i + 2) * 6}" fill="#a0521e"/>`;
    if (t - JETZT + 0.3 < 0.4) { sh = JETZT - 0.3; shA = 22; inner += burst(360, 700, 40 + (t - JETZT + 0.3) * 1400, '#ff4fd8', 18); }
    if (t > ROST && t < ROST + 0.5) { sh = ROST; shA = 16; }
    s = page('', t, CLIP(inner)); cam(330, 760, 1.15 + (t - JETZT) * 0.04);
  } else if (t < DOM) { // 27: lay the wardrobe down -> tips over
    const tip = clamp((t - HIN) / 0.45) ** 2;
    let inner = DARK + stars(t, 33) + GROUND;
    inner += g(`rotate(${tip * 90} 530 1010)`, wardrobe(400, 1010, 460));
    inner += man(180, 1010, 0.5, { armL: [100, 40], armR: [100, 40], beard: bd + 0.3, sym: tip > 0 ? '!!' : '', tilt: 12 });
    if (t - S27 < 0.35) { sh = S27; shA = 12; }
    s = page('27', t, CLIP(inner)); cam(360, 760, 1.0 + (t - S27) * 0.02);
  } else if (t < S28) { // dominoes: every house to Australia
    const k = t - DOM, scroll = Math.max(0, k - 0.6) * 520;
    let inner = SKY + GRASS;
    inner += g(`rotate(90 ${300 - scroll} 1010)`, wardrobe(170 - scroll, 1010, 300));
    for (let i = 0; i < 26; i++) { const hx = 380 + i * 170 - scroll, ft = 0.25 + i * 0.16, r = clamp((k - ft) / 0.25) * 80; if (hx > -100 && hx < 900) inner += house(hx, 1010, 0.9, r, i % 3 == 1 ? '#fff3c4' : '#fff'); }
    const aus = t > AUSTR - 0.3;
    if (aus) { const kx = lerp(800, 520, ease(clamp((t - AUSTR + 0.3) / 0.6))); inner += sign(kx + 60, 1010, 0.7, 'AUSTRALIEN') + kangaroo(kx - 60, 1010, 0.6, t, 0); }
    inner += man(110, 1010, 0.4, { armL: [150, 20], armR: [150, 20], beard: bd + 0.3, sym: '!!' });
    if (k < 0.5) { sh = DOM; shA = 26; }
    if (t > HAUS && t < HAUS + 0.4) { sh = HAUS; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  } else if (t < TAN) { // 28: ask a friend -> phone
    let inner = DARK + stars(t, 34) + GROUND;
    inner += man(300, 1010, 0.55, { armL: [20, 10], armR: [150, 40], beard: bd + 0.3, propR: phone, sym: t > FREUND ? '☎' : '' });
    if (t > FREUND - 0.3) inner += bubble(470, 560, 'JÜRGEN?! 🆘', 260);
    if (t - S28 < 0.35) { sh = S28; shA = 12; }
    s = page('28', t, CLIP(inner)); cam(360, 760, 1.0 + (t - S28) * 0.02);
  } else if (t < END) { // Jürgen flies in on the kommode, drops a flat-pack Christmas tree -> needle explosion
    const arr = ease(clamp((t - TAN + 0.1) / 0.9)), drop = clamp((t - BAUM + 0.1) / 0.35), ex = clamp((t - SELBST + 0.3) / 1.2);
    let inner = SPACE + stars(t, 35) + snowflakes(t, 36, 336, 648, 728, 26) + GROUND;
    const kx = lerp(900, 420, arr) - Math.max(0, t - BAUM) * 200, ky = 780 + Math.sin(t * 4) * 10;
    inner += g(`translate(${kx} ${ky})`, kommode(0, 0, 0.55, t) + man(0, -78, 0.3, { jurgen: true, screw: false, armL: [150, 30], armR: [150, 30] }) + flame(-40, 4, 0.3, t) + flame(40, 4, 0.3, t));
    if (t > BAUM - 0.1) { const py = lerp(ky, 1010, drop * drop); inner += bigBox(360, py, lerp(0.3, 0.9, drop), ex > 0 ? Math.min(1, ex * 3) : 0, 'TANNE · 12.000 SCHRITTE'); }
    if (ex > 0) inner += needles(360, 800, ex, 60) + burst(360, 800, 40 + ex * 260, 'rgba(63,174,74,.6)', 16);
    inner += man(130, 1010, 0.42, { armL: [100, 20], armR: [150, 30], beard: bd + 0.3, sym: ex > 0 ? '😐' : '!!' });
    if (t - TAN < 0.35) { sh = TAN; shA = 12; }
    if (drop >= 1 && t < BAUM + 0.6) { sh = BAUM + 0.25; shA = 30; inner += burst(360, 1000, 30 + (t - BAUM) * 220, 'rgba(255,255,255,.8)', 14); }
    if (ex > 0 && ex < 0.4) { sh = SELBST - 0.3; shA = 24; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  } else { // end: beard grows, sits by a one-triangle tree, needles everywhere
    const k = t - END;
    let inner = SPACE + stars(t, 36) + snowflakes(t, 36, 336, 648, 728, 30) + GROUND;
    for (let i = 0; i < 40; i++) inner += `<path d="M${60 + rnd(i) * 600} ${990 + rnd(i + 3) * 18} l${Math.cos(i) * 20} ${Math.sin(i) * 6}" stroke="#2e8b3a" stroke-width="6" stroke-linecap="round"/>`;
    inner += tree(520, 1010, 0.9, 1) + `<text x="520" y="1000" text-anchor="middle" font-family="AB" font-size="24" fill="#e3262f">1/12.000</text>`;
    inner += bigBox(260, 1010, 0.7, 1, 'VERZWEIFELBORG 2');
    inner += man(260, 830, 0.42, { sit: true, armL: [20, 10], armR: [20, 10], beard: Math.min(1.8, bd + 0.3 + k * 0.06), sym: '😐', tear: t > ZAHL + 0.8 });
    if (k < 0.35) { sh = END; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 800, 1.0 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 26; ST.forEach((k, i) => { if (t >= k) n = 26 + i; });
  const at = ST[n - 26], kk = eob((t - at) / 0.3);
  const plan = t < RIT ? '66 MIO. J. + 724 J.' : '66 MIO. J. + 1.403 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < RIT) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ NICHT LOSLASSEN ⚠️</div>`);
  if (t >= DINO + 0.6 && t < JETZT - 0.3) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - DINO - 0.6) / 0.3)})">🦖 Tauschkurs 1347: 1 Dino = 1 Schraube</div>`);
  if (t >= ROST && t < S27) o.h.push(`<div class="pillx" style="top:360px;background:#a0521e;transform:scale(${eob((t - ROST) / 0.3)})">🔩 Schraube F: 679 Jahre Rost</div>`);
  if (t >= AUSTR && t < S28) o.h.push(`<div class="pillx" style="top:360px;background:#ff8a1a;transform:scale(${eob((t - AUSTR) / 0.3)})">🏠 Umgefallen: 4.812.900 Häuser</div>`);
  if (t >= BAUM && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#2e8b3a;transform:scale(${eob((t - BAUM) / 0.3)})">🎄 Lieferung: 24.12. · 12.000 Schritte</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: nur noch Rost</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Wann steht die Tanne? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 9 MORGEN</div>`);
  finishOverlay(t, o, [RIT, JETZT - 0.3, S27, DOM, S28, TAN, END], [DINO + 0.6, ROST, HAUS, BAUM]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
