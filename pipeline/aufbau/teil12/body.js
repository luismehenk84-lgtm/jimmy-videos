// ================= TEIL 12 =================
RED = new Set(['12', '38', 'f', 'zurück', 'riese', 'universum', 'riss', '39', 'schrank', 'mann', '40', 'umtausch', 'kassenbon', 'jürgen', 'gutschein', 'fünf', 'euro', '2960']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const DREHT = L[1], S39 = L[2], BLICK = L[3], S40 = L[4], UMT = L[5], END = L[6];
const FFF = w(0, 7), ZUR = w(0, 8), FEST = w(1, 4), ZUFEST = w(1, 5), DASU = w(1, 7), RISS = w(1, 12), SCHAUEN = w(2, 2), ER = w(3, 4), SCHR2 = w(3, 8), UMTAUSCH = w(4, 2), BON = w(4, 5), ZURUECK = w(5, 5), KASSE = w(5, 6), JUERGEN = w(5, 10), GUT = w(5, 14), FUENF = w(5, 15), ZAHL = w(6, 1), MORGEN = w(6, 4);
const ST = [0, S39, S40];
// ---------- new props ----------
const G2 = (t, x, y, o) => g(`translate(${x} ${y})`, giant(t, o)); // giant, moved from his home (400,1130)
const gHand = (x, y, side, a) => { const h = marm(side * 44, -190, side, ...a).hand; return [400 + x + h[0] * 1.85, 1130 + y + h[1] * 1.85]; };
function uniBox(x, y, s, t, k = 0, r = 0) { // the universe as a framed flat-pack product
  let o = `<rect x="-150" y="-300" width="300" height="600" rx="8" fill="#e8d2a8" stroke="${INK}" stroke-width="8"/><rect x="-124" y="-274" width="248" height="548" fill="#10143a" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 0; i < 26; i++) o += `<circle cx="${-112 + rnd(i * 3) * 224}" cy="${-262 + rnd(i * 7) * 524}" r="${1.5 + rnd(i) * 3}" fill="#fff" opacity="${0.6 + 0.4 * Math.sin(t * 5 + i)}"/>`;
  o += wPlanet(-50, -150, 0.42, t) + wPlanet(60, 30, 0.42, t, '#ff4fd8', 12) + sqEarth(-40, 160, 0.17) + moon(65, 210, 24, t);
  if (k > 0) o += g('scale(.7)', crack(150, -330, k * 1.4).replace(/#111/g, '#ffd21a'));
  return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, o);
}
function plaster(x, y, s, r) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-110" y="-32" width="220" height="64" rx="32" fill="#f2c49b" stroke="${INK}" stroke-width="6"/><rect x="-36" y="-32" width="72" height="64" fill="#fbe3cb" stroke="${INK}" stroke-width="4"/>${[-80, -60, 60, 80].map(v => `<circle cx="${v}" cy="-9" r="4" fill="${INK}"/><circle cx="${v}" cy="11" r="4" fill="${INK}"/>`).join('')}`); }
// jagged vertical tear, x offset per y
const TEAR = [[380, 320], [330, 420], [410, 500], [335, 590], [420, 680], [340, 780], [415, 870], [350, 960], [390, 1080]];
const tearD = TEAR.map(p => p.join(' ')).join(' L');
function split(inner, gap, t) { // whole world torn in two, light behind
  const rays = [...Array(14)].map((_, i) => { const a = i / 14 * 6.283 + t * 0.5; return `<path d="M370 700 L${370 + Math.cos(a) * 700} ${700 + Math.sin(a) * 700} L${370 + Math.cos(a + 0.16) * 700} ${700 + Math.sin(a + 0.16) * 700}Z" fill="#fff" opacity=".55"/>`; }).join('');
  return `<defs><clipPath id="tl"><path d="M-100 320 L${tearD} L-100 1080Z"/></clipPath><clipPath id="tr"><path d="M900 320 L${tearD} L900 1080Z"/></clipPath></defs><rect x="36" y="336" width="648" height="728" fill="#ffd21a"/>` + rays +
    g(`translate(${-gap} 0) rotate(${-gap * 0.03} 36 1064)`, `<g clip-path="url(#tl)">${inner}</g><path d="M${tearD}" fill="none" stroke="${INK}" stroke-width="8"/>`) + g(`translate(${gap} 0) rotate(${gap * 0.03} 684 1064)`, `<g clip-path="url(#tr)">${inner}</g><path d="M${tearD}" fill="none" stroke="${INK}" stroke-width="8"/>`);
}
// Droste room: a man in front of a wardrobe that contains the room
const Q = 0.42, FX = 390, FY = 690;
const ox = FX - (FX - 36) * Q, oy = FY - (FY - 336) * Q, ow = 648 * Q, oh = 728 * Q;
function room(n, depth, t, wave) { // n = absolute level
  const wt = wave - (n - 2) * 0.16, up = wt > 0 ? ease(wt / 0.2) : 0;
  let o = `<rect x="36" y="336" width="648" height="728" fill="#fff"/><path d="M36 520 H684" stroke="#e5e0d2" stroke-width="5"/><rect x="36" y="1000" width="648" height="66" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
  o += `<rect x="560" y="440" width="86" height="104" fill="#dfefff" stroke="${INK}" stroke-width="6"/>` + sqEarth(603, 492, 0.13);
  o += `<rect x="${ox - 24}" y="${oy - 36}" width="${ow + 48}" height="${1000 - oy + 42}" fill="#f0e2c2" stroke="${INK}" stroke-width="8"/><rect x="${ox - 36}" y="${oy - 56}" width="${ow + 72}" height="26" fill="#f0e2c2" stroke="${INK}" stroke-width="7"/><rect x="${ox - 8}" y="${oy + oh + 22}" width="${ow + 16}" height="104" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${ox + ow / 2}" cy="${oy + oh + 74}" r="9" fill="${INK}"/>`;
  if (depth > 0) o += g(`translate(${FX} ${FY}) scale(${Q}) translate(${-FX} ${-FY})`, room(n + 1, depth - 1, t, wave)); else o += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="#ffd21a"/>`;
  o += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="none" stroke="${INK}" stroke-width="7"/>`;
  o += `<path d="M${ox - 24} ${oy - 36} L${ox - 118} ${oy - 78} V${oy + oh + 52} L${ox - 24} ${oy + oh + 10}Z M${ox + ow + 24} ${oy - 36} L${ox + ow + 118} ${oy - 78} V${oy + oh + 52} L${ox + ow + 24} ${oy + oh + 10}Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  if (n === 4) o += penguin(205, 1040, 1.7, t);
  else o += man(200, 1044, 1.12, { screw: false, armL: up > 0 ? [lerp(12, 150 + Math.sin(t * 16) * 18, up), 10] : [12, 10], armR: [12, 10], sym: up > 0 ? '!' : '' });
  return o;
}
function receipt(x, y, t, off) { // endless till receipt, y = slot
  const rows = [['1 × UNIVERSUM', '9,99'], ['1 × ERDE, ECKIG', '0,99'], ['1 × MOND', '0,79'], ['8 MRD. × MENSCH', 'GRATIS'], ['2 × DINOSAURIER', '2,49'], ['1 × URKNALL', '4,99'], ['4.200 × TEIL', '0,01'], ['1 × PINGUIN', '3,50'], ['1 × ZEIT', '0,20'], ['1 × TÜTE', '0,15']];
  let o = ''; const h = 58, first = Math.floor(off / h);
  for (let i = first - 1; i < first + 14; i++) { const yy = 350 + i * h - off, r = rows[((i % 10) + 10) % 10]; o += `<text x="${x - 178}" y="${yy}" font-family="IN" font-weight="900" font-size="25" fill="${INK}">${r[0]}</text><text x="${x + 178}" y="${yy}" text-anchor="end" font-family="IN" font-weight="900" font-size="25" fill="${INK}">${r[1]}</text>`; }
  return `<rect x="${x - 200}" y="300" width="400" height="800" fill="#fff" stroke="${INK}" stroke-width="7"/>` + o;
}
function voucher(x, y, s, r, five) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M-290 -150 H290 V-40 a40 40 0 0 0 0 80 V150 H-290 V40 a40 40 0 0 0 0 -80Z" fill="#ffd21a" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M-170 -140 V140" stroke="${INK}" stroke-width="5" stroke-dasharray="14 12"/>${g('translate(-232 0) scale(.62)', wardrobe(0, 75, 150))}<text x="55" y="-88" text-anchor="middle" font-family="AB" font-size="54" fill="${INK}">GUTSCHEIN</text>` + (five > 0 ? g(`translate(55 45) scale(${five})`, `<text x="0" y="0" text-anchor="middle" font-family="AB" font-size="122" fill="#e3262f" stroke="${INK}" stroke-width="4">5 €</text>`) : '') + `<text x="55" y="88" text-anchor="middle" font-family="IN" font-weight="900" font-size="23" fill="${INK}">für: 1 Universum (gebraucht)</text><text x="55" y="122" text-anchor="middle" font-family="IN" font-weight="900" font-size="19" fill="#8a6d00">gültig bis: gestern</text>`); }
function carton2(x, y, s, r, t, k) { // carton labelled universe, light leaking from the crack
  return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-170" y="-250" width="340" height="250" fill="#e8d2a8" stroke="${INK}" stroke-width="8"/><path d="M-170 -250 L-120 -290 H120 L170 -250" fill="#dcc394" stroke="${INK}" stroke-width="7"/><path d="M60 -250 L84 -190 L48 -140 L90 -80 L62 0" fill="none" stroke="${INK}" stroke-width="16"/><path d="M60 -250 L84 -190 L48 -140 L90 -80 L62 0" fill="none" stroke="#ffd21a" stroke-width="8"/><text x="-20" y="-160" text-anchor="middle" font-family="AB" font-size="42" fill="${INK}">UNIVERSUM</text><text x="-34" y="-116" text-anchor="middle" font-family="IN" font-weight="900" font-size="25" fill="#e3262f">leicht gerissen</text>` + plaster(66, -60, 0.45, -20) + penguin(-95, -262, 0.5, t));
}
function shopBg(t) { let o = `<rect x="36" y="336" width="648" height="728" fill="#dfefff"/>`; for (let r = 0; r < 3; r++) { o += `<rect x="36" y="${560 + r * 130}" width="648" height="14" fill="#9aa1ad" stroke="${INK}" stroke-width="4"/>`; for (let i = 0; i < 9; i++) o += (r + i) % 3 === 0 ? wardrobe(80 + i * 72, 558 + r * 130, 84) : (r + i) % 3 === 1 ? `<circle cx="${80 + i * 72}" cy="${528 + r * 130}" r="27" fill="${['#ff4fd8', '#4aa3ff', '#7dff8a', '#ffd21a'][(i + r) % 4]}" stroke="${INK}" stroke-width="5"/>` : bigScrew(66 + i * 72, 540 + r * 130, 0.38); } return o; }
const shopSign = (x, y, txt, wd) => `<path d="M${x - wd * 0.4} 330 V${y} M${x + wd * 0.4} 330 V${y}" stroke="${INK}" stroke-width="5"/><rect x="${x - wd / 2}" y="${y}" width="${wd}" height="66" rx="8" fill="#1d3f8f" stroke="${INK}" stroke-width="6"/><text x="${x}" y="${y + 47}" text-anchor="middle" font-family="AB" font-size="38" fill="#ffd21a">${txt}</text>`;

