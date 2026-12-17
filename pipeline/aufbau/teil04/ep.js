// ================= AUFBAUANLEITUNG 04 =================
RED = new Set(['4', '14', '180', 'universum', 'schutzfolie', '400', 'kleinerer', 'hotline', '43', 'dinos', 'warteschleife', '2984']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, DREH = L[1], S15 = L[2], FOL = L[3], S16 = L[4], HOT = L[5], END = L[6];
const SCHRANK = w(0, 7), GRAD = w(0, 10), ZIEH = w(2, 2), F400 = w(3, 1), KLEIN = w(3, 5), HOTL = w(4, 5), J43 = w(5, 1), DINOS = w(5, 4), MORGEN = w(6, 4);
const ST = [0, S15, S16];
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
// ---------- Teil 3 props ----------
const BD = t => Math.min(1.25, 0.35 + t * 0.03); // beard grows
function sqEarth(x, y, s, open = 0, foil = 0) { // square earth with two doors
  const r = 220;
  let o = `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="14" fill="#4aa3ff" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M-200 -170 q60 -40 120 -10 q20 60 -40 90 q-60 0 -80 -80z M60 -190 q80 10 120 60 q-30 50 -90 20z M40 90 q90 -20 150 30 q-30 70 -110 60z M-190 110 q40 -10 70 30 q-20 50 -70 40z" fill="#5cc35a" stroke="${INK}" stroke-width="5"/>`;
  // doors: open like wardrobe doors
  o += `<rect x="-110" y="-150" width="220" height="300" fill="#1a2350" stroke="${INK}" stroke-width="5"/>`;
  if (open > 0) o += `<path d="M-60 -110 h120 M0 -110 v-20" stroke="#fff" stroke-width="5"/>` + [-40, 0, 40].map((hx, i) => g(`translate(${hx} -110) rotate(${Math.sin(i + x) * 8})`, `<path d="M0 0 l-24 20 h48z" fill="none" stroke="#fff" stroke-width="4"/>`)).join('') + `<text x="0" y="90" text-anchor="middle" font-family="AB" font-size="24" fill="#ffd21a">PLATZ FÜR</text><text x="0" y="122" text-anchor="middle" font-family="AB" font-size="24" fill="#ffd21a">8 MRD. JACKEN</text>`;
  const dw = 110 * (1 - open * 0.75);
  o += `<rect x="${-110 - (open > 0 ? dw * 0 + 110 - dw : 0) * 0 - (open > 0 ? dw : 0)}" y="-150" width="${dw}" height="300" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/><rect x="${open > 0 ? 110 : 110 - dw}" y="-150" width="${dw}" height="300" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
  if (open < 0.5) o += `<path d="M0 -150 V150" stroke="${INK}" stroke-width="6"/><circle cx="-14" cy="0" r="9" fill="${INK}"/><circle cx="14" cy="0" r="9" fill="${INK}"/>`;
  if (foil > 0) { // shrink-wrap foil with shine, peeled from bottom-right corner
    const p = 1 - foil; // p=1 fully covered
    o += `<path d="M${-r - 14} ${-r - 14} H${r + 14} V${-r - 14 + (2 * r + 28) * p} L${-r - 14 + (2 * r + 28) * p} ${r + 14} H${-r - 14}Z" fill="rgba(220,240,255,.55)" stroke="${INK}" stroke-width="4"/>` +
      `<path d="M-180 -120 l90 -90 M-150 -60 l140 -140" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
    if (foil > 0.02 && foil < 1) { const cx = -r - 14 + (2 * r + 28) * p, cy = -r - 14 + (2 * r + 28) * p; o += `<path d="M${r + 14} ${cy} L${cx} ${r + 14} L${cx + 60 * foil} ${cy + 60 * foil}Z" fill="rgba(235,248,255,.9)" stroke="${INK}" stroke-width="4"/>`; }
  }
  return g(`translate(${x} ${y}) scale(${s})`, o);
}
function dino(x, y, s, t, ph = 0, wrap = 0, flip = 1) { // manual-style T-Rex
  const b = Math.sin(t * 5 + ph) * 6, jaw = Math.max(0, Math.sin(t * 7 + ph)) * 14;
  let o = `<path d="M-120 -60 Q-220 -40 -260 -100 Q-180 -70 -110 -110 Q-60 -170 20 -170 L30 -230 Q40 -280 110 -280 H170 Q190 -270 190 -250 V-230 H120 L110 -215 Q90 -150 60 -110 Q60 -40 20 -20 L30 0 H60 M-60 -40 L-70 0 H-40" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M120 -230 H185 Q185 ${-215 + jaw} 170 ${-212 + jaw} H118Z" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="135" cy="-258" r="7" fill="${INK}"/>` +
    `<path d="M60 -150 l26 14 l-6 12 M70 -170 l26 10" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if (wrap > 0) o += `<path d="M-280 -300 H210 V10 H-280Z" fill="rgba(210,235,255,${0.45 * wrap})" stroke="${INK}" stroke-width="4" stroke-dasharray="14 8" opacity="${wrap}"/><path d="M-240 -260 l60 -30 M150 -40 l40 -30" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${wrap}"/>`;
  return g(`translate(${x} ${y + b}) scale(${s * flip} ${s})`, o);
}
function kommode(x, y, s, t, o = {}) {
  let k = `<rect x="-120" y="-150" width="240" height="140" fill="#f0e2c2" stroke="${INK}" stroke-width="6"/>` + [0, 1, 2].map(i => `<rect x="-106" y="${-140 + i * 44}" width="212" height="38" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="${-121 + i * 44}" r="6" fill="${INK}"/>`).join('') + `<path d="M-110 -10 v16 M110 -10 v16" stroke="${INK}" stroke-width="7"/>`;
  if (o.veil) k += `<path d="M-60 -150 q60 -60 120 0" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-60 -150 q-20 60 -10 110 M60 -150 q20 60 10 110" fill="none" stroke="#bbb" stroke-width="3" stroke-dasharray="6 5"/>`;
  return g(`translate(${x} ${y}) rotate(${o.tilt || 0}) scale(${s})`, k);
}
function nightstand(x, y, s, t) { const hop = Math.abs(Math.sin(t * 8)) * 16; return g(`translate(${x} ${y - hop}) scale(${s})`, `<rect x="-50" y="-90" width="100" height="84" fill="#f0e2c2" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-80" width="80" height="30" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-65" r="4" fill="${INK}"/><path d="M-44 -6 v12 M44 -6 v12" stroke="${INK}" stroke-width="5"/><path d="M-20 -94 q20 -30 40 0" fill="none" stroke="${INK}" stroke-width="4"/>`); }
function heartS(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 12 C-30 -10 -24 -34 -8 -32 Q0 -30 0 -20 Q0 -30 8 -32 C24 -34 30 -10 0 12Z" fill="#e3262f" stroke="${INK}" stroke-width="4"/>`); }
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
