// ================= TEIL 11 =================
RED = new Set(['11', '35', 'saugen', 'alles', 'haus', 'mond', 'universum', '36', 'beutel', 'urknall', 'pinguin', 'präsident', '37', 'wand', 'riese', 'f', '2963']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const SAUG = L[1], S36 = L[2], KNALL = L[3], S37 = L[4], WAND = L[5], END = L[6];
const ALLES = w(1, 3), HAUS = w(1, 5), MOND = w(1, 7), UNI = w(1, 9), WECHSELN = w(2, 3), NEU = w(3, 1), PING = w(3, 4), PRAES = w(3, 7), SCHRAUB = w(4, 6), FAELLT = w(5, 2), DAHINTER = w(5, 4), RIESE = w(5, 7), IHM = w(5, 11), FF = w(5, 14), ZAHL = w(6, 1), MORGEN = w(6, 4);
const ST = [0, S36, S37];
const PAPERBG = `<rect x="36" y="336" width="648" height="728" fill="#fff"/>`;
const FLOORG = `<rect x="36" y="1010" width="648" height="60" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
const BEARD = 1.6;
const big = (x, y, txt, size, col, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="AB" font-size="${size}" fill="${col}" stroke="${INK}" stroke-width="3">${txt}</text>`;
// ---------- new props ----------
function vacuum(x, y, s, fill, t) { // canister vacuum, dust bag on top grows with fill
  const j = Math.sin(t * 70) * 3, r = 62 + fill * 95;
  return g(`translate(${x + j} ${y}) scale(${s})`, `<ellipse cx="-10" cy="${-95 - r * 0.8}" rx="${r}" ry="${r * (1 + Math.sin(t * 18) * 0.04)}" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/><path d="M${-10 - r * 0.5} ${-95 - r} q${r * 0.3} ${-r * 0.4} ${r * 0.7} ${-r * 0.25}" fill="none" stroke="#b9945c" stroke-width="6" stroke-linecap="round"/><text x="-10" y="${-88 - r * 0.8}" text-anchor="middle" font-family="AB" font-size="${22 + fill * 16}" fill="${INK}">BEUTEL</text>` +
    `<path d="M-110 -20 Q-110 -110 -10 -112 Q100 -112 112 -20Z" fill="#e3262f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="-6" cy="-58" r="26" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-6 -58 L${-6 + Math.sin(2.2 + j * 0.05) * 20} ${-58 - Math.cos(2.2 + j * 0.05) * 20}" stroke="#e3262f" stroke-width="6" stroke-linecap="round"/><circle cx="-66" cy="-12" r="24" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="68" cy="-12" r="24" fill="#fff" stroke="${INK}" stroke-width="7"/>`);
}
const NZ = [405, 800]; // nozzle mouth
function rig(t, fill, o = {}) { // vacuum + hose + man aiming the nozzle to the upper right
  const jit = Math.sin(t * 55) * 4, hose = `M185 975 Q310 1050 340 960 Q352 890 372 822`;
  return vacuum(130, 1010, 0.82, fill, t) + man(258, 1010, 0.5, { screw: false, armL: [30, -60], armR: [80, 10], beard: BEARD, tilt: 8, ...o }) +
    g(`translate(${jit} ${-jit})`, `<path d="${hose}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="${hose}" fill="none" stroke="#9aa1ad" stroke-width="17" stroke-linecap="round" stroke-dasharray="9 5"/>` + g(`translate(382 816) rotate(48)`, `<path d="M-18 24 L-46 -26 H46 L18 24Z" fill="#444b57" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`));
}
function sucked(t, t0, dur, x, y, draw) { // item spirals into the nozzle and stretches
  const k = clamp((t - t0) / dur); if (k >= 1) return '';
  const e = k * k, a = Math.sin(k * 6.28) * 50 * k, sc = 1 - e * 0.96, wob = k === 0 ? Math.sin(t * 40) * 3 : 0;
  return g(`translate(${lerp(x, NZ[0], e) + a + wob} ${lerp(y, NZ[1], e)}) rotate(${e * 400}) scale(${sc})`, draw);
}
function wind(t, col = INK) { let o = ''; for (let i = 0; i < 14; i++) { const p = (t * 1.8 + rnd(i * 3)) % 1, a = -1.35 + rnd(i * 7) * 1.7, r0 = 470 * (1 - p) + 40, r1 = r0 + 60; o += `<path d="M${NZ[0] + Math.cos(a) * r0} ${NZ[1] + Math.sin(a) * r0} L${NZ[0] + Math.cos(a) * r1} ${NZ[1] + Math.sin(a) * r1}" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity="${0.55 * p}"/>`; } return o; }
function debris(t) { let o = ''; for (let i = 0; i < 16; i++) { const p = (t * 1.1 + i / 16) % 1, e = p * p, x0 = 470 + rnd(i * 5) * 210, y0 = 480 + rnd(i * 9) * 520, x = lerp(x0, NZ[0], e), y = lerp(y0, NZ[1], e), sc = 1 - e * 0.8; o += g(`translate(${x} ${y}) rotate(${p * 360 + i * 40}) scale(${sc})`, i % 4 === 3 ? screw(0, 0, 1.5) : i % 4 === 2 ? dowel(0, 0) : plank(0, 0, 60 + rnd(i) * 90, 22, 0, i % 5 === 0 ? 'ABCD'[i % 4] : '')); } return o; }
function wPlanet(x, y, s, t, ring = '#ffd21a', rot = 0) { return g(`translate(${x} ${y}) rotate(${rot + Math.sin(t * 2 + x) * 8}) scale(${s})`, `<path d="M-120 -8 A120 34 0 0 1 120 -8" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-120 -8 A120 34 0 0 1 120 -8" fill="none" stroke="${ring}" stroke-width="12"/>` + wardrobe(0, 90, 180) + `<path d="M-120 -8 A120 34 0 0 0 120 -8" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-120 -8 A120 34 0 0 0 120 -8" fill="none" stroke="${ring}" stroke-width="12"/>`); }
function podium(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-120 0 L-95 -170 H95 L120 0Z" fill="#1d3f8f" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="-112" y="-190" width="224" height="28" rx="6" fill="#ffd21a" stroke="${INK}" stroke-width="6"/><text x="0" y="-92" text-anchor="middle" font-family="AB" font-size="34" fill="#fff">PRÄSIDENT</text><text x="0" y="-48" text-anchor="middle" font-size="44">🐟</text><path d="M-40 -190 q-6 -40 14 -56" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="-24" cy="-250" r="13" fill="#444b57" stroke="${INK}" stroke-width="5"/>`); }
function flag(x, y, s, t) { const k = Math.sin(t * 7) * 10; return g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 0 V-420" stroke="${INK}" stroke-width="12"/><path d="M4 -420 q70 ${-24 + k} 150 ${k} v96 q-80 ${20 - k} -150 0Z" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M4 -388 q70 ${-24 + k} 150 ${k} v32 q-80 ${20 - k} -150 0Z" fill="#4aa3ff"/><text x="76" y="-356" text-anchor="middle" font-size="46">🐧</text>`); }
function drill(t, on) { const j = on ? Math.sin(t * 90) * 3 : 0; return g(`translate(${j} 0)`, `<path d="M-14 10 V60 H22 V10" fill="#444b57" stroke="${INK}" stroke-width="5"/><rect x="-34" y="-24" width="92" height="40" rx="8" fill="#ffd21a" stroke="${INK}" stroke-width="5"/><path d="M58 -4 H112" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${on ? '8 5' : 'none'}"/>`); }
function bricks(x, y, wd, h) { let o = `<rect x="${x}" y="${y}" width="${wd}" height="${h}" fill="#e9b08a" stroke="${INK}" stroke-width="7"/>`; for (let r = 0; r < h / 60; r++) { o += `<path d="M${x} ${y + r * 60} h${wd}" stroke="${INK}" stroke-width="3" opacity=".5"/>`; for (let c = 0; c < wd / 110; c++) { const bx = x + c * 110 + (r % 2 ? 55 : 0); if (bx < x + wd) o += `<path d="M${bx} ${y + r * 60} v${Math.min(60, h - r * 60)}" stroke="${INK}" stroke-width="3" opacity=".5"/>`; } } return o; }
function crack(x, y, k) { let o = ''; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + 0.3; let px = x, py = y, d = `M${x} ${y}`; for (let j = 1; j < 6; j++) { const r = j * 75 * k; px = x + Math.cos(a + (rnd(i * 5 + j) - 0.5) * 0.5) * r; py = y + Math.sin(a + (rnd(i * 5 + j) - 0.5) * 0.5) * r; d += ` L${px} ${py}`; } o += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`; } return o; }
function giant(t, o = {}) { // colossal fitter building the universe
  const look = o.look || 0;
  return g(`translate(${400 - look * 40} ${1130 + look * 40}) rotate(${-look * 7})`, man(0, 0, 1.85, { screw: false, armL: o.armL || [95, 60], armR: o.armR || [110, -20], sym: '' }) + g('scale(1.85)', `<path d="M-48 -200 Q-56 -140 -44 -88 H44 Q56 -140 48 -200 Q0 -218 -48 -200Z" fill="#ff8a1a" stroke="${INK}" stroke-width="6"/><path d="M-26 -204 L-18 -92 M26 -204 L18 -92" stroke="#ffd21a" stroke-width="11"/><rect x="-49" y="-140" width="98" height="13" fill="#ffd21a" stroke="${INK}" stroke-width="3"/><path d="M-46 -262 Q-46 -318 0 -318 Q46 -318 46 -262Z" fill="#ffd21a" stroke="${INK}" stroke-width="6"/><path d="M-60 -262 H60" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-9 -318 V-268 M9 -318 V-268" stroke="${INK}" stroke-width="3"/><text x="0" y="-226" text-anchor="middle" font-family="AB" font-size="30" fill="${INK}">${look > 0.3 ? '?' : ''}</text>`));
}

function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < SAUG) { // 35: vacuum up the shavings — already roaring in frame 1
    let inner = PAPERBG + FLOORG + wind(t) + debris(t) + g(`rotate(${Math.sin(t * 40) * 1.5} 590 1010)`, penguin(600, 1010, 0.75, t)) + rig(t, 0.1 + t * 0.06, { sweat: 2, shake: t });
    inner += big(270, 640, 'WRRRUMM', 62 + Math.sin(t * 30) * 5, '#ffd21a');
    if (t < 0.6) { sh = 0; shA = 30; } else { sh = t - 0.3; shA = 6; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.04 + t * 0.01);
  } else if (t < HAUS) { // everything goes: penguin, Jürgen, wardrobe, the page itself
    const k = t - SAUG, d = Math.max(0.4, (HAUS - SAUG) * 0.42);
    let inner = PAPERBG + FLOORG + wind(t) + debris(t);
    inner += sucked(t, SAUG + 0.1, d, 600, 1010, penguin(0, 0, 0.75, t));
    inner += sucked(t, SAUG + d * 0.6, d, 590, 700, kommode(0, 0, 0.7, t) + man(0, -100, 0.4, { sit: true, jurgen: true, screw: false, armL: [160, 20], armR: [160, 20], sym: '!' }));
    inner += sucked(t, SAUG + d * 1.3, d, 500, 560, dino(0, 0, 0.5, t));
    inner += rig(t, 0.25 + k * 0.05, { sym: '!', shake: t });
    sh = t - 0.25; shA = 9; if (k < 0.3) { sh = SAUG; shA = 18; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03 + k * 0.01);
  } else if (t < MOND) { // the house
    const k = t - HAUS, d = MOND - HAUS;
    let inner = SKY + GRASS + wind(t, '#fff');
    inner += sucked(t, HAUS + d * 0.25, d * 0.7, 560, 960, house(0, 40, 1.5));
    inner += sucked(t, HAUS, d * 0.55, 480, 560, house(0, 0, 0.8, 20, '#ffe680')) + sucked(t, HAUS + d * 0.1, d * 0.6, 630, 640, tree(0, 0, 0.6)) + sucked(t, HAUS + d * 0.05, d * 0.5, 600, 480, car(0, 0, 0.6));
    inner += rig(t, 0.45, { sym: '!!', shake: t });
    sh = t - 0.2; shA = 10; if (k < 0.3) { sh = HAUS; shA = 24; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03);
  } else if (t < UNI) { // the moon squeezes into the nozzle
    const k = clamp((t - MOND) / (UNI - MOND)), e = k * k;
    let inner = SPACE + stars(t, 9) + wind(t, '#fff');
    inner += g(`translate(${lerp(545, NZ[0], e)} ${lerp(560, NZ[1], e)}) rotate(45) scale(${lerp(1, 0.12, e)} ${lerp(1, 0.55, e)})`, moon(0, 0, 135, t));
    inner += rig(t, 0.62, { sym: '!!', shake: t });
    if (k > 0.75) inner += big(500, 720, 'PLOPP', 60, '#ffd21a');
    sh = t - 0.2; shA = 12; if (t - MOND < 0.3) { sh = MOND; shA = 24; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03);
  } else if (t < S36) { // the universe itself is sucked in, white void remains
    const k = clamp((t - UNI) / 0.9), e = k * k; // space cloth shrinks into the nozzle
    let inner = PAPERBG;
    if (k < 1) { const q = (x, y) => `${lerp(x, NZ[0], e)} ${lerp(y, NZ[1], e)}`; inner += `<path d="M${q(36, 336)} Q${lerp(360, NZ[0], Math.min(1, e * 1.6))} ${lerp(336, NZ[1], Math.min(1, e * 1.3))} ${q(684, 336)} L${q(684, 1064)} L${q(36, 1064)}Z" fill="#10143a" stroke="${INK}" stroke-width="6"/>` + g(`translate(${NZ[0] * e} ${NZ[1] * e}) scale(${1 - e})`, stars(t, 9) + sqEarth(560, 520, 0.36) + wPlanet(180, 520, 0.6, t)); inner += wind(t, '#9aa1ad'); }
    inner += rig(t, 0.62 + e * 0.5, { sym: k >= 1 ? '?' : '!!', armR: k >= 1 ? [105, 10] : [105, 10] });
    if (k >= 1) inner += big(520, 640, '*RÜLPS*', 46, '#3fae4a') + `<text x="545" y="990" text-anchor="middle" font-family="IN" font-weight="900" font-size="26" fill="#777">(hier war mal alles)</text>`;
    if (t < UNI + 0.9) { sh = t - 0.15; shA = 20; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.02);
  } else if (t < KNALL) { // 36: change the bag — it contains everything
    const k = t - S36, tear = clamp((t - WECHSELN) / Math.max(0.3, KNALL - WECHSELN)), j = Math.sin(t * 60) * (2 + tear * 12), r = 205 * (1 + Math.sin(t * (9 + tear * 20)) * 0.03 + tear * 0.12);
    let inner = PAPERBG;
    let bag = `<path d="M${-r * 0.35} ${-r * 0.9} L${-r * 0.42} ${-r * 1.18} H${r * 0.42} L${r * 0.35} ${-r * 0.9}" fill="#dcc394" stroke="${INK}" stroke-width="7"/><circle r="${r}" fill="#e8d2a8" stroke="${INK}" stroke-width="8"/>`;
    bag += `<circle cx="-110" cy="-70" r="44" fill="#dcc394" stroke="#b9945c" stroke-width="5"/><path d="M80 -120 l36 -28 l36 28 v48 h-72z" fill="#dcc394" stroke="#b9945c" stroke-width="5"/>` + g('translate(110 160) scale(.3)', `<ellipse cx="0" cy="-80" rx="58" ry="80" fill="#dcc394" stroke="#b9945c" stroke-width="14"/>`);
    bag += `<rect x="-128" y="-34" width="256" height="104" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="0" y="8" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">UNIVERSUM</text><text x="0" y="48" text-anchor="middle" font-family="IN" font-weight="900" font-size="26" fill="#e3262f">1 STÜCK</text>`;
    if (tear > 0) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.4; bag += `<path d="M${Math.cos(a) * r * 0.75} ${Math.sin(a) * r * 0.75} L${Math.cos(a - 0.07) * (r + 260 * tear)} ${Math.sin(a - 0.07) * (r + 260 * tear)} L${Math.cos(a + 0.07) * (r + 260 * tear)} ${Math.sin(a + 0.07) * (r + 260 * tear)}Z" fill="#ffd21a" opacity=".9"/>`; }
    inner += FLOORG + g(`translate(${440 + j} ${790 - j * 0.5})`, bag);
    inner += man(145, 1010, 0.52, { screw: true, armL: [30, 10], armR: [115, 5], beard: BEARD, sweat: 2, sym: tear > 0 ? '!' : '', shake: tear > 0 ? t : 0 });
    if (k < 0.3) { sh = S36; shA = 14; } else if (tear > 0) { sh = t - 0.2; shA = 8 + tear * 16; }
    s = page('36', t, CLIP(inner)); cam(380, 760, 1.0 + k * 0.02);
  } else if (t < PING) { // big bang, new universe full of wardrobes
    const k = t - KNALL, e = ease(clamp(k / 1.1));
    let inner = SPACE + stars(t, 31);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 0.2, v = e * (180 + rnd(i * 3) * 330); inner += g(`translate(${360 + Math.cos(a) * v} ${740 + Math.sin(a) * v}) rotate(${t * 60 + i * 50})`, [wardrobe(0, 40, 90), screw(0, 0, 2), nightstand(0, 30, 0.6, 0), allen(0, 50, 0.6)][i % 4]); }
    inner += wPlanet(190, 560, 0.75 * e, t) + wPlanet(540, 640, 1.0 * e, t, '#ff4fd8', 14) + wPlanet(250, 900, 0.9 * e, t, '#7dff8a', -12);
    if (k < 1.1) inner += burst(360, 740, 40 + k * 900, `rgba(255,210,26,${0.95 - k * 0.8})`, 18) + `<circle cx="360" cy="740" r="${k * 620}" fill="none" stroke="#fff" stroke-width="${20 * (1.1 - k)}"/>`;
    if (k < 1.3) inner += big(360, 770, 'BUMM!', 130 + Math.sin(t * 30) * 8, '#e3262f');
    else inner += g(`translate(420 1000) rotate(${Math.sin(t * 3) * 25})`, man(0, 60, 0.4, { screw: true, armL: [130, 10], armR: [130, 10], beard: BEARD, sym: '?' }));
    if (k < 0.9) { sh = KNALL; shA = 60; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.12 - e * 0.1);
  } else if (t < S37) { // president penguin
    const k = t - PING, P2 = t >= PRAES;
    let inner = SPACE + stars(t, 31) + wPlanet(130, 520, 0.5, t) + wPlanet(600, 500, 0.45, t, '#ff4fd8');
    inner += `<rect x="36" y="1000" width="648" height="70" fill="#e3262f" stroke="${INK}" stroke-width="6"/>` + flag(120, 1000, 0.95, t) + flag(500, 1000, 0.95, t + 1);
    inner += g(`translate(0 ${lerp(300, 0, eob(k / 0.4))})`, penguin(360, 880, 1.35, t) + `<path d="M322 742 L386 868 L404 852 L348 734Z" fill="#ffd21a" stroke="${INK}" stroke-width="4"/>`) + podium(360, 1010, 1.05);
    if (P2) { inner += confetti2(t); if (t < PRAES + 0.4) { sh = PRAES; shA = 22; } }
    inner += man(100, 1040, 0.34, { screw: true, armL: [160, 10], armR: [160, 10], beard: BEARD }) + man(620, 1040, 0.34, { screw: false, jurgen: true, armL: [160 + Math.sin(t * 9) * 15, 10], armR: [160, 10] });
    if (k < 0.3) { sh = PING; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 780, 1.0 + k * 0.025);
  } else if (t < WAND) { // 37: screw the wardrobe to the wall
    const k = t - S37, on = t >= SCHRAUB - 0.5, ck = clamp((t - SCHRAUB) / Math.max(0.4, WAND - SCHRAUB));
    let inner = bricks(36, 336, 648, 680) + FLOORG + g(`rotate(${on ? Math.sin(t * 60) * 1 : 0} 480 1010)`, wardrobe(480, 1010, 430));
    if (ck > 0) inner += crack(360, 800, ck);
    inner += man(180, 1010, 0.55, { screw: true, armL: [40, 20], armR: [98, 0], propR: drill(t, on), beard: BEARD, shake: on ? t : 0, sweat: on ? 1 : 0 });
    if (on) inner += burst(372, 890, 24 + Math.abs(Math.sin(t * 40)) * 20, '#ffd21a', 9) + big(330, 600, 'BRRRRR', 62 + Math.sin(t * 40) * 5, '#ffd21a');
    if (k < 0.3) { sh = S37; shA = 14; } else if (on) { sh = t - 0.2; shA = 9; }
    s = page('37', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.02);
  } else { // the wall falls; behind it a giant assembles the universe
    const k = t - WAND, fall = clamp((t - FAELLT) / 0.55), fe = fall * fall, isEnd = t >= END, look = ease((t - IHM) / 0.5);
    let inner = SPACE + stars(t, 44) + (t < IHM ? wPlanet(120, 520, 0.45, t) : '');
    const lift = Math.sin(t * 2.5) * 14;
    inner += giant(t, { look, armL: look > 0 ? lerpA([95, 60], [35, 10], look) : [95, 60], armR: lerpA([112, -30], [60, 30], look) });
    inner += g(`translate(${620 - look * 20} ${600 + lift})`, sqEarth(0, 0, 0.2)) + (look < 0.5 ? g(`translate(190 ${700 - lift})`, booklet(0, 0, 0.95, -8, 'UNIVERSUM')) : '');
    if (look > 0) inner += bubble(180, 590, isEnd ? 'Bis morgen …' : 'Schraube F?', 250);
    inner += `<rect x="36" y="1000" width="648" height="70" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
    if (fall < 1) inner += g(`translate(0 1010) scale(1 ${1 - fe}) translate(0 -1010)`, bricks(36, 336, 648, 680) + crack(360, 800, 1) + wardrobe(480, 1010, 430));
    else inner += dustPuff(t, FAELLT + 0.55);
    const glow = t >= FF ? 1 : 0;
    if (isEnd) inner += man(170, 1040, 0.42, { sit: true, screw: true, armL: [20, 10], armR: [20, 10], beard: Math.min(2.2, BEARD + (t - END) * 0.1), tear: t > ZAHL + 0.8 });
    else inner += man(170, 1040, 0.42, { screw: true, armL: fall > 0 ? [150, 10] : [40, 20], armR: fall > 0 ? [150, 10] : [98, 0], beard: BEARD, sym: fall >= 1 ? '!!' : '' });
    if (glow) { const p = 1 + Math.sin(t * 12) * 0.15; inner += `<circle cx="196" cy="972" r="${30 * p}" fill="none" stroke="#e3262f" stroke-width="8"/><path d="M330 905 L238 955 M238 955 l14 -26 M238 955 l30 2" stroke="#e3262f" stroke-width="11" stroke-linecap="round" fill="none"/><text x="340" y="910" font-family="AB" font-size="46" fill="#ffd21a" stroke="${INK}" stroke-width="3">DA!</text>`; }
    if (t >= FAELLT + 0.5 && t < FAELLT + 1.1) { sh = FAELLT + 0.5; shA = 44; }
    if (t >= RIESE && t < RIESE + 0.5) { sh = RIESE; shA = 18; }
    if (isEnd && t < END + 0.35) { sh = END; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + Math.min(k, 6) * 0.008);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
const lerpA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
function confetti2(t) { let o = ''; for (let i = 0; i < 40; i++) { const x = 50 + rnd(i * 5) * 620, y = 336 + ((rnd(i * 9) * 728 + t * (160 + rnd(i) * 120)) % 728); o += `<rect x="${x}" y="${y}" width="16" height="9" fill="${['#e3262f', '#ffd21a', '#4aa3ff', '#3fae4a'][i % 4]}" transform="rotate(${t * 300 + i * 40} ${x + 8} ${y + 4})"/>`; } return o; }
function dustPuff(t, t0) { const k = (t - t0) / 0.9; if (k < 0 || k > 1) return ''; let o = ''; for (let i = 0; i < 12; i++) o += `<circle cx="${60 + i * 55}" cy="${1000 - k * (60 + rnd(i) * 90)}" r="${26 + k * 40}" fill="#fff" stroke="${INK}" stroke-width="4" opacity="${1 - k}"/>`; return o; }
function ov(t) {
  const o = makeOverlay();
  let n = 35; ST.forEach((k, i) => { if (t >= k) n = 35 + i; });
  const at = ST[n - 35], kk = eob((t - at) / 0.3);
  const pill = (a, b, col, txt, top = 360) => { if (t >= a && t < b) o.h.push(`<div class="pillx" style="top:${top}px;background:${col};transform:scale(${eob((t - a) / 0.3)})">${txt}</div>`); };
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${t < KNALL ? '66 MIO. + 1.483 J.' : '13,8 MRD. JAHRE'}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < SAUG) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${1 + Math.sin(t * 14) * 0.05})">⚠️ SAUGSTUFE 9 VON 3 ⚠️</div>`);
  pill(ALLES, HAUS, '#111', '🌀 Eingesaugt: Jürgen, 1 Dino'); pill(HAUS, MOND, '#1d3f8f', '🏠 Eingesaugt: das Haus'); pill(MOND, UNI, '#1d3f8f', '🌕 Eingesaugt: der Mond'); pill(UNI + 0.9, S36, '#e3262f', '🚨 BEUTEL VOLL');
  pill(NEU, PING, '#3fae4a', '✨ Universum 2.0'); pill(PRAES, S37, '#3fae4a', '🗳️ Wahlergebnis: 104 % Pinguin');
  pill(RIESE, IHM, '#1d3f8f', '📖 Schritt 2 von 900 Trillionen'); pill(FF, END, '#e3262f', '🔩 Fehlt: Schraube F');
  pill(END, 1e9, '#e3262f', '💬 Gibt er sie zurück? 👇');
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 12 HEUTE 18 UHR</div>`);
  finishOverlay(t, o, [SAUG, HAUS, MOND, UNI, S36, PING, S37, WAND, END], [KNALL, FAELLT + 0.5]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
