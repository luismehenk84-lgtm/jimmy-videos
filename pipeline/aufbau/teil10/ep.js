// ================= AUFBAUANLEITUNG 10 =================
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
// ---------- new props ----------
function hammer(r = 0) { return g(`rotate(${r})`, `<rect x="-7" y="-150" width="14" height="150" rx="5" fill="#c8955a" stroke="${INK}" stroke-width="5"/><rect x="-46" y="-186" width="92" height="44" rx="6" fill="#9aa1ad" stroke="${INK}" stroke-width="6"/>`); }
function glue(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-30 0 V-90 Q-30 -110 0 -110 Q30 -110 30 -90 V0Z" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-10 -110 L0 -150 L10 -110" fill="#ff8a1a" stroke="${INK}" stroke-width="5"/><text x="0" y="-44" text-anchor="middle" font-family="AB" font-size="22" fill="${INK}">LEIM</text>`); }
function fridge(x, y, s, open, t, inside = '') { // fridge, door hinged on the left, swings open
  let o = `<rect x="-130" y="-420" width="260" height="420" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  if (open > 0) o += `<rect x="-118" y="-408" width="236" height="396" rx="10" fill="#dff3ff" stroke="${INK}" stroke-width="5"/><path d="M-118 -280 H118 M-118 -150 H118" stroke="#9fc8e6" stroke-width="6"/>` + inside;
  const dw = 260 * Math.cos(open * 1.45);
  o += `<path d="M-130 -420 L${-130 + dw} ${-420 + 30 * open} V${-30 * open} L-130 0Z" fill="#f4f7fb" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  if (open < 0.3) o += `<path d="M${-130 + dw - 26} -330 V-250" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-130 -290 H${-130 + dw}" stroke="${INK}" stroke-width="5"/>`;
  return g(`translate(${x} ${y}) scale(${s})`, o);
}
function penguin(x, y, s, t) { const b = Math.sin(t * 9) * 6; return g(`translate(${x} ${y}) rotate(${b}) scale(${s})`, `<ellipse cx="0" cy="-80" rx="58" ry="80" fill="${INK}"/><ellipse cx="0" cy="-70" rx="40" ry="62" fill="#fff"/><circle cx="-14" cy="-124" r="7" fill="#fff"/><circle cx="14" cy="-124" r="7" fill="#fff"/><circle cx="-14" cy="-124" r="3" fill="${INK}"/><circle cx="14" cy="-124" r="3" fill="${INK}"/><path d="M-12 -110 L0 -96 L12 -110Z" fill="#ff8a1a" stroke="${INK}" stroke-width="3"/><path d="M-50 -100 Q-80 -60 -60 -30 M50 -100 Q80 -60 60 -30" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><ellipse cx="-22" cy="0" rx="20" ry="7" fill="#ff8a1a" stroke="${INK}" stroke-width="3"/><ellipse cx="22" cy="0" rx="20" ry="7" fill="#ff8a1a" stroke="${INK}" stroke-width="3"/><path d="M-40 -150 Q0 -200 40 -150" fill="#e3262f" stroke="${INK}" stroke-width="4"/><circle cx="44" cy="-158" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/>`); }
function rings(x, y, k, n = 4, col = INK) { let o = ''; for (let i = 0; i < n; i++) { const p = (k + i / n) % 1; o += `<circle cx="${x}" cy="${y}" r="${60 + p * 420}" fill="none" stroke="${col}" stroke-width="${8 * (1 - p) + 1}" opacity="${1 - p}"/>`; } return o; }
function bell(x, y, s, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M-40 20 Q-40 -50 0 -54 Q40 -50 40 20 L52 34 H-52Z" fill="#ffd21a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="40" r="10" fill="#ffd21a" stroke="${INK}" stroke-width="5"/>`); }
function present(x, y, s, r = 0, col = '#e3262f') { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-30" y="-30" width="60" height="60" fill="${col}" stroke="${INK}" stroke-width="5"/><path d="M0 -30 V30 M-30 0 H30" stroke="#ffd21a" stroke-width="9"/>`); }
const SCREWV = (s, glow = 0) => (glow ? `<circle cx="0" cy="-60" r="${50 + glow * 30}" fill="rgba(255,210,26,.45)"/>` : '') + g('rotate(-90)', bigScrew(0, 0, s, 0, 'F', '#ffe680'));
// ================= TEIL 10 =================
RED = new Set(['10', '32', 'f', 'fertig', 'feuerwerk', 'pinguin', 'niest', '33', 'schief', 'australien', 'schneit', '34', '42', 'mond', '2966']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const FERTIG = L[1], NIES = L[2], S33 = L[3], ERDE = L[4], S34 = L[5], MOND = L[6], END = L[7];
const EIN = w(0, 8), FERTIGW = w(1, 3), FEUER = w(1, 4), NIEST = w(2, 2), GERADE = w(3, 6), SCHIEF = w(4, 3), DREHT = w(4, 5), AUS = w(4, 9), SCHNEIT = w(4, 10), KARTON = w(5, 2), FALTEN = w(5, 4), GEFALTET = w(6, 2), MONDW = w(6, 7), ZAHL = w(7, 1), MORGEN = w(7, 4);
const ST = [0, S33, S34];
const PAPERBG = `<rect x="36" y="336" width="648" height="728" fill="#fff"/>`;
const FLOORG = `<rect x="36" y="1010" width="648" height="60" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
const BEARD = 1.6;
// ---------- new props ----------
function screwdriver(r = 0) { return g(`rotate(${r})`, `<rect x="-12" y="-120" width="24" height="90" rx="10" fill="#e3262f" stroke="${INK}" stroke-width="5"/><path d="M-12 -95 H12 M-12 -70 H12" stroke="${INK}" stroke-width="3"/><rect x="-5" y="-30" width="10" height="90" fill="#9aa1ad" stroke="${INK}" stroke-width="4"/>`); }
function level(x, y, s, r, bub) { // spirit level, bubble position -1..1 (beyond = flying out)
  return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<rect x="-190" y="-24" width="380" height="48" rx="8" fill="#ffd21a" stroke="${INK}" stroke-width="6"/><rect x="-60" y="-14" width="120" height="28" rx="14" fill="#c8f7a8" stroke="${INK}" stroke-width="4"/><path d="M-16 -14 V14 M16 -14 V14" stroke="${INK}" stroke-width="3"/>` +
    (Math.abs(bub) <= 1 ? `<ellipse cx="${bub * 44}" cy="0" rx="14" ry="9" fill="#fff" stroke="${INK}" stroke-width="3"/>` : ''));
}
function firework(x, y, k, col) { if (k < 0 || k > 1.2) return ''; let o = ''; const r = 30 + ease(k) * 130, op = 1 - clamp((k - 0.6) / 0.6);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; o += `<path d="M${x + Math.cos(a) * r * 0.45} ${y + Math.sin(a) * r * 0.45 + k * k * 30} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r + k * k * 40}" stroke="${col}" stroke-width="9" stroke-linecap="round" opacity="${op}"/>`; }
  return o + `<circle cx="${x}" cy="${y}" r="${12 * (1 - clamp(k))}" fill="#fff" stroke="${INK}" stroke-width="3"/>`; }
