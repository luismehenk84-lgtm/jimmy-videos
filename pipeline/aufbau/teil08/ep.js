// ================= AUFBAUANLEITUNG 08 =================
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
// ---------- Teil 5 props ----------
function kangaroo(x, y, s, t, r = 0) { const hop = Math.abs(Math.sin(t * 7)) * 30; return g(`translate(${x} ${y}) rotate(${r}) translate(0 ${-hop}) scale(${s})`, `<path d="M-60 0 Q-150 -10 -190 30 Q-130 -40 -70 -40 Q-90 -110 -40 -150 Q0 -170 20 -150 L30 -200 Q34 -240 60 -250 L70 -280 L84 -246 Q110 -240 120 -220 Q110 -204 80 -206 Q60 -190 60 -150 Q80 -120 60 -60 Q60 -20 30 0 H70" fill="#e8c08a" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M40 -140 l30 20 M44 -120 l26 18" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="78" cy="-228" r="5" fill="${INK}"/><path d="M-30 -100 q30 20 50 0" fill="none" stroke="${INK}" stroke-width="5"/>`); }
function sign(x, y, s, txt, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M0 0 V-150" stroke="${INK}" stroke-width="10"/><rect x="-130" y="-210" width="260" height="70" rx="8" fill="#ffd21a" stroke="${INK}" stroke-width="6"/><text x="0" y="-162" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">${txt}</text>`); }
function moon(x, y, r, t, o = {}) { const sq = o.squish || 0; return g(`translate(${x} ${y}) rotate(${o.rot || 0}) scale(${1 + sq * 0.25} ${1 - sq * 0.25})`, `<circle r="${r}" fill="#e9e6da" stroke="${INK}" stroke-width="7"/>` + [[-0.4, -0.3, 0.18], [0.3, 0.2, 0.24], [-0.2, 0.45, 0.12], [0.45, -0.4, 0.1]].map(c => `<circle cx="${c[0] * r}" cy="${c[1] * r}" r="${c[2] * r}" fill="#d2cebf" stroke="${INK}" stroke-width="4"/>`).join('')); }
function bigScrew(x, y, s, r = 0, lab = 'F', col = '#ccc') { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="0" y="-14" width="110" height="28" fill="${col}" stroke="${INK}" stroke-width="5"/>${[16, 34, 52, 70, 88].map(v => `<path d="M${v} -14 l8 28" stroke="${INK}" stroke-width="3"/>`).join('')}<circle cx="-8" cy="0" r="30" fill="#ddd" stroke="${INK}" stroke-width="5"/><text x="-8" y="13" text-anchor="middle" font-family="AB" font-size="36" fill="${INK}">${lab}</text>`); }
function booklet(x, y, s, r = 0, ttl = 'ANLEITUNG') { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-70" y="-90" width="140" height="180" fill="#fff" stroke="${INK}" stroke-width="6"/><text x="0" y="-52" text-anchor="middle" font-family="AB" font-size="18" fill="${INK}">${ttl}</text>${allen(-20, 40, 0.45)}<path d="M10 0 h40 M10 18 h30 M10 36 h40" stroke="${INK}" stroke-width="4"/>`); }
function magnifier(x, y, s, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M0 0 L60 60" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><circle cx="-30" cy="-30" r="44" fill="rgba(200,230,255,.5)" stroke="${INK}" stroke-width="8"/>`); }
function dirt(t, x, y, n = 8) { let o = ''; for (let i = 0; i < n; i++) { const ph = (t * 2.5 + i / n) % 1, a = (i / n) * 6.28 + t; o += `<circle cx="${x + Math.cos(a) * ph * 160}" cy="${y - Math.abs(Math.sin(a)) * ph * 140}" r="${12 * (1 - ph) + 3}" fill="#9a6b3a" stroke="${INK}" stroke-width="3"/>`; } return o; }
const CLIP = inner => `<defs><clipPath id="pc6"><rect x="36" y="336" width="648" height="728"/></clipPath></defs><g clip-path="url(#pc6)">${inner}</g>`;
const GROUND = `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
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
