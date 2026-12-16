// ================= AUFBAUANLEITUNG 02 =================
RED = new Set(['2', '8', 'keine', 'haus', 'nicht', 'fest', 'ausgezogen', 'kommode', '2989']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const S9 = L[1], S10 = L[2], S11 = L[3], END = L[4], TOT = TIM.total;
const KEINE = w(0, 13), HAUS = w(1, 9), FEST = w(2, 6), NICHT = w(2, 7), AUSZ = w(3, 4), KOMMODE = w(3, 10);
const ST = [0, S9, S10, S11];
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
function house(x, y, k) { // grows from the ground: walls then roof
  const hw = 250, hh = 330 * clamp(k * 1.4), r = clamp((k - 0.7) / 0.3);
  let o = `<rect x="${x - hw}" y="${y - hh}" width="${hw * 2}" height="${hh}" fill="none" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 12 * clamp(k * 1.4); i++) o += `<path d="M${x - hw + (i % 4) * 125 + (Math.floor(i / 4) % 2) * 60} ${y - 28 - Math.floor(i / 4) * 28} h110" stroke="${INK}" stroke-width="3"/>`;
  if (r > 0) o += g(`translate(${x} ${y - 330}) scale(${eob(r)})`, `<path d="M${-hw - 40} 0 L0 -170 L${hw + 40} 0Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="${hw - 110}" y="-150" width="44" height="90" fill="#fff" stroke="${INK}" stroke-width="6"/>`);
  return o;
}
function kommode(x, y, s = 1, blush = false) {
  return g(`translate(${x} ${y}) scale(${s})`, `<rect x="-70" y="-150" width="140" height="150" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    [0, 1, 2].map(i => `<rect x="-58" y="${-140 + i * 46}" width="116" height="38" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="${-121 + i * 46}" r="5" fill="${INK}"/>`).join('') +
    `<path d="M-60 0 v14 M60 0 v14" stroke="${INK}" stroke-width="6"/>` + (blush ? `<ellipse cx="-38" cy="-128" rx="12" ry="6" fill="#ff9eb5"/><ellipse cx="38" cy="-128" rx="12" ry="6" fill="#ff9eb5"/>` : ''));
}
const heart = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30Z" fill="#ff6b8b" stroke="${INK}" stroke-width="5"/>`);
// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < S9) { // 8: door A to wall B – there is no wall B
    const lift = clamp((t - 2.6) / 0.8);
    let inner = floorLine + wardrobe(220, FLOOR, 420) +
      `<rect x="420" y="${FLOOR - 400}" width="220" height="400" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="18 14"/><text x="530" y="${FLOOR - 190}" text-anchor="middle" font-family="AB" font-size="90" fill="${INK}">B</text>` +
      man(400, FLOOR, 0.95, { armL: [150, 10], armR: [150, 10], propR: plank(0, -10, 40, 160, 0, 'A'), sym: t > KEINE ? '?!' : '' });
    if (t > KEINE) { const k = eob((t - KEINE) / 0.3); inner += g(`translate(530 ${FLOOR - 200}) scale(${k})`, `<path d="M-110 -110 L110 110 M110 -110 L-110 110" stroke="#e3262f" stroke-width="22" stroke-linecap="round"/>`); if (t < KEINE + 0.3) { sh = KEINE; shA = 8; } }
    s = page('8', t, inner); cam(360, 690, 1.0 + t * 0.01);
  } else if (t < S10) { // 9: build wall B – needs a house
    const k = clamp((t - (HAUS - 1.6)) / 1.6);
    let list = `<rect x="70" y="470" width="300" height="110" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="96" y="520" font-family="IN" font-weight="900" font-size="30" fill="${INK}">BENÖTIGT:</text><text x="96" y="562" font-family="IN" font-weight="900" font-size="30" fill="${INK}">🏠 × 1</text>`;
    s = page('9', t, floorLine + house(360, FLOOR, k) + wardrobe(300, FLOOR, 300) + man(520, FLOOR, 0.8, { armL: [120 + Math.sin(t * 14) * 25, 40], armR: [60 + Math.cos(t * 14) * 25, 40], sweat: 2, sym: t > HAUS ? '✓' : '' }) + list);
    if (t > HAUS && t < HAUS + 0.3) { sh = HAUS; shA = 6; }
    cam(360, 700, t < HAUS ? 1.0 : 0.95);
  } else if (t < S11) { // 10: tighten the screw – not that tight (everything spins)
    const spin = t > NICHT ? Math.pow(t - NICHT, 2) * 420 : 0;
    const turn = t > FEST - 0.6 ? (t - FEST + 0.6) * 300 : 0;
    const inner = floorLine + house(360, FLOOR, 1) + wardrobe(300, FLOOR, 300) + man(520, FLOOR, 0.8, { armL: [80, 30], armR: [100, 20], propR: g(`rotate(${turn})`, allen(0, 0, 0.35)), sym: t > NICHT ? '!!!' : '' }) +
      screw(395, FLOOR - 170, 1.4, turn);
    s = page('10', t, g(`rotate(${spin} 360 760)`, inner));
    if (t > NICHT) { sh = NICHT; shA = 14; }
    cam(360, 720, 1.0);
  } else if (t < END) { // 11: Jürgen moved out – with a Kommode
    const k = clamp((t - AUSZ) / 4.2); const jx = lerp(270, 470, k);
    let inner = floorLine + man(150, FLOOR, 0.8, { armL: [20, 10], armR: [20, 10], tear: t > KOMMODE, sym: t > w(3, 7) ? '…' : '' }) +
      man(jx, FLOOR - Math.abs(Math.sin(t * 7)) * 8, 0.8, { jurgen: true, screw: false, walk: t * 7, armL: [20, 10], armR: [40, 30] }) +
      (t > w(3, 7) - 0.2 ? kommode(jx + 120, FLOOR - Math.abs(Math.sin(t * 7 + 1)) * 8, 0.95, true) : '');
    for (let i = 0; i < 5; i++) { const hk = ((t * 0.7 + i / 5) % 1); if (t > w(3, 7)) inner += heart(jx + 60 + Math.sin(i * 2 + t * 3) * 40, FLOOR - 260 - hk * 300, 0.5 + 0.4 * (1 - hk)); }
    s = page('11', t, inner); cam(360, 700, 1.0);
  } else { // countdown
    s = page('', t, `<text x="360" y="560" text-anchor="middle" font-family="AB" font-size="54" fill="${INK}">NOCH</text><text x="360" y="680" text-anchor="middle" font-family="AB" font-size="120" fill="#e3262f" stroke="${INK}" stroke-width="5" paint-order="stroke">2.989</text><text x="360" y="750" text-anchor="middle" font-family="AB" font-size="54" fill="${INK}">SCHRITTE</text>` +
      man(360, FLOOR, 0.7, { beard: clamp((t - END) / 3), armL: [10, 10], armR: [10, 10], sweat: 3 }));
    cam(360, 700, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 8; ST.forEach((k, i) => { if (t >= k) n = 8 + i; });
  const at = ST[n - 8], kk = eob((t - at) / 0.3);
  const plan = t < S10 ? '9 MONATE' : t < S11 ? '2 JAHRE' : '13 JAHRE';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t >= w(3, 7) + 0.6 && t < END) { const k = eob((t - w(3, 7) - 0.6) / 0.35); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${k})">Welches Möbel hat DICH verlassen? 👇</div>`); }
  if (t >= END + 1.6) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - END - 1.6) / 0.3)})">🔧 TEIL 3 MORGEN</div>`);
  finishOverlay(t, o, [S9, S10, S11, END], [KEINE, HAUS, NICHT]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
