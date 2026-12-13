// ================= AUFBAUANLEITUNG 01: Kleiderschrank VERZWEIFELBORG =================
RED = new Set(['verzweifelborg', '20', 'minuten', 'jürgen', 'gefühl', '4200', 'auto', 'zweiten', 'bürgermeister', '2039', 'kinder', '12', 'drin', 'rücken', '2993', 'morgen']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const ST = [L[1], L[2], L[3], L[4], L[5], L[6], L[7]], TW = L[8], END = L[9], TOT = TIM.total;
const JUERGEN = w(1, 8), NIE = w(2, 8), GEF = w(2, 14), N4200 = w(3, 6), AUTO = w(3, 11), J2 = w(4, 5), BGM = w(5, 7), DIENST = w(6, 4), Y2039 = w(6, 5), KIND = w(6, 9), FERTIG = w(7, 5), CM = w(7, 6), JDRIN = w(7, 8), RUECK = w(8, 9);
const INK = '#111', PAPER = '#f6f3ea';

// ---------- manual-style figure (blank face, symbols for emotion) ----------
function mlimb(pts, wdt = 13) { const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'); return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${wdt + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${wdt}" stroke-linecap="round" stroke-linejoin="round"/>`; }
function marm(sx, sy, side, a1, a2, l1 = 62, l2 = 58) { const e = [sx + side * Math.sin(a1 * D2R) * l1, sy + Math.cos(a1 * D2R) * l1]; const a = a1 - a2; const h = [e[0] + side * Math.sin(a * D2R) * l2, e[1] + Math.cos(a * D2R) * l2]; return { svg: mlimb([[sx, sy], e, h]), hand: h }; }
function man(x, y, s, o = {}) {
  let out = '';
  const sit = o.sit;
  // legs
  if (sit) out += mlimb([[-24, -92], [-60, -40], [-62, 0]]) + mlimb([[24, -92], [60, -40], [62, 0]]);
  else { const sw = o.walk != null ? Math.sin(o.walk) * 14 : 0; out += mlimb([[-22, -95], [-28 - sw, 0]]) + mlimb([[22, -95], [28 + sw, 0]]); }
  out += `<ellipse cx="-30" cy="2" rx="20" ry="8" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="30" cy="2" rx="20" ry="8" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  // body
  out += `<path d="M-48 -200 Q-56 -140 -44 -88 H44 Q56 -140 48 -200 Q0 -218 -48 -200Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  // arms
  const aL = marm(-44, -190, -1, ...(o.armL || [12, 10])), aR = marm(44, -190, 1, ...(o.armR || [12, 10]));
  out += aL.svg + aR.svg + `<circle cx="${aL.hand[0]}" cy="${aL.hand[1]}" r="12" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${aR.hand[0]}" cy="${aR.hand[1]}" r="12" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  if (o.propR) out += g(`translate(${aR.hand[0]} ${aR.hand[1]})`, o.propR);
  // head
  out += g(`rotate(${o.headTilt || 0} 0 -205)`, `<circle cx="0" cy="-252" r="44" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    (o.jurgen ? `<path d="M-30 -232 Q-14 -246 0 -236 Q14 -246 30 -232 Q14 -224 0 -230 Q-14 -224 -30 -232Z" fill="${INK}"/><rect x="-40" y="-300" width="80" height="12" rx="4" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-26" y="-330" width="52" height="34" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>` : '') +
    (o.beard ? `<path d="M-38 -236 Q-40 ${-236 + 170 * o.beard} 0 ${-226 + 190 * o.beard} Q40 ${-236 + 170 * o.beard} 38 -236 Q0 -214 -38 -236Z" fill="#fff" stroke="${INK}" stroke-width="5"/>${[...Array(Math.round(6 * o.beard))].map((_, i) => `<path d="M${-20 + i * 8} ${-220 + i * 18 * o.beard} q6 20 -2 40" stroke="${INK}" stroke-width="3" fill="none"/>`).join('')}` : ''));
  // screw F on his back (drawn last so the beard never hides it)
  if (o.screw !== false) out += g(`translate(46 -160) rotate(20)`, `<rect x="0" y="-5" width="26" height="10" fill="#bbb" stroke="${INK}" stroke-width="3"/><path d="M4 -5 L4 5 M10 -5 L10 5 M16 -5 L16 5 M22 -5 L22 5" stroke="${INK}" stroke-width="2"/><circle cx="-2" cy="0" r="9" fill="#ccc" stroke="${INK}" stroke-width="3"/><path d="M-6 0 H2" stroke="${INK}" stroke-width="2.5"/>`);
  // emotion symbols
  if (o.sym) out += `<text x="${o.sym.length > 1 ? 58 : 52}" y="-300" font-family="AB" font-size="64" fill="${INK}">${o.sym}</text>`;
  if (o.sweat) for (let i = 0; i < o.sweat; i++) out += `<path d="M${-70 - i * 18} ${-280 + i * 26} q12 22 0 30 q-12 -8 0 -30Z" fill="#9fd8ff" stroke="${INK}" stroke-width="4"/>`;
  if (o.tear) out += `<path d="M-16 -250 q10 20 0 28 q-10 -8 0 -28Z" fill="#9fd8ff" stroke="${INK}" stroke-width="4"/>`;
  if (o.shake) x += Math.sin(o.shake * 70) * 4;
  return g(`translate(${x} ${y}) rotate(${o.tilt || 0}) scale(${s})`, out);
}
// ---------- props in manual style ----------
const wardrobe = (x, y, h) => { const wd = h * 0.55; return g(`translate(${x} ${y})`, `<rect x="${-wd / 2}" y="${-h}" width="${wd}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="${Math.max(2, h / 40)}"/><path d="M0 ${-h} V0" stroke="${INK}" stroke-width="${Math.max(1.5, h / 60)}"/><circle cx="${-wd * 0.08}" cy="${-h / 2}" r="${h / 50 + 1}" fill="${INK}"/><circle cx="${wd * 0.08}" cy="${-h / 2}" r="${h / 50 + 1}" fill="${INK}"/><rect x="${-wd / 2 - 2}" y="${-h - h * 0.04}" width="${wd + 4}" height="${h * 0.05}" fill="#fff" stroke="${INK}" stroke-width="${Math.max(1.5, h / 60)}"/>`); };
function carton(x, y, open = 0) { return g(`translate(${x} ${y})`, `<path d="M-150 0 V-200 H150 V0Z" fill="#e8d2a8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-150 -200 L${-150 - 50 * open} ${-260 + 30 * open} L-10 -260 L0 -200Z" fill="#dcc394" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M150 -200 L${150 + 50 * open} ${-260 + 30 * open} L10 -260 L0 -200Z" fill="#dcc394" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  ${wardrobe(-80, -40, 120)}<text x="40" y="-120" text-anchor="middle" font-family="AB" font-size="22" fill="${INK}">VERZWEIFEL-</text><text x="40" y="-92" text-anchor="middle" font-family="AB" font-size="22" fill="${INK}">BORG</text>
  <path d="M-10 -60 h100 M-10 -40 h80" stroke="${INK}" stroke-width="4"/>`); }
const screw = (x, y, s = 1, r = 0) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="0" y="-5" width="30" height="10" fill="#ccc" stroke="${INK}" stroke-width="3"/><circle cx="-3" cy="0" r="10" fill="#ddd" stroke="${INK}" stroke-width="3"/><path d="M-8 0 H2" stroke="${INK}" stroke-width="2.5"/>`);
const dowel = (x, y, r = 0) => g(`translate(${x} ${y}) rotate(${r})`, `<rect x="-14" y="-5" width="28" height="10" rx="5" fill="#e8d2a8" stroke="${INK}" stroke-width="3"/>`);
const plank = (x, y, w2, h2, r = 0, lab = '') => g(`translate(${x} ${y}) rotate(${r})`, `<rect x="${-w2 / 2}" y="${-h2 / 2}" width="${w2}" height="${h2}" fill="#f0e2c2" stroke="${INK}" stroke-width="5"/>${lab ? `<text x="0" y="12" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">${lab}</text>` : ''}`);
function clock(x, y, r, t, speed = 1) { const a = t * speed * 360, b = t * speed * 30; return g(`translate(${x} ${y})`, `<circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="6"/>${[...Array(12)].map((_, i) => `<path d="M0 ${-r + 6} v10" stroke="${INK}" stroke-width="4" transform="rotate(${i * 30})"/>`).join('')}<path d="M0 0 V${-r * 0.75}" stroke="${INK}" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/><path d="M0 0 V${-r * 0.5}" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${b})"/>`); }
const checkCircle = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="36" fill="#fff" stroke="${INK}" stroke-width="6"/>` + (ok ? `<path d="M${x - 16} ${y} l12 14 l22 -26" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${x - 15} ${y - 15} l30 30 M${x + 15} ${y - 15} l-30 30" stroke="#e3262f" stroke-width="8" stroke-linecap="round"/>`);
const arrowC = (x, y, r, rot = 0) => g(`translate(${x} ${y}) rotate(${rot})`, `<path d="M${-r} 0 A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${INK}" stroke-width="6"/><path d="M${r - 14} -6 L${r} 10 L${r + 14} -8Z" fill="${INK}"/>`);
const phone = `<g transform="rotate(-20)"><rect x="-16" y="-50" width="32" height="56" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`;
function bubble(x, y, txt, wdt = 330) { return `<path d="M${x - wdt / 2} ${y - 56} h${wdt} a16 16 0 0 1 16 16 v70 a16 16 0 0 1 -16 16 h${-wdt + 70} l-40 36 l6 -36 h${-30} a16 16 0 0 1 -16 -16 v-70 a16 16 0 0 1 16 -16Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-family="IN" font-weight="900" font-size="30" fill="${INK}">${txt}</text>`; }
function pizzaBox(x, y, r = 0) { return g(`translate(${x} ${y}) rotate(${r})`, `<rect x="-60" y="-12" width="120" height="24" fill="#e8d2a8" stroke="${INK}" stroke-width="4"/><text x="0" y="7" text-anchor="middle" font-family="IN" font-weight="900" font-size="14" fill="#a33">PIZZA</text>`); }
// ---------- page ----------
function page(n, t, inner) { // white page with big step number
  return `<rect x="-400" y="-400" width="1520" height="2200" fill="${PAPER}"/>` +
    `<rect x="30" y="330" width="660" height="740" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/>` +
    (n ? `<text x="62" y="448" font-family="AB" font-size="92" fill="${INK}">${n}</text>` : '') + inner;
}
const FLOOR = 980;
const floorLine = `<path d="M60 ${FLOOR + 4} H660" stroke="${INK}" stroke-width="4" stroke-dasharray="2 0"/>`;

