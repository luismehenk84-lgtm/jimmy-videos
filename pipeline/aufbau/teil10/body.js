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