function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < DREHT) { // 38: the giant already has him by the collar
    const plop = t >= FFF, k = t - FFF, aL = [128 + Math.sin(t * 9) * 9, 20], h = gHand(120, 0, -1, aL);
    const aR = plop ? lerpA([60, 40], [140, 10], ease(k / 0.35)) : [60 + Math.sin(t * 9) * 6, 60];
    let inner = SPACE + stars(t, 44) + wPlanet(600, 480, 0.4, t) + uniBox(118, 930, 0.42, t, 0, -8) + G2(t, 120, 0, { look: 0.2, armL: aL, armR: aR });
    const sw = Math.sin(t * 9 - 0.8) * (t < 0.8 ? 34 : 24);
    if (!plop) inner += g(`translate(${h[0]} ${h[1]}) rotate(${sw})`, man(0, 122, 0.6, { screw: true, armL: [120 + Math.sin(t * 22) * 40, 20], armR: [120 - Math.sin(t * 22) * 40, 20], walk: t * 20, beard: BEARD * 0.7, sym: '!!', sweat: 2 }) + `<path d="M-16 -4 Q0 26 16 -4" fill="#fff" stroke="${INK}" stroke-width="6"/>`);
    else { // plopp: screw out, man spins away
      const p = clamp(k / (DREHT - FFF)), hr = gHand(120, 0, 1, aR);
      inner += g(`translate(${lerp(h[0], 190, p)} ${lerp(h[1] + 60, 1180, p * p)}) rotate(${-p * 900})`, man(0, 60, 0.6, { screw: false, armL: [140, 10], armR: [140, 10], beard: BEARD * 0.7, sym: '!!' }));
      inner += burst(Math.min(610, hr[0]), hr[1] - 26, 78 + Math.sin(t * 20) * 8, '#ffe680', 14) + g(`translate(${Math.min(610, hr[0])} ${hr[1]})`, SCREWV(0.95));
      if (k < 0.8) inner += big(290, 560, 'PLOPP!', 92 + Math.sin(t * 30) * 6, '#ffd21a');
      if (k < 0.5) { sh = FFF; shA = 40; }
    }
    if (t < 0.6) { sh = 0; shA = 34; } else if (!plop) { sh = t - 0.3; shA = 7; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.05 + t * 0.008);
  } else if (t < DASU) { // the giant tightens: tight … too tight
    const tooT = t >= ZUFEST, k = tooT ? clamp((t - ZUFEST) / (DASU - ZUFEST)) : 0, rot = tooT ? t * 900 : t < FEST ? (t - DREHT) * 420 : 0, j = tooT ? Math.sin(t * 80) * (3 + k * 9) : 0;
    let inner = SPACE + stars(t, 44);
    inner += G2(t, -190, 0, { look: -0.15, armL: [30, 10], armR: [100 + Math.sin(rot * D2R) * 10, -14] });
    inner += uniBox(520 + j, 740, 1.0, t, k * 0.8, j * 0.2);
    const hr = gHand(-190, 0, 1, [100 + Math.sin(rot * D2R) * 10, -14]);
    inner += g(`translate(408 ${590 + j}) rotate(${rot})`, `<circle r="52" fill="#ffe680" stroke="${INK}" stroke-width="8"/><text x="0" y="22" text-anchor="middle" font-family="AB" font-size="60" fill="${INK}">F</text>` + allen(0, 74, 0.7));
    if (!tooT && t >= FEST) inner += checkCircle(520, 910, true) + big(520, 800, '*KLICK*', 56, '#7dff8a');
    if (tooT) inner += big(370, 1000, 'KNIRSCH', 70 + k * 26 + Math.sin(t * 40) * 5, '#e3262f');
    inner += man(130, 1050, 0.34, { screw: false, armL: tooT ? [150, 10] : [20, 10], armR: tooT ? [150, 10] : [20, 10], beard: BEARD * 0.8, sym: tooT ? '!!' : '' });
    if (t < DREHT + 0.3) { sh = DREHT; shA = 14; } else if (tooT) { sh = t - 0.2; shA = 8 + k * 18; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02);
  } else if (t < S39) { // the whole universe tears
    const k = clamp((t - DASU) / (RISS - DASU)), wide = t >= RISS ? eob((t - RISS) / 0.35) : 0, gap = k * 14 + wide * 62;
    let inner = SPACE + stars(t, 44) + wPlanet(150, 520, 0.6, t) + wPlanet(570, 560, 0.55, t, '#ff4fd8', 12) + G2(t, 90, 0, { look: 0.5, armL: [150, 40], armR: [150, 40] });
    inner = split(inner, gap, t);
    const P0 = RISS + 0.35;
    inner += man(200, 1050, 0.5, { screw: false, armL: [20, 10], armR: t > P0 - 0.15 ? [140, 0] : [20, 10], beard: BEARD, sym: t > RISS ? '' : '!', sweat: 1 });
    if (t > P0) inner += plaster(372, 830, 1.25 * eob((t - P0) / 0.2), -8);
    if (t < RISS && t > DASU) inner += big(340, 610, 'KRRRK', 80 + Math.sin(t * 40) * 6, '#ffd21a');
    if (t >= RISS && t < RISS + 0.5) { sh = RISS; shA = 55; } else if (t < RISS) { sh = t - 0.2; shA = 12; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.03);
  } else if (t < S40) { // 39: look into the wardrobe
    const open = clamp((t - SCHAUEN) / 0.3);
    if (t < SCHAUEN + 0.05) { // closed, rattling, light leaking
      const k = t - S39, j = Math.sin(t * 65) * (4 + k * 5);
      let inner = PAPERBG + FLOORG + burst(430, 740, 330 + Math.sin(t * 25) * 20, '#ffe680', 18) + g(`rotate(${j * 0.35} 430 1010)`, wardrobe(430 + j, 1010, 520));
      inner += man(150, 1010, 0.62, { screw: false, armL: [20, 10], armR: [95, 0], beard: BEARD, sym: '?', shake: t }) + big(430, 620, 'RUMPEL', 62 + Math.sin(t * 30) * 5, '#e3262f');
      sh = t < S39 + 0.3 ? S39 : t - 0.2; shA = t < S39 + 0.3 ? 16 : 8;
      s = page('39', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.05);
    } else { // endless zoom through two levels, then everyone waves
      const z = 2 * ease((t - BLICK + 0.1) / (SCHR2 - BLICK - 0.35)), n = Math.min(2, Math.floor(z)), f = z - n, sc = Math.pow(1 / Q, f);
      let inner = g(`translate(${FX} ${FY}) scale(${sc}) translate(${-FX} ${-FY})`, room(n, 4, t, t - (SCHR2 - 0.2)));
      if (t < SCHAUEN + 0.5) { inner += big(360, 480, 'TADAA!', 84, '#ffd21a'); sh = SCHAUEN; shA = 26; }
      s = page('', t, CLIP(inner)); cam(360, 740, 1.03);
    }
  } else if (t < UMT) { // 40: the receipt
    const stop = BON + 0.1, run = Math.min(t, stop) - S40, off = 1500 * run + 0;
    let inner = SPACE + stars(t, 12) + sqEarth(130, 560, 0.24) + receipt(455, 0, t, off);
    const done = t >= stop, j = done ? 0 : Math.sin(t * 60) * 5;
    if (!done) inner += motionLines(455, 480, 0, 0) + [...Array(6)].map((_, i) => `<path d="M${650 + rnd(i) * 26} ${420 + ((i * 120 - t * 900) % 640 + 640) % 640} v80" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join('');
    inner += man(150, 1050, 0.62, { screw: false, armL: [150 + j * 3, 20], armR: [100 + j * 3, 0], beard: BEARD, sweat: done ? 0 : 2, sym: done ? '?' : '!', shake: done ? 0 : t });
    if (t > UMTAUSCH && !done) inner += big(430, 720, 'RRRRRT', 74 + Math.sin(t * 40) * 6, '#ffd21a');
    if (done) inner += g(`translate(455 760) rotate(-5) scale(${eob((t - stop) / 0.25)})`, `<rect x="-205" y="-125" width="410" height="250" rx="12" fill="#fff" stroke="#e3262f" stroke-width="12"/><text x="0" y="-62" text-anchor="middle" font-family="AB" font-size="40" fill="${INK}">KASSENBON</text><text x="0" y="22" text-anchor="middle" font-family="AB" font-size="54" fill="#e3262f">4,5 Mrd. km</text><text x="0" y="82" text-anchor="middle" font-family="IN" font-weight="900" font-size="27" fill="${INK}">(reicht bis Neptun)</text>`);
    if (t < S40 + 0.3) { sh = S40; shA = 16; } else if (!done) { sh = t - 0.2; shA = 8; } else if (t < stop + 0.4) { sh = stop; shA = 22; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.03);
  } else if (t < KASSE) { // giant brings it back
    const k = t - UMT, d = ZURUECK - UMT, p = clamp(k / d), hit = t >= ZURUECK, wob = Math.sin(t * 9) * 8;
    const bx = lerp(180, 440, ease(p)), by = hit ? 880 : 800 - Math.abs(wob) * 3;
    let inner = shopBg(t) + shopSign(500, 525, 'UMTAUSCH', 330);
    inner += G2(t, lerp(-280, -215, ease(p)), -Math.abs(wob) * 1.5, { look: 0, armL: [20, 10], armR: hit ? [70, 10] : [85, 10] });
    inner += `<rect x="330" y="880" width="370" height="200" fill="#1d3f8f" stroke="${INK}" stroke-width="8"/><rect x="310" y="868" width="400" height="28" fill="#ffd21a" stroke="${INK}" stroke-width="7"/>`;
    inner += carton2(hit ? 500 : bx + 40, hit ? 868 : by, 0.95, hit ? 0 : wob, t);
    if (hit) { inner += big(360, 620, 'RUMMS!', 90, '#e3262f'); if (t < ZURUECK + 0.6) { sh = ZURUECK; shA = 45; } }
    else { sh = t - 0.3; shA = 4; } if (k < 0.3) { sh = UMT; shA = 12; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02 + k * 0.01);
  } else if (t < END) { // Jürgen at the till, voucher
    const k = t - KASSE, J = t >= JUERGEN, V = t >= GUT, V5 = t >= FUENF;
    let inner = shopBg(t) + shopSign(180, 525, 'KASSE 1', 270);
    inner += `<rect x="560" y="525" width="100" height="66" rx="8" fill="#111" stroke="${INK}" stroke-width="5"/><text x="610" y="571" text-anchor="middle" font-family="AB" font-size="34" fill="#e3262f">ZU</text>`;
    inner += g(`translate(0 ${lerp(260, 0, eob(k / 0.35))})`, man(400, 1060, 1.25, { screw: false, jurgen: true, armL: J ? [150 + Math.sin(t * 12) * 18, 10] : [30, 40], armR: [40, 50], headTilt: Math.sin(t * 4) * 5 }));
    if (J) inner += `<path d="M356 838 h88 v34 h-88z" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="400" y="864" text-anchor="middle" font-family="AB" font-size="20" fill="${INK}">JÜRGEN</text>`;
    inner += `<rect x="30" y="930" width="670" height="150" fill="#1d3f8f" stroke="${INK}" stroke-width="8"/><rect x="20" y="916" width="690" height="28" fill="#ffd21a" stroke="${INK}" stroke-width="7"/>` + kommode(585, 914, 0.85, t) + `<rect x="540" y="742" width="90" height="42" fill="#111" stroke="${INK}" stroke-width="5"/><text x="585" y="774" text-anchor="middle" font-family="AB" font-size="28" fill="#7dff8a">${V5 ? '5,00' : '9,99'}</text>` + nightstand(140, 916, 0.95, t);
    inner += man(240, 1066, 0.36, { screw: false, armL: [150, 10], armR: [20, 10], beard: BEARD });
    if (V) { inner += voucher(360, 700, lerp(2.2, 0.98, ease((t - GUT) / 0.18)), -5 + Math.sin(t * 5) * 2, V5 ? eob((t - FUENF) / 0.3) : 0); if (V5) inner += confetti2(t); }
    if (k < 0.3) { sh = KASSE; shA = 14; } if (J && t < JUERGEN + 0.4) { sh = JUERGEN; shA = 20; } if (V && t < GUT + 0.5) { sh = GUT + 0.15; shA = 30; } if (V5 && t < FUENF + 0.5) { sh = FUENF; shA = 36; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02 + k * 0.012);
  } else { // no universe left
    const k = t - END, back = t >= ZAHL + 0.7;
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f"/><ellipse cx="330" cy="985" rx="270" ry="46" fill="#ffe680"/><path d="M330 300 L60 985 H600Z" fill="#ffe680" opacity=".16"/>`;
    inner += man(290, 985, 0.72, { sit: true, screw: true, armL: [20, 10], armR: [80, -30], beard: Math.min(2, BEARD + k * 0.1), tear: t > ZAHL + 1 });
    const h = marm(44, -190, 1, 80, -30).hand; inner += voucher(290 + h[0] * 0.72 + 50, 985 + h[1] * 0.72 - 26, 0.3, 6, 1);
    inner += plank(505, 960, 150, 24, -6, '') + screw(480, 990, 1.4, 10);
    if (back) { const p = 1 + Math.sin(t * 12) * 0.12; inner += `<circle cx="331" cy="873" r="${32 * p}" fill="none" stroke="#e3262f" stroke-width="8"/><path d="M470 730 L366 846 M366 846 l6 -32 M366 846 l32 -8" stroke="#e3262f" stroke-width="11" stroke-linecap="round" fill="none"/>` + big(520, 712, 'SCHRAUBE F!?', 38, '#ffd21a'); }
    if (k < 0.4) { sh = END; shA = 22; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.02 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 38; ST.forEach((k, i) => { if (t >= k) n = 38 + i; });
  const at = ST[n - 38], kk = eob((t - at) / 0.3);
  const pill = (a, b, col, txt, top = 360) => { if (t >= a && t < b) o.h.push(`<div class="pillx" style="top:${top}px;background:${col};transform:scale(${eob((t - a) / 0.3)})">${txt}</div>`); };
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${t < ZURUECK ? '13,8 MRD. JAHRE' : 'UMGETAUSCHT'}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < FFF) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${1 + Math.sin(t * 14) * 0.05})">⚠️ NICHT LOSLASSEN ⚠️</div>`);
  pill(FEST, ZUFEST, '#3fae4a', '✅ Universum: fertig'); pill(ZUFEST, DASU, '#e3262f', '🔧 Drehmoment: 900 Trillionen');
  pill(RISS, S39, '#e3262f', '🩹 Garantie: erloschen');
  pill(BLICK, SCHR2 - 0.2, '#1d3f8f', '🚪 Schrank im Schrank im Schrank'); pill(SCHR2 - 0.2, S40, '#3fae4a', '👋 Er winkt zurück');
  pill(UMTAUSCH, BON + 0.1, '#1d3f8f', '🧾 Bon wird gedruckt …');
  pill(UMT, ZURUECK, '#1d3f8f', '🎫 Sie sind Nr. 8.000.000.001'); pill(ZURUECK, KASSE, '#e3262f', '📦 Rückgabegrund: Riss');
  pill(JUERGEN, GUT, '#3fae4a', '🧾 Kasse zu: Mittagspause');
  pill(END, 1e9, '#e3262f', '💬 Was kaufst DU für 5 €? 👇');
  if (t >= MORGEN) o.h.push(`<div class="next" style="top:450px;transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 13 MORGEN</div>`);
  finishOverlay(t, o, [DREHT, S39, S40, UMT, KASSE, END], [FFF, RISS, SCHAUEN + 0.05, GUT]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
