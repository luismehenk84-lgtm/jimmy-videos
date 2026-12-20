// ================= TEIL 9 =================
RED = new Set(['9', '29', 'a', 'glocke', 'weihnachtsmann', 'himmel', '30', '80', 'italien', '31', 'f', 'kühlschrank', 'jürgen', 'pinguin', 'christbaumstern', '2969']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GONG = L[1], S30 = L[2], BART = L[3], S31 = L[4], KU = L[5], STERN = L[6], END = L[7];
const EIN = w(0, 8), GLOCKE = w(1, 5), WM = w(1, 7), HIMMEL = w(1, 10), LEIM = w(2, 2), ACHTZIG = w(2, 5), ITAL = w(3, 4), KUEHL = w(4, 6), JUERG = w(5, 3), PING = w(5, 6), CBS = w(6, 4), ZAHL = w(7, 1), MORGEN = w(7, 4);
const ST = [0, S30, S31];
const PAPERBG = `<rect x="36" y="336" width="648" height="728" fill="#fff"/>`;
const FLOORG = `<rect x="36" y="1010" width="648" height="60" fill="#e8d2a8" stroke="${INK}" stroke-width="6"/>`;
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

function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t + 4.0);
  const DARK = SKY.replace('#bfe3ff', '#10143a');
  if (t < GONG) { // 29: hammering dowel A — first hit at frame 1
    const hits = [0.15, 0.95, 1.75, 2.55, 3.35, EIN];
    let last = -9; hits.forEach(h => { if (t >= h) last = h; });
    const sinceH = t - last, nxt = hits.find(h => h > t) || EIN + 9;
    const swing = sinceH < 0.12 ? 10 : lerp(-130, 10, ease(clamp(1 - (nxt - t) / 0.35)));
    const big = t >= EIN;
    let inner = PAPERBG + FLOORG + wardrobe(470, 1010, 440);
    inner += dowel(338, 800 + (big ? 6 : 0), 0);
    inner += man(220, 1010, 0.55, { armL: [40, 20], armR: [100 + swing * 0.3, 60], propR: g('rotate(70)', hammer(swing)), beard: bd, sym: big ? '!!' : '', sweat: big ? 2 : 0, tilt: big ? -8 : 0 });
    if (sinceH < 0.25) { sh = last; shA = big ? 40 : 16; inner += burst(338, 800, 30 + sinceH * (big ? 900 : 300), big ? '#ffd21a' : '#fff', 12); }
    if (big) inner += rings(338, 800, (t - EIN) * 2.2, 4) + `<text x="360" y="620" text-anchor="middle" font-family="AB" font-size="${70 + Math.sin(t * 40) * 6}" fill="#e3262f" stroke="${INK}" stroke-width="3">BOOONG!</text>`;
    s = page('29', t, CLIP(inner)); cam(330, 760, 1.05 + (big ? (t - EIN) * 0.1 : 0));
  } else if (t < S30) { // the (square) earth rings like a bell, Santa falls out of the sky
    const k = t - GONG, wob = Math.sin(t * 38) * 0.04 * Math.max(0.2, 1 - k * 0.2);
    let inner = SPACE + stars(t, 41) + rings(360, 700, k * 1.6, 5, '#ffd21a');
    inner += g(`translate(360 700) scale(${1 + wob} ${1 - wob}) translate(-360 -700)`, sqEarth(360, 700, 0.62, 0, 0));
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, d = 120 + ((k * 260 + i * 60) % 300); inner += bell(360 + Math.cos(a) * d, 700 + Math.sin(a) * d, 0.5, Math.sin(t * 14 + i) * 25); }
    if (t > WM - 0.2) { // tumbling sleigh
      const f = clamp((t - WM + 0.2) / (HIMMEL - WM + 0.2)), sy = lerp(260, 540, f * f), crash = t > HIMMEL;
      if (!crash) inner += g(`translate(${lerp(560, 400, f)} ${sy}) rotate(${f * 540})`, sleigh(0, 30, 0.45) + santa(0, 0, 0.32, t));
      else { const c = t - HIMMEL; inner += burst(380, 560, 40 + c * 300, '#ffd21a', 14) + g(`translate(390 556) rotate(160)`, sleigh(0, 0, 0.45)) + santa(330, 560, 0.32, t);
        for (let i = 0; i < 5; i++) inner += present(380 + Math.cos(i * 1.3) * c * 260, 560 - Math.abs(Math.sin(i * 1.3)) * c * 200 + c * c * 200, 0.6, c * 300 + i * 40, ['#e3262f', '#3fae4a', '#4aa3ff'][i % 3]);
        if (c < 0.5) { sh = HIMMEL; shA = 30; } }
    }
    if (k < 0.4) { sh = GONG; shA = 26; }
    s = page('', t, CLIP(inner)); cam(360, 720, 1.0 + k * 0.02);
  } else if (t < BART) { // 30: let glue dry. 80 years.
    const k = t - S30, fast = clamp((t - ACHTZIG + 0.4) / 0.6);
    const yr = Math.round(2026 + 80 * clamp((t - ACHTZIG) / 1.4));
    let inner = PAPERBG + FLOORG + wardrobe(520, 1010, 380) + glue(400, 1010, 0.9);
    inner += clock(560, 500, 70, t, 0.3 + fast * 25);
    inner += `<text x="70" y="660" font-family="AB" font-size="66" fill="${fast > 0 ? '#e3262f' : INK}">${yr}</text>`;
    inner += man(210, 1010, 0.5, { sit: true, armL: [20, 10], armR: [20, 10], beard: Math.min(2.4, bd + 0.3 + fast * clamp((t - ACHTZIG) / 1.4) * 1.6), sym: fast > 0 ? '😐' : '' });
    if (fast > 0) for (let i = 0; i < 6; i++) { const p = ((t * 2 + i / 6) % 1); inner += `<rect x="${80 + i * 30 + p * 200}" y="${600 - p * 200}" width="60" height="70" fill="#fff" stroke="${INK}" stroke-width="4" transform="rotate(${p * 120} ${110 + i * 30 + p * 200} ${635 - p * 200})"/>`; }
    if (k < 0.35) { sh = S30; shA = 12; }
    if (t > ACHTZIG && t < ACHTZIG + 0.4) { sh = ACHTZIG; shA = 14; }
    s = page('30', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.02);
  } else if (t < S31) { // the beard reaches Italy (map scroll)
    const k = t - BART, scroll = Math.min(1, k / (ITAL - BART + 0.1)) * 900;
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#8fd16a"/>`;
    for (let i = 0; i < 8; i++) inner += house(260 + i * 260 - scroll, 640 + (i % 2) * 260, 0.45, 0, i % 3 == 1 ? '#fff3c4' : '#fff');
    for (let i = 0; i < 5; i++) inner += tree(400 + i * 330 - scroll, 980 - (i % 2) * 380, 0.35, 2);
    // beard as a long white band
    let d = `M${130 - scroll * 0} 780`; for (let x = 150; x < 1400; x += 40) d += ` L${x - scroll * 0.0 + 0} ${780 + Math.sin(x * 0.02 + t * 3) * 30}`;
    inner += g(`translate(${-scroll} 0)`, `<path d="${d}" fill="none" stroke="${INK}" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round"/>` + man(110, 870, 0.4, { sit: true, beard: 1.2, armL: [20, 10], armR: [20, 10], sym: '😐' }));
    const ix = 1240 - scroll; inner += sign(ix, 760, 0.8, 'ITALIEN') + pizzaBox(ix - 120, 830, -10) + pizzaBox(ix - 110, 806, 6);
    if (t > ITAL) { const c = t - ITAL; inner += burst(ix - 200, 790, 30 + c * 200, 'rgba(255,210,26,.7)', 12); if (c < 0.4) { sh = ITAL; shA = 18; } }
    if (k < 0.35) { sh = BART; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  } else if (t < KU) { // 31: fridge
    const k = t - S31, walk = clamp(k / 1.6);
    let inner = PAPERBG + FLOORG + fridge(480, 1010, 0.95, 0, t);
    const shiver = t > KUEHL ? Math.sin(t * 60) * 4 : 0;
    inner = inner.replace('', '');
    if (t > KUEHL) inner += snowflakes(t, 360, 600, 260, 400, 10);
    // beard trails across the floor
    inner += `<path d="M36 1000 H${lerp(120, 300, walk)}" stroke="${INK}" stroke-width="30"/><path d="M36 1000 H${lerp(120, 300, walk)}" stroke="#fff" stroke-width="18"/>`;
    inner += man(lerp(120, 300, walk) + shiver, 1010, 0.5, { armL: [20, 10], armR: walk >= 1 ? [120, 30] : [20, 10], walk: walk < 1 ? t * 12 : null, beard: 1.6, sym: t > KUEHL ? '?' : '' });
    if (k < 0.35) { sh = S31; shA = 12; }
    s = page('31', t, CLIP(inner)); cam(380, 760, 1.0 + k * 0.03);
  } else if (t < STERN) { // fridge opens: Jürgen lives inside, with a penguin
    const k = t - KU, op = ease(clamp(k / 0.35));
    let ins = kommode(-30, -150, 0.5, t) + nightstand(70, -150, 0.5, t) + man(-30, -228, 0.3, { jurgen: true, screw: false, armL: [150 + Math.sin(t * 8) * 20, 30], armR: [30, 10] });
    if (t > PING - 0.15) ins += penguin(60, -290, lerp(0.2, 0.55, eob((t - PING + 0.15) / 0.3)), t);
    ins += tree(-60, -290, 0.32, 3);
    let inner = PAPERBG + FLOORG + fridge(480, 1010, 0.95, op, t, ins) + snowflakes(t, 340, 560, 300, 460, 18);
    if (k < 0.5) inner += burst(480, 800, 40 + k * 500, 'rgba(159,216,255,.7)', 16);
    inner += man(230, 1010, 0.5, { armL: [140, 20], armR: [140, 20], beard: 1.6, sym: '!!', sweat: 1 });
    if (k < 0.4) { sh = KU; shA = 22; }
    if (t > PING && t < PING + 0.3) { sh = PING; shA = 10; }
    s = page('', t, CLIP(inner)); cam(440, 760, 1.05 + k * 0.08);
  } else if (t < END) { // zoom: screw F is the star on Jürgen's tree
    const k = t - STERN, glow = t > CBS ? 0.6 + 0.4 * Math.sin(t * 10) : 0;
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#dff3ff"/>` + `<path d="M36 600 H684 M36 900 H684" stroke="#9fc8e6" stroke-width="10"/>` + snowflakes(t, 36, 336, 648, 728, 20);
    inner += tree(360, 1010, 1.25, 3).replace(/<path d="M0 -290[^>]*\/>/, '');
    inner += g('translate(360 650)', SCREWV(1.1, glow));
    if (t > CBS && t < CBS + 0.6) { inner += burst(360, 600, 40 + (t - CBS) * 260, 'rgba(255,210,26,.8)', 14); sh = CBS; shA = 14; }
    inner += man(180, 1010, 0.42, { jurgen: true, screw: false, armL: [150, 30], armR: [40, 10] }) + penguin(560, 1010, 0.7, t);
    if (k < 0.35) { sh = STERN; shA = 12; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.03);
  } else { // end: Helmut with enormous beard in front of the open fridge
    const k = t - END;
    let ins = man(-20, -150, 0.3, { jurgen: true, screw: false, armL: [150 + Math.sin(t * 8) * 25, 30], armR: [30, 10] }) + penguin(60, -150, 0.4, t) + tree(-40, -290, 0.3, 3).replace(/<path d="M0 -290[^>]*\/>/, '') + g('translate(-40 -390)', g('scale(0.3)', SCREWV(1, 0.5)));
    let inner = PAPERBG + FLOORG + fridge(500, 1010, 0.95, 1, t, ins) + snowflakes(t, 360, 560, 300, 460, 14);
    inner += `<path d="M36 1000 H260" stroke="${INK}" stroke-width="30"/><path d="M36 1000 H260" stroke="#fff" stroke-width="18"/>`;
    inner += man(190, 1010, 0.5, { sit: true, armL: [20, 10], armR: [20, 10], beard: Math.min(2.6, 1.8 + k * 0.08), sym: '😐', tear: t > ZAHL + 0.8 });
    if (k < 0.35) { sh = END; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 780, 1.0 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 29; ST.forEach((k, i) => { if (t >= k) n = 29 + i; });
  const at = ST[n - 29], kk = eob((t - at) / 0.3);
  const plan = t < ACHTZIG ? '66 MIO. + 1.403 J.' : '66 MIO. + 1.483 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < GONG) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ NUR LEICHT KLOPFEN ⚠️</div>`);
  if (t >= GLOCKE && t < HIMMEL) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - GLOCKE) / 0.3)})">🔔 Lautstärke: 4 Mio. Dezibel</div>`);
  if (t >= HIMMEL && t < S30) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${eob((t - HIMMEL) / 0.3)})">🎅 Notlandung · Rentiere: 0/9</div>`);
  if (t >= ACHTZIG && t < BART) o.h.push(`<div class="pillx" style="top:360px;background:#1d3f8f;transform:scale(${eob((t - ACHTZIG) / 0.3)})">⏳ Leim „schnelltrocknend“</div>`);
  if (t >= ITAL && t < S31) o.h.push(`<div class="pillx" style="top:360px;background:#2e8b3a;transform:scale(${eob((t - ITAL) / 0.3)})">🧔 Bartlänge: 1.140 km</div>`);
  if (t >= PING && t < STERN) o.h.push(`<div class="pillx" style="top:360px;background:#4aa3ff;transform:scale(${eob((t - PING) / 0.3)})">🐧 Mitbewohner: 1 Pinguin · −18 °C</div>`);
  if (t >= CBS && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#ffd21a;color:#111;transform:scale(${eob((t - CBS) / 0.3)})">⭐ Schraube F: GEFUNDEN!</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: jetzt Christbaumstern</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Was ist im Kühlschrank? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 10 HEUTE 18 UHR</div>`);
  finishOverlay(t, o, [GONG, S30, BART, S31, KU, STERN, END], [EIN, HIMMEL, ACHTZIG, ITAL, PING, CBS]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