// ================= FRAME =================
const car = (x, y, sc) => g(`translate(${x} ${y}) scale(${sc})`, `<path d="M-110 0 V-40 Q-100 -60 -60 -62 L-34 -100 H40 L72 -62 Q110 -60 112 -30 V0Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-26 -90 H34 L56 -62 H-46Z" fill="#dfefff" stroke="${INK}" stroke-width="4"/><circle cx="-62" cy="0" r="24" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="66" cy="0" r="24" fill="#fff" stroke="${INK}" stroke-width="6"/>`);
const allen = (x, y, sc) => g(`translate(${x} ${y}) scale(${sc})`, `<path d="M-14 0 V-150 Q-14 -170 6 -170 H70 V-150 H14 V0Z" fill="#9aa1ad" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`);
function frame(t) {
  let s = '', sh = -99, shA = 10;
  const beard = t < ST[5] ? 0 : t < KIND ? clamp((t - DIENST) / 2.0) : 1;
  if (t < ST[0]) { // HOOK
    const hop = Math.abs(Math.sin(t * 5)) * 14;
    s = page('', t, floorLine + carton(470, FLOOR) + man(220, FLOOR - hop, 1.25, { armL: [160, 10], armR: [160, 10], sym: '!' }) +
      clock(170, 470, 60, t * 0.1) + `<text x="250" y="490" font-family="AB" font-size="54" fill="${INK}">20 MIN</text>` + checkCircle(470, 470, true));
    cam(360, 690, 1.0 + t * 0.015);
  } else if (t < ST[1]) { // 1: Jürgen in the box
    const up = clamp((t - JUERGEN + 0.4) / 0.4);
    s = page('1', t, floorLine + man(470, FLOOR - 40 - up * 120, 0.9, { jurgen: true, screw: false, armL: [150, 20], armR: [150 + Math.sin(t * 9) * 15, 20] }) + carton(470, FLOOR, 1) +
      man(190, FLOOR, 1.1, { armL: [20, 10], armR: [20, 10], sym: up > 0 ? '!?' : '' }) +
      (t > w(1, 9) ? `<rect x="390" y="470" width="190" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="485" y="518" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">JÜRGEN ♥</text>` : ''));
    if (up > 0 && up < 1) sh = JUERGEN - 0.4, shA = 6;
    cam(360, 700, 1.0);
  } else if (t < ST[2]) { // 2: screw F is a feeling
    let list = `<rect x="80" y="470" width="260" height="330" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    ['A ×1', 'B ×12', 'C ×340', 'D ×7', 'E ×2', 'F ×1'].forEach((r, i) => list += `<text x="110" y="${520 + i * 50}" font-family="IN" font-weight="900" font-size="32" fill="${INK}">${r}</text>` + (i < 5 ? `<path d="M290 ${508 + i * 50} l8 10 l16 -20" stroke="${INK}" stroke-width="5" fill="none"/>` : ''));
    list += `<ellipse cx="170" cy="760" rx="90" ry="34" fill="none" stroke="#e3262f" stroke-width="7"/>` + checkCircle(300, 760, false);
    let feel = '';
    if (t > GEF - 0.3) { const k = eob((t - GEF + 0.3) / 0.4); feel = g(`translate(500 600) scale(${k})`, `<path d="M0 60 C-130 -20 -80 -130 0 -70 C80 -130 130 -20 0 60Z" fill="#ffd6de" stroke="${INK}" stroke-width="6"/><g stroke-dasharray="8 6">${screw(-40, -20, 2.6, 0)}</g>`); }
    s = page('2', t, floorLine + list + feel + man(500, FLOOR, 1.0, { armL: [30, 80], armR: [30, 80], tear: t > GEF, sym: t > NIE ? '…' : '?' }) +
      man(640, FLOOR, 0.55, { jurgen: true, screw: false, armR: [130, 40] }));
    cam(360, 700, 1.0);
  } else if (t < ST[3]) { // 3: 4.200 parts, one is your car
    const k = clamp((t - ST[2]) / 1.4); let parts = '';
    for (let i = 0; i < 70; i++) { const px = 80 + rnd(i) * 560, py = 560 + rnd(i + 7) * 400; const fx = lerp(520, px, ease(k)), fy = lerp(860, py, ease(k)) - Math.sin(k * Math.PI) * 200 * rnd(i + 3);
      parts += i % 3 === 0 ? screw(fx, fy, 0.9, i * 47) : i % 3 === 1 ? dowel(fx, fy, i * 33) : plank(fx, fy, 70 + rnd(i) * 60, 14, i * 21); }
    const ca = t > AUTO - 0.3 ? car(470, FLOOR - 10, 1.1 * eob((t - AUTO + 0.3) / 0.4)) + `<rect x="400" y="${FLOOR - 190}" width="150" height="44" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="475" y="${FLOOR - 158}" text-anchor="middle" font-family="AB" font-size="24" fill="${INK}">TEIL 3.817</text>` : '';
    s = page('3', t, floorLine + parts + ca + man(180, FLOOR, 1.05, { sit: true, armL: [40, 60], armR: [70, 20], sym: t > AUTO ? '!!!' : t > N4200 ? '!!' : '?' }) +
      (t > N4200 && t < AUTO - 0.3 ? `<text x="360" y="580" text-anchor="middle" font-family="AB" font-size="${110 * eob((t - N4200) / 0.3)}" fill="#e3262f" stroke="${INK}" stroke-width="5" paint-order="stroke">×4.200</text>` : ''));
    if (t > N4200 && t < N4200 + 0.6) sh = N4200, shA = 8;
    cam(360, 690, 1.0);
  } else if (t < ST[4]) { // 4: Jürgen builds a second Jürgen
    const k = clamp((t - J2) / 2.2);
    const pict = `<g>${man(160, 600, 0.45, { screw: false })}<g opacity=".5">${man(260, 600, 0.45, { screw: false })}</g><path d="M220 480 l80 110 M300 480 l-80 110" stroke="#e3262f" stroke-width="9" stroke-linecap="round"/><text x="330" y="540" font-family="AB" font-size="54" fill="${INK}">2×</text></g>`;
    let j2 = '';
    if (t > J2) { j2 += plank(520, FLOOR - 60, 26, 120, 0) + (k > 0.3 ? plank(520, FLOOR - 160, 110, 120, 0) : '') + (k > 0.6 ? `<circle cx="520" cy="${FLOOR - 260}" r="40" fill="#f0e2c2" stroke="${INK}" stroke-width="5"/>` : '') + (k > 0.85 ? `<path d="M496 ${FLOOR - 244} Q510 ${FLOOR - 256} 520 ${FLOOR - 248} Q530 ${FLOOR - 256} 544 ${FLOOR - 244}" stroke="${INK}" stroke-width="6" fill="none"/>` : ''); }
    s = page('4', t, floorLine + pict + j2 + man(390, FLOOR, 0.95, { jurgen: true, screw: false, armR: [100 + Math.sin(t * 14) * 30, 40], armL: [60, 20] }) +
      man(160, FLOOR, 1.0, { armL: [20, 10], armR: [20, 10], sym: t > J2 + 1 ? '!?' : '' }));
    cam(360, 700, 1.0);
  } else if (t < ST[5]) { // 5: the allen key is your mayor
    const k = eob((t - ST[4] - 0.4) / 0.5);
    const chain = `<path d="M-30 -120 Q0 -70 30 -120" fill="none" stroke="#d6a632" stroke-width="8"/><circle cx="0" cy="-86" r="12" fill="#ffd84a" stroke="${INK}" stroke-width="4"/>`;
    s = page('5', t, floorLine + `<rect x="380" y="${FLOOR - 120}" width="200" height="120" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="480" y="${FLOOR - 50}" text-anchor="middle" font-family="AB" font-size="28" fill="${INK}">RATHAUS</text>` +
      g(`translate(480 ${FLOOR - 120}) scale(${k})`, allen(0, 0, 1.3) + g('translate(8 40)', chain)) +
      (t > BGM ? `<path d="M380 ${FLOOR - 330} l30 -50 l30 50Z M520 ${FLOOR - 350} l20 -40 l20 40Z" fill="#ffd21a" stroke="${INK}" stroke-width="4"/>` : '') +
      man(200, FLOOR, 1.05, { armL: [20, 10], armR: [20, 10], tilt: t > BGM ? 25 : 0, headTilt: t > BGM ? 20 : 0, sym: t > BGM ? '' : '?' }));
    cam(360, 700, 1.0);
  } else if (t < ST[6]) { // 6: Tuesday 2039, the beard has kids
    const k = clamp((t - ST[5]) / 1.6); let cal = '';
    for (let i = 0; i < 8; i++) { const fl = i === 7 ? 0 : clamp(k * 8 - i); cal += g(`translate(${470 + fl * 240} ${480 - fl * 180}) rotate(${fl * 40})`, `<rect x="-100" y="-70" width="200" height="150" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-100" y="-70" width="200" height="40" fill="#e3262f" stroke="${INK}" stroke-width="5"/><text x="0" y="-38" text-anchor="middle" font-family="IN" font-weight="900" font-size="22" fill="#fff">${i === 7 ? 'DIENSTAG' : ''}</text><text x="0" y="60" text-anchor="middle" font-family="AB" font-size="62" fill="${INK}">${i === 7 ? '2039' : 2031 + i}</text>`); }
    let kids = ''; if (t > KIND - 0.2) for (let i = 0; i < 4; i++) { const kk = eob((t - KIND + 0.2 - i * 0.12) / 0.3); kids += g(`translate(${380 + i * 70} ${FLOOR - 26}) scale(${kk})`, `<path d="M-26 0 Q-30 -50 0 -54 Q30 -50 26 0Z" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="-8" cy="-30" r="4" fill="${INK}"/><circle cx="8" cy="-30" r="4" fill="${INK}"/>`); }
    let boxes = ''; for (let i = 0; i < 9; i++) boxes += pizzaBox(620, FLOOR - 12 - i * 24, (i % 2 ? 4 : -3));
    s = page('6', t, floorLine + boxes + cal + kids + man(230, FLOOR, 1.05, { sit: true, armL: [30, 40], armR: [30, 40], headTilt: 10, beard }));
    cam(360, 700, 1.0);
  } else if (t < TW) { // 7: finished. 12 cm. Jürgen lives in it.
    const z = t < CM - 0.2 ? 1.0 : lerp(1.0, 3.0, ease((t - CM + 0.2) / 0.8));
    const jur = t > JDRIN - 0.2 ? g(`translate(470 ${FLOOR - 12})`, `<circle cx="0" cy="-8" r="5" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M-3 -6 h6" stroke="${INK}" stroke-width="1.5"/>`) + `<text x="500" y="${FLOOR - 40}" font-family="AB" font-size="11" fill="${INK}">JÜRGEN</text>` : '';
    s = page('7', t, floorLine + man(220, FLOOR, 1.1, { armL: [20, 10], armR: [20, 10], headTilt: 25, sym: t > FERTIG + 0.4 ? '?' : '', beard: 1 }) + wardrobe(470, FLOOR, 34) + jur +
      `<path d="M520 ${FLOOR} V${FLOOR - 40}" stroke="${INK}" stroke-width="4"/><path d="M510 ${FLOOR - 34} h20 M510 ${FLOOR} h20" stroke="${INK}" stroke-width="4"/>` +
      (t > CM ? `<text x="526" y="${FLOOR - 14}" font-family="AB" font-size="12" fill="#e3262f">12 cm</text>` : '') + (t > FERTIG && t < CM ? checkCircle(470, 560, true) + `<text x="470" y="650" text-anchor="middle" font-family="AB" font-size="40" fill="${INK}">FERTIG</text>` : ''));
    cam(lerp(360, 478, clamp((z - 1) / 2)), lerp(700, FLOOR - 24, clamp((z - 1) / 2)), z);
  } else if (t < END) { // TWIST: screw F was on your back
    const z = lerp(1.0, 3.2, ease((t - TW) / 1.2)), pulse = 1 + 0.12 * Math.sin(t * 9);
    s = page('', t, floorLine + man(300, FLOOR, 1.1, { armL: [20, 10], armR: [20, 10], sym: t > RUECK ? '!!!' : '', beard: 1 }) + wardrobe(470, FLOOR, 34) +
      (t > RUECK - 0.2 ? `<circle cx="${300 + 1.1 * 58}" cy="${FLOOR - 1.1 * 160}" r="${34 * pulse}" fill="none" stroke="#e3262f" stroke-width="5"/>` : ''));
    cam(lerp(360, 300 + 1.1 * 58, clamp((z - 1) / 2.2)), lerp(700, FLOOR - 176, clamp((z - 1) / 2.2)), z);
    if (t > RUECK) sh = RUECK, shA = 4;
  } else { // END
    let parts = ''; for (let i = 0; i < 30; i++) parts += i % 3 ? screw(80 + rnd(i) * 560, FLOOR - 8 - rnd(i + 1) * 20, 0.8, i * 37) : plank(80 + rnd(i) * 560, FLOOR - 8, 60 + rnd(i) * 40, 12, rnd(i) * 30 - 15);
    s = page('8', t, floorLine + parts + man(220, FLOOR - 50, 1.0, { tilt: -90, armL: [170, 0], armR: [170, 0], beard: 1 }) + wardrobe(560, FLOOR, 34) + man(600, FLOOR, 0.5, { jurgen: true, screw: false, armR: [150 + Math.sin(t * 8) * 20, 20] }) +
      `<text x="360" y="560" text-anchor="middle" font-family="AB" font-size="54" fill="${INK}">NOCH</text><text x="360" y="660" text-anchor="middle" font-family="AB" font-size="110" fill="#e3262f" stroke="${INK}" stroke-width="5" paint-order="stroke">2.993</text><text x="360" y="720" text-anchor="middle" font-family="AB" font-size="46" fill="${INK}">SCHRITTE</text>`);
    cam(360, 700, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 0; ST.forEach((k, i) => { if (t >= k) n = i + 1; }); if (t >= END) n = 8;
  const at = n ? (n === 8 ? END : ST[n - 1]) : 0, kk = n ? eob((t - at) / 0.3) : 1;
  const plan = t < ST[2] ? '40 MIN' : t < ST[4] ? '6 STD' : t < Y2039 ? '9 MONATE' : '13 JAHRE';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${t < ST[0] ? '0 MIN' : plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t >= END + 0.6) { const k = eob((t - END - 0.6) / 0.35); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${k})">Bei welchem Schritt hättest DU aufgegeben? 👇</div>`); }
  if (t >= END + 2.0) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - END - 2.0) / 0.3)})">🔧 TEIL 2 MORGEN</div>`);
  finishOverlay(t, o, [...ST, TW, END], [N4200, AUTO, RUECK]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