function confetti(t, n = 30) { let o = ''; for (let i = 0; i < n; i++) { const x = 50 + rnd(i * 5) * 620, y = 336 + ((rnd(i * 9) * 728 + t * (160 + rnd(i) * 120)) % 728); o += `<rect x="${x}" y="${y}" width="16" height="9" fill="${['#e3262f', '#ffd21a', '#4aa3ff', '#3fae4a'][i % 4]}" transform="rotate(${t * 300 + i * 40} ${x + 8} ${y + 4})"/>`; } return o; }
function bow(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 0 Q-60 -50 -70 0 Q-60 50 0 0 Q60 -50 70 0 Q60 50 0 0Z" fill="#e3262f" stroke="${INK}" stroke-width="5"/><circle r="14" fill="#e3262f" stroke="${INK}" stroke-width="5"/>`); }
function scarf(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-30 0 Q0 18 34 0 L30 14 Q0 30 -30 14Z" fill="#e3262f" stroke="${INK}" stroke-width="4"/><path d="M20 10 l10 50 h18 l-10 -54" fill="#e3262f" stroke="${INK}" stroke-width="4"/>`); }
function flatBox(x, y, wd, h) { return `<rect x="${x - wd / 2}" y="${y - h}" width="${wd}" height="${h}" fill="#e8d2a8" stroke="${INK}" stroke-width="5"/>`; }
function tissue(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-20 -20 Q0 -34 20 -20 L16 16 Q0 24 -16 16Z" fill="#fff" stroke="${INK}" stroke-width="4"/>`); }
function parts(t, t0, cx, cy, n = 16) { // wardrobe parts scatter after the sneeze
  let o = ''; const k = clamp((t - t0) / 1.0);
  for (let i = 0; i < n; i++) { const a = -3.0 + rnd(i * 3) * 3.0, v = 250 + rnd(i * 7) * 420, px = cx + Math.cos(a) * v * k, py = Math.min(1000 - (i % 3) * 14, cy + Math.sin(a) * v * k + 900 * k * k);
    o += i % 4 === 3 ? screw(px, py, 1.4, t * 400 * (1 - k) + i * 30) : plank(px, py, 60 + rnd(i) * 120, 22, (1 - k) * t * 300 + i * 37, i % 5 === 0 ? String.fromCharCode(65 + i % 8) : ''); }
  return o; }

function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < FERTIG) { // 32: screw F goes in — wardrobe vibrates from frame 1
    const turn = t * 900, done = t >= EIN, vib = done ? 0 : Math.sin(t * 60) * (4 + t * 2);
    let inner = PAPERBG + FLOORG + g(`translate(${vib} 0) rotate(${vib * 0.3} 470 1010)`, wardrobe(470, 1010, 440));
    inner += g(`translate(338 780) rotate(${done ? 0 : turn})`, `<circle r="26" fill="#ffe680" stroke="${INK}" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">F</text>`);
    if (!done) for (let i = 0; i < 6; i++) { const a = t * 20 + i; inner += `<path d="M338 780 l${Math.cos(a) * (40 + i * 8)} ${Math.sin(a) * (40 + i * 8)}" stroke="#ffd21a" stroke-width="6" stroke-linecap="round"/>`; }
    inner += man(200, 1010, 0.55, { screw: false, armL: [60, 20], armR: [100, 10], propR: g('rotate(-90) translate(0 -40)', screwdriver(done ? 0 : Math.sin(t * 30) * 10)), beard: BEARD, sym: done ? '!' : '', sweat: done ? 0 : 2, shake: done ? 0 : t });
    if (t < 0.4) { sh = 0; shA = 24; }
    if (done && t < EIN + 0.4) { inner += burst(338, 780, 40 + (t - EIN) * 500, 'rgba(255,210,26,.8)', 14); sh = EIN; shA = 30; }
    if (done) inner += `<text x="360" y="560" text-anchor="middle" font-family="AB" font-size="${66 + Math.sin(t * 20) * 4}" fill="#3fae4a" stroke="${INK}" stroke-width="3">*KLICK*</text>`;
    s = page('32', t, CLIP(inner)); cam(330, 760, 1.04 + t * 0.012);
  } else if (t < NIES) { // finished! fireworks
    const k = t - FERTIG, fw = t >= FEUER;
    let inner = (fw ? `<rect x="36" y="336" width="648" height="728" fill="#10143a"/>` + stars(t, 7) : PAPERBG) + FLOORG + wardrobe(450, 1010, 460) + bow(450, 560, 0.9 + Math.sin(t * 6) * 0.05);
    if (fw) { const f = t - FEUER; [[200, 470, 0, '#e3262f'], [520, 420, 0.2, '#ffd21a'], [360, 380, 0.45, '#4aa3ff'], [600, 560, 0.6, '#3fae4a'], [140, 640, 0.75, '#ff4fd8']].forEach(([x, y, d, c]) => { inner += firework(x, y, (f - d) * 1.4, c); }); if (f < 0.4) { sh = FEUER; shA = 22; } }
    inner += confetti(t, fw ? 40 : 20);
    inner += man(190, 1010, 0.55, { screw: false, armL: [160, 10], armR: [160, 10], beard: BEARD, sym: '♥' });
    if (k < 0.3) { sh = FERTIG; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.02);
  } else if (t < S33) { // the penguin sneezes — everything falls apart
    const k = t - NIES, boom = t >= NIEST, wob = boom ? 0 : Math.sin(t * 40) * 3;
    let inner = PAPERBG + FLOORG;
    if (!boom) inner += wardrobe(450, 1010, 460) + bow(450, 560, 0.9);
    else inner += parts(t, NIEST, 450, 780, 22) + burst(450, 780, 60 + (t - NIEST) * 600, 'rgba(255,255,255,.9)', 16);
    inner += g(`translate(${wob} 0)`, penguin(610, 1010, 0.85, t)) + (boom ? '' : `<path d="M610 920 q-30 -10 -40 10" stroke="${INK}" stroke-width="4" fill="none"/>`);
    if (boom) inner += `<text x="360" y="640" text-anchor="middle" font-family="AB" font-size="${80 + Math.sin(t * 30) * 6}" fill="#4aa3ff" stroke="${INK}" stroke-width="3">HATSCHI!</text>`;
    inner += man(170, 1010, 0.55, { screw: false, armL: [boom ? 150 : 40, 20], armR: [boom ? 150 : 40, 20], beard: BEARD, sym: boom ? '!!' : '', sweat: boom ? 2 : 0, tilt: boom ? -10 : 0 });
    if (boom && t < NIEST + 0.6) { sh = NIEST; shA = 40; }
    s = page('', t, CLIP(inner)); cam(380, 760, 1.0 + k * 0.03);
  } else if (t < ERDE) { // 33: check if everything is level
    const k = t - S33, out = t > GERADE ? (t - GERADE) : 0, bub = lerp(0, 0.95, ease(k / 1.2)) + out * 4;
    let inner = PAPERBG + FLOORG + parts(NIEST + 5, NIEST, 450, 780, 22);
    inner += level(400, 720, 1, -2, bub);
    if (out > 0) { const bx = 400 + 44 + out * 500, by = 720 - out * 700; inner += `<ellipse cx="${bx}" cy="${by}" rx="${20 + out * 10}" ry="${13 + out * 6}" fill="#fff" stroke="${INK}" stroke-width="4"/>` + motionLines(bx - 40, by + 30, 70, 3, -1); }
    inner += man(150, 1010, 0.5, { screw: true, armL: [130, 10], armR: [120, 20], beard: BEARD, sym: out > 0 ? '?' : '' });
    if (k < 0.3) { sh = S33; shA = 12; }
    s = page('33', t, CLIP(inner)); cam(380, 760, 1.0 + k * 0.03);
  } else if (t < S34) { // the earth is tilted — he turns it straight — snow in Australia
    const k = t - ERDE;
    if (t < AUS) {
      const straight = ease(clamp((t - DREHT) / 0.9)), tilt = lerp(23.4, 0, straight);
      let inner = SPACE + stars(t, 21) + g(`translate(360 720) rotate(${tilt})`, earth(0, 0, 200, t * 20) + `<path d="M0 -270 V270" stroke="#ffd21a" stroke-width="6" stroke-dasharray="16 10"/>`);
      inner += `<text x="440" y="1020" font-family="AB" font-size="58" fill="${tilt > 1 ? '#e3262f' : '#3fae4a'}">${tilt.toFixed(1).replace('.', ',')}°</text>`;
      inner += g(`translate(${lerp(130, 150, straight)} 700) rotate(${-20 + straight * 30})`, man(0, 0, 0.42, { screw: true, armL: [140, 20], armR: [150, 10], beard: BEARD, sym: t > DREHT ? '' : '?' }));
      if (t > SCHIEF && t < SCHIEF + 0.35) { sh = SCHIEF; shA = 14; }
      if (t > DREHT && t < DREHT + 0.9) { sh = DREHT; shA = 18; inner += arrowC(360, 720, 250, -90 + straight * 40); }
      s = page('', t, CLIP(inner)); cam(360, 720, 1.0 + k * 0.02);
    } else { // Australia: kangaroo in the snow
      const c = t - AUS, snow = t > SCHNEIT;
      let inner = `<rect x="36" y="336" width="648" height="728" fill="${snow ? '#cfe6f5' : '#ffd88a'}"/><rect x="36" y="1000" width="648" height="70" fill="${snow ? '#fff' : '#e8b86a'}" stroke="${INK}" stroke-width="6"/>`;
      inner += sign(560, 1000, 0.8, 'AUSTRALIEN') + palm(150, 1000, 0.8) + (snow ? `<path d="M50 690 q100 -40 200 0" stroke="#fff" stroke-width="20" stroke-linecap="round" fill="none"/>` : '');
      inner += kangaroo(360, 1000, 0.9, snow ? 0 : t) + (snow ? scarf(400, 790, 1.2) + `<text x="460" y="700" font-family="AB" font-size="64" fill="${INK}">!?</text>` : sunglass(436, 778, 0.5));
      if (snow) inner += snowflakes(t, 36, 336, 648, 728, 40);
      if (c < 0.3) { sh = AUS; shA = 14; }
      if (snow && t < SCHNEIT + 0.4) { sh = SCHNEIT; shA = 20; }
      s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + c * 0.03);
    }
  } else if (t < MOND) { // 34: fold the carton small
    const k = t - S34, folds = t < FALTEN ? 0 : Math.min(9, Math.floor((t - FALTEN) * 8)), wd = 420 / Math.pow(1.5, folds), h = 40 * Math.pow(1.6, folds);
    let inner = PAPERBG + FLOORG + flatBox(420, 1010, Math.max(40, wd), Math.min(600, h));
    inner += `<text x="70" y="560" font-family="AB" font-size="60" fill="${INK}">${folds}×</text>`;
    inner += man(170, 1010, 0.5, { screw: true, armL: [110 + Math.sin(t * 16) * 30, 30], armR: [110 - Math.sin(t * 16) * 30, 30], beard: BEARD, sweat: folds > 3 ? 2 : 0 });
    if (k < 0.3) { sh = S34; shA = 12; }
    if (folds > 0) { const ft = FALTEN + folds / 8; if (t - ft < 0.1) { sh = ft; shA = 8; } }
    s = page('34', t, CLIP(inner)); cam(380, 760, 1.0 + k * 0.02);
  } else if (t < END) { // 42 folds: the stack reaches the moon
    const k = t - MOND, grow = ease(clamp((t - MOND) / (MONDW - MOND))), hit = t >= MONDW;
    const n = Math.round(10 + grow * 32);
    let inner = (grow > 0.3 ? SPACE + stars(t, 5) : SKY) + (grow > 0.3 ? '' : GRASS);
    const zoomOut = lerp(1, 0.08, grow);
    let tower = flatBox(0, 0, 140, 4000) + [...Array(40)].map((_, i) => `<path d="M-70 ${-i * 100} H70" stroke="#b9945c" stroke-width="4"/>`).join('');
    inner += g(`translate(360 1010) scale(${zoomOut})`, tower + man(-180, 0, 0.5, { screw: true, armL: [160, 10], armR: [160, 10], beard: BEARD, sym: hit ? '!!' : '' }) + g(`translate(0 ${-4000 - 1150})`, moon(0, 0, 1150, t, { squish: hit ? Math.max(0, 0.5 - (t - MONDW)) : 0 })));
    inner += `<text x="70" y="1000" font-family="AB" font-size="70" fill="${grow > 0.3 ? '#fff' : INK}" stroke="${INK}" stroke-width="2">${n}×</text>`;
    if (hit) { inner += `<text x="360" y="820" text-anchor="middle" font-family="AB" font-size="74" fill="#ffd21a" stroke="${INK}" stroke-width="3">BONK!</text>`; if (t < MONDW + 0.5) { sh = MONDW; shA = 34; } }
    if (k < 0.3) { sh = MOND; shA = 12; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  } else { // end: Helmut sits among the 4,200 parts, the penguin blows its nose
    const k = t - END;
    let inner = PAPERBG + FLOORG + parts(NIEST + 5, NIEST, 450, 780, 22) + penguin(600, 1010, 0.7, t) + tissue(620, 920, 1.2);
    inner += man(220, 1010, 0.5, { sit: true, screw: true, armL: [20, 10], armR: [20, 10], beard: Math.min(2.4, BEARD + k * 0.1), sym: '😐', tear: t > ZAHL + 0.8 });
    if (k < 0.35) { sh = END; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 780, 1.0 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 32; ST.forEach((k, i) => { if (t >= k) n = 32 + i; });
  const at = ST[n - 32], kk = eob((t - at) / 0.3);
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">66 MIO. + 1.483 J.</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < EIN) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ LETZTE SCHRAUBE ⚠️</div>`);
  if (t >= FERTIGW && t < NIEST) o.h.push(`<div class="pillx" style="top:360px;background:#3fae4a;transform:scale(${eob((t - FERTIGW) / 0.3)})">✅ AUFBAU ABGESCHLOSSEN</div>`);
  if (t >= NIEST && t < S33) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${eob((t - NIEST) / 0.3)})">💥 Teile: wieder 4.200</div>`);
  if (t >= SCHIEF && t < AUS) o.h.push(`<div class="pillx" style="top:360px;background:#1d3f8f;transform:scale(${eob((t - SCHIEF) / 0.3)})">📏 Erdachse: 23,4° schief</div>`);
  if (t >= SCHNEIT && t < S34) o.h.push(`<div class="pillx" style="top:360px;background:#4aa3ff;transform:scale(${eob((t - SCHNEIT) / 0.3)})">🦘 Weiße Weihnachten · −12 °C</div>`);
  if (t >= MONDW && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - MONDW) / 0.3)})">📦 0,1 mm × 2⁴² = 439.805 km</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Wie oft kannst DU falten? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 11 MORGEN 10 UHR</div>`);
  finishOverlay(t, o, [FERTIG, NIES, S33, ERDE, AUS, S34, MOND, END], [EIN, FEUER, NIEST, DREHT, SCHNEIT, MONDW]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
