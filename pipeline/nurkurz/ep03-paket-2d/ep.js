// ================= NUR KURZ… 03: Paket beim Nachbarn holen (2D cartoon) =================
RED = new Set(['paket', 'nachbarn', 'schiefgehen', 'bademantel', 'hüfte', '40', 'minuten', 'dackel', 'beißt', 'unterhose', 'weitergegeben', '5', 'stock', 'aufzug', 'stecken', '2', 'stunden', 'ausweis', '17', 'unterschriften', '62', 'kilo', 'rücken', 'knackt', 'beste', 'fußmatte', 'katzenstreu', 'nummer', 'bett', 'kommentare']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const K = [L[1], L[2], L[3], L[4], L[5], L[6]], TWIST = L[7], FRAGE = L[8], TOT = TIM.total;
const BADE = w(1, 4), HUEFTE = w(1, 8), N40 = w(1, 9), DACKEL = w(2, 2), BEISST = w(2, 3), UHOSE = w(2, 7),
  WEITER = w(3, 2), N5 = w(3, 3), AUFZUG = w(4, 2), STECKEN = w(4, 4), MITD = w(4, 6), N2 = w(4, 7),
  OBEN = w(5, 1), AUSWEIS = w(5, 6), N17 = w(5, 7), N62 = w(6, 4), RUECKEN = w(6, 7), KNACKT = w(6, 8),
  BESTE = w(7, 2), DEIN = w(7, 3), FUSS = w(7, 11), KATZ = w(7, 14);
const GROUND = 1085, MYDOOR = 230, NBDOOR = 1250, LIFT = 740;

// ---------------- characters ----------------
const DU = { skin: '#f2c49b', top: '#ffffff', topStyle: 'tank', hairStyle: 'messy', shoes: '#2f6fd0' };
const NB = { skin: '#e8b48f', top: '#7fb6e0', topStyle: 'coat', sleeve: true, bottom: 'pants', pants: '#7fb6e0', hairStyle: 'bald', hair: '#999', stache: '#999', shoes: '#c04848', belly: 0.9 };
const NA = { skin: '#f0c8a8', top: '#9a5fb0', topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#4a3a5a', hairStyle: 'side', hair: '#d8d8d8', glasses: true, shoes: '#333' };

// ---------------- props ----------------
function dackel(x, y, s, t, o = {}) { // origin: feet centre, facing right; mouth at (175,-80)
  const wag = Math.sin(t * 18) * 18, run = o.run ? Math.sin(t * 30) * 14 : 0;
  return g(`translate(${x} ${y}) scale(${s * (o.flip ? -1 : 1)} ${s})`, `
  <g transform="rotate(${wag} -105 -70)"><path d="M-105 -70 Q-150 -100 -160 -140" stroke="${OL}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-105 -70 Q-150 -100 -160 -140" stroke="#9a5a2a" stroke-width="12" fill="none" stroke-linecap="round"/></g>
  ${[-70, -30, 50, 90].map((lx, i) => `<path d="M${lx} -40 L${lx + (i % 2 ? run : -run)} 0" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M${lx} -40 L${lx + (i % 2 ? run : -run)} 0" stroke="#8a4a1e" stroke-width="16" stroke-linecap="round"/>`).join('')}
  <ellipse cx="0" cy="-62" rx="118" ry="40" fill="#9a5a2a" stroke="${OL}" stroke-width="7"/>
  <ellipse cx="128" cy="-96" rx="44" ry="38" fill="#9a5a2a" stroke="${OL}" stroke-width="7"/>
  <path d="M150 -110 Q195 -100 190 -78 Q170 -66 140 -76Z" fill="#9a5a2a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  <ellipse cx="190" cy="-94" rx="11" ry="9" fill="${OL}"/>
  <path d="M106 -124 Q78 -110 86 -60 Q104 -66 116 -100Z" fill="#6a3a16" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  ${o.sleep ? `<path d="M128 -108 q10 6 20 0" stroke="${OL}" stroke-width="6" fill="none"/>` : `<circle cx="140" cy="-108" r="10" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="143" cy="-108" r="5" fill="${OL}"/>`}
  ${o.angry ? `<path d="M124 -128 L156 -118" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>` : ''}
  ${o.bite ? `<path d="M160 -80 l6 10 l6 -10 l6 10" stroke="#fff" stroke-width="5" fill="none"/>` : ''}
  <path d="M-60 -96 Q0 -106 60 -96" stroke="#e3262f" stroke-width="12" fill="none"/>`); }
// dog hanging from Du's boxers; (px,py) = bite point in world
function dogHang(px, py, s, t, o = {}) { const sw = Math.sin(t * (o.fast ? 14 : 4)) * (o.fast ? 14 : 6);
  return g(`translate(${px} ${py}) rotate(${-78 + sw}) scale(${s}) translate(-178 82)`, dackel(0, 0, 1, t, { bite: true, angry: !o.sleep, sleep: o.sleep })); }
function box(x, y, s, o = {}) { // y = bottom
  const big = o.big; const W = big ? 260 : 90, H = big ? 220 : 64;
  return g(`translate(${x} ${y}) rotate(${o.rot || 0}) scale(${s})`, `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" rx="6" fill="#c9965a" stroke="${OL}" stroke-width="${big ? 8 : 6}"/>
  <path d="M0 ${-H} V0" stroke="#a6743c" stroke-width="${big ? 22 : 10}"/><path d="M${-W / 2} ${-H} H${W / 2}" stroke="${OL}" stroke-width="4"/>
  ${big ? `<text x="-60" y="-120" text-anchor="middle" font-family="AB" font-size="54" fill="${OL}">62kg</text><g transform="translate(70 -70)" fill="${OL}"><ellipse cx="0" cy="10" rx="20" ry="16"/><circle cx="-20" cy="-14" r="8"/><circle cx="-6" cy="-22" r="8"/><circle cx="8" cy="-22" r="8"/><circle cx="21" cy="-14" r="8"/></g><path d="M-110 -60 h70 M-110 -40 h50" stroke="${OL}" stroke-width="5"/>` : `<rect x="-36" y="-50" width="30" height="20" fill="#fff" stroke="${OL}" stroke-width="3"/>`}
  ${o.torn ? `<path d="M${-W / 2 + 20} ${-H} l30 30 l30 -26 l30 30 l30 -30" stroke="${OL}" stroke-width="6" fill="#5a3a20"/>` : ''}`); }
function door(x, o = {}) { // x = left edge, door 300 wide, bottom = GROUND
  let s = `<rect x="${x - 25}" y="330" width="350" height="760" fill="#8a8a8a" stroke="${OL}" stroke-width="8"/>`;
  if (o.open) s += `<rect x="${x}" y="355" width="300" height="735" fill="#2e2620" stroke="${OL}" stroke-width="7"/><path d="M${x + 300} 355 L${x + 370} 330 L${x + 370} 1110 L${x + 300} 1090Z" fill="${o.col || '#7a4a2a'}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`;
  else s += `<rect x="${x}" y="355" width="300" height="735" rx="10" fill="${o.col || '#7a4a2a'}" stroke="${OL}" stroke-width="8"/><rect x="${x + 30}" y="420" width="240" height="280" rx="8" fill="${lc(o.col || '#7a4a2a', '#000000', 0.15)}" stroke="${OL}" stroke-width="5"/><rect x="${x + 30}" y="760" width="240" height="260" rx="8" fill="${lc(o.col || '#7a4a2a', '#000000', 0.15)}" stroke="${OL}" stroke-width="5"/><circle cx="${x + 260}" cy="730" r="16" fill="#e3b730" stroke="${OL}" stroke-width="6"/><circle cx="${x + 150}" cy="390" r="10" fill="#222" stroke="${OL}" stroke-width="4"/>`;
  s += `<rect x="${x + 70}" y="250" width="160" height="56" rx="8" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="${x + 150}" y="290" text-anchor="middle" font-family="IN" font-weight="900" font-size="30" fill="${OL}">${o.name || ''}</text>`;
  return s; }
function liftDoor(x, o = {}) { // centre x
  const op = o.open || 0;
  return `<rect x="${x - 170}" y="380" width="340" height="710" fill="#9aa4ae" stroke="${OL}" stroke-width="8"/><rect x="${x - 150}" y="400" width="300" height="690" fill="#3a3f45" stroke="${OL}" stroke-width="6"/>
  <rect x="${x - 150}" y="400" width="${150 - op * 140}" height="690" fill="#c9d1d9" stroke="${OL}" stroke-width="6"/><rect x="${x + op * 140}" y="400" width="${150 - op * 140}" height="690" fill="#c9d1d9" stroke="${OL}" stroke-width="6"/>
  <rect x="${x - 60}" y="300" width="120" height="60" rx="8" fill="#222" stroke="${OL}" stroke-width="5"/><text x="${x}" y="345" text-anchor="middle" font-family="AB" font-size="40" fill="#ff5a3a">${o.floor || 'EG'}</text>
  <rect x="${x + 190}" y="680" width="50" height="90" rx="6" fill="#ccc" stroke="${OL}" stroke-width="5"/><circle cx="${x + 215}" cy="725" r="14" fill="#ffd21a" stroke="${OL}" stroke-width="4"/>`; }
function hallway(o = {}) { // shared hallway: floor label o.fl
  let s = `<rect x="-900" y="-1400" width="3400" height="3000" fill="#f3e6b8"/>`;
  s += `<rect x="-900" y="820" width="3400" height="270" fill="#d9c58f"/><path d="M-900 820 H2500" stroke="${OL}" stroke-width="6"/>`;
  s += `<text x="${LIFT}" y="200" text-anchor="middle" font-family="AB" font-size="90" fill="#c9b47a">${o.fl || 'EG'}</text>`;
  s += door(MYDOOR - 150, { name: o.myName ?? 'DU', col: '#7a4a2a' });
  s += liftDoor(LIFT, { floor: o.fl || 'EG' });
  s += door(NBDOOR - 150, { name: o.nbName ?? 'NACHBAR', open: o.nbOpen, col: o.nbCol || '#2f5f8a' });
  s += `<path d="M-900 1085 H2500 V1700 H-900Z" fill="url(#tiles)" stroke="${OL}" stroke-width="8"/>`;
  // doormat + YOUR package (hidden punchline, visible from the start)
  if (!o.noMat) { s += `<path d="M${MYDOOR - 150} 1080 L${MYDOOR + 150} 1080 L${MYDOOR + 175} 1120 L${MYDOOR - 175} 1120Z" fill="#8a6a3a" stroke="${OL}" stroke-width="6"/><text x="${MYDOOR}" y="1112" text-anchor="middle" font-family="AB" font-size="26" fill="#5a3a1a">WELCOME</text>`;
    if (o.myPkg !== false) s += box(MYDOOR + 70, 1098, 0.9); }
  return s; }

// stairwell going down to the right
const SLOPE = 32, TN = Math.tan(SLOPE * D2R);
function stairs(x0, x1) { let s = `<rect x="${x0 - 900}" y="-3000" width="${x1 - x0 + 1800}" height="8000" fill="#efe2b0"/>`;
  const sy = x => GROUND + TN * x;
  let d = `M${x0 - 900} ${sy(x0 - 900)}`; for (let x = Math.floor((x0 - 900) / 80) * 80; x < x1 + 900; x += 80) d += ` H${x + 80} V${sy(x + 80)}`;
  d += ` V${sy(x1 + 900) + 3000} H${x0 - 900}Z`; s += `<path d="${d}" fill="#c4b08a" stroke="${OL}" stroke-width="7"/>`;
  for (let i = Math.floor(x0 / 1100); i <= x1 / 1100 + 1; i++) { const x = i * 1100; const fl = 5 - i; if (fl < 0 || fl > 5) continue;
    s += `<text x="${x}" y="${sy(x) - 600}" text-anchor="middle" font-family="AB" font-size="140" fill="#c9b47a">${fl === 0 ? 'EG' : fl + '.'}</text>`; }
  // handrail
  s += `<path d="M${x0 - 900} ${sy(x0 - 900) - 300} L${x1 + 900} ${sy(x1 + 900) - 300}" stroke="#6a4a2a" stroke-width="16"/>`;
  return s; }

// elevator interior
function liftIn(t, o = {}) { let s = `<rect x="-900" y="-1400" width="3000" height="3200" fill="#2a2d31"/>`;
  s += `<rect x="40" y="180" width="640" height="910" fill="#b8c0c8" stroke="${OL}" stroke-width="10"/>`;
  for (let x = 120; x < 680; x += 120) s += `<path d="M${x} 180 V1090" stroke="#9aa3ad" stroke-width="6"/>`;
  s += `<rect x="40" y="680" width="640" height="18" fill="#8a929b" stroke="${OL}" stroke-width="5"/>`;
  const on = o.flicker ? (Math.sin(t * 47) > 0.2 ? 1 : 0.25) : 1;
  s += `<rect x="230" y="190" width="260" height="34" rx="10" fill="${on > 0.5 ? '#fff8c8' : '#555'}" stroke="${OL}" stroke-width="5"/>`;
  if (o.dark) s += `<rect x="40" y="180" width="640" height="910" fill="#000" opacity="${o.dark}"/>`;
  s += `<rect x="560" y="420" width="90" height="230" rx="8" fill="#cfd5db" stroke="${OL}" stroke-width="5"/>`;
  ['5', '4', '3', '2', '1', 'E'].forEach((n, i) => s += `<circle cx="605" cy="${445 + i * 36}" r="14" fill="${o.btn === n ? '#ffd21a' : '#eee'}" stroke="${OL}" stroke-width="3"/><text x="605" y="${452 + i * 36}" text-anchor="middle" font-family="IN" font-weight="900" font-size="16">${n}</text>`);
  s += `<rect x="290" y="250" width="140" height="60" rx="6" fill="#222" stroke="${OL}" stroke-width="5"/><text x="360" y="295" text-anchor="middle" font-family="AB" font-size="40" fill="#ff5a3a">${o.floor ?? '2½'}</text>`;
  s += `<path d="M-900 1085 H2100 V1800 H-900Z" fill="#5a5f66" stroke="${OL}" stroke-width="8"/>`;
  if (o.music) for (let i = 0; i < 5; i++) { const k = ((t * 0.5 + i * 0.2) % 1); s += `<text x="${110 + i * 110 + Math.sin(t * 3 + i) * 20}" y="${640 - k * 380}" font-size="64" opacity="${1 - k}" fill="${OL}">${i % 2 ? '♪' : '♫'}</text>`; }
  return s; }

// END IMAGE (= first frame, loop): Du flat under the giant box in the ground floor hallway, dog still attached
function endImage(t) {
  let s = hallway({});
  const FX = MYDOOR + 800;
  s += chr(FX, GROUND + 30, 0.62, { ...DU, tilt: -86, eyes: 'x', mouth: 'o', armL: [170, 10], armR: [120, 40] });
  s += box(FX - 230, GROUND + 22, 1.1, { big: true, rot: -4 });
  s += dogHang(FX + 60, GROUND - 40, 0.42, t, { sleep: true });
  s += `<text x="${FX - 560}" y="${GROUND - 260 - Math.sin(t * 3) * 8}" font-family="AB" font-size="54" fill="${OL}">z</text><text x="${FX - 520}" y="${GROUND - 330 - Math.sin(t * 3 + 1) * 8}" font-family="AB" font-size="70" fill="${OL}">Z</text>`;
  camKeys(0, [[0, MYDOOR + 440, 820, 0.82]]);
  return s; }

// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 22;
  CAM.rot = 0;
  if (t < 1.7) { s = endImage(t); }
  else if (t < K[0]) { // hook: walk from your door to neighbour's door
    const k = clamp((t - 1.7) / (K[0] - 0.6 - 1.7)), x = lerp(MYDOOR + 100, NBDOOR - 260, ease(k));
    s = hallway({}) + chr(x, GROUND + 15, 0.62, { ...DU, eyes: 'happy', mouth: 'grin', walk: k < 1 ? t * 9 : null, armL: [20, 10], armR: k < 1 ? [20, 10] : [100, 110] });
    if (t > K[0] - 0.5) s += `<text x="${NBDOOR - 60}" y="600" font-family="AB" font-size="50" fill="${OL}">KLOPF</text>`;
    camKeys(t, [[1.7, MYDOOR + 440, 820, 0.82], [K[0] - 0.4, NBDOOR - 300, 800, 0.95]]);
  } else if (t < K[1]) { // 1: bathrobe + hip talk 40 minutes
    const bored = clamp((t - HUEFTE) / (N40 - HUEFTE + 0.6));
    const nbo = { ...NB, flip: true, eyes: 'happy', mouth: Math.sin(t * 22) > 0 ? 'o' : 'grin', armL: [60 + Math.sin(t * 6) * 40, 60], armR: t > HUEFTE ? [30, 110] : [20, 10] };
    s = hallway({ nbOpen: true });
    s += chr(NBDOOR - 290, GROUND + 15, 0.62, { ...DU, eyes: bored > 0.85 ? 'x' : bored > 0.3 ? 'closed' : 'normal', mouth: bored > 0.3 ? 'frown' : 'smile', look: [1, 0], sweat: bored > 0.5, headTilt: bored * 25, tilt: bored * 6, armL: [12, 10], armR: [12, 10] });
    if (bored > 0.6) { const c = (bored - 0.6) / 0.4; s += `<path d="M${NBDOOR - 420} ${GROUND - 560} l${-80 * c} ${-80 * c} M${NBDOOR - 420} ${GROUND - 560} l${-110 * c} 0 M${NBDOOR - 420} ${GROUND - 560} l0 ${-110 * c} M${NBDOOR - 420 - 50 * c} ${GROUND - 560} q${-10 * c} ${-40 * c} 0 ${-50 * c} q${30 * c} 0 ${50 * c} 0" stroke="#eee" stroke-width="4" fill="none"/>`; }
    s += chr(NBDOOR, GROUND + 15, 0.66, nbo);
    // speech bubble with hip X-ray
    if (t > HUEFTE - 0.2) { const k = eob((t - HUEFTE + 0.2) / 0.3);
      s += g(`translate(${NBDOOR + 60} ${GROUND - 690}) scale(${k})`, `<path d="M-150 -120 H150 Q180 -120 180 -90 V60 Q180 90 150 90 H20 L-40 140 L-20 90 H-150 Q-180 90 -180 60 V-90 Q-180 -120 -150 -120Z" fill="#fff" stroke="${OL}" stroke-width="7"/>
      <rect x="-140" y="-95" width="280" height="160" rx="8" fill="#1a2a3a"/><path d="M-60 -60 Q0 -90 60 -60 Q80 0 30 20 L40 60 M-60 -60 Q-80 0 -30 20 L-40 60" stroke="#dfe9f2" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="30" cy="20" r="18" fill="none" stroke="#e3262f" stroke-width="6"/>`); }
    if (t > BADE && t < BADE + 0.6) s += burst(NBDOOR + 160, GROUND - 640, 70, '#fff');
    if (t < BADE) camKeys(t, [[K[0], NBDOOR - 300, 800, 0.95], [BADE, NBDOOR - 120, 780, 1.0]]);
    else if (t < N40) camKeys(t, [[BADE, NBDOOR - 120, 780, 1.0], [HUEFTE, NBDOOR - 100, 700, 1.1], [N40, NBDOOR - 140, 700, 1.1]]);
    else camKeys(t, [[N40, NBDOOR - 320, 640, 1.6], [K[1], NBDOOR - 320, 640, 1.7]]);
  } else if (t < K[2]) { // 2: dachshund bites into your boxers
    const dx = DACKEL - 0.1, bite = BEISST;
    s = hallway({ nbOpen: true });
    s += chr(NBDOOR + 40, GROUND + 15, 0.66, { ...NB, flip: true, eyes: 'happy', mouth: 'grin', armL: [20, 10], armR: [20, 10] });
    let du = { ...DU, look: [1, 1], eyes: t > bite ? 'wide' : 'closed', mouth: t > bite ? 'scream' : 'frown', armL: t > bite ? [165, 20] : [12, 10], armR: t > bite ? [165, 20] : [12, 10] };
    const jump = t > bite ? Math.abs(Math.sin((t - bite) * 9)) * 60 * Math.max(0, 1 - (t - bite) / 1.6) : 0;
    const duX = NBDOOR - 290, duY = GROUND + 15 - jump;
    if (t < bite) { const k = clamp((t - dx) / (bite - dx)); s += chr(duX, duY, 0.62, du) + dackel(lerp(NBDOOR + 60, duX + 120, k), GROUND + 10, 0.55, t, { flip: true, run: true, angry: true }); if (t > dx) s += motionLines(lerp(NBDOOR + 60, duX + 120, k) + 120, GROUND - 40, 120, 3, 1); }
    else { s += chr(duX, duY, 0.62, du) + dogHang(duX + 30, duY - 135, 0.5, t, { fast: true });
      if (t < bite + 0.7) s += burst(duX + 150, duY - 300, 80) + `<text x="${duX + 150}" y="${duY - 285}" text-anchor="middle" font-family="AB" font-size="44" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">SCHNAPP!</text>`;
      sh = bite; shA = 14; }
    if (t < UHOSE) camKeys(t, [[K[1], NBDOOR - 200, 760, 0.95], [bite, NBDOOR - 260, 860, 1.15]]);
    else camKeys(t, [[UHOSE, NBDOOR - 260, 960, 1.7], [K[2], NBDOOR - 260, 960, 1.8]]);
  } else if (t < K[3]) { // 3: package passed on – 5th floor
    s = hallway({ nbOpen: true });
    s += chr(NBDOOR + 40, GROUND + 15, 0.66, { ...NB, flip: true, eyes: 'happy', mouth: 'smirk', armL: t > N5 - 0.3 ? [175, 0] : [60, 100], armR: [20, 10] });
    const duX = NBDOOR - 290; s += chr(duX, GROUND + 15, 0.62, { ...DU, eyes: 'wide', mouth: t > N5 ? 'scream' : 'o', look: [0.5, -1], armL: [40, 20], armR: [40, 20] }) + dogHang(duX + 30, GROUND - 120, 0.5, t);
    if (t > N5 - 0.3) { const k = eob((t - N5 + 0.3) / 0.35); s += g(`translate(${NBDOOR - 120} ${GROUND - 900}) scale(${k})`, `<path d="M0 120 V-60 M-60 0 L0 -70 L60 0" stroke="${OL}" stroke-width="40" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 120 V-60 M-60 0 L0 -70 L60 0" stroke="#e3262f" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); }
    if (t < N5) camKeys(t, [[K[2], NBDOOR - 140, 780, 1.0], [N5, NBDOOR - 140, 740, 0.95]]);
    else camKeys(t, [[N5, NBDOOR - 140, 740, 0.95], [K[3], NBDOOR - 140, 400, 0.8]]);
  } else if (t < K[4]) { // 4: elevator stuck, 2 hours
    const stuck = t > STECKEN, aged = clamp((t - N2) / 0.8);
    s = liftIn(t, { flicker: stuck && t < STECKEN + 1.2, music: t > MITD - 0.4, btn: '5', floor: stuck ? '2½' : (t < AUFZUG ? 'EG' : '1') });
    const du = { ...DU, eyes: aged > 0.5 ? 'closed' : stuck ? 'wide' : 'normal', mouth: aged > 0.5 ? 'frown' : stuck ? 'o' : 'smile', armL: [12, 10], armR: [12, 10], hair: lc('#5a3820', '#cfcfcf', aged), stache: aged > 0.3 ? lc('#5a3820', '#cfcfcf', aged) : null, tilt: aged * -4 };
    const y = GROUND + 15 + (stuck && t < STECKEN + 0.4 ? -40 * Math.sin((t - STECKEN) * 8) : 0);
    s += chr(300, y, 0.62, du) + dogHang(330, y - 135, 0.5, t, { sleep: aged > 0.5 });
    if (aged > 0.5) s += `<path d="M300 ${GROUND - 120} q40 60 0 100" stroke="#cfcfcf" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    if (stuck && t < STECKEN + 0.7) s += burst(470, 420, 80) + `<text x="470" y="436" text-anchor="middle" font-family="AB" font-size="44" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">RUMS!</text>`;
    if (stuck) { sh = STECKEN; shA = 22; }
    if (aged > 0.5) s += `<text x="420" y="${560 - Math.sin(t * 3) * 10}" font-family="AB" font-size="70" fill="${OL}">Z z</text>`;
    camKeys(t, [[K[3], 360, 640, 1.0], [STECKEN, 360, 640, 1.0], [N2, 330, 760, 1.2], [K[4], 330, 760, 1.25]]);
  } else if (t < K[5]) { // 5: 5th floor: ID + 17 signatures
    s = hallway({ fl: '5. OG', myName: 'MÜLLER', nbName: 'OBEN', nbOpen: true, nbCol: '#6a8a3a', noMat: true });
    const duX = NBDOOR - 290, sign = t > N17;
    s += chr(NBDOOR + 40, GROUND + 15, 0.62, { ...NA, flip: true, eyes: 'angry', mouth: 'frown', armL: [80, 30], armR: [20, 10] });
    const du = { ...DU, hair: '#cfcfcf', eyes: t > AUSWEIS ? 'wide' : 'normal', mouth: 'o', look: [1, 0], armL: t > AUSWEIS && !sign ? [30, 120] : [12, 10], armR: sign ? [80, 40 + Math.sin(t * 40) * 25] : t > AUSWEIS ? [30, 120] : [12, 10] };
    s += chr(duX, GROUND + 15, 0.62, du) + dogHang(duX + 30, GROUND - 120, 0.5, t);
    if (t > AUSWEIS && !sign) s += `<text x="${duX - 40}" y="${GROUND - 600}" font-family="AB" font-size="90" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">?!</text>`;
    // paper stack grows
    const n = sign ? Math.min(17, 1 + Math.floor((t - N17) * 7)) : 0;
    for (let i = 0; i < n; i++) s += `<rect x="${duX + 70 + (i % 2) * 6}" y="${GROUND - 300 - i * 9}" width="110" height="10" fill="#fff" stroke="${OL}" stroke-width="3"/>`;
    if (sign) s += `<rect x="${duX + 60}" y="${GROUND - 290}" width="130" height="290" fill="#9a7a5a" stroke="${OL}" stroke-width="5"/>`;
    if (t < AUSWEIS) camKeys(t, [[K[4], NBDOOR - 140, 780, 0.95], [AUSWEIS, NBDOOR - 140, 760, 1.0]]);
    else camKeys(t, [[AUSWEIS, NBDOOR - 200, 720, 1.25], [N17, NBDOOR - 180, 720, 1.25], [K[5], NBDOOR - 180, 760, 1.05]]);
  } else if (t < KNACKT) { // 6a: carry 62 kg down the stairs
    const u = t - K[5], x = 400 + u * 260, y = GROUND + TN * x;
    s = stairs(x - 1200, x + 1200);
    const bend = clamp((t - N62) / 1.5);
    s += chr(x, y + 10, 0.62, { ...DU, hair: '#cfcfcf', walk: t * 7, eyes: 'angry', mouth: 'teeth', sweat: true, armL: [160, 20], armR: [160, 20], tilt: 10 + bend * 14 });
    s += box(x + 20 + bend * 40, y - 330 + bend * 40, 1.0, { big: true, rot: 6 + bend * 10 });
    s += dogHang(x + 30, y - 120, 0.5, t);
    camKeys(t, [[K[5], x, y - 300, 0.85]]); CAM.rot = 0;
  } else if (t < TWIST) { // 6b: KNACK – collapse (end image)
    s = endImage(t);
    if (t < KNACKT + 0.7) s += burst(MYDOOR + 570, GROUND - 330, 90) + `<text x="${MYDOOR + 570}" y="${GROUND - 314}" text-anchor="middle" font-family="AB" font-size="48" fill="#e3262f" stroke="${OL}" stroke-width="5" paint-order="stroke">KNACK!</text>`;
    sh = KNACKT; shA = 26;
    camKeys(t, [[KNACKT, MYDOOR + 560, 880, 1.25], [TWIST, MYDOOR + 440, 820, 0.82]]);
  } else if (t < FRAGE) { // TWIST: your own package on your own doormat; big box = cat litter
    s = endImage(t);
    const spill = t > KATZ - 0.2;
    if (spill) { const k = clamp((t - KATZ + 0.2) / 0.8); for (let i = 0; i < 40; i++) s += `<circle cx="${MYDOOR + 570 + (rnd(i) - 0.5) * 520 * k}" cy="${GROUND + 10 - rnd(i + 3) * 30}" r="${6 + rnd(i + 7) * 6}" fill="#e9e3d2" stroke="${OL}" stroke-width="2"/>`;
      s += `<text x="${MYDOOR + 570}" y="${GROUND - 330}" text-anchor="middle" font-size="80">🐈</text>`; }
    if (t > FUSS - 0.1) { const p = 1 + 0.08 * Math.sin(t * 9); s += `<ellipse cx="${MYDOOR + 70}" cy="${1070}" rx="${80 * p}" ry="${60 * p}" fill="none" stroke="#e3262f" stroke-width="9"/>`; }
    if (t < DEIN) camKeys(t, [[TWIST, MYDOOR + 440, 820, 0.82], [DEIN, MYDOOR + 300, 900, 1.1]]);
    else if (t < KATZ - 0.3) camKeys(t, [[DEIN, MYDOOR + 90, 960, 2.0], [FUSS, MYDOOR + 70, 1000, 2.5], [KATZ - 0.3, MYDOOR + 70, 1000, 2.6]]);
    else camKeys(t, [[KATZ - 0.3, MYDOOR + 560, 900, 1.15], [FRAGE, MYDOOR + 440, 820, 0.82]]);
    if (t > FUSS) sh = FUSS, shA = 6;
  } else { s = endImage(t); }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}

// ================= OVERLAY =================
const TITLES = ['🛁 BADEMANTEL-VORTRAG', '🐕 DACKEL-ANGRIFF', '📦 WEITERGEGEBEN', '🛗 AUFZUG STECKT', '🪪 AUSWEIS-KONTROLLE', '🏋️ 62 KILO, 5 STOCK'];
function ov(t) {
  const o = makeOverlay();
  let n = 0; K.forEach((k, i) => { if (t >= k && t < FRAGE) n = i + 1; }); if (t >= FRAGE || t < 1.7) n = 6;
  const cells = [0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const at = n && t >= 1.7 && t < FRAGE ? K[n - 1] : 0, kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>KATASTROPHE</span><div class="cells">${cells}</div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>KATASTROPHE</small>${n}/6</div>`);
  if (t < 1.7) o.h.push(`<div class="ffw">🔜 3 STUNDEN SPÄTER</div>`);
  if (t >= 1.7 && t < 2.5) o.h.push(`<div class="rew" style="opacity:${1 - (t - 1.7) / 0.8 * 0.6}">⏪ 3 STUNDEN VORHER</div>`);
  for (let i = 0; i < 6; i++) { const a = K[i], b = i < 5 ? K[i + 1] : TWIST; if (t >= a && t < b) o.h.push(`<div class="kat" style="transform:translateX(-50%) rotate(-2deg) scale(${eob((t - a) / 0.3)})"><b>#${i + 1}</b>${TITLES[i]}</div>`); }
  if (t >= HUEFTE && t < K[1]) { const m = Math.round(40 * clamp((t - HUEFTE) / (N40 - HUEFTE + 0.3))); o.h.push(`<div class="calc" style="border-color:#1d3f8f">⏱ Hüft-Vortrag: <b style="color:#e3262f">${m} Minuten</b></div>`); }
  if (t >= N5 && t < K[3]) o.h.push(`<div class="calc" style="border-color:#e3262f;transform:scale(${eob((t - N5) / 0.3)})">📦 Dein Paket ist jetzt im: <b style="color:#e3262f">5. Stock</b></div>`);
  if (t >= N2 && t < K[4]) { const m = Math.round(120 * ease((t - N2) / 1.0)); o.h.push(`<div class="views" style="border-color:#ffd21a">⏱ ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:00 im Aufzug<br><small>Musik: dasselbe Lied · 74×</small></div>`); }
  if (t >= N17 && t < K[5]) { const c = Math.min(17, 1 + Math.floor((t - N17) * 7)); o.chip(t, N17, K[5], 'UNTERSCHRIFTEN', `✍️ ${c}/17`, { cls: 'red', top: 430, left: 40 }); }
  if (t >= AUSWEIS && t < N17) o.chip(t, AUSWEIS, N17, 'AUSWEIS', '🩲 keine Taschen', { cls: 'yel', top: 430, left: 40 });
  if (t >= N62 && t < TWIST) { const v = Math.round(62 * ease((t - N62) / 0.8)); o.h.push(`<div class="views" style="border-color:#e3262f">📦 ${v} kg<br><small>Rücken: ${t > KNACKT ? '❌ KNACK' : '⚠️ hält noch'}</small></div>`); }
  o.stamp(t, FUSS, KATZ - 0.2, 'DIE GANZE ZEIT. 📦', { left: 40, top: 860, size: 50 });
  if (t >= KATZ) o.chip(t, KATZ, FRAGE, 'DAS GROSSE PAKET', '🐈 62 kg KATZENSTREU', { cls: 'red', top: 430, left: 40 });
  if (t >= FRAGE + 0.2) { const k = eob((t - FRAGE - 0.2) / 0.35);
    o.h.push(`<div class="nums" style="transform:translateX(-50%) scale(${k})">${[1, 2, 3, 4, 5, 6].map(i => `<span>${i}</span>`).join('')}</div>`);
    o.h.push(`<div class="pillx" style="top:520px;transform:scale(${k})">Ab welcher Nummer wärst DU wieder ins Bett? 👇</div>`); }
  finishOverlay(t, o, [1.7, K[0], K[1], N40, K[2], UHOSE, K[3], N5, K[4], K[5], AUSWEIS, KNACKT, TWIST, DEIN, KATZ - 0.3, FRAGE], [BEISST, STECKEN, KNACKT, FUSS]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
