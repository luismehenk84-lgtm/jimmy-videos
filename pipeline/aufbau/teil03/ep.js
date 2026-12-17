// ================= AUFBAUANLEITUNG 03 =================
RED = new Set(['3', '11', 'erde', 'eckig', 'türen', 'schutzfolie', 'dinosaurier', 'eingeschweißt', 'hilfe', 'kommode', 'kind', 'nachttisch', '2987']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, ECK = L[1], S12 = L[2], DINO = L[3], S13 = L[4], JG = L[5], END = L[6];
const BAUEN = w(0, 4), TUER = w(1, 8), ZIEH = w(2, 2), SCHWEISS = w(3, 5), HILFE = w(4, 5), KOMM = w(5, 4), KIND = w(5, 9), NACHT = w(5, 11), MORGEN = w(6, 4);
const ST = [0, S12, S13];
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
function fragments(t, conv) { // earth pieces: scattered -> converge into a square grid
  let o = '';
  for (let i = 0; i < 64; i++) {
    const a = rnd(i) * Math.PI * 2, d = 160 + rnd(i + 9) * 260;
    const sx = 360 + Math.cos(a + t * 0.4 * (rnd(i + 3) - 0.5)) * d, sy = 700 + Math.sin(a + t * 0.4 * (rnd(i + 3) - 0.5)) * d;
    const gx = 360 - 210 + (i % 8) * 60, gy = 700 - 210 + Math.floor(i / 8) * 60;
    const k = ease(conv * 1.3 - rnd(i + 4) * 0.3);
    const x = lerp(sx, gx, k), y = lerp(sy, gy, k), r = lerp(t * 80 * (rnd(i + 5) - 0.5), 0, k);
    o += g(`translate(${x} ${y}) rotate(${r})`, `<path d="M-28 -26 L30 -28 L28 28 L-26 26Z" fill="${i % 3 ? '#4aa3ff' : '#5cc35a'}" stroke="${INK}" stroke-width="3"/>`);
  }
  return o;
}
function hammerKey(x, y, s, t) { return g(`translate(${x} ${y}) rotate(${-30 + Math.sin(t * 14) * 30}) scale(${s})`, allen(0, 0, 1)); }
// ================= FRAME =================
const CLIP = inner => `<defs><clipPath id="pc3"><rect x="36" y="336" width="648" height="728"/></clipPath></defs><g clip-path="url(#pc3)">${inner}</g>`;
function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t);
  if (t < ECK) { // 11: rebuild the earth
    const conv = clamp((t - BAUEN) / (ECK - BAUEN + 0.3));
    let inner = SPACE + stars(t, 2) + fragments(t, conv);
    inner += g(`translate(${560 - conv * 40} ${980 + Math.sin(t * 2) * 10}) rotate(${Math.sin(t * 1.4) * 10})`, man(0, 0, 0.55, { armL: [40, 10], armR: [150, 20], beard: bd, sym: '!' }) + `<circle cx="0" cy="${-232 * 0.55}" r="${70 * 0.55}" fill="rgba(200,230,255,.35)" stroke="${INK}" stroke-width="5"/>`) + hammerKey(615 - conv * 40, 860, 0.9, t);
    if (t < 0.45) { sh = 0; shA = 28; inner += burst(360, 700, 120 + t * 700, '#ffd21a', 16); }
    s = page('11', t, CLIP(inner)); cam(360, 700, 1.04 - conv * 0.04);
  } else if (t < S12) { // square earth with two doors
    const k = t - ECK, pop = eob(k / 0.35), op = clamp((t - TUER) / 0.35);
    let inner = SPACE + stars(t, 4) + sqEarth(360, 680, pop * 1.0, op);
    inner += man(560, 1010, 0.6, { armL: [20, 10], armR: [160, 10], beard: bd, sym: t > TUER ? '!?' : '?' });
    if (k < 0.4) { sh = ECK; shA = 26; inner += burst(360, 680, 150 + k * 500, '#ffd21a', 14); }
    if (t > TUER && t < TUER + 0.35) { sh = TUER; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 720, 1.0 + k * 0.01);
  } else if (t < DINO) { // 12: pull off protective foil
    const pf = clamp((t - ZIEH) / (DINO - ZIEH + 0.2)) * 0.8;
    let inner = SPACE + stars(t, 6) + sqEarth(360, 680, 1, 0, 1 - pf * 0 + 0.0001 + pf) ;
    inner = SPACE + stars(t, 6) + sqEarth(360, 680, 1, 0, Math.max(0.01, pf));
    const hx = 360 + 234 - (468 + 28) * pf * 0.5, hy = 680 + 234 - 0;
    inner += man(600, 1010, 0.6, { armL: [120, 20], armR: [150, 30], beard: bd, sweat: 2 });
    inner += `<path d="M${600 - 50} ${1010 - 150} L${360 + 234 - 200 * pf} ${680 + 234 - 200 * pf}" stroke="${INK}" stroke-width="4" stroke-dasharray="6 6"/>`;
    s = page('12', t, CLIP(inner)); cam(360, 760, 1.05 + (t - S12) * 0.02);
  } else if (t < S13) { // dinosaurs under the foil, shrink-wrapped
    const k = t - DINO, wrap = t > SCHWEISS ? eob((t - SCHWEISS) / 0.3) : 0, rise = eob(k / 0.4);
    let inner = SPACE + stars(t, 8);
    // foil flies away
    inner += g(`translate(${360 + k * 400} ${600 - k * 300}) rotate(${k * 200})`, `<rect x="-200" y="-200" width="400" height="400" fill="rgba(220,240,255,.5)" stroke="${INK}" stroke-width="4"/>`);
    inner += sqEarth(360, 820, 0.95, 0);
    inner += dino(230, 640 + (1 - rise) * 200, 0.65, t, 0, wrap) + dino(490, 640 + (1 - rise) * 200, 0.55, t, 2, wrap, -1) + dino(370, 640 + (1 - rise) * 200, 0.4, t, 4, wrap);
    if (wrap > 0) inner += g(`translate(360 410) rotate(-4) scale(${wrap})`, `<rect x="-200" y="-30" width="400" height="60" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="AB" font-size="28" fill="${INK}">MHD: 66 MIO. J. V. CHR.</text>`);
    if (k < 0.45) { sh = DINO; shA = 30; inner += burst(360, 640, 160 + k * 600, '#ffd21a', 14); }
    if (t > SCHWEISS && t < SCHWEISS + 0.3) { sh = SCHWEISS; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 700, 1.0);
  } else if (t < JG) { // 13: get help
    const k = t - S13;
    let inner = SPACE + stars(t, 9) + sqEarth(360, 900, 0.7, 0) + dino(170, 760, 0.4, t, 1, 1) + dino(560, 760, 0.35, t, 3, 1, -1);
    inner += man(360, 746, 0.6, { armL: [170 + Math.sin(t * 9) * 15, 10], armR: [170 - Math.sin(t * 9) * 15, 10], beard: bd, sym: '!!' });
    inner += bubble(360, 420, 'HILFE! (FALLS VORHANDEN)', 470);
    if (t > HILFE) { sh = HILFE; shA = 16; }
    s = page('13', t, CLIP(inner)); cam(360, 680, 1.0 + k * 0.02);
  } else if (t < END) { // Jürgen + Kommode arrive, they have a child: a nightstand
    const k = t - JG, land = clamp((t - JG) / Math.max(0.4, KOMM - JG));
    const kx = lerp(-150, 300, ease(land)), ky = lerp(400, 960, ease(land));
    let inner = SPACE + stars(t, 10) + `<rect x="36" y="960" width="648" height="104" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    inner += dino(150, 960, 0.3, t, 1, 1);
    inner += kommode(kx, ky, 0.9, t, { veil: true, tilt: land < 1 ? 15 : 0 }) + (land < 1 ? flame(kx, ky + 6, 0.7, t) + motionLines(kx - 140, ky - 80, 120, 4, -1) : '');
    inner += man(kx + 10, ky - 128, 0.45, { jurgen: true, armL: [150, 20], armR: [30, 10] });
    if (land >= 1 && t < KOMM + 0.4) { sh = KOMM; shA = 24; inner += burst(kx, 960, 100 + (t - KOMM) * 400, '#ffd21a', 12); }
    if (t > KIND) { const p = eob((t - KIND) / 0.35); inner += g(`translate(470 960) scale(${p})`, nightstand(0, 0, 1.2, t)) + heartS(380, 640 - (t - KIND) * 30, 1.6) + heartS(460, 700 - (t - KIND) * 40, 1.1); }
    if (t > KIND && t < KIND + 0.3) { sh = KIND; shA = 12; }
    inner += man(620, 960, 0.45, { armL: [20, 10], armR: [20, 10], beard: bd, sym: t > NACHT ? '♥?' : '?' });
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.015);
  } else { // end: family photo on the square earth
    const k = t - END;
    let inner = SPACE + stars(t, 11) + sqEarth(360, 760, 0.85, 1) + dino(140, 1050, 0.35, t, 1, 1) + kommode(260, 1050, 0.55, t, { veil: true }) + nightstand(370, 1050, 0.8, t) + man(260, 970, 0.32, { jurgen: true, armL: [150, 20] });
    inner += man(560, 1050, 0.5, { armL: [130, 10], armR: [20, 10], beard: Math.min(1.6, bd + k * 0.15) });
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 11; ST.forEach((k, i) => { if (t >= k) n = 11 + i; });
  const at = ST[n - 11], kk = eob((t - at) / 0.3);
  const plan = t < S12 ? '∞' : t < S13 ? '66 MIO. JAHRE' : '66 MIO. J. + 1 TAG';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < ECK) { const c = Math.max(0, 4200 - Math.round(4200 * clamp((t - BAUEN) / (ECK - BAUEN)))); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${1 + Math.sin(t * 10) * 0.04})">🌍 Erde: ${c.toLocaleString('de-DE')} Teile übrig</div>`); }
  if (t >= ECK && t < S12) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - ECK) / 0.3)})">🌍 Erde 2.0 · jetzt eckig</div>`);
  if (t >= S12 && t < DINO) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f">⚠️ FOLIE ERST NACH AUFBAU ABZIEHEN ⚠️</div>`);
  if (t >= NACHT && t < END + 0.2) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - NACHT) / 0.3)})">👶 Es ist ein Nachttisch!</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: ❌ fehlt immer noch</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Was ist unter der nächsten Folie? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 4 MORGEN</div>`);
  finishOverlay(t, o, [ECK, S12, DINO, S13, JG, END], [ECK, DINO, KOMM]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
