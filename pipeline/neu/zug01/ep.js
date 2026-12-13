// ================= DER ZUG, DER NIE ANKOMMT – TAG 1 =================
RED = new Set(['1', '404', 'münchen', '14:12', 'störung', '5', 'minuten', 'kuh', 'anwalt', 'rückwärts', 'dänemark', 'keks', 'versteigert', '3000', 'euro', 'lokführer', 'ausgestiegen', 'familie', 'märz', '2028', 'verständnis', '2']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const D = [L[1], L[2], L[3], L[4], L[5]], ANK = L[6], ENDE = L[7], TOT = TIM.total;
const T1412 = w(0, 10), KUH = w(2, 5), ANWALT = w(2, 11), RUECK = w(3, 9), DK = w(3, 11), KEKS = w(4, 8), VERST = w(4, 12), GEBOT = w(4, 15), LOK = w(5, 2), FAM = w(5, 11), MAERZ = w(6, 4), VERST2 = w(6, 10);
const GR = 1000; // platform/ground line

// ---------------- props ----------------
const sky = (x0, w0) => `<rect x="${x0}" y="-800" width="${w0}" height="2600" fill="url(#skyW)"/>`;
function wagon(x, y, num, o = {}) {
  return g(`translate(${x} ${y})`, `<rect x="-210" y="-250" width="420" height="230" rx="26" fill="#f4f4f4" stroke="${OL}" stroke-width="7"/>
  <rect x="-210" y="-92" width="420" height="26" fill="#e3262f" stroke="${OL}" stroke-width="5"/>
  ${[-150, -50, 50, 150].map(wx => `<rect x="${wx - 38}" y="-215" width="76" height="70" rx="10" fill="#9fd0ee" stroke="${OL}" stroke-width="5"/>`).join('')}
  ${o.faces ? [-150, 50].map(wx => `<circle cx="${wx}" cy="-170" r="20" fill="#f2c49b" stroke="${OL}" stroke-width="4"/>`).join('') : ''}
  <rect x="-30" y="-60" width="60" height="34" rx="6" fill="#fff" stroke="${OL}" stroke-width="4"/><text x="0" y="-35" text-anchor="middle" font-family="AB" font-size="26" fill="${OL}">${num}</text>
  ${[-140, 140].map(wx => `<circle cx="${wx}" cy="-12" r="22" fill="#333" stroke="${OL}" stroke-width="5"/>`).join('')}`); }
function loco(x, y, flip = 1) {
  return g(`translate(${x} ${y}) scale(${flip} 1)`, `<path d="M-210 -250 H120 Q260 -240 290 -60 V-20 H-210Z" fill="#f4f4f4" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M130 -225 Q230 -215 255 -120 H130Z" fill="#2a3550" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
  <rect x="-210" y="-92" width="480" height="26" fill="#e3262f" stroke="${OL}" stroke-width="5"/><text x="-40" y="-130" text-anchor="middle" font-family="AB" font-size="40" fill="#e3262f">BB</text><text x="-40" y="-104" text-anchor="middle" font-family="IN" font-weight="900" font-size="15" fill="${OL}">BUMMELBAHN</text>
  <circle cx="270" cy="-70" r="12" fill="#ffd84a" stroke="${OL}" stroke-width="4"/>${[-140, 140].map(wx => `<circle cx="${wx}" cy="-12" r="22" fill="#333" stroke="${OL}" stroke-width="5"/>`).join('')}`); }
function track(x0, x1, y) { let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" fill="#8a7a6a" stroke="${OL}" stroke-width="5"/>`; for (let x = x0 + 20; x < x1; x += 60) s += `<rect x="${x}" y="${y + 6}" width="30" height="28" fill="#6b4a32"/>`; return s + `<rect x="${x0}" y="${y - 6}" width="${x1 - x0}" height="10" fill="#999" stroke="${OL}" stroke-width="4"/>`; }
function board(x, y, rows, flash = false) {
  return g(`translate(${x} ${y})`, `<rect x="-300" y="-110" width="600" height="${60 + rows.length * 60}" rx="12" fill="#0d1d4a" stroke="${OL}" stroke-width="7"/><path d="M-200 -110 V-200 M200 -110 V-200" stroke="${OL}" stroke-width="7"/>` +
    rows.map((r, i) => `<text x="-270" y="${-55 + i * 60}" font-family="IN" font-weight="900" font-size="34" fill="${r.c || '#fff'}">${r.l}</text><text x="270" y="${-55 + i * 60}" text-anchor="end" font-family="IN" font-weight="900" font-size="34" fill="${r.rc || '#ffd21a'}">${r.r}</text>`).join('') +
    (flash ? `<rect x="-300" y="-110" width="600" height="${60 + rows.length * 60}" rx="12" fill="#fff" opacity=".25"/>` : '')); }
function cow(x, y, s, o = {}) {
  return g(`translate(${x} ${y}) scale(${s * (o.flip ? -1 : 1)} ${s})`, `
  ${[-80, -40, 50, 90].map(lx => `<rect x="${lx - 12}" y="-90" width="24" height="90" fill="#fff" stroke="${OL}" stroke-width="6"/>`).join('')}
  <ellipse cx="0" cy="-150" rx="140" ry="80" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M-60 -200 q30 20 10 50 q-40 10 -50 -20Z M40 -120 q40 -20 60 10 q-20 30 -60 10Z" fill="${OL}"/>
  <path d="M-140 -160 q-30 30 -20 60" stroke="${OL}" stroke-width="6" fill="none"/>
  <g transform="translate(150 -200)"><ellipse cx="0" cy="0" rx="62" ry="58" fill="#fff" stroke="${OL}" stroke-width="7"/><ellipse cx="18" cy="34" rx="46" ry="28" fill="#f4a8b0" stroke="${OL}" stroke-width="6"/>
  <path d="M-40 -48 q-20 -30 -40 -20 M40 -48 q20 -30 40 -20" stroke="${OL}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <circle cx="-14" cy="-10" r="10" fill="${OL}"/><circle cx="26" cy="-10" r="10" fill="${OL}"/>
  ${o.lawyer ? `<g fill="none" stroke="${OL}" stroke-width="6"><circle cx="-14" cy="-10" r="20"/><circle cx="26" cy="-10" r="20"/><path d="M6 -10 h0"/></g><path d="M-10 60 l12 10 l12 -10 l-6 70 l-6 10 l-6 -10Z" fill="#1d3f8f" stroke="${OL}" stroke-width="5"/>` : ''}</g>
  ${o.lawyer ? `<g transform="translate(-30 -40)"><rect x="-50" y="-10" width="100" height="70" rx="8" fill="#6b3a1c" stroke="${OL}" stroke-width="6"/><path d="M-20 -10 v-14 h40 v14" fill="none" stroke="${OL}" stroke-width="6"/><text x="0" y="40" text-anchor="middle" font-family="AB" font-size="36" fill="#ffd84a">§</text></g>` : ''}`); }
const suitcase = `<g transform="translate(0 70)"><rect x="-40" y="-30" width="80" height="60" rx="8" fill="#6b3a1c" stroke="${OL}" stroke-width="5"/><path d="M-14 -30 v-10 h28 v10" fill="none" stroke="${OL}" stroke-width="5"/></g>`;
const paddle = (n) => `<g transform="translate(0 -40)"><rect x="-4" y="0" width="8" height="60" fill="#8a5a32" stroke="${OL}" stroke-width="3"/><circle cx="0" cy="-10" r="34" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="0" y="2" text-anchor="middle" font-family="AB" font-size="30" fill="${OL}">${n}</text></g>`;
const cookie = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, `<circle r="40" fill="#d99a4e" stroke="${OL}" stroke-width="6"/>${[[-14, -10], [12, -16], [4, 12], [-16, 16], [20, 8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="#5a3a1c"/>`).join('')}`);

// ---------------- cast ----------------
const PAX = { skin: '#f2c49b', top: '#6fa0d8', topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#3a4a63', hairStyle: 'side', hair: '#3a2a1c', glasses: true, shoes: '#3a2a1e' };
const LOKF = { skin: '#eab995', top: '#1d3f8f', topStyle: 'coat', sleeve: true, bottom: 'pants', pants: '#1d2a4a', hairStyle: 'bald', hair: '#777', stache: '#777', shoes: '#222' };
const capHat = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, `<path d="M-120 -700 Q0 -800 120 -700 Z" fill="#1d3f8f" stroke="${OL}" stroke-width="7"/><rect x="-130" y="-712" width="260" height="24" rx="10" fill="#111"/><circle cx="0" cy="-740" r="14" fill="#ffd21a" stroke="${OL}" stroke-width="4"/>`);

// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 18;
  if (t < D[1]) { // platform: hook + 5 min delay
    const delayed = t > D[0];
    s = sky(-600, 1920) + `<rect x="-600" y="120" width="1920" height="60" fill="#8a8f99" stroke="${OL}" stroke-width="7"/>` + [80, 640].map(px => `<rect x="${px - 14}" y="180" width="28" height="820" fill="#8a8f99" stroke="${OL}" stroke-width="6"/>`).join('');
    s += track(-600, 1320, GR - 280) + wagon(-120, GR - 240, 2) + wagon(310, GR - 240, 1) + loco(740, GR - 240);
    s += `<rect x="-600" y="${GR}" width="1920" height="400" fill="#c9ccd0" stroke="${OL}" stroke-width="7"/><rect x="-600" y="${GR}" width="1920" height="22" fill="#fff" stroke="${OL}" stroke-width="5"/>`;
    s += board(360, 420, [{ l: '404  München Hbf', r: delayed ? `+${Math.min(5, Math.ceil((t - D[0]) * 3))} MIN` : '14:12', rc: delayed ? '#ff6b6b' : '#ffd21a' }, { l: 'über Fulda · Würzburg', r: 'Gl. 7', c: '#cfd8ff' }], delayed && t < D[0] + 0.3);
    s += chr(300, GR + 180, 0.55, { ...PAX, eyes: delayed ? 'normal' : 'happy', mouth: delayed ? 'frown' : 'grin', armR: [20, 10], propR: suitcase, armL: delayed ? [100, 100] : [150, 20] });
    camKeys(t, [[0, 360, 640, 0.95], [T1412, 360, 560, 1.15], [D[0], 360, 600, 1.05], [D[1], 360, 600, 1.1]]);
  } else if (t < D[2]) { // the cow (with lawyer)
    s = sky(1400, 3000) + `<rect x="1400" y="${GR - 200}" width="3000" height="900" fill="#8fc46a" stroke="${OL}" stroke-width="7"/>` + track(1400, 4400, GR - 40);
    s += wagon(1900, GR, 2) + wagon(2330, GR, 1) + loco(2760, GR);
    const law = t > ANWALT - 0.2;
    s += cow(3330, GR - 10, 0.75, { flip: true, lawyer: law });
    if (law) s += `<path d="M3250 ${GR - 420} h170 v110 h-170Z" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="3335" y="${GR - 350}" text-anchor="middle" font-family="AB" font-size="54" fill="${OL}">§ 1</text>`;
    camKeys(t, [[D[1], 3000, GR - 220, 0.85], [KUH, 3200, GR - 230, 1.1], [D[2], 3260, GR - 260, 1.3]]);
    if (law) sh = ANWALT - 0.2, shA = 6;
  } else if (t < D[3]) { // backwards to Denmark
    const k = clamp((t - D[2]) / (D[3] - D[2]));
    const off = -k * 2600;
    s = sky(-200, 8000) + `<rect x="-3000" y="${GR - 200}" width="9000" height="900" fill="#8fc46a" stroke="${OL}" stroke-width="7"/>` + track(-3000, 6000, GR - 40);
    for (let i = 0; i < 12; i++) s += tree2(-2800 + i * 600, GR - 200);
    // reversed order: 7,6,5…
    s += g(`translate(${off} 0)`, [7, 6, 5, 4, 3, 2, 1].map((n, i) => wagon(1600 + i * 430, GR, n, { faces: true })).join('') + loco(1600 + 7 * 430 + 30, GR) + motionLines(4900, GR - 160, 200, 5, 1));
    if (t > DK - 0.4) s += g(`translate(${2600 + off - 120 + (t - DK) * 60} 0)`, `<rect x="-90" y="${GR - 520}" width="18" height="320" fill="#777" stroke="${OL}" stroke-width="5"/><rect x="-230" y="${GR - 560}" width="300" height="110" rx="10" fill="#c8102e" stroke="${OL}" stroke-width="7"/><path d="M-160 ${GR - 560} v110 M-230 ${GR - 512} h300" stroke="#fff" stroke-width="18"/><text x="-80" y="${GR - 410}" text-anchor="middle" font-family="AB" font-size="40" fill="${OL}">DANMARK</text>`);
    cam(2600 + off, GR - 280, 0.8);
  } else if (t < D[4]) { // bistro auction
    const BX = -3000;
    s = `<rect x="${BX - 500}" y="-300" width="1800" height="2000" fill="#f3e3c8"/><rect x="${BX - 500}" y="${GR}" width="1800" height="500" fill="#8a6a4a" stroke="${OL}" stroke-width="7"/>`;
    s += `<rect x="${BX}" y="${GR - 300}" width="720" height="300" fill="#c9a070" stroke="${OL}" stroke-width="7"/><rect x="${BX - 20}" y="${GR - 320}" width="760" height="30" rx="8" fill="#8a5a32" stroke="${OL}" stroke-width="7"/><text x="${BX + 360}" y="${GR - 120}" text-anchor="middle" font-family="AB" font-size="56" fill="#5a3a1c">BORDBISTRO</text>`;
    const pk = t > KEKS - 0.3 ? 1 : 0;
    s += `<rect x="${BX + 300}" y="${GR - 420}" width="120" height="100" fill="#fff" stroke="${OL}" stroke-width="6"/>` + (pk ? cookie(BX + 360, GR - 470, 0.9) + `<path d="M${BX + 290} ${GR - 420} Q${BX + 360} ${GR - 600} ${BX + 430} ${GR - 420}" fill="#dff3ff" fill-opacity=".45" stroke="${OL}" stroke-width="5"/>` : '');
    if (t > KEKS) s += `<path d="M${BX + 360} ${GR - 900} L${BX + 220} ${GR - 420} H${BX + 500}Z" fill="#fff6a8" opacity=".5"/>`;
    const bids = t > VERST - 0.2;
    [[BX + 60, 0.42, '#e86a4a'], [BX + 190, 0.46, '#6ab0e8'], [BX + 560, 0.44, '#8ac06a'], [BX + 680, 0.4, '#d8a8c8']].forEach(([px, sc, c], i) => {
      const up = bids && Math.sin(t * 6 + i * 2) > 0;
      s += chr(px, GR + 240, sc, { skin: ['#f2c49b', '#c98e62', '#f0b892', '#8a5a3a'][i], top: c, topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#333', hairStyle: i % 2 ? 'side' : 'messy', hair: ['#3a2a1c', '#111', '#c9a06a', '#222'][i], eyes: bids ? 'angry' : 'wide', mouth: bids ? 'scream' : 'o', armR: up ? [175, 0] : [20, 10], propR: up ? paddle([17, 42, 8, 99][i]) : '' }); });
    s += chr(BX + 360, GR + 300, 0.55, { ...PAX, eyes: 'wide', mouth: 'o', armL: [20, 10], armR: [20, 10] });
    camKeys(t, [[D[3], BX + 360, GR - 330, 0.8], [KEKS, BX + 360, GR - 420, 1.4], [VERST, BX + 360, GR - 200, 0.8], [D[4], BX + 360, GR - 220, 0.82]]);
  } else if (t < ANK) { // driver founded a family in car 7
    const WX = -6000;
    s = `<rect x="${WX - 500}" y="-300" width="1800" height="2000" fill="#e8e2d6"/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${WX - 300 + i * 360}" y="${GR - 700}" width="200" height="160" rx="16" fill="#9fd0ee" stroke="${OL}" stroke-width="6"/>`;
    s += `<rect x="${WX - 500}" y="${GR}" width="1800" height="500" fill="#5a6a8a" stroke="${OL}" stroke-width="7"/><rect x="${WX + 260}" y="${GR - 880}" width="200" height="80" rx="10" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="${WX + 360}" y="${GR - 825}" text-anchor="middle" font-family="AB" font-size="44" fill="${OL}">WAGEN 7</text>`;
    // little house + fence inside the wagon
    s += `<path d="M${WX + 520} ${GR} V${GR - 260} L${WX + 650} ${GR - 380} L${WX + 780} ${GR - 260} V${GR}Z" fill="#f2d9b3" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M${WX + 500} ${GR - 250} L${WX + 650} ${GR - 400} L${WX + 800} ${GR - 250}" fill="none" stroke="#9c3b2b" stroke-width="20" stroke-linecap="round"/><rect x="${WX + 620}" y="${GR - 120}" width="60" height="120" fill="#a0522d" stroke="${OL}" stroke-width="5"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${WX - 380 + i * 50}" y="${GR - 80}" width="14" height="80" fill="#fff" stroke="${OL}" stroke-width="3"/>`;
    const fam = t > FAM - 0.3;
    s += chr(WX + 120, GR + 30, 0.5, { ...LOKF, eyes: 'happy', mouth: 'grin', armR: [60, 30], armL: [20, 10] }) + capHat(WX + 120, GR + 30, 0.5);
    if (fam) { s += chr(WX + 300, GR + 30, 0.47, { skin: '#f0b892', top: '#d84a7a', topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#333', hairStyle: 'side', hair: '#c9a06a', eyes: 'happy', mouth: 'smile', armL: [60, 30] });
      [0, 1, 2].forEach(i => s += chr(WX - 60 - i * 110, GR + 30, 0.26, { skin: '#f2c49b', top: ['#ffd21a', '#6ab0e8', '#8ac06a'][i], topStyle: 'tank', bottom: 'pants', pants: '#333', eyes: 'happy', mouth: 'grin', armL: [150, 20], armR: [150, 20] })); }
    camKeys(t, [[D[4], WX + 300, GR - 430, 0.82], [ANK, WX + 320, GR - 420, 0.9]]);
  } else { // new arrival time + end
    s = sky(-600, 1920) + `<rect x="-600" y="120" width="1920" height="60" fill="#8a8f99" stroke="${OL}" stroke-width="7"/>` + track(-600, 1320, GR - 280);
    s += `<rect x="-600" y="${GR}" width="1920" height="400" fill="#c9ccd0" stroke="${OL}" stroke-width="7"/><rect x="-600" y="${GR}" width="1920" height="22" fill="#fff" stroke="${OL}" stroke-width="5"/>`;
    const late = t > MAERZ;
    s += board(360, 420, [{ l: '404  München Hbf', r: late ? 'MÄRZ 2028' : '???', rc: '#ff6b6b' }, { l: 'Grund: Kuh (anwaltl. vertreten)', r: '', c: '#cfd8ff' }], late && t < MAERZ + 0.3);
    s += chr(330, GR + 160, 0.55, { ...PAX, eyes: late ? 'x' : 'wide', mouth: late ? 'scream' : 'o', armL: [170, 0], armR: [170, 0], tilt: late ? -8 : 0 });
    s += cow(560, GR + 10, 0.4, { flip: true, lawyer: true });
    if (late) sh = MAERZ, shA = 14;
    camKeys(t, [[ANK, 360, 600, 1.0], [MAERZ, 360, 560, 1.2], [TOT, 360, 600, 1.05]]);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function tree2(x, y) { return `<rect x="${x - 14}" y="${y - 120}" width="28" height="120" fill="#8a5a32" stroke="${OL}" stroke-width="5"/><circle cx="${x}" cy="${y - 170}" r="80" fill="#4f9a4a" stroke="${OL}" stroke-width="6"/>`; }

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'PÜNKTLICH ✅'], [D[0], '+5 MIN'], [ANWALT, '+3 STD'], [DK, '+2 TAGE'], [GEBOT, '+6 WOCHEN'], [FAM, '+1 JAHR'], [MAERZ, '+3 JAHRE']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">VERSPÄTUNG: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>1</div>`);
  D.forEach((d, i) => { const e = i < 4 ? D[i + 1] : ANK; if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  if (t >= GEBOT && t < D[4]) { const v = Math.round(3000 * ease((t - GEBOT) / 0.8)); o.h.push(`<div class="calc" style="top:420px">🍪 AKTUELLES GEBOT: <b>${v.toLocaleString('de-DE')} €</b></div>`); }
  if (t >= ENDE + 0.2) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.2) / 0.3)})">🚆 MORGEN: TAG 2</div>`);
  if (t >= VERST2 && t < ENDE + 0.2) o.h.push(`<div class="pillx" style="top:330px;transform:scale(${eob((t - VERST2) / 0.3)})">Wo wärst DU ausgestiegen? 👇</div>`);
  finishOverlay(t, o, [D[0], D[1], D[2], D[3], KEKS, VERST, D[4], ANK, ENDE], [D[0], ANWALT, MAERZ]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
