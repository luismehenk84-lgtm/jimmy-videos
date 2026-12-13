// ================= NUR KURZ… 01: Brötchen holen (2D cartoon) =================
RED = new Set(['brötchen', 'schiefgehen', 'tür', 'drin', 'unterhose', 'minus', '7', 'grad', 'filmt', '2,3', 'millionen', '10', 'euro', '41', 'taube', 'klaut', 'hinterher', 'müllabfuhr', 'schlüssel', 'außen', 'nummer', 'bett', 'kommentare']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const K = [L[1], L[2], L[3], L[4], L[5], L[6]], TWIST = L[7], STECK = w(7, 3), FRAGE = L[8], TOT = TIM.total;
const SCH = w(1, 3), GRAD = w(2, 6), FILMT = w(3, 3), MIO = w(3, 4), KARTE = w(4, 3), KAUF = w(4, 8), N41 = w(4, 10), TAUBE = w(5, 2), RENN = w(5, 6), MUELL = w(6, 4);
const GROUND = 1085;

// ---------------- WORLD A: house front (x 0..720) ----------------
function worldA(t, o = {}) {
  let s = `<rect x="-600" y="-1400" width="1920" height="3000" fill="url(#skyW)"/>`;
  s += `<rect x="-20" y="-900" width="760" height="1990" fill="url(#brick)" stroke="${OL}" stroke-width="8"/>`;
  // upper windows
  for (const [x, y] of [[40, -700], [40, -320], [250, -700]]) s += `<rect x="${x}" y="${y}" width="150" height="190" rx="8" fill="#5a86b8" stroke="${OL}" stroke-width="7"/><path d="M${x + 75} ${y}V${y + 190}M${x} ${y + 95}H${x + 150}" stroke="${OL}" stroke-width="6"/>`;
  // balcony
  s += `<rect x="430" y="-330" width="300" height="250" fill="#5a86b8" stroke="${OL}" stroke-width="7"/>`;
  s += o.neighbor || '';
  s += `<rect x="410" y="-90" width="330" height="26" rx="6" fill="#cfcfcf" stroke="${OL}" stroke-width="7"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${425 + i * 36}" y="-230" width="10" height="140" fill="#555" stroke="${OL}" stroke-width="3"/>`;
  s += `<rect x="410" y="-240" width="330" height="18" rx="6" fill="#777" stroke="${OL}" stroke-width="6"/>`;
  // ground-floor window + thermometer
  s += `<rect x="40" y="420" width="150" height="190" rx="8" fill="#5a86b8" stroke="${OL}" stroke-width="7"/><path d="M115 420V610M40 515H190" stroke="${OL}" stroke-width="6"/><path d="M60 440l40 0-60 60z" fill="#8fb3dc"/><rect x="30" y="605" width="170" height="20" rx="6" fill="#fff" stroke="${OL}" stroke-width="7"/>`;
  s += `<rect x="565" y="430" width="70" height="200" rx="35" fill="#fff" stroke="${OL}" stroke-width="7"/><rect x="590" y="470" width="20" height="120" rx="10" fill="#cfe3ff" stroke="${OL}" stroke-width="5"/><circle cx="600" cy="600" r="24" fill="#2f6fd0" stroke="${OL}" stroke-width="6"/><rect x="590" y="560" width="20" height="40" fill="#2f6fd0"/><text x="600" y="462" text-anchor="middle" font-family="IN" font-weight="900" font-size="24" fill="#2f6fd0">−7°</text>`;
  // door frame + door (open or closed) + key OUTSIDE
  s += `<rect x="230" y="330" width="300" height="760" fill="#8a8a8a" stroke="${OL}" stroke-width="8"/>`;
  if (o.open) s += `<rect x="255" y="355" width="250" height="735" fill="#3a2a22" stroke="${OL}" stroke-width="7"/><path d="M255 355 L180 330 L180 1110 L255 1090Z" fill="#a0522d" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`;
  else s += `<rect x="255" y="355" width="250" height="735" rx="10" fill="#a0522d" stroke="${OL}" stroke-width="8"/><rect x="295" y="400" width="170" height="210" rx="12" fill="#9fd0ee" stroke="${OL}" stroke-width="7"/><path d="M315 420l50 0-70 70z" fill="#d6efff"/><rect x="285" y="660" width="190" height="150" rx="8" fill="#8f4424" stroke="${OL}" stroke-width="5"/><rect x="285" y="850" width="190" height="150" rx="8" fill="#8f4424" stroke="${OL}" stroke-width="5"/>
    <circle cx="470" cy="760" r="14" fill="#e3b730" stroke="${OL}" stroke-width="6"/><rect x="466" y="756" width="40" height="8" rx="3" fill="#ffd84a" stroke="${OL}" stroke-width="4"/><circle cx="518" cy="760" r="16" fill="#ffd84a" stroke="${OL}" stroke-width="5"/><circle cx="518" cy="760" r="6" fill="#a0522d" stroke="${OL}" stroke-width="3"/><rect x="510" y="778" width="16" height="22" rx="3" fill="#e3262f" stroke="${OL}" stroke-width="4"/>`;
  s += `<rect x="345" y="300" width="70" height="50" rx="8" fill="#1d3f8f" stroke="${OL}" stroke-width="5"/><text x="380" y="338" text-anchor="middle" font-family="IN" font-weight="900" font-size="34" fill="#fff">7</text>`;
  s += `<path d="M-600 1060 Q120 1030 260 1055 T520 1048 T1320 1060 V1700 H-600Z" fill="#f4f8fd" stroke="${OL}" stroke-width="8"/>`;
  s += `<rect x="250" y="1062" width="260" height="40" rx="8" fill="#c08a3e" stroke="${OL}" stroke-width="6"/><text x="380" y="1090" text-anchor="middle" font-family="IN" font-weight="900" font-size="22" fill="#5a3a12">WILLKOMMEN</text>`;
  return s;
}
// ---------------- WORLD B: street (x 1800..4400) ----------------
function worldB(t) {
  let s = `<rect x="1400" y="-400" width="3400" height="2400" fill="url(#skyW)"/>`;
  const cols = ['#e8b4a0', '#b8d4a8', '#f2d9b3', '#a8c0dc', '#e6c87a', '#d8a8c8'];
  for (let i = 0; i < 9; i++) { const x = 1500 + i * 340, hgt = 520 + rnd(i) * 260; s += `<rect x="${x}" y="${GROUND - hgt}" width="320" height="${hgt}" fill="${cols[i % 6]}" stroke="${OL}" stroke-width="7"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) s += `<rect x="${x + 50 + c * 140}" y="${GROUND - hgt + 60 + r * 150}" width="80" height="100" rx="6" fill="#5a86b8" stroke="${OL}" stroke-width="5"/>`; }
  s += `<rect x="2700" y="${GROUND - 420}" width="320" height="70" rx="8" fill="#8a3a1c" stroke="${OL}" stroke-width="6"/><text x="2860" y="${GROUND - 372}" text-anchor="middle" font-family="AB" font-size="40" fill="#ffe9b0">BÄCKEREI</text>`;
  s += `<rect x="1400" y="${GROUND}" width="3400" height="60" fill="#dfe6ee" stroke="${OL}" stroke-width="7"/><rect x="1400" y="${GROUND + 60}" width="3400" height="700" fill="#5d6068" stroke="${OL}" stroke-width="7"/>`;
  for (let x = 1450; x < 4800; x += 260) s += `<rect x="${x}" y="${GROUND + 200}" width="130" height="16" rx="6" fill="#f2f2f2"/>`;
  return s;
}
// ---------------- WORLD C: bakery (x -3000..-2280) ----------------
const BX = -3000;
function worldC(t, o = {}) {
  let s = `<rect x="${BX - 400}" y="-200" width="1600" height="2000" fill="url(#tiles)"/>`;
  for (let r = 0; r < 3; r++) { s += `<rect x="${BX + 40}" y="${330 + r * 150}" width="640" height="22" rx="6" fill="#8a5a32" stroke="${OL}" stroke-width="6"/>`; for (let i = 0; i < 10; i++) s += roll(BX + 80 + i * 62, 310 + r * 150, 0.9, (i * 37) % 30 - 15); }
  s += o.baker || '';
  s += `<rect x="${BX - 100}" y="820" width="920" height="400" fill="#a0683a" stroke="${OL}" stroke-width="8"/><rect x="${BX - 110}" y="800" width="940" height="40" rx="8" fill="#7a4a26" stroke="${OL}" stroke-width="8"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${BX - 60 + i * 150}" y="870" width="110" height="300" rx="10" fill="#8f5a30" stroke="${OL}" stroke-width="5"/>`;
  s += o.pile || '';
  s += g(`translate(${BX + 600} 700) rotate(-6)`, `<rect x="-110" y="-80" width="220" height="150" rx="12" fill="#fff" stroke="#e3262f" stroke-width="10"/><text x="0" y="-18" text-anchor="middle" font-family="IN" font-weight="900" font-size="38" fill="#111">💳 KARTE</text><text x="0" y="42" text-anchor="middle" font-family="AB" font-size="52" fill="#e3262f">AB 10 €</text>`);
  s += `<rect x="${BX + 470}" y="760" width="70" height="44" rx="8" fill="#333" stroke="${OL}" stroke-width="6"/>`;
  return s;
}

// ---------------- characters ----------------
const DU = { skin: '#f2c49b', top: '#ffffff', topStyle: 'tank', hairStyle: 'messy', shoes: '#2f6fd0' };
const NB = { skin: '#eab995', top: '#7a3a5a', topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#333', hairStyle: 'bald', hair: '#888', glasses: true, shoes: '#3a2a1e' };
const BAKER = { skin: '#f0b892', top: '#ffffff', topStyle: 'chef', sleeve: true, bottom: 'pants', pants: '#ddd', belly: 0.8, hairStyle: 'bald', hair: '#3a2a1c', stache: '#3a2a1c', hat: 'chef', shoes: '#333' };
const phone = `<g transform="rotate(-10)"><rect x="-26" y="-70" width="52" height="92" rx="10" fill="#222" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="-40" r="9" fill="#e3262f"/></g>`;
const duTruck = (t) => chr(2935, 930, 0.55, { ...DU, skin: '#bcd7f0', walk: t * 14, tilt: 90, armL: [175, 0], armR: [175, 0] });
function truckScene(t) { // the flash-forward / last shot (loop)
  let s = worldB(t);
  for (let i = 0; i < 14; i++) s += roll(2700 + rnd(i) * 700, GROUND + 30 + rnd(i + 3) * 120, 1.0, rnd(i + 1) * 90);
  s += duTruck(t) + truck(3600, 1175, 0.9, 0);
  s += pigeon(2990, 845, 0.75, t, { flap: 0.2 + 0.2 * Math.sin(t * 3) });
  return s;
}

// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 22;
  if (t < K[0]) {
    if (t < 1.7) { s = truckScene(t); camKeys(t, [[0, 3010, 860, 1.25], [1.7, 3010, 870, 1.15]]); }
    else { s = worldA(t, { open: true }) + chr(380, GROUND + 15, 0.62, { ...DU, eyes: 'happy', mouth: 'grin', armR: [150, 20 + Math.sin(t * 10) * 25], armL: [15, 10] }) + snowflakes(t, -200, -200, 1100, 1400, 20);
      camKeys(t, [[1.7, 380, 740, 0.95], [K[0], 380, 720, 1.05]]); }
  } else if (t < K[1]) { // 1: door slams, key "inside"
    const slam = t > K[0] + 0.3;
    s = worldA(t, { open: !slam });
    const pat = Math.sin(t * 14) * 15;
    s += chr(380, GROUND + 15, 0.62, { ...DU, eyes: slam ? 'wide' : 'happy', mouth: slam ? 'o' : 'grin', armL: slam ? [25 + pat, 40] : [15, 10], armR: slam ? [25 - pat, 40] : [150, 20], look: [0, 0] });
    if (slam && t < K[0] + 1.0) s += burst(260, 560, 120) + `<text x="260" y="580" text-anchor="middle" font-family="AB" font-size="64" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">BAM!</text>`;
    if (t > SCH - 0.3) s += cloud(560, 330, 0.9, `<text x="0" y="22" text-anchor="middle" font-size="70">🔑❓</text>`);
    if (slam) sh = K[0] + 0.3;
    camKeys(t, [[K[0], 380, 720, 1.05], [K[1], 390, 650, 1.25]]);
  } else if (t < K[2]) { // 2: underwear, -7 °C
    const k = clamp((t - K[1]) / 4.5);
    s = worldA(t, {}) + chr(380, GROUND + 15, 0.62, { ...DU, skin: lc('#f2c49b', '#bcd7f0', k), eyes: 'wide', mouth: 'teeth', shiver: t, armsFront: true, armL: [62, 150], armR: [62, 150], icicle: k, frost: k, nose: '#ff8a8a', blush: k > 0.3 ? '#7fa7e8' : null });
    s += snowflakes(t, -200, -200, 1100, 1400, 34);
    const cyc = (t - K[1]) % 1.4; if (cyc < 0.9) s += cloud(520, 610 - cyc * 40, 0.5 + cyc * 0.4);
    if (t < GRAD - 0.2) camKeys(t, [[K[1], 380, 720, 1.0], [GRAD - 0.2, 380, 700, 1.1]]); else camKeys(t, [[GRAD - 0.2, 380, 640, 1.55], [K[2], 380, 640, 1.75]]);
  } else if (t < K[3]) { // 3: neighbour films
    const nb = chr(585, -80, 0.42, { ...NB, eyes: 'normal', look: [-0.6, 0.8], mouth: 'smirk', armR: [100, 70], propR: phone, armL: [20, 10] });
    s = worldA(t, { neighbor: nb });
    s += chr(380, GROUND + 15, 0.62, { ...DU, skin: '#bcd7f0', eyes: 'wide', look: [0.6, -1], mouth: 'frown', shiver: t, armsFront: true, armL: [62, 150], armR: [62, 150], icicle: 1, frost: 1, nose: '#ff8a8a', blush: '#ff6b7a' });
    s += snowflakes(t, -200, -600, 1100, 1800, 34);
    if (t < MIO - 0.1) camKeys(t, [[K[2], 470, 200, 0.75], [FILMT, 560, -230, 1.5], [MIO - 0.1, 570, -240, 1.6]]);
    else camKeys(t, [[MIO - 0.1, 400, 600, 1.2], [K[3], 400, 600, 1.3]]);
  } else if (t < K[4]) { // 4: bakery
    const kp = clamp((t - KAUF) / 1.2); let pile = '';
    for (let i = 0; i < Math.round(41 * kp); i++) { const row = Math.floor(i / 9), col = i % 9; pile += roll(BX + 40 + col * 50 + row * 22, 790 - row * 30, 1.1, (i * 53) % 40 - 20); }
    const baker = chr(BX + 330, 1085, 0.5, { ...BAKER, eyes: t > KAUF ? 'happy' : 'normal', mouth: 'grin', armL: t > KAUF ? [150, 30] : [20, 10], armR: t > KAUF ? [150, 30] : [100, 60] });
    s = worldC(t, { baker, pile });
    s += chr(BX + 110, 1290, 0.62, { ...DU, skin: '#d6e2f2', eyes: t > KAUF ? 'wide' : t > KARTE ? 'angry' : 'normal', mouth: t > KAUF ? 'o' : t > KARTE ? 'frown' : 'smile', look: [0.8, -0.3], armsFront: true, armL: [62, 150], armR: [62, 150] });
    if (t < KARTE) camKeys(t, [[K[3], BX + 360, 760, 0.95], [KARTE, BX + 360, 760, 1.0]]);
    else if (t < KAUF) camKeys(t, [[KARTE, BX + 600, 700, 2.0], [KAUF, BX + 600, 700, 2.2]]);
    else camKeys(t, [[KAUF, BX + 260, 760, 1.05], [K[4], BX + 260, 740, 1.15]]);
  } else if (t < K[5]) { // 5: the pigeon
    s = worldB(t);
    const grab = TAUBE + 0.2, kr = clamp((t - RENN + 0.1) / 2.6);
    let dx = 2100 + clamp((t - K[4]) / 2.0) * 120 + kr * 700;
    const running = t > RENN - 0.1;
    const carry = t < grab;
    s += chr(dx, GROUND + 20, 0.5, { ...DU, skin: '#d6e2f2', walk: running ? t * 18 : t * 8, tilt: running ? 10 : 0, eyes: carry ? 'normal' : 'angry', mouth: carry ? 'smile' : 'scream', armR: carry ? [40, 70] : [160, 10], armL: carry ? [20, 10] : [160, 10], propR: carry ? bag41(0, 40, 0.8) : '' });
    // pigeon path: dives in, grabs, flies off
    let px, py; if (t < grab) { const k = clamp((t - K[4]) / (grab - K[4])); px = lerp(1700, dx + 40, k); py = lerp(-50, GROUND - 330, ease(k)); }
    else { const k = clamp((t - grab) / 4.5); px = dx + 40 + k * 900 + (t - grab) * 60; py = GROUND - 330 - Math.sin(k * Math.PI) * 120 - k * 200; }
    s += (carry ? '' : bag41(px + 10, py + 120, 0.8, Math.sin(t * 8) * 10)) + pigeon(px, py, 0.9, t, { angry: true });
    if (running) s += motionLines(dx - 120, GROUND - 280, 90, 4, -1);
    const cx = carry ? (dx + px) / 2 : (dx + px) / 2;
    cam(cx, GROUND - 330, 0.85);
  } else if (t < TWIST) { // 6: into the garbage truck
    s = worldB(t);
    const kt = clamp((t - K[5]) / 1.2), jump = clamp((t - MUELL + 0.15) / 0.5);
    const tx = lerp(4400, 3600, ease(kt));
    if (jump <= 0) { const dx = 2350 + (t - K[5]) * 260; s += chr(dx, GROUND + 20, 0.5, { ...DU, skin: '#d6e2f2', walk: t * 18, tilt: 10, eyes: 'angry', mouth: 'scream', armL: [160, 10], armR: [160, 10] }) + motionLines(dx - 120, GROUND - 280, 90, 4, -1); s += truck(tx, 1175, 0.9, t); }
    else if (jump < 1) { const x = lerp(2350 + (MUELL - 0.15 - K[5]) * 260, 2935, jump), y = lerp(GROUND + 20, 930, jump) - Math.sin(jump * Math.PI) * 260;
      s += chr(x, y, lerp(0.5, 0.55, jump), { ...DU, skin: '#d6e2f2', tilt: lerp(10, 90, jump), eyes: 'wide', mouth: 'scream', armL: [170, 0], armR: [170, 0] }) + truck(3600, 1175, 0.9, 0); }
    else { s += truckScene(t); const k = t - MUELL - 0.35; for (let i = 0; i < 16; i++) s += roll(3060 + (rnd(i) - 0.5) * k * 900, 880 - k * 700 * rnd(i + 2) + 1400 * k * k, 1.0, k * 400 * (rnd(i) - 0.5));
      if (k < 0.8) s += burst(3060, 840, 170 * eob(k / 0.3), '#ffd21a', 14) + `<text x="3060" y="865" text-anchor="middle" font-family="AB" font-size="74" fill="#e3262f" stroke="${OL}" stroke-width="6" paint-order="stroke" opacity="${clamp(k / 0.1)}">RUMS!</text>`; }
    if (t > MUELL + 0.35) sh = MUELL + 0.35;
    camKeys(t, [[K[5], 2900, 830, 0.8], [MUELL, 2950, 850, 0.85], [TWIST, 3000, 860, 1.0]]);
  } else if (t < FRAGE) { // TWIST: key was outside the whole time
    s = worldA(t, {});
    if (t > STECK) { const p = 1 + 0.12 * Math.sin(t * 9); s += `<circle cx="512" cy="768" r="${46 * p}" fill="none" stroke="#e3262f" stroke-width="9"/>`; }
    camKeys(t, [[TWIST, 380, 700, 1.0], [STECK - 0.1, 500, 765, 3.6], [FRAGE, 505, 768, 4.2]]);
    if (t > STECK) sh = STECK, shA = 6;
  } else { s = truckScene(t); camKeys(t, [[FRAGE, 3010, 870, 1.15], [TOT, 3010, 860, 1.25]]); }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}

// ================= OVERLAY =================
const TITLES = ['🔑 TÜR ZU', '🥶 UNTERHOSE · −7 °C', '📱 NACHBAR FILMT', '🥖 KARTE AB 10 €', '🐦 TAUBE KLAUT ALLES', '🗑️ MÜLLABFUHR'];
function ov(t) {
  const o = makeOverlay();
  let n = 0; K.forEach((k, i) => { if (t >= k && t < FRAGE) n = i + 1; }); if (t >= FRAGE) n = 6;
  const cells = [0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const at = n ? K[n - 1] : 0, kk = n ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>KATASTROPHE</span><div class="cells">${cells}</div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>KATASTROPHE</small>${n}/6</div>`);
  if (t < 1.7) o.h.push(`<div class="ffw">🔜 6 MINUTEN SPÄTER</div>`);
  if (t >= 1.7 && t < 2.5) o.h.push(`<div class="rew" style="opacity:${1 - (t - 1.7) / 0.8 * 0.6}">⏪ 6 MINUTEN VORHER</div>`);
  for (let i = 0; i < 6; i++) { const a = K[i], b = i < 5 ? K[i + 1] : TWIST; if (t >= a && t < b) o.h.push(`<div class="kat" style="transform:translateX(-50%) rotate(-2deg) scale(${eob((t - a) / 0.3)})"><b>#${i + 1}</b>${TITLES[i]}</div>`); }
  if (t >= MIO && t < K[3]) { const v = Math.round(2300000 * ease((t - MIO) / 1.2)); o.h.push(`<div class="views">▶ ${v.toLocaleString('de-DE')} Aufrufe<br><small>❤ ${Math.round(v / 9).toLocaleString('de-DE')} · 💬 „bro 💀😂“</small></div>`); }
  if (t >= N41 && t < K[4]) o.h.push(`<div class="calc" style="transform:scale(${eob((t - N41) / 0.3)})">41 × 0,25 € = <b>10,25 €</b> ✅</div>`);
  if (t >= TAUBE + 0.4 && t < K[5]) { const left = Math.max(0, 41 - Math.round(41 * clamp((t - TAUBE - 0.4) / 0.6))); o.chip(t, TAUBE + 0.4, K[5], 'DEINE BRÖTCHEN', `🥖 ${left}/41`, { cls: 'red', top: 430, left: 40 }); }
  o.stamp(t, STECK, FRAGE, 'DIE GANZE ZEIT.', { left: 60, top: 860, size: 56 });
  if (t >= FRAGE + 0.2) { const k = eob((t - FRAGE - 0.2) / 0.35);
    o.h.push(`<div class="nums" style="transform:translateX(-50%) scale(${k})">${[1, 2, 3, 4, 5, 6].map(i => `<span>${i}</span>`).join('')}</div>`);
    o.h.push(`<div class="pillx" style="top:520px;transform:scale(${k})">Ab welcher Nummer wärst DU wieder ins Bett? 👇</div>`); }
  finishOverlay(t, o, [1.7, K[0], K[1], GRAD - 0.2, K[2], MIO - 0.1, K[3], KARTE, KAUF, K[4], K[5], TWIST, FRAGE], [K[0] + 0.3, MUELL + 0.35, STECK]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
