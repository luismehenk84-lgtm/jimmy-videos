// ================= TEIL 14 =================
RED = new Set(['14', '44', 'innen.', 'innen', 'griff.', 'jürgen', 'schraube', 'f.', 'universum', 'raus.', 'kleiderschrank.', '45', 'planeten', 'pluto', 'draußen', '2006.', '46', 'kippsicherung', 'milchstraße.', 'kippt.', 'sterne', 'schneit.', '2954']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GRIFF = L[1], LAW = L[2], S45 = L[3], BUEG = L[4], S46 = L[5], KIPP = L[6], END = L[7];
const VON = w(0, 8), KEIN = w(1, 3), JUERG = w(1, 5), MIT = w(1, 7), FALLT = w(2, 2), WIE = w(2, 4), PLAN = w(4, 3), PLUTO = w(4, 5), SEIT = w(4, 9), BOHRT = w(6, 1), KIPPT = w(6, 6), ALLE = w(6, 7), SCHNEIT = w(6, 11), ZAHL = w(7, 1), MORGEN = w(7, 4);
const OPEN = MIT + 0.55; // doors burst
const ST = [0, S45, S46];
// ---------- new props ----------
function pluto(x, y, s, t) { return g(`translate(${x} ${y}) scale(${s})`, `<circle r="34" fill="#b9b2a6" stroke="${INK}" stroke-width="6"/><circle cx="-10" cy="-8" r="7" fill="#9a9184"/><circle cx="12" cy="10" r="5" fill="#9a9184"/><path d="M-8 8 h16" stroke="${INK}" stroke-width="4"/>`); }
function hanger(x, y, s, inner, sw = 0) { return g(`translate(${x} ${y}) rotate(${sw} 0 -60) scale(${s})`, `<path d="M0 -60 q0 -18 12 -18 q12 0 10 14" fill="none" stroke="${INK}" stroke-width="5"/><path d="M0 -60 L-60 -20 H60Z" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + g('translate(0 30)', inner)); }
function drill(on, t) { const v = on ? Math.sin(t * 90) * 3 : 0; return g(`translate(${v} 0)`, `<rect x="-20" y="-6" width="34" height="56" rx="8" fill="#e3262f" stroke="${INK}" stroke-width="5"/><rect x="-26" y="-40" width="96" height="40" rx="10" fill="#e3262f" stroke="${INK}" stroke-width="5"/><rect x="70" y="-28" width="16" height="16" fill="#9aa1ad" stroke="${INK}" stroke-width="4"/><path d="M86 -20 h46" stroke="#9aa1ad" stroke-width="7"/><path d="M90 -26 l8 12 l8 -12 l8 12 l8 -12 l8 12" fill="none" stroke="${INK}" stroke-width="3"/>`); }
function bracket(x, y, s, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M0 0 V-90 H22 V-22 H90 V0Z" fill="#cfd3da" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="11" cy="-60" r="6" fill="${INK}"/><circle cx="60" cy="-11" r="6" fill="${INK}"/>`); }
function milky(t, tilt, n = 60, fall = 0) { // a band of stars across space; tilt in degrees, fall = time since stars drop
  let o = `<g transform="rotate(${tilt} 360 700)"><path d="M-100 640 Q360 560 820 640 L820 760 Q360 680 -100 760Z" fill="#3a3f8f" opacity=".7"/>`;
  for (let i = 0; i < n; i++) { const x = -60 + rnd(i * 5 + 2) * 840, y = 620 + rnd(i * 9 + 1) * 120 - (x - 360) * (x - 360) * -0.00012; const dy = fall > 0 ? fall * fall * (500 + rnd(i) * 600) * (rnd(i * 3) < 0.9 ? 1 : 0) : 0; o += star5(x, y + dy, 9 + rnd(i * 2) * 8, t * 60 + i * 20); }
  return o + `</g>`;
}
const star5 = (x, y, r, rot = 0) => { let d = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - 1.571, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="#ffe680" stroke="${INK}" stroke-width="2.5" transform="rotate(${rot} ${x} ${y})"/>`; };
function starSnow(t, k, n = 70) { let o = ''; for (let i = 0; i < n; i++) { const x = 40 + rnd(i * 7 + 3) * 640, sp = 120 + rnd(i * 3) * 160, y = 330 + ((rnd(i * 11) * 760 + t * sp) % 760); o += star5(x + Math.sin(t * 2 + i) * 14, y, 6 + rnd(i) * 7, t * 80 + i * 30); } return k < 1 ? `<g opacity="${k}">${o}</g>` : o; }
function avalanche(t, k) { // universe tumbling out of the wardrobe towards camera
  let o = ''; const items = [i => wPlanet(0, 0, 0.42, t, ['#ffd21a', '#ff4fd8', '#7dff8a'][i % 3]), i => moon(0, 0, 40, t), i => sqEarth(0, 0, 0.28), i => star5(0, 0, 34, i * 20), i => pluto(0, 0, 1, t), i => g('scale(.4)', bulb(0, 0, 1, t, 1))];
  for (let i = 0; i < 18; i++) { const d = clamp(k * 1.6 - rnd(i * 3) * 0.6), a = -2.6 + rnd(i * 7) * 2.0, v = 160 + rnd(i * 13) * 420; const px = 430 + Math.cos(a) * v * d - 60 * d, py = 760 + Math.sin(a) * v * d * 0.4 + d * d * 260 + (d >= 1 ? 0 : 0); o += g(`translate(${clamp(px, 70, 660)} ${Math.min(py, 990 - (i % 4) * 40)}) rotate(${d * (200 + i * 40)}) scale(${0.6 + d * 0.5})`, items[i % 6](i)); }
  return o;
}

function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < GRIFF) { // 44: locked wardrobe jumping, knocking from inside
    const hop = Math.abs(Math.sin(t * 11)) * 22, rot = Math.sin(t * 22) * 2.2;
    let inner = PAPERBG + FLOORG + `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f" opacity=".25"/>`;
    inner += g(`translate(0 ${-hop})`, uniWardrobe(430, 1010, 520, 0, t, { seams: true, rot }));
    inner += screw(200, 1000, 2.6, 20);
    inner += big(300, 640 + Math.sin(t * 9) * 10, 'KLOPF!', 62, '#e3262f') + big(560, 470, 'KLOPF!', 50, '#e3262f');
    if (t < 0.6) inner += burst(430, 700, 90 + t * 200, '#ffd21a', 10) + big(430, 720, 'RUMMS', 70, '#e3262f');
    if (t >= VON) inner += bubble(560, 700, 'Von innen?!', 230);
    sh = t < 1.2 ? 0.05 : t - 0.3; shA = t < 1.2 ? 30 : 9;
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03 + t * 0.006);
  } else if (t < OPEN) { // no handle inside -> Jürgen flies in on the chest of drawers, opens with screw F
    const k = t - GRIFF;
    let inner = PAPERBG + FLOORG + `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f" opacity=".25"/>`;
    const hop = t < JUERG ? Math.abs(Math.sin(t * 11)) * 14 : 0;
    inner += g(`translate(0 ${-hop})`, uniWardrobe(430, 1010, 520, 0, t, { seams: true }));
    if (t < JUERG) {
      inner += screw(200, 1000, 2.6, 20);
      if (t >= KEIN) { const p = eob((t - KEIN) / 0.3); inner += g(`translate(360 560) scale(${p})`, `<circle r="140" fill="#fff" stroke="${INK}" stroke-width="10"/><rect x="-60" y="-100" width="120" height="200" fill="#f6f0e0" stroke="${INK}" stroke-width="7"/><circle cx="30" cy="0" r="14" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="5 6"/><text x="0" y="-40" text-anchor="middle" font-family="AB" font-size="30" fill="${INK}">INNEN</text><path d="M-99 -99 L99 99" stroke="#e3262f" stroke-width="20" stroke-linecap="round"/>`) + big(360, 770, 'KEIN GRIFF', 56, '#e3262f'); }
    } else {
      const fly = ease((t - JUERG) / 0.6), jx = lerp(-150, 210, fly), jy = lerp(560, 1010, fly) - Math.sin(fly * 3.14) * 120;
      const picked = t >= MIT - 0.1, toLock = t >= MIT ? ease((t - MIT) / 0.4) : 0;
      if (!picked) inner += screw(200, 1000, 2.6, 20);
      inner += g(`translate(${jx} ${jy}) rotate(${(1 - fly) * -14})`, kommode(0, 0, 0.7, t) + man(0, -100, 0.62, { screw: false, jurgen: true, armL: [40, 20], armR: picked ? [lerp(60, 92, toLock), 0] : [150, 10], propR: picked ? g('rotate(-90) scale(1.5)', screw(0, 0, 1, 0)) : '' }));
      if (fly < 1) inner += `<path d="M${jx - 160} ${jy - 60} h-90 M${jx - 150} ${jy - 20} h-120" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
      if (t >= MIT + 0.35) inner += big(470, 600, '*KLICK*', 78, '#7dff8a');
      if (fly < 0.25) { sh = JUERG; shA = 8; } if (fly >= 1 && t < JUERG + 0.9) { sh = JUERG + 0.6; shA = 18; }
    }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03);
  } else if (t < S45) { // doors burst: the universe falls out like an overstuffed wardrobe
    const k = t - OPEN, op = ease(k / 0.25), av = clamp(k / 1.4);
    let inner = PAPERBG + FLOORG;
    inner += uniWardrobe(430, 1010, 520, op, t, {});
    inner += avalanche(t, av);
    inner += g(`translate(${lerp(430, 380, av)} ${lerp(760, 960, av)}) rotate(${av * 500})`, man(0, 0, 0.5, { screw: true, armL: [150, 20], armR: [150, -20], beard: BEARD, sym: '!!' }));
    inner += g(`translate(${lerp(210, 120, av)} 1010) rotate(${-av * 60})`, kommode(0, 0, 0.6, t) + man(0, -90, 0.55, { screw: false, jurgen: true, armL: [150, 10], armR: [150, 10] }));
    if (k < 0.9) inner += big(400, 520, 'RUMPEL!!', 96 + Math.sin(t * 30) * 6, '#ffd21a');
    if (t >= WIE) inner += big(360, 450, 'WIE IMMER.', 60, '#e3262f');
    sh = k < 1.0 ? OPEN : -99; shA = 44;
    s = page('', t, CLIP(inner)); cam(360, 760, 1.03 + av * 0.03);
  } else if (t < S46) { // 45: hang up the clothes -> planets on hangers, Pluto stays out
    const k = t - S45, land = eob(k / 0.3);
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#10143a"/>` + stars(t, 31);
    // big open wardrobe interior with rail
    inner += `<rect x="70" y="${lerp(200, 380, land)}" width="580" height="640" fill="#1a1f52" stroke="#fff" stroke-width="10"/><path d="M90 ${lerp(250, 450, land)} H630" stroke="#cfd3da" stroke-width="14" stroke-linecap="round"/>`;
    const cols = ['#ff8a1a', '#ffd21a', '#4aa3ff', '#e3262f', '#ff4fd8', '#7dff8a', '#9fd8ff', '#4a6bff'];
    const t0 = PLAN - 0.3, n = t < BUEG ? 0 : Math.min(8, Math.floor((t - t0) / 0.16) + 1);
    for (let i = 0; i < n; i++) { const x = 130 + i * 66, ti = t0 + i * 0.16, pp = eob((t - ti) / 0.25); const pl = i === 2 ? g('scale(.7)', sqEarth(0, 0, 0.22)) : i === 5 ? wPlanet(0, 0, 0.22, t, '#ffd21a') : `<circle r="${18 + (i % 3) * 7}" fill="${cols[i]}" stroke="${INK}" stroke-width="5"/>`; inner += hanger(x, 520 - (1 - pp) * 200, 0.9, pl, Math.sin(t * 3 + i) * 6); }
    if (t < BUEG) inner += big(360, 760, 'KLEIDUNG?', 64, '#ffd21a');
    // the fitter hanging them up
    inner += man(lerp(120, 560, clamp((t - BUEG) / 1.4)), 1010, 0.72, { screw: true, armL: [20, 10], armR: t >= BUEG ? [150, 20] : [20, 10], beard: BEARD, walk: t >= BUEG && t < PLUTO ? t * 14 : null, sym: t >= PLUTO ? '' : '' });
    if (t >= PLUTO) { // Pluto thrown out
      const p = clamp((t - PLUTO) / 0.7), px = lerp(600, 420, p), py = lerp(540, 960, p) - Math.sin(p * 3.14) * 260;
      inner += g(`translate(${px} ${py}) rotate(${p * 540})`, pluto(0, 0, 1.4, t));
      if (p >= 1) inner += `<rect x="300" y="900" width="0" height="0"/>`;
      inner += sign(460, 760, 0.9, 'NUR 8 PLÄTZE', -4);
      if (t >= SEIT) inner += big(420, 880, 'SEIT 2006', 58, '#e3262f');
      if (t < PLUTO + 0.4) { sh = PLUTO; shA = 16; }
    }
    if (k < 0.35) { sh = S45; shA = 22; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02 + k * 0.006);
  } else if (t < END) { // 46: anti-tip bracket drilled into the Milky Way -> tilts -> stars fall -> it snows
    const k = t - S46;
    let inner = SPACE;
    const tilt = t < KIPPT ? 0 : 38 * eob((t - KIPPT) / 0.5), fall = t >= ALLE ? t - ALLE : 0;
    if (t < SCHNEIT) {
      inner += stars(t, 9) + milky(t, tilt, 60, fall);
      const on = t >= BOHRT && t < KIPPT;
      inner += g(`translate(${300 + (on ? Math.sin(t * 80) * 3 : 0)} ${830 - (t >= KIPPT ? 0 : 0)}) rotate(${t >= KIPPT ? Math.sin(t * 6) * 15 : 0})`, man(0, 0, 0.6, { screw: true, armL: [80, 10], armR: [60, 0], propR: g('rotate(-30) scale(1.1)', drill(on, t)), beard: BEARD, sym: t >= KIPPT ? '!!' : '', sweat: t >= KIPPT ? 2 : 0 }));
      if (t < BOHRT) inner += bracket(lerp(500, 470, eob(k / 0.4)), lerp(400, 640, eob(k / 0.4)), 1.3, 0) + big(360, 470, 'KIPPSICHERUNG', 54, '#ffd21a');
      else inner += g(`rotate(${tilt} 360 700)`, bracket(470, 640, 1.3, 0));
      if (on) inner += big(470, 500, 'BRRRRR', 64 + Math.sin(t * 40) * 6, '#ffd21a');
      if (t >= KIPPT && t < ALLE + 0.3) inner += big(360, 1000, 'KIPP!', 80, '#e3262f');
      if (t >= ALLE) inner += big(360, 470, 'STERNE: 0', 60, '#e3262f');
      if (on) { sh = t - 0.2; shA = 6; } if (t >= KIPPT && t < KIPPT + 0.6) { sh = KIPPT; shA = 30; }
    } else { // star-snow over the wardrobe: white christmas
      const kk = clamp((t - SCHNEIT) / 0.5);
      inner = `<rect x="36" y="336" width="648" height="728" fill="#1b2350"/>` + `<rect x="36" y="990" width="648" height="80" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
      inner += uniWardrobe(470, 1000, 440, 0, t, {}) + `<path d="M${470 - 140} 552 q140 -40 280 0 v-14 h-280Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
      inner += tree(150, 1000, 1.2, 4) + star5(150, 690, 26, t * 40);
      inner += man(300, 1000, 0.7, { screw: true, armL: [150, 30], armR: [150, -30], beard: BEARD, sym: '' });
      inner += starSnow(t, kk);
      inner += big(360, 470, 'ES SCHNEIT', 66, '#fff');
      if (t < SCHNEIT + 0.4) { sh = SCHNEIT; shA = 14; }
    }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.03);
  } else { // end: white christmas, screw F on his back again
    const k = t - END, back = t >= ZAHL + 0.5;
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#1b2350"/><rect x="36" y="990" width="648" height="80" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
    inner += uniWardrobe(470, 1000, 440, 0, t, {}) + `<path d="M${470 - 140} 552 q140 -40 280 0 v-14 h-280Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    inner += tree(150, 1000, 1.2, 4) + star5(150, 690, 26, t * 40);
    inner += man(300, 1000, 0.7, { screw: true, armL: [20, 10], armR: [20, 10], beard: BEARD, sym: back ? '?' : '' });
    inner += g('translate(560 990)', pluto(0, -40, 1.1, t)) + sign(590, 880, 0.55, 'DRAUSSEN', 6);
    inner += starSnow(t, 1);
    if (back) { const p = 1 + Math.sin(t * 12) * 0.12; inner += `<circle cx="340" cy="888" r="${30 * p}" fill="none" stroke="#e3262f" stroke-width="7"/><path d="M420 760 L360 862 M360 862 l4 -30 M360 862 l28 -14" stroke="#e3262f" stroke-width="10" stroke-linecap="round" fill="none"/>` + big(470, 740, 'SCHRAUBE F!', 40, '#ffd21a'); }
    if (k < 0.4) { sh = END; shA = 12; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.04 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 44; ST.forEach((k, i) => { if (t >= k) n = 44 + i; });
  const at = ST[n - 44], kk = eob((t - at) / 0.3);
  const pill = (a, b, col, txt, top = 360) => { if (t >= a && t < b) o.h.push(`<div class="pillx" style="top:${top}px;background:${col};transform:scale(${eob((t - a) / 0.3)})">${txt}</div>`); };
  const bis = t < OPEN ? 'EINGESCHLOSSEN' : t < S46 ? 'AUSGEBROCHEN' : t < SCHNEIT ? 'GEKIPPT' : 'WEIHNACHTEN 🎄';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${bis}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  pill(0, GRIFF, '#e3262f', '🔒 Inhalt: 1 Universum + 1 Monteur');
  pill(JUERG, OPEN, '#1d3f8f', '🔑 Schlüssel: Schraube F');
  pill(WIE, S45, '#3fae4a', '✅ Universum: auf dem Boden');
  pill(PLAN, PLUTO, '#1d3f8f', '🪐 Bügel: 8 Stück');
  pill(PLUTO, S46, '#e3262f', '🚫 Pluto: kein Planet seit 2006');
  pill(BOHRT, KIPPT, '#1d3f8f', '🔩 Dübel: Milchstraße (ungeeignet)');
  pill(SCHNEIT, END, '#3fae4a', '❄️ Weiße Weihnachten: garantiert');
  pill(END, 1e9, '#e3262f', '💬 Wo darf Pluto wohnen? 👇');
  if (t >= MORGEN) o.h.push(`<div class="next" style="top:450px;transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 15 MORGEN</div>`);
  finishOverlay(t, o, [GRIFF, OPEN, S45, S46, SCHNEIT, END], [0.12, OPEN, PLUTO, KIPPT]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
