// ================= DAS NAVI 01: Nur zum Supermarkt =================
RED = new Set(['supermarkt', '800', '200', 'rechts', 'baggersee', 'wenden', 'polen', 'portugal', 'geschlossen', 'ostern']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const R = [L[1], L[2], L[3], L[4], L[5]], TOT = TIM.total;
const SEE = w(2, 4), WEND = w(3, 4), POL = w(3, 7), PORT = w(4, 8), ZU = w(5, 4), OST = w(5, 7);
const GR = 1000;
const DU = { skin: '#f2c49b', top: '#ffffff', topStyle: 'tank', hairStyle: 'messy', shoes: '#2f6fd0' };
function carS(x, y, s, t, o = {}) { const wr = (o.spin ?? t) * 600; return g(`translate(${x} ${y}) rotate(${o.rot || 0}) scale(${s * (o.flip ? -1 : 1)} ${s})`, `
  <path d="M-230 -40 V-110 Q-220 -150 -150 -150 L-90 -230 H90 L150 -150 Q230 -150 240 -90 V-40Z" fill="#2f9be0" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-80 -215 H80 L125 -155 H-125Z" fill="#cfe8f8" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(-30 -118) scale(0.1)">${chr(0, 0, 1, { ...DU, eyes: o.eyes || 'normal', mouth: o.mouth || 'smile', armL: [20, 10], armR: [20, 10] })}</g>
  <rect x="215" y="-120" width="26" height="22" rx="6" fill="#ffd84a" stroke="${OL}" stroke-width="5"/>
  ${[-140, 140].map(wx => `<g transform="translate(${wx} -40) rotate(${wr})"><circle r="48" fill="#222" stroke="${OL}" stroke-width="7"/><circle r="18" fill="#bbb" stroke="${OL}" stroke-width="5"/><path d="M0 -18 V18" stroke="${OL}" stroke-width="4"/></g>`).join('')}`); }
const sky = (x0, w0, c1 = '#7fa9d6', c2 = '#cfe0f0') => `<rect x="${x0}" y="-800" width="${w0}" height="2600" fill="url(#skyW)"/>`;
function street(x0, w0) { let s = sky(x0, w0) + `<rect x="${x0}" y="${GR}" width="${w0}" height="700" fill="#5d6068" stroke="${OL}" stroke-width="7"/>`; for (let x = x0; x < x0 + w0; x += 260) s += `<rect x="${x}" y="${GR + 120}" width="130" height="14" rx="6" fill="#fff"/>`; for (let i = 0; i < 8; i++) { const hx = x0 + 60 + i * 360, h = 380 + rnd(i) * 200; s += `<rect x="${hx}" y="${GR - h}" width="300" height="${h}" fill="${['#e8b4a0', '#b8d4a8', '#f2d9b3', '#a8c0dc'][i % 4]}" stroke="${OL}" stroke-width="7"/>`; } return s; }
function frame(t) {
  let s = '', sh = -99, shA = 16;
  if (t < R[1]) { // driving towards the turn
    const k = (t) / R[1]; s = street(-400, 3400);
    s += carS(lerp(200, 1300, k), GR + 60, 0.9, t, { mouth: 'grin', eyes: 'happy' });
    s += `<rect x="1450" y="${GR - 300}" width="16" height="300" fill="#777" stroke="${OL}" stroke-width="5"/><rect x="1370" y="${GR - 380}" width="180" height="90" rx="10" fill="#1d6fd0" stroke="${OL}" stroke-width="6"/><text x="1460" y="${GR - 322}" text-anchor="middle" font-family="AB" font-size="34" fill="#fff">➜ SEE</text>`;
    cam(lerp(200, 1300, k) + 120, GR - 200, 0.8);
  } else if (t < R[2]) { // into the lake
    s = sky(-400, 3000) + `<rect x="-400" y="${GR}" width="900" height="700" fill="#5d6068" stroke="${OL}" stroke-width="7"/><path d="M500 ${GR} H2600 V1800 H500Z" fill="#3fa8d8" stroke="${OL}" stroke-width="7"/>`;
    const k = clamp((t - SEE + 0.6) / 1.4); const x = lerp(250, 900, k), y = GR + 60 + Math.max(0, k - 0.35) * 420;
    s += carS(x, y, 0.9, t, { rot: k > 0.35 ? 20 : 0, eyes: 'wide', mouth: 'scream' });
    s += `<path d="M500 ${GR + 4} H2600" stroke="#9fdcf5" stroke-width="10"/>`;
    if (k > 0.35) { const sp = clamp((k - 0.35) * 3); s += [...Array(9)].map((_, i) => `<circle cx="${780 + (i - 4) * 40 * sp}" cy="${GR - 40 - Math.sin(i) * 120 * sp}" r="${16 * (1 - sp * 0.5)}" fill="#9fdcf5" stroke="${OL}" stroke-width="4"/>`).join(''); sh = SEE - 0.6 + 0.5; }
    s += `<g transform="translate(1100 ${GR + 260})"><ellipse rx="40" ry="22" fill="#ff9a3a" stroke="${OL}" stroke-width="5"/><path d="M38 0 l26 -18 v36Z" fill="#ff9a3a" stroke="${OL}" stroke-width="5"/><circle cx="-18" cy="-4" r="5" fill="${OL}"/></g>`;
    cam(700, GR - 60, 0.8);
  } else if (t < R[3]) { // route recalculation via Poland
    s = `<rect x="-400" y="-600" width="1520" height="2600" fill="#dfe9d8"/>`;
    s += `<path d="M120 420 L300 360 L420 400 L560 380 L620 520 L600 700 L540 820 L380 900 L220 860 L120 700Z" fill="#f4e6c4" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><text x="360" y="640" text-anchor="middle" font-family="AB" font-size="34" fill="${OL}">DEUTSCHLAND</text>`;
    s += `<path d="M620 420 L760 380 L900 440 L880 700 L620 680Z" fill="#f2c8d0" stroke="${OL}" stroke-width="7"/><text x="760" y="560" text-anchor="middle" font-family="AB" font-size="30" fill="${OL}">POLEN</text>`;
    s += `<path d="M-360 980 L-120 900 L0 1000 L-60 1200 L-340 1220Z" fill="#cfe2c0" stroke="${OL}" stroke-width="7"/><text x="-200" y="1080" text-anchor="middle" font-family="AB" font-size="30" fill="${OL}">PORTUGAL</text>`;
    const k = clamp((t - WEND) / 2.4);
    const pts = [[380, 640], [700, 560], [820, 820], [500, 1000], [100, 1080], [-200, 1080]]; let d = 'M380 640'; const n = Math.floor(k * (pts.length - 1)); for (let i = 1; i <= n; i++) d += ` L${pts[i][0]} ${pts[i][1]}`;
    s += `<path d="${d}" fill="none" stroke="#1d6fd0" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="380" cy="640" r="16" fill="#e3262f" stroke="${OL}" stroke-width="5"/>`;
    if (t < WEND) s += g(`translate(360 760) rotate(${t * 400})`, `<circle r="60" fill="none" stroke="#1d6fd0" stroke-width="14" stroke-dasharray="70 30"/>`);
    camKeys(t, [[R[2], 380, 680, 1.0], [POL, 600, 700, 0.85], [R[3], 300, 820, 0.7]]);
  } else if (t < R[4]) { // Portugal
    s = sky(-400, 1520) + `<rect x="-400" y="${GR - 80}" width="1520" height="200" fill="#3fa8d8" stroke="${OL}" stroke-width="7"/><rect x="-400" y="${GR + 100}" width="1520" height="700" fill="#f2d9a0" stroke="${OL}" stroke-width="7"/><circle cx="560" cy="300" r="80" fill="#ffd21a" stroke="${OL}" stroke-width="7"/>`;
    s += `<rect x="120" y="${GR - 220}" width="20" height="320" fill="#8a5a32" stroke="${OL}" stroke-width="5"/>` + [0, 72, 144, 216, 288].map(a => `<path d="M130 ${GR - 220} q60 -40 120 10" transform="rotate(${a} 130 ${GR - 220})" fill="none" stroke="#3f8a3a" stroke-width="22" stroke-linecap="round"/>`).join('');
    s += `<rect x="470" y="${GR - 260}" width="16" height="340" fill="#777" stroke="${OL}" stroke-width="5"/><rect x="380" y="${GR - 330}" width="200" height="90" rx="10" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="480" y="${GR - 274}" text-anchor="middle" font-family="AB" font-size="34" fill="${OL}">PORTUGAL</text>`;
    s += carS(300, GR + 220, 0.85, 0, { eyes: 'x', mouth: 'o' }) + `<g transform="translate(270 ${GR + 30})"><ellipse rx="30" ry="16" fill="#ff9a3a" stroke="${OL}" stroke-width="5"/><path d="M28 0 l20 -14 v28Z" fill="#ff9a3a" stroke="${OL}" stroke-width="5"/></g>`;
    camKeys(t, [[R[3], 360, 760, 0.9], [R[4], 360, 780, 1.0]]);
  } else { // supermarket closed, ETA Easter
    s = street(-400, 1520) + `<rect x="80" y="${GR - 420}" width="560" height="420" fill="#fff" stroke="${OL}" stroke-width="7"/><rect x="80" y="${GR - 420}" width="560" height="80" fill="#e3262f" stroke="${OL}" stroke-width="7"/><text x="360" y="${GR - 362}" text-anchor="middle" font-family="AB" font-size="46" fill="#fff">SUPERMARKT</text><rect x="250" y="${GR - 260}" width="220" height="260" fill="#9fd0ee" stroke="${OL}" stroke-width="6"/>`;
    if (t > ZU - 0.2) s += g(`translate(360 ${GR - 160}) rotate(-6) scale(${eob((t - ZU + 0.2) / 0.3)})`, `<rect x="-150" y="-50" width="300" height="100" rx="10" fill="#fff" stroke="#e3262f" stroke-width="9"/><text x="0" y="16" text-anchor="middle" font-family="AB" font-size="44" fill="#e3262f">GESCHLOSSEN</text>`);
    s += carS(300, GR + 220, 0.85, 0, { eyes: 'angry', mouth: 'scream' });
    if (t > OST - 0.2) s += g(`translate(560 ${GR + 120}) scale(${eob((t - OST + 0.2) / 0.4)})`, `<ellipse cx="0" cy="0" rx="60" ry="76" fill="#fff" stroke="${OL}" stroke-width="6"/><path d="M-50 -10 q25 -20 50 0 q25 20 50 0" stroke="#e86aa0" stroke-width="8" fill="none"/><path d="M-50 20 q25 -20 50 0 q25 20 50 0" stroke="#6ab0e8" stroke-width="8" fill="none"/>`);
    camKeys(t, [[R[4], 360, 800, 0.95], [TOT, 360, 800, 1.05]]);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  const dist = t < R[2] ? (t < R[1] ? `${Math.max(200, Math.round(800 - t * 100))} m` : '0 m') : t < R[3] ? '2.931 km' : t < R[4] ? '0 m ✅' : '2.931 km';
  const eta = t < R[2] ? '14:06' : t < R[3] ? '14:58' : t < R[4] ? '3. MÄRZ' : t < OST - 0.2 ? '???' : 'OSTERN 🐣';
  const arrow = t < R[1] ? '⬆' : t < R[2] ? '↱' : t < R[3] ? '↶' : t < R[4] ? '🏁' : '❌';
  o.h.push(`<div class="navi"><div class="ar">${arrow}</div><div class="tx"><b>${dist}</b><small>Ziel: Supermarkt · Ankunft <span>${eta}</span></small></div></div>`);
  if (t >= R[2] && t < WEND) o.h.push(`<div class="next" style="top:960px;transform:translateX(-50%)">🔄 Route wird neu berechnet…</div>`);
  if (t >= OST + 0.5) o.h.push(`<div class="pillx" style="top:1000px;transform:scale(${eob((t - OST - 0.5) / 0.3)})">Wo hat dich DEIN Navi schon hingeschickt? 👇</div>`);
  finishOverlay(t, o, [...R], [SEE + 0.3]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
