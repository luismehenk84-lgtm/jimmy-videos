// ================= PACKUNGSBEILAGE 01: MONTAG forte =================
RED = new Set(['montag', 'forte', '500', 'wecker', 'mundgeruch', 'zieht', 'aus', 'schützenkönig', 'katze', 'kündigt', 'dienstag', 'apotheker']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const N = [L[1], L[2], L[3], L[4], L[5]], FAST = L[6], TOT = TIM.total;
const GR = 1060;
const DU = { skin: '#f2c49b', top: '#ffffff', topStyle: 'tank', hairStyle: 'messy', shoes: '#2f6fd0' };
const paper = (x0, w0) => { let s = `<rect x="${x0}" y="-600" width="${w0}" height="2600" fill="#fbfaf6"/>`; for (let y = -560; y < 1900; y += 26) s += `<rect x="${x0 + 40}" y="${y}" width="${w0 - 80 - (y * 7 % 200)}" height="6" rx="3" fill="#e6e3da"/>`; return s; };
function pbox(x, y, s, r = 0) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M-200 -120 L-150 -170 H250 L200 -120Z" fill="#e8eef6" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M200 -120 L250 -170 V60 L200 110Z" fill="#cfd8e6" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
  <rect x="-200" y="-120" width="400" height="230" fill="#fff" stroke="${OL}" stroke-width="7"/><rect x="-200" y="40" width="400" height="40" fill="#1d6fd0"/><rect x="-200" y="80" width="400" height="30" fill="#ffd21a" stroke="${OL}" stroke-width="5"/>
  <text x="-170" y="-50" font-family="AB" font-size="62" fill="${OL}">MONTAG</text><text x="-170" y="0" font-family="IN" font-weight="900" font-size="40" fill="#1d6fd0">forte 500 mg</text><text x="-170" y="30" font-family="IN" font-weight="800" font-size="18" fill="#666">20 Filmtabletten</text>`); }
function chipLabel(txt, sub, col) { return `<g transform="translate(360 540)"><rect x="-250" y="-50" width="500" height="100" rx="16" fill="${col}" stroke="${OL}" stroke-width="7"/><text x="0" y="0" text-anchor="middle" font-family="AB" font-size="46" fill="#fff" stroke="${OL}" stroke-width="5" paint-order="stroke">${txt}</text><text x="0" y="36" text-anchor="middle" font-family="IN" font-weight="900" font-size="22" fill="#fff">${sub}</text></g>`; }
const moveBox = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, `<rect x="-60" y="-50" width="120" height="100" fill="#d9b98a" stroke="${OL}" stroke-width="6"/><path d="M-60 -10 H60" stroke="${OL}" stroke-width="4"/>`);
function cat(x, y, s, o = {}) { return g(`translate(${x} ${y}) scale(${s})`, `<ellipse cx="0" cy="-60" rx="70" ry="55" fill="#f2a65a" stroke="${OL}" stroke-width="6"/><path d="M60 -80 q60 -40 40 -110" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M60 -80 q60 -40 40 -110" fill="none" stroke="#f2a65a" stroke-width="8" stroke-linecap="round"/>
  <circle cx="-50" cy="-130" r="50" fill="#f2a65a" stroke="${OL}" stroke-width="6"/><path d="M-90 -160 L-86 -205 L-60 -175Z M-10 -160 L-14 -205 L-40 -175Z" fill="#f2a65a" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M-75 -135 l16 0 M-40 -135 l16 0" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M-58 -110 q8 8 16 0" stroke="${OL}" stroke-width="5" fill="none"/>
  ${o.letter ? `<g transform="translate(-130 -90) rotate(-10)"><rect x="-70" y="-50" width="140" height="100" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="0" y="8" text-anchor="middle" font-family="AB" font-size="22" fill="#e3262f">KÜNDIGUNG</text></g>` : ''}`); }
function calendar(x, y, s, txt) { return g(`translate(${x} ${y}) scale(${s})`, `<rect x="-160" y="-140" width="320" height="280" rx="12" fill="#fff" stroke="${OL}" stroke-width="8"/><rect x="-160" y="-140" width="320" height="80" rx="12" fill="#e3262f" stroke="${OL}" stroke-width="8"/><text x="0" y="40" text-anchor="middle" font-family="AB" font-size="70" fill="${OL}">${txt}</text>`); }

function frame(t) {
  let s = paper(-400, 1520), sh = -99, shA = 14;
  if (t < N[0]) { // the box
    const k = eob(t / 0.5); s += pbox(360, 760, 1.15 * k, Math.sin(t * 1.5) * 4);
    if (t > w(0, 8) - 0.2) s += g(`translate(560 1000)`, `<circle r="70" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M0 0 V-45 M0 0 L30 10" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><circle cx="-55" cy="-60" r="22" fill="#ffd21a" stroke="${OL}" stroke-width="6"/><circle cx="55" cy="-60" r="22" fill="#ffd21a" stroke="${OL}" stroke-width="6"/>`);
    camKeys(t, [[0, 360, 700, 1.0], [N[0], 360, 720, 1.1]]);
  } else if (t < N[1]) { // häufig: Mundgeruch
    s += chipLabel('HÄUFIG', 'kann bis zu 1 von 10 betreffen', '#1d6fd0');
    const k = (t - N[0]) % 1.0;
    s += chr(260, GR + 60, 0.58, { ...DU, eyes: 'normal', mouth: 'o', armL: [20, 10], armR: [20, 10] });
    s += g(`translate(${400 + k * 120} ${680 - k * 30}) scale(${0.6 + k * 0.6})`, `<path d="M-80 20 q-30-40 20-50 q10-40 60-25 q40-25 60 10 q40 10 20 45 q-10 30 -60 20 q-40 25-70 0 q-40 10-30 0z" fill="#9bd36a" stroke="${OL}" stroke-width="6" opacity=".85"/>`);
    s += `<g transform="translate(560 ${GR - 10})"><rect x="-30" y="-60" width="60" height="60" fill="#c96a3a" stroke="${OL}" stroke-width="6"/><path d="M0 -60 q${-60 * clamp((t - N[0]) / 1.2)} -40 ${-40 * clamp((t - N[0]) / 1.2)} -110" stroke="#4f8a3a" stroke-width="8" fill="none"/><circle cx="${-40 * clamp((t - N[0]) / 1.2)}" cy="-170" r="22" fill="#e3262f" stroke="${OL}" stroke-width="5"/></g>`;
    cam(360, 720, 1.0);
  } else if (t < N[2]) { // gelegentlich: neighbour moves out
    s += chipLabel('GELEGENTLICH', 'kann bis zu 1 von 100 betreffen', '#6a4ad8');
    const k = clamp((t - N[1]) / 2.6);
    s += `<rect x="40" y="560" width="300" height="500" fill="#e8b4a0" stroke="${OL}" stroke-width="7"/><rect x="140" y="860" width="100" height="200" fill="#8a4a2a" stroke="${OL}" stroke-width="6"/><rect x="380" y="560" width="300" height="500" fill="#b8d4a8" stroke="${OL}" stroke-width="7"/><rect x="480" y="860" width="100" height="200" fill="#8a4a2a" stroke="${OL}" stroke-width="6"/>`;
    s += chr(190, GR + 40, 0.42, { ...DU, eyes: 'normal', mouth: 'smile', armR: [150, 20] });
    s += chr(lerp(530, 900, k), GR + 40, 0.42, { skin: '#eab995', top: '#7a3a5a', topStyle: 'shirt', sleeve: true, bottom: 'pants', pants: '#333', hairStyle: 'bald', hair: '#888', glasses: true, eyes: 'wide', mouth: 'scream', walk: t * 16, armL: [80, 90], armR: [80, 90], propR: moveBox(-60, -40, 1) });
    s += motionLines(lerp(470, 840, k), GR - 200, 80, 4, -1);
    cam(360, 760, 0.95);
  } else if (t < N[3]) { // selten: Schützenkönig
    s += chipLabel('SELTEN', 'kann bis zu 1 von 1.000 betreffen', '#d88a1a');
    const k = eob((t - N[2] - 0.3) / 0.4);
    s += chr(360, GR + 60, 0.6, { ...DU, top: '#2f6b3a', topStyle: 'shirt', sleeve: true, eyes: 'happy', mouth: 'grin', armL: [150, 20], armR: [150, 20] });
    s += g(`translate(360 ${GR - 470}) scale(${k})`, `<path d="M-90 0 L-100 -90 L-50 -40 L0 -110 L50 -40 L100 -90 L90 0Z" fill="#ffd21a" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`);
    s += `<path d="M260 ${GR - 300} Q360 ${GR - 160} 460 ${GR - 300}" fill="none" stroke="#d6a632" stroke-width="14"/>` + [300, 360, 420].map((x, i) => `<circle cx="${x}" cy="${GR - 220 + (i === 1 ? 26 : 0)}" r="20" fill="#ffd84a" stroke="${OL}" stroke-width="5"/>`).join('');
    s += burst(140, 600, 80 * k, '#ffd21a', 10) + burst(590, 660, 60 * k, '#ff6b6b', 10);
    cam(360, 760, 1.0);
  } else if (t < N[4]) { // sehr selten: your cat quits
    s += chipLabel('SEHR SELTEN', 'kann bis zu 1 von 10.000 betreffen', '#e3262f');
    const k = clamp((t - w(4, 4) + 0.2) / 2.0);
    s += chr(230, GR + 60, 0.55, { ...DU, eyes: 'wide', mouth: 'o', armL: [60, 30], armR: [60, 30] });
    s += cat(lerp(500, 820, k), GR - 20, 1.1, { letter: k < 0.15 }) + (k < 0.15 ? '' : `<g transform="translate(330 900) rotate(-8)"><rect x="-80" y="-56" width="160" height="112" fill="#fff" stroke="${OL}" stroke-width="5"/><text x="0" y="-8" text-anchor="middle" font-family="AB" font-size="24" fill="#e3262f">KÜNDIGUNG</text><text x="0" y="24" text-anchor="middle" font-family="IN" font-weight="900" font-size="16" fill="${OL}">fristlos. Miau.</text></g>`);
    cam(360, 760, 1.0);
  } else if (t < FAST) { // overdose: Tuesday
    const k = eob((t - w(5, 2) + 0.1) / 0.35);
    s += `<rect x="-400" y="-600" width="1520" height="2600" fill="#1a1a2e"/>` + calendar(360, 640, 1.4 * Math.max(0.01, k), 'DIENSTAG');
    s += chr(360, GR + 150, 0.55, { ...DU, eyes: 'x', mouth: 'scream', armL: [170, 0], armR: [170, 0] });
    if (k > 0.1) sh = w(5, 2) - 0.1;
    cam(360, 760, 1.0);
  } else { // fast legal text
    let txt = ''; for (let i = 0; i < 30; i++) txt += `<text x="${40 + (i % 2) * 10}" y="${(i * 52 - (t - FAST) * 900) % 1600 + 300}" font-family="IN" font-weight="800" font-size="30" fill="#999">Zu Risiken und Nebenwirkungen lesen Sie die Packungsbeilage…</text>`;
    s += txt + pbox(360, 760, 1.15, Math.sin(t * 30) * 2) + chr(600, GR + 140, 0.35, { ...DU, eyes: 'x', mouth: 'o', armL: [20, 10], armR: [20, 10] });
    cam(360, 720, 1.1);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  const lv = t < N[0] ? 0 : t < FAST ? [1, 2, 3, 4, 5].filter((_, i) => t >= N[i]).length : 5;
  o.h.push(`<div class="prog"><span>💊 NEBENWIRKUNGEN</span><div class="cells">${[0, 1, 2, 3, 4].map(i => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div></div>`);
  o.h.push(`<div class="yr"><small>DOSIS</small>500<em>mg</em></div>`);
  if (t >= FAST + 0.6) o.h.push(`<div class="pillx" style="top:1000px;transform:scale(${eob((t - FAST - 0.6) / 0.3)})">Welche Nebenwirkung hattest DU schon? 👇</div>`);
  finishOverlay(t, o, [...N, FAST], [w(5, 2)]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
