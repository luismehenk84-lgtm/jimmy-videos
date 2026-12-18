// ================= FRAME =================
const CLIP = inner => `<defs><clipPath id="pc5"><rect x="36" y="336" width="648" height="728"/></clipPath></defs><g clip-path="url(#pc5)">${inner}</g>`;
const GROUND = `<rect x="36" y="1010" width="648" height="60" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t);
  if (t < BOHR) { // 17: tighten all screws
    const spin = t > FEST ? (t - FEST) * 2200 : t * 300, vib = Math.sin(t * 70) * (t > FEST ? 9 : 4);
    let inner = SPACE + stars(t, 3) + sqEarth(360, 1250, 1.2, 0);
    inner += g(`translate(${300 + vib} 1030)`, wardrobe(0, 0, 420));
    for (let i = 0; i < 4; i++) inner += screw(200 + (i % 2) * 200, 700 + Math.floor(i / 2) * 200, 1.4, spin + i * 40);
    inner += man(570, 1030, 0.55, { armL: [120, 20], armR: [100, 30], beard: bd, sweat: t > FEST ? 3 : 1, sym: '!', propR: g(`rotate(${Math.sin(t * 20) * 40})`, allen(0, 0, 0.35)) });
    if (t > FEST) inner += motionLines(140, 700, 120, 4, -1) + motionLines(470, 700, 120, 4, 1);
    if (t < 0.5) { sh = 0; shA = 30; inner += burst(300, 800, 120 + t * 700, '#ffd21a', 16); }
    if (t > FEST && t < FEST + 0.4) { sh = FEST; shA = 22; }
    s = page('17', t, CLIP(inner)); cam(360, 720, 1.02 + t * 0.005);
  } else if (t < S18) { // the wardrobe drills through the earth to Australia
    const p = ease(clamp((t - BOHRT + 0.2) / (AUS - BOHRT + 0.2))), out = t > AUS;
    let inner = SPACE + stars(t, 5) + sqEarth(360, 720, 1.05, 0);
    // tunnel
    inner += `<rect x="330" y="${480}" width="60" height="${p * 480}" fill="#5a3a1a" stroke="${INK}" stroke-width="4"/>`;
    const wy = lerp(470, 1010, p) + (out ? 30 * eob((t - AUS) / 0.4) : 0);
    inner += g(`translate(${360 + Math.sin(t * 60) * 5} ${wy}) rotate(${(t - BOHR) * 1500})`, wardrobe(0, 30, 90));
    inner += dirt(t, 360, wy - 20, 10);
    inner += man(200, 490, 0.35, { armL: [170, 10], armR: [170, 10], beard: bd, sym: '!!' });
    if (out) { const k = eob((t - AUS) / 0.4); inner += g(`translate(360 950) rotate(180) scale(${k})`, kangaroo(-170, 0, 0.55, t) + sign(160, 0, 0.7, 'AUSTRALIEN')); if (t < AUS + 0.3) inner += burst(360, 960, 60 + (t - AUS) * 300, '#ffd21a', 14); }
    if (t - BOHR < 0.4) { sh = BOHR; shA = 26; }
    if (t > BOHRT && t < AUS) { sh = BOHRT; shA = 8; }
    if (out && t < AUS + 0.45) { sh = AUS; shA = 28; }
    s = page('', t, CLIP(inner)); cam(360, lerp(640, 760, p), 1.0 + p * 0.06);
  } else if (t < INBA) { // 18: take the allen key
    const k = eob((t - INB + 0.1) / 0.35);
    let inner = SPACE + stars(t, 6) + GROUND + wardrobe(130, 1010, 120);
    inner += man(520, 1010, 0.6, { armL: [20, 10], armR: [150, 60], beard: bd, sym: t > INB ? '?' : '' });
    inner += g(`translate(330 ${880}) rotate(${-20 + Math.sin(t * 3) * 6})`, allen(0, 0, 0.6 + 0.9 * clamp(k)));
    if (t > INB && t < INB + 0.4) { sh = INB; shA = 16; inner += burst(330, 760, 80 + (t - INB) * 500, '#ffd21a', 12); }
    s = page('18', t, CLIP(inner)); cam(360, 760, 1.0 + (t - S18) * 0.01);
  } else if (t < S19) { // the key has its own manual: 800 steps, tower of booklets
    const k = t - INBA, nb = t > A800 ? Math.min(14, Math.floor((t - A800) * 12) + 1) : 0;
    let inner = SPACE + stars(t, 7) + GROUND;
    inner += g(`translate(140 980) rotate(-20)`, allen(0, 0, 0.8));
    inner += booklet(360, 760 - eob(k / 0.4) * 60, 1.3 * eob(k / 0.4), Math.sin(t * 2) * 4, 'INBUS-ANLEITUNG');
    for (let i = 0; i < nb; i++) inner += booklet(560 + (rnd(i) - 0.5) * 20, 990 - i * 50, 0.42, 90 + (rnd(i * 3) - 0.5) * 10, '');
    inner += man(220, 1010, 0.45, { armL: [150, 40], armR: [140, 30], beard: Math.min(2.4, bd + clamp((t - A800) / 2) * 1.2), sym: t > A800 ? '!!' : '…' });
    if (k < 0.35) { sh = INBA; shA = 14; }
    if (t > A800 && t < A800 + 0.45) { sh = A800; shA = 24; inner += burst(360, 720, 100 + (t - A800) * 600, '#ffd21a', 16); }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.0 + k * 0.012);
  } else if (t < MOND) { // 19: search for screw F (it's on his back) - telescope to the moon
    const k = t - S19;
    let inner = SPACE + stars(t, 8) + GROUND + moon(540, 520, 90, t) + bigScrew(470, 490, 0.5, 200, 'F');
    inner += man(300, 1010, 0.7, { armL: [20, 10], armR: [120, 40], beard: bd, propR: magnifier(0, 0, 0.8, 180), headTilt: Math.sin(t * 3) * 10, sym: t > SF ? '?' : '' });
    inner += g(`translate(500 1000) rotate(-40)`, `<rect x="-20" y="-160" width="40" height="170" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-30" y="-180" width="60" height="30" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>`);
    if (t > SF && t < SF + 0.4) { sh = SF; shA = 14; }
    s = page('19', t, CLIP(inner)); const z = ease(clamp((t - SF) / 0.8)); cam(lerp(360, 520, z), lerp(760, 560, z), lerp(1.0, 1.5, z));
  } else if (t < END) { // Jürgen pulls screw out of the moon, moon deflates and flies away
    const k = t - MOND, pulled = t > RAUS, fl = clamp((t - FLIEGT + 0.3) / 1.4);
    const jx = lerp(-80, 470, ease(clamp((t - JUR + 0.3) / 0.9))), jy = lerp(1000, 800, ease(clamp((t - JUR + 0.3) / 0.9)));
    let inner = SPACE + stars(t, 9);
    const mx = 360 + (pulled ? Math.sin(t * 9) * 140 * clamp((t - RAUS) * 2) : 0) + fl * 180, my = 560 + (pulled ? Math.cos(t * 13) * 90 * clamp((t - RAUS) * 2) : 0) - fl * 260;
    const mr = 150 * (1 - 0.6 * clamp((t - RAUS) / 2.4));
    inner += moon(mx, my, mr, t, { rot: pulled ? (t - RAUS) * 700 : 0, squish: pulled ? Math.sin(t * 30) * 0.3 : 0 });
    if (pulled) { inner += `<text x="${mx - 120}" y="${my + mr + 70}" font-family="AB" font-size="46" fill="#fff" stroke="${INK}" stroke-width="2" transform="rotate(-10 ${mx} ${my})">PFFFFFF</text>`; for (let i = 0; i < 5; i++) { const ph = (t * 3 + i / 5) % 1; inner += `<circle cx="${mx - (ph * 160)}" cy="${my + mr * 0.7 + ph * 120}" r="${18 * (1 - ph) + 4}" fill="#fff" opacity="${1 - ph}"/>`; } }
    else inner += bigScrew(360 - 60, 560 - 20, 0.8, 200, 'F');
    // Jürgen on the flying kommode + nightstand
    if (t > JUR - 0.3) inner += g(`translate(${jx} ${jy}) rotate(${Math.sin(t * 5) * 6})`, kommode(0, 0, 0.8, t) + man(0, -116, 0.45, { jurgen: true, screw: false, armL: [150, 30], armR: [170, 10], propR: pulled ? bigScrew(0, 0, 0.5, -90, 'F') : '' }) + flame(-60, 6, 0.5, t) + flame(60, 6, 0.5, t)) + nightstand(jx - 160, jy + 40, 0.6, t);
    if (k < 0.4) { sh = MOND; shA = 18; inner += burst(360, 560, 100 + k * 500, '#ffd21a', 14); }
    if (pulled && t < RAUS + 0.45) { sh = RAUS; shA = 28; inner += burst(330, 560, 100 + (t - RAUS) * 600, '#fff', 16); }
    if (t > FLIEGT && t < FLIEGT + 0.4) { sh = FLIEGT; shA = 20; }
    s = page('', t, CLIP(inner)); cam(360, 640, 1.0 + Math.sin(k * 2) * 0.03);
  } else { // it's screw G; Helmut with long beard
    const k = t - END, gp = eob(clamp((t - GG + 0.2) / 0.4));
    let inner = SPACE + stars(t, 10) + GROUND + moon(620, 410, 26, t, { rot: t * 400 });
    inner += kommode(560, 1010, 0.7, t) + man(560, 908, 0.4, { jurgen: true, screw: false, armL: [20, 10], armR: [100, 20] }) + nightstand(660, 1010, 0.5, t);
    inner += man(260, 1010, 0.6, { armL: [20, 10], armR: [20, 10], beard: Math.min(1.6, bd), sym: t > GG ? '😐' : '', tear: t > GG + 0.6 });
    inner += g(`translate(400 760) scale(${gp})`, bigScrew(0, 0, 1.4, -20, 'G'));
    if (t > GG + 0.3) inner += checkCircle(560, 680, false);
    if (t > GG && t < GG + 0.4) { sh = GG; shA = 16; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.006);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 17; ST.forEach((k, i) => { if (t >= k) n = 17 + i; });
  const at = ST[n - 17], kk = eob((t - at) / 0.3);
  const plan = t < A800 ? '66 MIO. J. + 43 J.' : '66 MIO. J. + 44 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < BOHR) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ NICHT ÜBERDREHEN ⚠️</div>`);
  if (t >= AUS && t < S18) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - AUS) / 0.3)})">🦘 Lieferadresse: Australien</div>`);
  if (t >= A800 && t < S19) o.h.push(`<div class="pillx" style="top:360px;background:#111">📘 Inbus-Schritt ${Math.min(800, Math.floor((t - A800) * 300) + 1)}/800</div>`);
  if (t >= SF && t < MOND) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - SF) / 0.3)})">🔭 Gesucht: Schraube F</div>`);
  if (t >= RAUS && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${eob((t - RAUS) / 0.3)})">🌙 Mond: abgemeldet</div>`);
  if (t >= GG) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: ❌ fehlt immer noch</div>`);
  if (t >= GG) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - GG) / 0.3)})">💬 Wo ist Schraube F wirklich? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 6 MORGEN</div>`);
  finishOverlay(t, o, [BOHR, S18, INBA, S19, MOND, END], [AUS, A800, RAUS]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
