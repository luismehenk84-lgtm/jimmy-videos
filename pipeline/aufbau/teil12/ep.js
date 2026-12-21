// ================= AUFBAUANLEITUNG 12 =================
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
    (o.beard ? `<path d="M-38 -236 Q-40 ${-236 + 170 * o.beard} 0 ${-226 + 190 * o.beard} Q40 ${-236 + 170 * o.beard} 38 -236 Q0 -214 -38 -236Z" fill="#c9ccd2" stroke="${INK}" stroke-width="5"/>${[...Array(Math.round(6 * o.beard))].map((_, i) => `<path d="M${-20 + i * 8} ${-220 + i * 18 * o.beard} q6 20 -2 40" stroke="${INK}" stroke-width="3" fill="none"/>`).join('')}` : ''));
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
// ---------- Teil 11 props ----------
const PAPERBG = `<rect x="36" y="336" width="648" height="728" fill="#fff"/>`;
const FLOORG = `<rect x="36" y="1010" width="648" height="60" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
const BEARD = 1.6;
const big = (x, y, txt, size, col, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="AB" font-size="${size}" fill="${col}" stroke="${INK}" stroke-width="3">${txt}</text>`;
function wPlanet(x, y, s, t, ring = '#ffd21a', rot = 0) { return g(`translate(${x} ${y}) rotate(${rot + Math.sin(t * 2 + x) * 8}) scale(${s})`, `<path d="M-120 -8 A120 34 0 0 1 120 -8" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-120 -8 A120 34 0 0 1 120 -8" fill="none" stroke="${ring}" stroke-width="12"/>` + wardrobe(0, 90, 180) + `<path d="M-120 -8 A120 34 0 0 0 120 -8" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-120 -8 A120 34 0 0 0 120 -8" fill="none" stroke="${ring}" stroke-width="12"/>`); }
function crack(x, y, k) { let o = ''; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + 0.3; let px = x, py = y, d = `M${x} ${y}`; for (let j = 1; j < 6; j++) { const r = j * 75 * k; px = x + Math.cos(a + (rnd(i * 5 + j) - 0.5) * 0.5) * r; py = y + Math.sin(a + (rnd(i * 5 + j) - 0.5) * 0.5) * r; d += ` L${px} ${py}`; } o += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`; } return o; }
function giant(t, o = {}) { // colossal fitter building the universe
  const look = o.look || 0;
  return g(`translate(${400 - look * 40} ${1130 + look * 40}) rotate(${-look * 7})`, man(0, 0, 1.85, { screw: false, armL: o.armL || [95, 60], armR: o.armR || [110, -20], sym: '' }) + g('scale(1.85)', `<path d="M-48 -200 Q-56 -140 -44 -88 H44 Q56 -140 48 -200 Q0 -218 -48 -200Z" fill="#ff8a1a" stroke="${INK}" stroke-width="6"/><path d="M-26 -204 L-18 -92 M26 -204 L18 -92" stroke="#ffd21a" stroke-width="11"/><rect x="-49" y="-140" width="98" height="13" fill="#ffd21a" stroke="${INK}" stroke-width="3"/><path d="M-46 -262 Q-46 -318 0 -318 Q46 -318 46 -262Z" fill="#ffd21a" stroke="${INK}" stroke-width="6"/><path d="M-60 -262 H60" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-9 -318 V-268 M9 -318 V-268" stroke="${INK}" stroke-width="3"/><text x="0" y="-226" text-anchor="middle" font-family="AB" font-size="30" fill="${INK}">${look > 0.3 ? '?' : ''}</text>`));
}
const lerpA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
function confetti2(t) { let o = ''; for (let i = 0; i < 40; i++) { const x = 50 + rnd(i * 5) * 620, y = 336 + ((rnd(i * 9) * 728 + t * (160 + rnd(i) * 120)) % 728); o += `<rect x="${x}" y="${y}" width="16" height="9" fill="${['#e3262f', '#ffd21a', '#4aa3ff', '#3fae4a'][i % 4]}" transform="rotate(${t * 300 + i * 40} ${x + 8} ${y + 4})"/>`; } return o; }
function dustPuff(t, t0) { const k = (t - t0) / 0.9; if (k < 0 || k > 1) return ''; let o = ''; for (let i = 0; i < 12; i++) o += `<circle cx="${60 + i * 55}" cy="${1000 - k * (60 + rnd(i) * 90)}" r="${26 + k * 40}" fill="#fff" stroke="${INK}" stroke-width="4" opacity="${1 - k}"/>`; return o; }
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
