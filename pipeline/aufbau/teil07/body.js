// ================= TEIL 7 =================
RED = new Set(['7', '23', 'tür', '1347', 'ritter', 'f', '24', 'festziehen', 'urlaub', '25', 'teile', 'weihnachtsmann', 'paket', 'schrank', '2975']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, ZL = L[1], S24 = L[2], HELI = L[3], S25 = L[4], SAN = L[5], END = L[6];
const TUER = w(0, 7), HINTER = w(1, 0), JAHR = w(1, 4), RIT = w(1, 7), SF = w(1, 9), FEST = w(2, 3), DREHT = w(3, 2), FLIEGT = w(3, 6), URL = w(3, 9), ALLE = w(4, 3), DA = w(4, 5), WM = w(5, 1), PAK = w(5, 4), DARIN = w(5, 5), NOCHS = w(5, 7), ZAHL = w(6, 1), MORGEN = w(6, 4);
const ST = [0, S24, S25];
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

function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t + 3.3);
  if (t < ZL) { // 23: door crashes in at frame 1, gets hung, starts glowing
    const fall = clamp(t / 0.45), hung = ease(clamp((t - TUER + 0.9) / 0.8));
    let inner = SKY.replace('#bfe3ff', '#10143a') + stars(t, 21) + GROUND;
    inner += doorWardrobe(380, 1010, 520, 0, t);
    const dx = lerp(560, 523, hung), dy = lerp(-200 + fall * 1210, 750, hung);
    if (hung < 1) inner += g(`translate(${dx} ${Math.min(dy, 1000)}) rotate(${(1 - hung) * (t < 0.45 ? 30 : -8)})`, `<rect x="-71" y="-260" width="143" height="520" fill="#f0e2c2" stroke="${INK}" stroke-width="7" transform="scale(1 ${t < 0.45 ? 1 : 1})"/><circle cx="-50" cy="0" r="7" fill="${INK}"/>`);
    else inner = SKY.replace('#bfe3ff', '#10143a') + stars(t, 21) + GROUND + doorWardrobe(380, 1010, 520, 0, t);
    if (hung >= 1 && t > TUER) for (let i = 0; i < 3; i++) inner += `<path d="M380 750 L${520 + i * 40} ${560 + i * 120}" stroke="#ffd21a" stroke-width="${10 - i * 2}" opacity="${0.5 + 0.4 * Math.sin(t * 20 + i)}"/>`;
    inner += man(150, 1010, 0.5, { armL: [150, 30], armR: [160, 20], beard: bd, sym: t < 0.6 ? '!!' : (t > TUER ? '?' : ''), sweat: 1 });
    if (t < 0.6 && t > 0.35) { sh = 0.4; shA = 34; inner += burst(560, 1000, 60 + (t - 0.35) * 700, '#ffd21a', 16); }
    if (t < 0.35) { sh = 0; shA = 8; }
    if (t > TUER && t < TUER + 0.4) { sh = TUER; shA = 12; }
    s = page('23', t, CLIP(inner)); cam(360, 760, 1.02 + t * 0.006);
  } else if (t < S24) { // door opens: portal -> 1347, a knight has screw F
    const op = eob(clamp((t - HINTER) / 0.6)), med = t > JAHR, zin = ease(clamp((t - JAHR + 0.6) / 0.6));
    let inner;
    if (!med) {
      inner = SKY.replace('#bfe3ff', '#10143a') + stars(t, 22) + GROUND + doorWardrobe(380, 1010, 520, op, t);
      inner += man(150, 1010, 0.5, { armL: [40, 10], armR: [100, 20], beard: bd, sym: '!!', tilt: -6 });
      if (t < HINTER + 0.5) { sh = HINTER; shA = 16; }
      s = page('', t, CLIP(inner)); cam(lerp(360, 451, zin), lerp(760, 750, zin), lerp(1.0, 3.0, zin));
    } else {
      const kr = ease(clamp((t - RIT + 0.3) / 0.6)), up = eob(clamp((t - SF) / 0.5));
      inner = SKY + `<circle cx="590" cy="440" r="50" fill="#ffd21a" stroke="${INK}" stroke-width="6"/>` + castle(470, 1010, 0.9) + GRASS;
      inner += `<text x="70" y="420" font-family="AB" font-size="54" fill="${INK}">ANNO 1347</text>`;
      inner += wardrobe(210, 1010, 200) + plank(330, 990, 140, 20, 0, '') + booklet(110, 960, 0.5, -10, 'ANLEITVNG');
      inner += knight(lerp(420, 360, kr), 1010, 0.62, t, { armL: [30, 10], armR: t > SF ? [170, 0] : [100, 40], propR: t > SF ? g(`rotate(-90) scale(${0.9 + up * 0.6})`, bigScrew(0, 0, 1, 0, 'F', '#ffe680')) : sword, sym: t > SF ? '' : '' });
      if (t > SF) inner += burst(lerp(420, 360, kr) + 20, 1010 - 0.62 * 400 - 60, 40 + Math.sin(t * 20) * 6 + up * 60, 'rgba(255,210,26,.55)', 14).replace('stroke-width="7"', 'stroke-width="0"');
      if (t < JAHR + 0.4) { sh = JAHR; shA = 26; inner += burst(360, 700, 60 + (t - JAHR) * 1400, '#ff4fd8', 18); }
      if (t > SF && t < SF + 0.5) { sh = SF; shA = 28; }
      s = page('', t, CLIP(inner)); cam(lerp(360, 375, kr), lerp(740, 790, kr), lerp(1.0, 1.12, kr));
    }
  } else if (t < HELI) { // 24: tighten screws -> wardrobe starts spinning
    const sp = clamp((t - FEST + 0.2) / 1.2);
    let inner = SKY.replace('#bfe3ff', '#10143a') + stars(t, 23) + GROUND;
    const turn = t * 9 + sp * sp * 40;
    inner += g(`translate(380 1010) scale(${Math.cos(sp > 0 ? turn : 0) * 0.9 + 0.1 * Math.sign(Math.cos(turn))} 1)`, wardrobe(0, 0, 460));
    inner += man(150, 1010, 0.5, { armL: [20, 10], armR: [100 + Math.sin(t * 14) * 40, 50], beard: bd, propR: g(`rotate(${t * 400})`, allen(0, 0, 0.35)), sym: sp > 0 ? '!!' : '', sweat: sp > 0 ? 2 : 0 });
    if (sp > 0) inner += motionLines(380, 760, 260, 5, 1) + motionLines(380, 760, 260, 5, -1);
    if (t - S24 < 0.35) { sh = S24; shA = 12; }
    if (sp > 0 && sp < 0.4) { sh = FEST; shA = 14; }
    s = page('24', t, CLIP(inner)); cam(360, 760, 1.0 + (t - S24) * 0.02);
  } else if (t < S25) { // wardrobe = helicopter, flies on holiday
    const lift = ease(clamp((t - FLIEGT + 0.3) / 1.4)), hol = t > URL;
    let inner = SKY + `<circle cx="580" cy="440" r="60" fill="#ffd21a" stroke="${INK}" stroke-width="6"/>` + cloud(170, 470 + lift * 200, 0.6) + GRASS;
    if (hol) inner += palm(600, 1010, 0.9);
    const wx = 380 + lift * 40, wy = 1010 - lift * 420 + Math.sin(t * 5) * 8 * lift;
    let wr = wardrobe(0, 0, 300) + `<path d="M0 -300 V-336" stroke="${INK}" stroke-width="10"/>` + g(`translate(0 -340) scale(${Math.cos(t * 40)} 1)`, `<rect x="-250" y="-10" width="500" height="20" rx="8" fill="#f0e2c2" stroke="${INK}" stroke-width="6"/>`);
    if (hol) wr += sunglass(0, -210, 1.1) + g(`translate(120 -60) rotate(10)`, `<rect x="-36" y="-50" width="72" height="56" rx="8" fill="#ff8a1a" stroke="${INK}" stroke-width="5"/><path d="M-14 -50 v-14 h28 v14" fill="none" stroke="${INK}" stroke-width="5"/>`);
    inner += g(`translate(${wx} ${wy}) rotate(${Math.sin(t * 3) * 6})`, wr) + motionLines(wx, wy - 340, 200, 3, 1) + motionLines(wx, wy - 340, 200, 3, -1);
    inner += man(130, 1010, 0.45, { armL: [150, 20], armR: [150, 20], beard: bd, sym: lift > 0 ? '!!' : '', tear: hol });
    if (t - HELI < 0.35) { sh = HELI; shA = 14; }
    if (t > FLIEGT && t < FLIEGT + 0.5) { sh = FLIEGT; shA = 22; inner += burst(wx, 1010, 40 + (t - FLIEGT) * 300, '#fff', 12); }
    if (hol && t < URL + 0.4) { sh = URL; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, lerp(760, 700, lift), lerp(1.0, 0.95, lift));
  } else if (t < SAN) { // 25: check all parts -> empty floor, snow starts
    let inner = SPACE + stars(t, 24) + snowflakes(t - S25, 36, 336, 648, 728, Math.round(clamp((t - ALLE) / 1) * 26)) + GROUND;
    inner += `<rect x="300" y="996" width="160" height="14" fill="#ddd" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/>`;
    inner += man(220, 1010, 0.55, { armL: [100, 40], armR: [120, 40], beard: bd, propR: magnifier(0, 0, 0.7, -30), headTilt: 12, sym: t > DA ? '?' : '' });
    inner += g(`translate(520 720) rotate(4) scale(${eob(clamp((t - ALLE + 0.2) / 0.4))})`, `<rect x="-120" y="-150" width="240" height="300" fill="#fff" stroke="${INK}" stroke-width="7"/><text x="0" y="-110" text-anchor="middle" font-family="AB" font-size="26" fill="${INK}">TEILELISTE</text>` + ['Schrank', 'Tür', 'Schraube F'].map((n, i) => `<text x="-96" y="${-50 + i * 60}" font-family="IN" font-weight="900" font-size="26" fill="${INK}">${n}</text>` + checkCircle(70, -60 + i * 60, false).replace(/r="36"/, 'r="22"')).join(''));
    if (t - S25 < 0.35) { sh = S25; shA = 12; }
    if (t > DA && t < DA + 0.4) { sh = DA; shA = 14; }
    s = page('25', t, CLIP(inner)); cam(360, 760, 1.0 + (t - S25) * 0.01);
  } else if (t < END) { // Santa's sleigh pulled by Jürgen on the kommode; parcel; another wardrobe inside
    const arr = ease(clamp((t - WM + 0.6) / 1.1)), drop = clamp((t - PAK + 0.35) / 0.35), opn = eob(clamp((t - DARIN) / 0.5)), pop2 = eob(clamp((t - NOCHS) / 0.5));
    let inner = SPACE + stars(t, 25) + snowflakes(t, 36, 336, 648, 728, 26) + GROUND;
    const sx = lerp(900, 330, arr) - Math.max(0, t - PAK) * 260, sy = 680 + Math.sin(t * 4) * 10;
    inner += g(`translate(${sx + 260} ${sy})`, kommode(0, 0, 0.55, t) + man(0, -78, 0.3, { jurgen: true, screw: false, armL: [150, 30], armR: [150, 30] }) + flame(-40, 4, 0.3, t) + flame(40, 4, 0.3, t));
    inner += `<path d="M${sx + 100} ${sy - 40} L${sx + 200} ${sy - 40}" stroke="${INK}" stroke-width="4"/>`;
    inner += santa(sx - 10, sy - 30, 0.42, t) + sleigh(sx, sy, 0.7);
    // parcel
    if (t > PAK - 0.35) { const py = lerp(sy, 1010, drop * drop); inner += bigBox(330, py, lerp(0.3, 1, drop), opn, 'VERZWEIFELBORG'); }
    if (t > NOCHS) inner += g(`translate(330 ${1010 - 260 * pop2}) scale(${pop2})`, bigBox(0, 0, 0.55, 0, '') + `<text x="0" y="-60" text-anchor="middle" font-family="AB" font-size="22" fill="${INK}">TEIL 2</text>`);
    inner += man(600, 1010, 0.42, { armL: [100, 20], armR: [150, 30], beard: bd, sym: t > NOCHS ? '😐' : (t > WM ? '!!' : '') });
    if (t - SAN < 0.35) { sh = SAN; shA = 12; }
    if (drop >= 1 && t < PAK + 0.5) { sh = PAK; shA = 30; inner += burst(330, 1000, 40 + (t - PAK) * 500, '#fff', 14); }
    if (t > NOCHS && t < NOCHS + 0.5) { sh = NOCHS; shA = 22; inner += burst(330, 760, 40 + (t - NOCHS) * 400, '#ffd21a', 14); }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  } else { // end: sits on the new parcel, beard grows, snow
    const k = t - END;
    let inner = SPACE + stars(t, 26) + snowflakes(t, 36, 336, 648, 728, 30) + GROUND;
    inner += bigBox(360, 1010, 1, 0, 'VERZWEIFELBORG 2');
    inner += man(360, 750, 0.5, { sit: true, armL: [20, 10], armR: [20, 10], beard: Math.min(1.7, bd + k * 0.05), sym: '😐', tear: t > ZAHL + 0.8 });
    inner += `<text x="360" y="1000" text-anchor="middle" font-family="AB" font-size="26" fill="#e3262f">6.000 SCHRITTE</text>`;
    if (k < 0.35) { sh = END; shA = 10; }
    if (t > ZAHL && t < ZAHL + 0.35) { sh = ZAHL; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 800, 1.0 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 23; ST.forEach((k, i) => { if (t >= k) n = 23 + i; });
  const at = ST[n - 23], kk = eob((t - at) / 0.3);
  const plan = t < JAHR ? '66 MIO. J. + 45 J.' : '66 MIO. J. + 724 J.';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < HINTER) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 12) * 0.05})">⚠️ TÜR NICHT ÖFFNEN ⚠️</div>`);
  if (t >= SF && t < S24) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - SF) / 0.3)})">🔩 Schraube F: seit 1347 im Ritterbesitz</div>`);
  if (t >= URL && t < S25) o.h.push(`<div class="pillx" style="top:360px;background:#ff8a1a;transform:scale(${eob((t - URL) / 0.3)})">🌴 Schrank im Urlaub: 14 Tage</div>`);
  if (t >= WM && t < END) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${eob((t - WM) / 0.3)})">🎅 Lieferung: 24.12.</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: noch beim Ritter</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Wohin fliegt der Schrank? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 8 MORGEN</div>`);
  finishOverlay(t, o, [ZL, S24, HELI, S25, SAN, END], [JAHR, SF, FLIEGT, PAK]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
