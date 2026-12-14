// ================= NUR KURZ… 02: Müll rausbringen (2D cartoon) =================
RED = new Set(['müll', 'schiefgehen', 'beutel', 'reißt', 'spaghetti', '9', 'tagen', 'socken', 'voll', 'springst', 'bauch', 'hausmeister', 'falsch', 'getrennt', '85', 'euro', 'waschbär', 'kopf', 'familie', '11', 'rollt', 'bergab', '48', 'sachen', 'beste', 'deine', 'leer', 'nummer', 'bett', 'kommentare']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const K = [L[1], L[2], L[3], L[4], L[5], L[6]], TWIST = L[7], FRAGE = L[8], TOT = TIM.total;
const REISST = w(1, 3), SPAG = w(2, 1), N9 = w(2, 4), SOCK = w(2, 7), VOLL = w(3, 4), SPRING = w(3, 6), STECKT = w(3, 8),
  HAUS = w(4, 2), FALSCH = w(4, 4), N85 = w(4, 6), WASCH = w(5, 2), KOPF = w(5, 6), FAM = w(5, 9), N11 = w(5, 10),
  ROLLT = w(6, 3), BERGAB = w(6, 5), N48 = w(6, 6), NICHT = w(7, 5), DEINE = w(7, 9), LEER = w(7, 11);
const GROUND = 1085, B9 = 1250, B7 = 640;

// ---------------- props ----------------
function bin(x, y, s, o = {}) { // y = bottom; o.part 'back'|'front'|undefined(both)
  const col = o.col || '#4a4f57', lidA = o.lid ?? 0;
  const back = `<g transform="rotate(${-lidA} -130 -330)"><rect x="-140" y="-350" width="280" height="30" rx="8" fill="${lc(col, '#000000', 0.15)}" stroke="${OL}" stroke-width="7"/></g>` + (o.inside || '');
  const front = `<path d="M-130 -330 H130 L115 -20 H-115Z" fill="${col}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-90 -290 V-60 M0 -290 V-60 M90 -290 V-60" stroke="${lc(col, '#000000', 0.2)}" stroke-width="6"/>
    <circle cx="0" cy="-200" r="48" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="0" y="-178" text-anchor="middle" font-family="AB" font-size="66" fill="${OL}">${o.num || ''}</text>
    ${[-95, 95].map(wx => `<g transform="translate(${wx} -20) rotate(${(o.wheel || 0) * 57})"><circle r="30" fill="#222" stroke="${OL}" stroke-width="6"/><path d="M-30 0H30M0 -30V30" stroke="#666" stroke-width="5"/></g>`).join('')}`;
  const inner = o.part === 'back' ? back : o.part === 'front' ? front : back + front;
  return g(`translate(${x} ${y}) rotate(${o.rot || 0}) scale(${s})`, inner);
}
function trashBag(x, y, s, r = 0, col = '#2b2b2b') { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M-60 0 Q-75 -80 -20 -100 L-30 -125 L0 -110 L30 -125 L20 -100 Q75 -80 60 0 Q0 18 -60 0Z" fill="${col}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-30 -60 Q-20 -30 -35 -10" stroke="#666" stroke-width="5" fill="none"/>`); }
const bagProp = (torn) => torn ? `<g transform="translate(0 70)"><path d="M-50 -60 L-40 -85 L0 -70 L40 -85 L50 -60 L35 40 L20 10 L0 45 L-15 12 L-35 40Z" fill="#2b2b2b" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/></g>` : trashBag(0, 110, 0.85, 0);
function junk(i, x, y, r) { const k = i % 5; let s = '';
  if (k === 0) s = `<path d="M-30 10 Q0 -40 30 10 Q0 -10 -30 10Z" fill="#ffd84a" stroke="${OL}" stroke-width="5"/>`; // banana peel
  else if (k === 1) s = `<rect x="-16" y="-24" width="32" height="48" rx="6" fill="#d33" stroke="${OL}" stroke-width="5"/><rect x="-16" y="-8" width="32" height="12" fill="#fff"/>`; // can
  else if (k === 2) s = `<path d="M-34 0 H34 M-20 -10 V10 M-6 -10 V10 M8 -10 V10 M22 -10 V10" stroke="#eee" stroke-width="5"/><path d="M-34 0 H34" stroke="${OL}" stroke-width="9" opacity=".0"/><circle cx="40" cy="0" r="9" fill="#eee" stroke="${OL}" stroke-width="4"/>`; // fish bone
  else if (k === 3) s = `<rect x="-26" y="-20" width="52" height="40" rx="4" fill="#c9a87a" stroke="${OL}" stroke-width="5"/><path d="M-26 -20 L0 0 L26 -20" stroke="${OL}" stroke-width="4" fill="none"/>`; // box
  else s = `<ellipse rx="30" ry="14" fill="#e8a33a" stroke="${OL}" stroke-width="5"/><path d="M-22 0 Q-8 -10 6 2 T26 0" stroke="#c94a2a" stroke-width="5" fill="none"/>`; // pasta blob
  return g(`translate(${x} ${y}) rotate(${r})`, s); }
function spaghetti(x, y, s) { let d = ''; for (let i = 0; i < 9; i++) { const ox = -70 + i * 17; d += `<path d="M${ox} ${-40 + (i % 3) * 10} q15 25 0 45 t5 40" stroke="#f2cf6b" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
  return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-80 -20 q30 -30 70 -10 q40 -25 80 5 q10 30 -20 40 q-60 20 -110 0z" fill="#c9302c" stroke="${OL}" stroke-width="6"/>${d}<circle cx="-20" cy="-18" r="12" fill="#8a3a1c" stroke="${OL}" stroke-width="4"/>`); }
function stink(x, y, t, n = 3) { let s = ''; for (let i = 0; i < n; i++) { const yy = y - ((t * 60 + i * 40) % 120); s += `<path d="M${x + i * 40 - 40} ${yy} q-15 -20 0 -40 t0 -40" stroke="#7fbf3f" stroke-width="7" fill="none" stroke-linecap="round" opacity="${1 - ((t * 60 + i * 40) % 120) / 120}"/>`; } return s; }
function raccoon(x, y, s, t, o = {}) { const fl = o.flip ? -1 : 1, wig = Math.sin(t * 6 + (o.ph || 0)) * 8;
  return g(`translate(${x} ${y}) scale(${s * fl} ${s})`, `
  <g transform="rotate(${wig} -50 -10)"><path d="M-50 -10 Q-120 -30 -130 -100" stroke="${OL}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-50 -10 Q-120 -30 -130 -100" stroke="#8c8c8c" stroke-width="28" fill="none" stroke-linecap="round" stroke-dasharray="18 14"/><path d="M-50 -10 Q-120 -30 -130 -100" stroke="#333" stroke-width="28" fill="none" stroke-linecap="round" stroke-dasharray="0 18 14 0"/></g>
  <ellipse cx="0" cy="-30" rx="62" ry="44" fill="#8c8c8c" stroke="${OL}" stroke-width="6"/>
  <path d="M-30 10 V22 M30 10 V22" stroke="${OL}" stroke-width="14" stroke-linecap="round"/>
  <path d="M10 -100 L18 -130 L36 -104Z M58 -104 L76 -130 L82 -98Z" fill="#8c8c8c" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="46" cy="-76" rx="46" ry="38" fill="#b0b0b0" stroke="${OL}" stroke-width="6"/>
  <path d="M8 -84 Q46 -64 84 -84 Q84 -64 46 -60 Q8 -64 8 -84Z" fill="#222"/>
  <circle cx="30" cy="-76" r="7" fill="#fff"/><circle cx="62" cy="-76" r="7" fill="#fff"/><circle cx="31" cy="-76" r="3" fill="${OL}"/><circle cx="63" cy="-76" r="3" fill="${OL}"/>
  <ellipse cx="88" cy="-66" rx="9" ry="7" fill="${OL}"/>${o.grin ? `<path d="M50 -52 Q66 -44 80 -54" stroke="${OL}" stroke-width="4" fill="none"/>` : ''}`); }
const ticket = (r = 0) => g(`rotate(${r})`, `<rect x="-55" y="-38" width="110" height="76" rx="4" fill="#fff6b0" stroke="${OL}" stroke-width="5"/><text x="0" y="-6" text-anchor="middle" font-family="IN" font-weight="900" font-size="20" fill="#e3262f">FALSCH!</text><text x="0" y="24" text-anchor="middle" font-family="AB" font-size="30" fill="${OL}">85 €</text>`);

// ---------------- WORLD A: house front + yard (x -20..1800) ----------------
function worldA(t, o = {}) {
  let s = `<rect x="-800" y="-1400" width="3400" height="3000" fill="url(#skyW)"/>`;
  // yard background: fence + hedge
  s += `<rect x="740" y="690" width="1300" height="40" fill="#b07a46" stroke="${OL}" stroke-width="6"/>`;
  for (let x = 760; x < 2040; x += 70) s += `<path d="M${x} 1060 V700 l20 -30 l20 30 V1060" fill="#c98f55" stroke="${OL}" stroke-width="6"/>`;
  s += `<path d="M740 1060 V840 q60 -70 120 0 q60 -80 130 0 q70 -70 130 0 q60 -80 130 0 q60 -70 130 0 V1060Z" fill="#4f9a4a" stroke="${OL}" stroke-width="7"/>`;
  s += `<rect x="-20" y="-900" width="760" height="1990" fill="url(#brick)" stroke="${OL}" stroke-width="8"/>`;
  for (const [x, y] of [[40, -700], [40, -320], [250, -700], [470, -700], [470, -320]]) s += `<rect x="${x}" y="${y}" width="150" height="190" rx="8" fill="#5a86b8" stroke="${OL}" stroke-width="7"/><path d="M${x + 75} ${y}V${y + 190}M${x} ${y + 95}H${x + 150}" stroke="${OL}" stroke-width="6"/>`;
  s += `<rect x="40" y="420" width="150" height="190" rx="8" fill="#5a86b8" stroke="${OL}" stroke-width="7"/><path d="M115 420V610M40 515H190" stroke="${OL}" stroke-width="6"/><rect x="30" y="605" width="170" height="20" rx="6" fill="#fff" stroke="${OL}" stroke-width="7"/>`;
  s += `<rect x="230" y="330" width="300" height="760" fill="#8a8a8a" stroke="${OL}" stroke-width="8"/>`;
  if (o.open) s += `<rect x="255" y="355" width="250" height="735" fill="#3a2a22" stroke="${OL}" stroke-width="7"/><path d="M255 355 L180 330 L180 1110 L255 1090Z" fill="#a0522d" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`;
  else s += `<rect x="255" y="355" width="250" height="735" rx="10" fill="#a0522d" stroke="${OL}" stroke-width="8"/><rect x="295" y="400" width="170" height="210" rx="12" fill="#9fd0ee" stroke="${OL}" stroke-width="7"/><rect x="285" y="660" width="190" height="150" rx="8" fill="#8f4424" stroke="${OL}" stroke-width="5"/><rect x="285" y="850" width="190" height="150" rx="8" fill="#8f4424" stroke="${OL}" stroke-width="5"/><circle cx="470" cy="760" r="14" fill="#e3b730" stroke="${OL}" stroke-width="6"/>`;
  s += `<rect x="345" y="300" width="70" height="50" rx="8" fill="#1d3f8f" stroke="${OL}" stroke-width="5"/><text x="380" y="338" text-anchor="middle" font-family="IN" font-weight="900" font-size="34" fill="#fff">7</text>`;
  s += `<path d="M-800 1060 Q120 1040 260 1055 T520 1050 T2600 1060 V1700 H-800Z" fill="#9a9a9a" stroke="${OL}" stroke-width="8"/>`;
  // OWN bin "7" – empty, right next to the door (hidden punchline)
  s += bin(B7, GROUND + 10, 0.62, { num: 7, col: '#4a4f57', lid: o.lid7 || 0, inside: o.in7 || '' });
  s += o.mid || '';
  // neighbour bin "9" in the yard
  if (!o.no9) s += bin(B9, GROUND + 10, 1, { num: 9, col: '#4a4f57', lid: o.lid9 ?? 25, part: 'back' }) + (o.over9 ?? [[-70, -350, -15], [40, -370, 10], [-10, -420, 4], [80, -330, 20]].map(([dx, dy, r]) => trashBag(B9 + dx, GROUND + dy, 0.9, r)).join(''));
  return s;
}
const front9 = (o = {}) => bin(B9, GROUND + 10, 1, { num: 9, col: '#4a4f57', part: 'front', ...o });

// ---------------- WORLD S: downhill street ----------------
const SLOPE = 14;
function streetBg(x0, x1) { let s = `<rect x="${x0 - 800}" y="-1600" width="${x1 - x0 + 1600}" height="3600" fill="url(#skyW)"/>`;
  const cols = ['#e8b4a0', '#b8d4a8', '#f2d9b3', '#a8c0dc', '#e6c87a', '#d8a8c8'];
  for (let i = Math.floor(x0 / 340); i < x1 / 340; i++) { const x = i * 340, h = 520 + rnd(i) * 260, gy = GROUND + Math.tan(SLOPE * D2R) * x;
    s += `<rect x="${x}" y="${gy - h}" width="320" height="${h + 400}" fill="${cols[((i % 6) + 6) % 6]}" stroke="${OL}" stroke-width="7"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) s += `<rect x="${x + 50 + c * 140}" y="${gy - h + 60 + r * 150}" width="80" height="100" rx="6" fill="#5a86b8" stroke="${OL}" stroke-width="5"/>`; }
  const tn = Math.tan(SLOPE * D2R);
  s += `<path d="M${x0 - 800} ${GROUND + tn * (x0 - 800)} L${x1 + 800} ${GROUND + tn * (x1 + 800)} V${GROUND + tn * (x1 + 800) + 1400} H${x0 - 800}Z" fill="#5d6068" stroke="${OL}" stroke-width="8"/>`;
  for (let x = Math.floor(x0 / 260) * 260; x < x1 + 800; x += 260) s += `<g transform="translate(${x} ${GROUND + tn * x + 140}) rotate(${SLOPE})"><rect width="130" height="16" rx="6" fill="#f2f2f2"/></g>`;
  // speed-limit sign
  for (const sx of [-8800]) { const gy = GROUND + tn * sx; s += `<rect x="${sx - 8}" y="${gy - 420}" width="16" height="420" fill="#888" stroke="${OL}" stroke-width="5"/><circle cx="${sx}" cy="${gy - 440}" r="70" fill="#fff" stroke="#e3262f" stroke-width="18"/><text x="${sx}" y="${gy - 418}" text-anchor="middle" font-family="AB" font-size="64" fill="${OL}">30</text>`; }
  return s; }
const RACC = [[0, 0], [-60, -70], [60, -70], [0, -140], [-110, -10], [110, -10], [-70, -200], [70, -200], [0, -270], [-130, -140], [130, -140]];
function duPack(t, o = {}) { // Du stuck in bin 9 incl. ticket + raccoons; local coords: bin bottom at (0,0)
  const n = o.racc ?? 11;
  let s = bin(0, 0, 1, { num: 9, part: 'back', lid: 70 });
  s += chr(0, -130, 0.62, { ...DU, skin: o.skin || '#f2c49b', eyes: o.eyes || 'wide', mouth: o.mouth || 'scream', armL: o.armL || [150, 20], armR: o.armR || [150, 20], headTilt: o.ht || 0 });
  if (o.ticket) s += g(`translate(10 -505)`, ticket(-8));
  for (let i = 0; i < n; i++) { const [dx, dy] = RACC[i]; const pop = o.pop ? o.pop(i) : 1; if (pop <= 0) continue;
    s += raccoon(dx - 10, -540 + dy + (1 - pop) * 300, 0.62 * Math.min(1, pop * 1.2), t, { flip: i % 2 === 1, ph: i, grin: i === 0 }); }
  s += bin(0, 0, 1, { num: 9, part: 'front', wheel: o.wheel || 0 });
  return s; }
function endScene(u) { // u: seconds of continuous downhill roll (0 = video start)
  const tn = Math.tan(SLOPE * D2R), x = 3000 + u * 700, y = GROUND + tn * x + 10;
  let s = streetBg(x - 1600, x + 1600);
  s += motionLines(x - 200, y - 380, 150, 5, -1);
  s += g(`translate(${x} ${y}) rotate(${SLOPE - 6 + Math.sin(u * 20) * 2})`, duPack(u, { ticket: true, wheel: u * 12, skin: '#e9c0a0', ht: Math.sin(u * 17) * 5 }));
  camKeys(0, [[0, x + 60, y - 470, 0.64]]);
  CAM.rot = 0;
  return s; }

// ---------------- characters ----------------
const DU = { skin: '#f2c49b', top: '#ffffff', topStyle: 'tank', hairStyle: 'messy', shoes: '#f2f2f2' };
const HM = { skin: '#e8b48f', top: '#5f7a52', topStyle: 'coat', sleeve: true, bottom: 'pants', pants: '#3b4a5a', hairStyle: 'side', hair: '#777', glasses: true, stache: '#777', shoes: '#3a2a1e', belly: 0.6 };

// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 22, rot = 0;
  const tn = Math.tan(SLOPE * D2R);
  if (t < 1.7) { s = endScene(t); }
  else if (t < K[0]) { // hook: steps out with the bag
    const k = clamp((t - 1.7) / (K[0] - 1.7));
    s = worldA(t, { open: true, mid: chr(lerp(380, 420, k), GROUND + 15, 0.62, { ...DU, eyes: 'happy', mouth: 'grin', walk: k > 0.3 ? t * 8 : null, armR: [25, 10], propR: bagProp(false), armL: [150, 20 + Math.sin(t * 9) * 20] }) });
    camKeys(t, [[1.7, 420, 760, 0.95], [K[0], 440, 760, 1.0]]);
  } else if (t < K[1]) { // 1: bag tears
    const x = lerp(420, 480, clamp((t - K[0]) / (REISST - K[0]))), torn = t > REISST;
    let mid = chr(x, GROUND + 15, 0.62, { ...DU, eyes: torn ? 'wide' : 'happy', mouth: torn ? 'o' : 'smile', walk: torn ? null : t * 8, armR: [25, 10], propR: bagProp(torn), armL: torn ? [60, 90] : [15, 10] });
    if (torn) { const k = t - REISST; for (let i = 0; i < 10; i++) { const fx = x + 120 + (rnd(i) - 0.5) * 260 * Math.min(1, k * 2), fy = Math.min(GROUND + 20 - rnd(i + 4) * 30, 960 + 1600 * k * k); mid = junk(i, fx, fy, rnd(i + 2) * 360 * Math.min(k, 0.4)) + mid; }
      if (k < 0.8) mid += burst(x + 180, 860, 110) + `<text x="${x + 180}" y="880" text-anchor="middle" font-family="AB" font-size="52" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">RATSCH!</text>`;
      if (k > 0.3 && k < 0.4) sh = REISST + 0.3; }
    s = worldA(t, { mid });
    camKeys(t, [[K[0], 440, 760, 1.0], [REISST, 520, 800, 1.15], [K[1], 520, 820, 1.2]]);
  } else if (t < K[2]) { // 2: spaghetti socks
    const x = 480;
    let mid = ''; for (let i = 0; i < 10; i++) if (i % 5 !== 4) mid += junk(i, x + 120 + (rnd(i) - 0.5) * 260, GROUND + 20 - rnd(i + 4) * 30, rnd(i + 2) * 144);
    mid += chr(x, GROUND + 15, 0.62, { ...DU, eyes: t > SOCK ? 'x' : 'wide', mouth: 'frown', armR: [25, 10], propR: bagProp(true), armL: [60, 90], look: [0.3, 1] });
    mid += spaghetti(x - 26, GROUND + 5, 0.55) + spaghetti(x + 30, GROUND + 8, 0.55) + stink(x, GROUND - 30, t, 3);
    s = worldA(t, { mid });
    if (t < N9 - 0.1) camKeys(t, [[K[1], 520, 820, 1.2], [N9 - 0.1, 500, 860, 1.3]]); else camKeys(t, [[N9 - 0.1, 480, 1010, 2.3], [K[2], 480, 1010, 2.6]]);
  } else if (t < K[3]) { // 3: bin is full, jump, stuck
    const walkEnd = SPRING - 0.05, jumpEnd = SPRING + 0.55, sinkA = STECKT - 0.05, sinkB = STECKT + 0.35;
    let x, y, o = { ...DU, armR: [25, 10], armL: [20, 10], eyes: 'normal', mouth: 'frown' }, inBin = false, over = undefined;
    if (t < walkEnd) { const k = clamp((t - K[2]) / (walkEnd - K[2])); x = lerp(480, B9 - 230, k); y = GROUND + 15; o.walk = t * 9; o.eyes = t > VOLL ? 'angry' : 'normal'; o.propR = bagProp(true); }
    else if (t < jumpEnd) { const k = clamp((t - walkEnd) / (jumpEnd - walkEnd)); x = lerp(B9 - 230, B9, k); y = lerp(GROUND + 15, GROUND - 340, k) - Math.sin(k * Math.PI) * 260; o.armL = [160, 10]; o.armR = [160, 10]; o.mouth = 'grin'; o.eyes = 'happy'; }
    else if (t < sinkA) { x = B9; y = GROUND - 340 + Math.sin((t - jumpEnd) * 12) * 6; o.armL = [120, 30]; o.armR = [120, 30]; o.mouth = 'grin'; o.eyes = 'happy'; o.legSpread = 20; }
    else { const k = clamp((t - sinkA) / (sinkB - sinkA)); x = B9; y = lerp(GROUND - 340, GROUND - 120, ease(k)); o.armL = [150, 20]; o.armR = [150, 20]; o.eyes = 'wide'; o.mouth = 'o'; inBin = true;
      over = [[-70, -350, -15], [40, -370, 10], [-10, -420, 4], [80, -330, 20]].map(([dx, dy, r], i) => trashBag(B9 + dx + (i % 2 ? 1 : -1) * k * 260, GROUND + dy - Math.sin(k * Math.PI) * 300 + k * k * 380, 0.9, r + k * 200)).join(''); }
    s = worldA(t, { over9: inBin ? '' : undefined });
    s += chr(x, y, 0.62, o) + front9() + (over || '');
    if (t > sinkA && t < sinkB + 0.5) s += burst(B9 + 170, GROUND - 420, 100) + `<text x="${B9 + 170}" y="${GROUND - 400}" text-anchor="middle" font-family="AB" font-size="50" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">PLUMPS!</text>`;
    if (t > sinkB) sh = sinkB;
    camKeys(t, [[K[2], 700, 800, 0.85], [VOLL, 1000, 760, 0.9], [SPRING, 1150, 680, 0.95], [STECKT, B9, 640, 1.05], [K[3], B9, 640, 1.1]]);
  } else if (t < K[4]) { // 4: caretaker + fine
    const hx = lerp(1900, B9 + 330, ease(clamp((t - K[3]) / (FALSCH - K[3] - 0.2)))), slap = t > N85 + 0.15;
    s = worldA(t, { over9: '' });
    s += bin(B9, GROUND + 10, 1, { part: 'back', lid: 70 });
    s += chr(B9, GROUND - 120, 0.62, { ...DU, eyes: slap ? 'closed' : 'wide', mouth: slap ? 'frown' : 'o', armL: [150, 20], armR: slap ? [60, 120] : [150, 20], look: [0.8, 0] });
    if (slap) s += g(`translate(${B9 + 10} ${GROUND + 10 - 505})`, ticket(-8));
    s += front9();
    const hmo = { ...HM, flip: true, walk: t < FALSCH - 0.2 ? t * 8 : null, eyes: t > FALSCH ? 'angry' : 'normal', mouth: t > FALSCH ? 'teeth' : 'frown', armR: [20, 10], armL: [20, 10] };
    if (t > FALSCH - 0.2 && !slap) { hmo.armL = [150, 20]; hmo.propL = g('scale(-1 1)', ticket(0)); }
    if (slap && t < N85 + 0.6) hmo.armL = [95, 10];
    s += chr(hx, GROUND + 15, 0.58, hmo);
    if (t > N85 + 0.15 && t < N85 + 0.7) s += burst(B9 + 10, GROUND - 440, 80, '#fff');
    if (slap) sh = N85 + 0.15, shA = 12;
    if (t < FALSCH) camKeys(t, [[K[3], 1350, 680, 0.85], [FALSCH, 1380, 700, 0.95]]);
    else if (t < N85) camKeys(t, [[FALSCH, B9 + 300, 560, 1.5], [N85, B9 + 290, 560, 1.6]]);
    else camKeys(t, [[N85, B9 + 10, 760 - 330, 2.2], [K[4], B9 + 10, 440, 2.0]]);
  } else if (t < ROLLT) { // 5: raccoons + start of 6 in the yard
    const pop = (i) => i === 0 ? clamp((t - WASCH + 0.3) / 0.6) : clamp((t - FAM + 0.2 - (i - 1) * ((N11 - FAM + 0.4) / 10)) / 0.35);
    s = worldA(t, { over9: '' });
    s += g(`translate(${B9} ${GROUND + 10})`, duPack(t, { ticket: true, pop, racc: 11, eyes: t > KOPF ? 'x' : 'wide', mouth: t > KOPF ? 'frown' : 'o' }));
    if (t < K[5]) { const k = clamp((t - K[4]) / 3); /* caretaker walks off */ s += chr(lerp(B9 + 330, 2100, k), GROUND + 15, 0.58, { ...HM, walk: t * 8, eyes: 'normal', mouth: 'smirk' }); }
    if (t < KOPF) camKeys(t, [[K[4], B9, 640, 1.0], [WASCH, B9, 560, 1.2], [KOPF, B9, 500, 1.4]]);
    else if (t < K[5]) camKeys(t, [[KOPF, B9, 500, 1.4], [FAM, B9, 520, 1.0], [N11, B9, 470, 0.74], [K[5], B9, 470, 0.74]]);
    else camKeys(t, [[K[5], B9, 470, 0.74], [ROLLT, B9 + 60, 500, 0.74]]);
  } else if (t < BERGAB - 0.1) { // 6a: bin starts rolling in the yard
    const k = t - ROLLT, x = B9 + k * k * 500;
    s = worldA(t, { no9: true });
    s += g(`translate(${x} ${GROUND + 10}) rotate(${-6 * Math.min(1, k * 3)})`, duPack(t, { ticket: true, wheel: k * k * 6 }));
    s += motionLines(x - 220, GROUND - 400, 120 * Math.min(1, k * 2), 5, -1);
    camKeys(t, [[ROLLT, B9 + 60, 500, 0.74], [BERGAB, B9 + 300, 500, 0.74]]);
  } else if (t < TWIST) { // 6b: downhill street (same as the loop shot)
    s = endScene(t - TOT);
    sh = N48; shA = 8;
  } else if (t < FRAGE) { // TWIST: your own bin was empty the whole time
    const lid = clamp((t - LEER + 0.2) / 0.4) * 75;
    const inside = t > LEER - 0.2 ? `<path d="M-120 -320 L-100 -300 M120 -320 L80 -290 M-120 -320 Q0 -300 120 -320" stroke="#ddd" stroke-width="4" fill="none"/>` : '';
    s = worldA(t, { no9: true, lid7: lid, in7: inside });
    if (t > LEER) { const p = 1 + 0.08 * Math.sin(t * 9); s += `<ellipse cx="${B7}" cy="${GROUND - 95}" rx="${120 * p}" ry="${140 * p}" fill="none" stroke="#e3262f" stroke-width="9"/>`; s += `<text x="${B7}" y="${GROUND - 300}" text-anchor="middle" font-size="60">🕸️</text>`; }
    if (t < DEINE - 0.1) camKeys(t, [[TWIST, 900, 760, 0.85], [NICHT, 900, 760, 0.85], [DEINE - 0.1, 800, 820, 0.95]]);
    else camKeys(t, [[DEINE - 0.1, B7, 900, 1.8], [LEER, B7, 900, 2.2], [FRAGE, B7, 900, 2.35]]);
    if (t > LEER) sh = LEER, shA = 6;
  } else { s = endScene(t - TOT); }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}

// ================= OVERLAY =================
const TITLES = ['🛍️ BEUTEL REISST', '🍝 SPAGHETTI-SOCKEN', '🗑️ BIS ZUM BAUCH', '📝 FALSCH GETRENNT', '🦝 WASCHBÄR-FAMILIE', '💨 TONNE ROLLT BERGAB'];
function ov(t) {
  const o = makeOverlay();
  let n = 0; K.forEach((k, i) => { if (t >= k && t < FRAGE) n = i + 1; }); if (t >= FRAGE || t < 1.7) n = 6;
  const cells = [0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const at = n && t >= 1.7 && t < FRAGE ? K[n - 1] : 0, kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>KATASTROPHE</span><div class="cells">${cells}</div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>KATASTROPHE</small>${n}/6</div>`);
  if (t < 1.7) o.h.push(`<div class="ffw">🔜 4 MINUTEN SPÄTER</div>`);
  if (t >= 1.7 && t < 2.5) o.h.push(`<div class="rew" style="opacity:${1 - (t - 1.7) / 0.8 * 0.6}">⏪ 4 MINUTEN VORHER</div>`);
  for (let i = 0; i < 6; i++) { const a = K[i], b = i < 5 ? K[i + 1] : TWIST; if (t >= a && t < b) o.h.push(`<div class="kat" style="transform:translateX(-50%) rotate(-2deg) scale(${eob((t - a) / 0.3)})"><b>#${i + 1}</b>${TITLES[i]}</div>`); }
  if (t >= N9 && t < K[2]) o.h.push(`<div class="calc" style="border-color:#7fbf3f;transform:scale(${eob((t - N9) / 0.3)})">🍝 Haltbar bis: <b style="color:#e3262f">vor 9 Tagen</b></div>`);
  if (t >= N85 && t < K[4]) o.h.push(`<div class="calc" style="border-color:#e3262f;transform:scale(${eob((t - N85) / 0.3)})">Restmüll falsch getrennt: <b style="color:#e3262f">85,00 €</b></div>`);
  if (t >= WASCH && t < K[5]) { const c = t < FAM ? 1 : 1 + Math.round(10 * clamp((t - FAM + 0.2) / (N11 - FAM + 0.4))); o.chip(t, WASCH, K[5], 'WASCHBÄREN AUF DIR', `🦝 ${c}`, { cls: 'red', top: 430, left: 40 }); }
  if (t >= N48 && t < TWIST) { const v = Math.round(48 * ease((t - N48) / 0.8)); o.h.push(`<div class="views" style="border-color:#ffd21a">💨 ${v} km/h<br><small>erlaubt: 30 · Fahrer: du (in Unterhose)</small></div>`); }
  o.stamp(t, LEER, FRAGE, 'LEER. DIE GANZE ZEIT.', { left: 40, top: 860, size: 50 });
  if (t >= FRAGE + 0.2) { const k = eob((t - FRAGE - 0.2) / 0.35);
    o.h.push(`<div class="nums" style="transform:translateX(-50%) scale(${k})">${[1, 2, 3, 4, 5, 6].map(i => `<span>${i}</span>`).join('')}</div>`);
    o.h.push(`<div class="pillx" style="top:520px;transform:scale(${k})">Ab welcher Nummer wärst DU wieder ins Bett? 👇</div>`); }
  finishOverlay(t, o, [1.7, K[0], K[1], N9 - 0.1, K[2], K[3], FALSCH, N85, K[4], BERGAB - 0.1, TWIST, DEINE - 0.1, FRAGE], [REISST + 0.3, STECKT + 0.35, N85 + 0.15, LEER]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
