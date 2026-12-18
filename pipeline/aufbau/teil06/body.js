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
