// ================= AUFBAUANLEITUNG 02 (v2, verrückter) =================
RED = new Set(['2', '8', 'los', 'weltall', 'außerirdische', 'wackelt', 'erde', '4200', 'f']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, S9 = L[1], JG = L[2], S10 = L[3], WK = L[4], ERD = L[5], END = L[6];
const LOS = w(0, 9), WELT = w(1, 11), ALIEN = w(2, 7), ERDE_W = w(4, 2), N4200 = w(5, 5), FF = w(5, 8);
const ST = [0, S9, S10];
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
// ---------- new props ----------
const SPACE = `<rect x="36" y="336" width="648" height="728" fill="#10143a"/>`;
function stars(t, seed = 1) { let o = ''; for (let i = 0; i < 46; i++) { const x = 50 + (rnd(i * 3 + seed) * 620), y = 350 + rnd(i * 7 + seed) * 700, r = 1.5 + rnd(i * 11) * 2.5; o += `<circle cx="${x}" cy="${y}" r="${r * (0.7 + 0.3 * Math.sin(t * 4 + i))}" fill="#fff"/>`; } return o; }
function flame(x, y, s, t) { const f = 1 + Math.sin(t * 40) * 0.18; return g(`translate(${x} ${y}) scale(${s} ${s * f})`, `<path d="M-40 0 Q-30 70 0 130 Q30 70 40 0Z" fill="#ff8a1a" stroke="${INK}" stroke-width="5"/><path d="M-20 0 Q-14 40 0 80 Q14 40 20 0Z" fill="#ffd21a"/>`); }
function earth(x, y, r, rot = 0) { return g(`translate(${x} ${y}) rotate(${rot})`, `<circle r="${r}" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/><path d="M${-r * 0.6} ${-r * 0.3} q${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1} q${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5}z M${r * 0.1} ${r * 0.2} q${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q${-r * 0.2} ${r * 0.3} ${-r * 0.5} ${r * 0.1}z" fill="#5cc35a" stroke="${INK}" stroke-width="4"/>`); }
function alien(x, y, s, t, ph = 0) { const b = Math.sin(t * 6 + ph) * 4; return g(`translate(${x} ${y + b}) scale(${s})`, `<path d="M-10 -58 l-14 -30 M10 -58 l14 -30" stroke="${INK}" stroke-width="5"/><circle cx="-24" cy="-90" r="7" fill="#7dff8a" stroke="${INK}" stroke-width="4"/><circle cx="24" cy="-90" r="7" fill="#7dff8a" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-30" rx="38" ry="34" fill="#7dff8a" stroke="${INK}" stroke-width="6"/>` +
  [-14, 0, 14].map(ex => `<circle cx="${ex}" cy="-36" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${ex}" cy="-35" r="3" fill="${INK}"/>`).join('') + `<path d="M-12 -16 q12 10 24 0" fill="none" stroke="${INK}" stroke-width="4"/>`); }
function astro(x, y, s, t) { return g(`translate(${x} ${y}) rotate(${Math.sin(t * 1.3) * 14})`, man(0, 0, s, { armL: [140 + Math.sin(t * 3) * 20, 20], armR: [120, 30] }) + `<circle cx="0" cy="${-232 * s}" r="${70 * s}" fill="rgba(200,230,255,.35)" stroke="${INK}" stroke-width="5"/>`); }
// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < S9) { // 8: let go of the wardrobe -> rocket
    const k = t - LOS; const vib = k < 0 ? Math.sin(t * 60) * (2 + t * 1.2) : 0;
    const wy = k < 0 ? FLOOR : FLOOR - Math.pow(k, 2) * 900 - k * 300;
    let inner = floorLine + g(`translate(${vib} 0)`, wardrobe(330, wy, 420)) + flame(330, wy + 4, k < 0 ? 0.6 + t * 0.08 : 1.3, t);
    for (let i = 0; i < 6; i++) { const pk = ((t * 0.9 + i / 6) % 1); inner += `<circle cx="${250 + i * 32 + Math.sin(i + t) * 20}" cy="${FLOOR - 10 - pk * 120}" r="${18 + pk * 30}" fill="#ddd" stroke="${INK}" stroke-width="4" opacity="${1 - pk}"/>`; }
    inner += man(k < 0 ? 470 : 470, FLOOR, 0.9, { armL: k < 0 ? [100, 10] : [170, 0], armR: k < 0 ? [100, 10] : [170, 0], sweat: k < 0 ? 3 : 0, sym: k < 0 ? '!!' : '?' });
    if (k > 0) inner += plank(510, FLOOR - 330, 34, 90, 10, ''); // he is left holding a door handle
    if (k > 0 && k < 0.5) { sh = LOS; shA = 24; inner += burst(330, FLOOR - 40, 160 + k * 200, '#ffd21a', 14); }
    s = page('8', t, inner); cam(360, 700 - (k > 0 ? Math.min(k, 1.2) * 120 : 0), 1.0 + Math.min(t, 4) * 0.02);
  } else if (t < JG) { // 9: space
    const k = t - S9;
    s = page('9', t, SPACE + stars(t) + earth(360, 1180, 330, t * 4) + g(`translate(${250 + Math.sin(t * 0.6) * 40} ${700 + Math.cos(t * 0.8) * 30}) rotate(${t * 25})`, wardrobe(0, 120, 240) + flame(0, 124, 0.5, t)) +
      astro(lerp(-80, 540, clamp(k / 4)), 900, 0.6, t) + `<path d="M${lerp(-80, 540, clamp(k / 4))} 830 Q 560 1100 700 1150" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="8 8"/>`);
    cam(360, 720, t < WELT ? 1.0 : 0.96);
  } else if (t < S10) { // Jürgen + aliens inside the wardrobe
    const open = clamp((t - JG - 0.2) / 0.5);
    let inner = SPACE + stars(t, 3) + `<rect x="190" y="420" width="340" height="560" fill="#fff" stroke="${INK}" stroke-width="7"/>` +
      `<rect x="200" y="430" width="320" height="540" fill="#ffe9a8"/>` +
      g(`translate(190 420) scale(${1 - open * 0.85} 1)`, `<rect width="170" height="560" fill="#fff" stroke="${INK}" stroke-width="6"/>`) +
      g(`translate(530 420) scale(${-(1 - open * 0.85)} 1)`, `<rect width="170" height="560" fill="#fff" stroke="${INK}" stroke-width="6"/>`) +
      man(360, 960, 0.75, { jurgen: true, armL: [30, 10], armR: [150 + Math.sin(t * 9) * 25, 30] });
    if (t > w(2, 6) - 0.1) { const pk = eob((t - w(2, 6) + 0.1) / 0.3); inner += alien(270, 960, 0.9 * pk, t, 0) + alien(450, 960, 0.9 * pk, t, 2) + alien(360, 560, 0.7 * pk, t, 4); }
    s = page('', t, inner); cam(360, 700, 1.02 + (t - JG) * 0.02);
    if (t > ALIEN && t < ALIEN + 0.3) { sh = ALIEN; shA = 8; }
  } else if (t < ERD) { // 10: does it wobble? -> the Earth wobbles
    const poke = t > w(3, 7) ? Math.sin((t - w(3, 7)) * 12) * 10 * Math.exp(-(t - w(3, 7)) * 0.2) : 0;
    const ew = t > ERDE_W ? Math.sin((t - ERDE_W) * 14) * (6 + (t - ERDE_W) * 10) : 0;
    s = page('10', t, SPACE + stars(t, 5) + g(`translate(360 1000) rotate(${ew})`, earth(0, 0, 300, 0) + g(`translate(0 -300) rotate(${poke})`, wardrobe(0, 0, 220)) + man(-150, -270, 0.45, { armL: [80, 10], armR: [80, 10], sym: t > ERDE_W ? '!!!' : '' })));
    if (t > ERDE_W) { sh = ERDE_W; shA = 6 + (t - ERDE_W) * 8; }
    cam(360, 760, 1.0);
  } else { // the Earth is now 4200 parts
    const k = t - ERD; let inner = SPACE + stars(t, 7);
    for (let i = 0; i < 70; i++) { const a = rnd(i) * Math.PI * 2, sp = 60 + rnd(i + 9) * 260, d = Math.min(k, 6) * sp * 0.35; const x = 360 + Math.cos(a) * (d + rnd(i + 2) * 200 * Math.min(1, k * 3)), y = 760 + Math.sin(a) * (d + rnd(i + 2) * 200 * Math.min(1, k * 3));
      inner += g(`translate(${x} ${y}) rotate(${k * 60 * (rnd(i + 5) - 0.5)})`, `<path d="M-14 -10 L16 -14 L12 14 L-12 12Z" fill="${i % 3 ? '#4aa3ff' : '#5cc35a'}" stroke="${INK}" stroke-width="3"/>`) + (i % 9 === 0 ? `<text x="${x}" y="${y + 34}" text-anchor="middle" font-family="IN" font-weight="900" font-size="18" fill="#fff">#${1 + Math.floor(rnd(i) * 4199)}</text>` : ''); }
    inner += g(`translate(${360 + Math.sin(t) * 30} ${760}) rotate(${t * 20})`, wardrobe(0, 110, 200)) + astro(560, 980, 0.5, t);
    if (k < 0.5) { sh = ERD; shA = 26; inner += burst(360, 760, 120 + k * 600, '#ffd21a', 16); }
    s = page('', t, inner); cam(360, 720, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 8; ST.forEach((k, i) => { if (t >= k) n = 8 + i; });
  const at = ST[n - 8], kk = eob((t - at) / 0.3);
  const plan = t < S9 ? '2 JAHRE' : t < S10 ? '40 LICHTJAHRE' : '∞';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < LOS) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 10) * 0.04})">⚠️ NICHT LOSLASSEN ⚠️</div>`);
  if (t >= ERD && t < END + 1) { const c = Math.round(4200 * clamp((t - ERD) / 1.6)); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - ERD) / 0.3)})">🌍 Erde: ${c.toLocaleString('de-DE')} Teile</div>`); }
  if (t >= FF && t < END) o.h.push(`<div class="pillx" style="top:1090px;background:#111">Schraube F: ❌ fehlt</div>`);
  if (t >= END) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - END) / 0.3)})">🔧 TEIL 3 MORGEN</div>`);
  finishOverlay(t, o, [S9, JG, S10, ERD], [LOS, ALIEN, ERDE_W, ERD]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
