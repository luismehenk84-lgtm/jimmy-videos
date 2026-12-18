// ================= AUFBAUANLEITUNG 06 =================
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
// ================= TEIL 6 =================
RED = new Set(['6', '20', 'teile', 'erde', 'kopf', '21', 'anleitung', 'tanz', 'dinos', '22', 'freund', 'jürgen', 'f', 'hochhaus', 'nicht', '2978']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, UM = L[1], S21 = L[2], TANZL = L[3], S22 = L[4], FL = L[5], END = L[6];
const SORT = w(0, 8), REICH = w(1, 2), ERDE = w(1, 6), LETZ = w(1, 8), KOPF = w(1, 12), ANL = w(2, 5), TANZ = w(3, 4), DINOS = w(3, 6), FREUND = w(4, 5), JUR = w(5, 0), SF = w(5, 3), HOCH = w(5, 8), NICHT = w(6, 2), ZAHL = w(6, 4), MORGEN = w(6, 7);
const ST = [0, S21, S22];
function tower(x, y, h, s = 1) { // skyscraper in manual style
  let o = `<rect x="-60" y="${-h}" width="120" height="${h}" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  for (let r = 0; r < Math.floor(h / 50) - 1; r++) for (let c = 0; c < 3; c++) o += `<rect x="${-44 + c * 34}" y="${-h + 20 + r * 50}" width="20" height="26" fill="#dfefff" stroke="${INK}" stroke-width="3"/>`;
  return g(`translate(${x} ${y}) scale(${s})`, o);
}
function disco(x, y, r, t) { let o = `<path d="M${x} 336 V${y - r}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ccc" stroke="${INK}" stroke-width="5"/>`; for (let i = -2; i <= 2; i++) o += `<path d="M${x - r} ${y + i * r * 0.38} H${x + r}" stroke="${INK}" stroke-width="2"/>`; for (let i = 0; i < 8; i++) { const a = t * 2 + i * 0.785; o += `<path d="M${x} ${y} L${x + Math.cos(a) * 700} ${y + Math.abs(Math.sin(a)) * 700 + 80}" stroke="${['#ff4fd8', '#ffd21a', '#4aff9a', '#4ac8ff'][i % 4]}" stroke-width="18" opacity=".28"/>`; } return o; }
function foot(x, y, r, n) { return g(`translate(${x} ${y}) rotate(${r})`, `<ellipse rx="16" ry="28" fill="${INK}"/><text x="26" y="10" font-family="AB" font-size="26" fill="${INK}">${n}</text>`); }

function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t + 3);
  if (t < UM) { // 20: lay out all parts sorted - box explodes at frame 1
    let inner = SPACE + stars(t, 11) + GROUND;
    const ex = clamp(t / 0.6), lay = ease(clamp((t - SORT + 0.6) / 1.2));
    inner += carton(360, 1010 + ex * 80, 1);
    for (let i = 0; i < 14; i++) { // parts fly out, then line up by size
      const fx = 360 + Math.cos(i * 2.4) * 300 * ex, fy = 800 - Math.abs(Math.sin(i * 1.7)) * 380 * ex + ex * ex * 120;
      const tx = 80 + i * 44, ty = 990;
      const sz = 1 - i * 0.055;
      inner += g(`translate(${lerp(fx, tx, lay)} ${lerp(fy, ty - 60 * sz, lay)}) rotate(${(1 - lay) * (t * 500 + i * 40)})`, plank(0, 0, 28, 120 * sz, 0, ''));
    }
    inner += man(150, 1010, 0.42, { armL: [150, 30], armR: [160, 20], beard: bd, sym: t > SORT ? '…' : '!!', sweat: 2 });
    if (t < 0.55) { sh = 0; shA = 34; inner += burst(360, 820, 100 + t * 900, '#ffd21a', 18); }
    if (t > SORT && t < SORT + 0.4) { sh = SORT; shA = 10; }
    s = page('20', t, CLIP(inner)); cam(360, 760, 1.02 + t * 0.006);
  } else if (t < S21) { // parts reach once around the earth; last one hits him on the head
    const p = ease(clamp((t - REICH + 0.2) / (ERDE - REICH + 0.4)));
    const zoom = ease(clamp((t - LETZ + 0.3) / 0.7));
    let inner = SPACE + stars(t, 12) + sqEarth(360, 700, 1.0, 0);
    // planks around the square perimeter (r=220, scaled 1.0), starting at top center going clockwise
    const R = 236, per = 8 * R, n = 44;
    for (let i = 0; i < n; i++) {
      const d = (i / n) * per; if (d > p * per) break;
      let x, y, r; const q = (d + R) % per; // offset so start is top centre
      if (q < 2 * R) { x = -R + q; y = -R; r = 0; } else if (q < 4 * R) { x = R; y = -R + (q - 2 * R); r = 90; } else if (q < 6 * R) { x = R - (q - 4 * R); y = R; r = 180; } else { x = -R; y = R - (q - 6 * R); r = 270; }
      inner += plank(360 + x, 700 + y, 34, 14, r, '');
    }
    // tiny man on top
    const hit = t > KOPF;
    inner += man(360, 700 - R - 8, 0.16, { armL: [hit ? 170 : 20, 10], armR: [hit ? 170 : 20, 10], beard: bd, tilt: hit ? Math.sin((t - KOPF) * 30) * 20 * Math.max(0, 1 - (t - KOPF)) : 0, sym: hit ? '✦' : '' });
    // last plank coming around from behind
    if (t > LETZ - 0.2 && !hit) { const k = clamp((t - LETZ + 0.2) / (KOPF - LETZ + 0.2)); inner += plank(lerp(150, 340, k), 700 - R - 40, 34, 14, k * 720, ''); }
    if (hit) inner += plank(330, 700 - R - 30 - (t - KOPF) * 60, 34, 14, 40 + (t - KOPF) * 600, '') + burst(360, 700 - R - 40, 14 + (t - KOPF) * 50, '#ffd21a', 10);
    if (t > ERDE && t < ERDE + 0.4) { sh = ERDE; shA = 16; }
    if (hit && t < KOPF + 0.5) { sh = KOPF; shA = 30; }
    s = page('', t, CLIP(inner)); cam(lerp(360, 360, zoom), lerp(700, 455, zoom), lerp(0.95, 2.1, zoom));
  } else if (t < TANZL) { // 21: read the manual -> footprints
    const k = eob(clamp((t - ANL + 0.15) / 0.4));
    let inner = SPACE + stars(t, 13) + GROUND;
    inner += man(200, 1010, 0.55, { armL: [100, 20], armR: [100, 20], beard: bd, sym: t > ANL ? '?' : '', headTilt: 10 });
    inner += g(`translate(450 760) rotate(${Math.sin(t * 2) * 3}) scale(${0.5 + 0.9 * k})`, `<rect x="-140" y="-180" width="280" height="360" fill="#fff" stroke="${INK}" stroke-width="7"/><text x="0" y="-136" text-anchor="middle" font-family="AB" font-size="28" fill="${INK}">ANLEITUNG</text>` + foot(-60, -60, -20, '1') + foot(40, -10, 20, '2') + foot(-40, 70, -10, '3') + foot(60, 120, 30, 'CHA'));
    if (t > ANL && t < ANL + 0.4) { sh = ANL; shA = 18; inner += burst(450, 760, 80 + (t - ANL) * 600, '#ffd21a', 14); }
    if (t - S21 < 0.35) { sh = S21; shA = 12; }
    s = page('21', t, CLIP(inner)); cam(360, 740, 1.0 + (t - S21) * 0.01);
  } else if (t < S22) { // the manual is a dance; dinos dance along
    const on = t > TANZ, dn = eob(clamp((t - DINOS + 0.1) / 0.4)), b = Math.sin(t * 9);
    let inner = (on ? `<rect x="36" y="336" width="648" height="728" fill="#2a0f3a"/>` : SPACE) + stars(t, 14) + GROUND;
    if (on) inner += disco(360, 450, 46, t);
    inner += man(360, 1010, 0.6, { armL: [150 + b * 30, 40 + b * 30], armR: [150 - b * 30, 40 - b * 30], walk: t * 9, tilt: b * 12, beard: bd, sym: on ? '♪' : '' });
    if (dn > 0) { inner += g(`translate(0 ${(1 - dn) * 300})`, dino(150, 1010 - Math.abs(b) * 20, 0.6, t, 0, 0, 1) + dino(590, 1010 - Math.abs(b) * 20, 0.6, t, 1, 0, -1)); }
    if (t - TANZL < 0.35) { sh = TANZL; shA = 14; }
    if (on && t < TANZ + 0.4) { sh = TANZ; shA = 16; inner += burst(360, 450, 60 + (t - TANZ) * 400, '#ff4fd8', 16); }
    if (t > DINOS && t < DINOS + 0.45) { sh = DINOS; shA = 26; }
    s = page('', t, CLIP(inner)); cam(360, 760 + b * 6, 1.0 + Math.abs(b) * 0.03);
  } else if (t < END) { // 22: call a friend -> Jürgen arrives with giant screw F as tall as a skyscraper
    const arr = ease(clamp((t - JUR + 0.4) / 1.1)), big = ease(clamp((t - HOCH + 0.5) / 0.9));
    let inner = SPACE + stars(t, 15) + GROUND;
    const zo = lerp(1, 0.4, big); // world scale for zoom out
    let wld = tower(560, 1010, 620, 1) + man(160, 1010, 0.5, { armL: [20, 10], armR: [150, 60], beard: bd, propR: t < JUR ? phone : '', sym: t > FREUND && t < JUR ? '!' : (big > 0.5 ? '!!' : '') });
    if (t < JUR) wld += bubble(300, 640, 'HILFE! SCHRITT 22!', 340);
    const jx = lerp(820, 360, arr), jy = lerp(420, 1010, arr);
    if (t > JUR - 0.4) {
      wld += g(`translate(${jx} ${jy - (arr < 1 ? 0 : 0)}) rotate(${(1 - arr) * -12})`, kommode(0, 0, 0.7, t) + man(0, -100, 0.4, { jurgen: true, screw: false, armL: [150, 30], armR: [160, 20] }) + (arr < 1 ? flame(-60, 6, 0.45, t) + flame(60, 6, 0.45, t) : '')) + nightstand(jx + 130, jy, 0.5, t);
      // giant screw F standing upright behind Jürgen, grows with "Hochhaus"
      const sc = lerp(1.6, 12.5, big);
      wld += g(`translate(${jx - 10} ${jy - 120})`, bigScrew(0, 0, sc * 0.6, -90, 'F'));
    }
    inner += g(`translate(360 1010) scale(${zo}) translate(-360 -1010)`, wld);
    if (t - S22 < 0.35) { sh = S22; shA = 12; }
    if (arr >= 1 && t < JUR + 1.0) { sh = JUR + 0.7; shA = 24; }
    if (t > HOCH - 0.2 && t < HOCH + 0.5) { sh = HOCH - 0.2; shA = 30; }
    s = page('22', t, CLIP(inner)); cam(360, lerp(760, 700, big), 1.0);
  } else { // it doesn't fit: screw F vs tiny hole -> wardrobe collapses
    const k = t - END, ins = ease(clamp((t - END) / 0.7)), no = t > NICHT;
    let inner = SPACE + stars(t, 16) + GROUND;
    const fold = no ? eob(clamp((t - NICHT) / 0.5)) : 0;
    inner += g(`translate(250 1010) scale(${1 + fold * 0.3} ${1 - fold * 0.65})`, wardrobe(0, 0, 300));
    inner += `<circle cx="250" cy="850" r="6" fill="${INK}"/>`;
    inner += g(`translate(${lerp(560, 300, ins) + (no ? Math.sin(t * 50) * 6 : 0)} 850)`, bigScrew(0, 0, 2.4, 180, 'F'));
    inner += kommode(590, 1010, 0.55, t) + man(590, 930, 0.32, { jurgen: true, screw: false, armL: [20, 10], armR: [130, 30], sym: no ? '😐' : '' }) + nightstand(660, 1010, 0.4, t);
    inner += man(120, 1010, 0.5, { armL: [20, 10], armR: [20, 10], beard: Math.min(1.7, bd), sym: no ? '😐' : '', tear: t > NICHT + 0.6 });
    if (no) inner += checkCircle(250, 640, false);
    if (no && t < NICHT + 0.5) { sh = NICHT; shA = 26; inner += burst(250, 900, 60 + (t - NICHT) * 500, '#fff', 14); }
    if (t > ZAHL && t < ZAHL + 0.35) { sh = ZAHL; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 780, 1.0 + k * 0.006);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 20; ST.forEach((k, i) => { if (t >= k) n = 20 + i; });
  const at = ST[n - 20], kk = eob((t - at) / 0.3);
  const plan = t < ERDE ? '66 MIO. J. + 44 J.' : '66 MIO. J. + 45 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < UM) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ NACH GRÖSSE SORTIEREN ⚠️</div>`);
  if (t >= ERDE && t < S21) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - ERDE) / 0.3)})">📏 Teile-Reihe: 40.075 km</div>`);
  if (t >= TANZ && t < S22) o.h.push(`<div class="pillx" style="top:360px;background:#ff4fd8;transform:scale(${eob((t - TANZ) / 0.3)})">💃 Pflichttanz: Cha-Cha-Cha</div>`);
  if (t >= HOCH && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${eob((t - HOCH) / 0.3)})">🏢 Schraube F: 212 m</div>`);
  if (t >= NICHT) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Bohrloch: 4 mm · Schraube: 212 m</div>`);
  if (t >= NICHT) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - NICHT) / 0.3)})">💬 Wofür ist Schraube F? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 7 MORGEN</div>`);
  finishOverlay(t, o, [UM, S21, TANZL, S22, FL, END], [ERDE, KOPF, DINOS, HOCH]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
