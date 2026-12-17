// ---------- Teil 3 props ----------
const BD = t => Math.min(1.25, 0.35 + t * 0.03); // beard grows
function sqEarth(x, y, s, open = 0, foil = 0) { // square earth with two doors
  const r = 220;
  let o = `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="14" fill="#4aa3ff" stroke="${INK}" stroke-width="8"/>` +
    `<path d="M-200 -170 q60 -40 120 -10 q20 60 -40 90 q-60 0 -80 -80z M60 -190 q80 10 120 60 q-30 50 -90 20z M40 90 q90 -20 150 30 q-30 70 -110 60z M-190 110 q40 -10 70 30 q-20 50 -70 40z" fill="#5cc35a" stroke="${INK}" stroke-width="5"/>`;
  // doors: open like wardrobe doors
  o += `<rect x="-110" y="-150" width="220" height="300" fill="#1a2350" stroke="${INK}" stroke-width="5"/>`;
  if (open > 0) o += `<path d="M-60 -110 h120 M0 -110 v-20" stroke="#fff" stroke-width="5"/>` + [-40, 0, 40].map((hx, i) => g(`translate(${hx} -110) rotate(${Math.sin(i + x) * 8})`, `<path d="M0 0 l-24 20 h48z" fill="none" stroke="#fff" stroke-width="4"/>`)).join('') + `<text x="0" y="90" text-anchor="middle" font-family="AB" font-size="24" fill="#ffd21a">PLATZ FÜR</text><text x="0" y="122" text-anchor="middle" font-family="AB" font-size="24" fill="#ffd21a">8 MRD. JACKEN</text>`;
  const dw = 110 * (1 - open * 0.75);
  o += `<rect x="${-110 - (open > 0 ? dw * 0 + 110 - dw : 0) * 0 - (open > 0 ? dw : 0)}" y="-150" width="${dw}" height="300" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/><rect x="${open > 0 ? 110 : 110 - dw}" y="-150" width="${dw}" height="300" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
  if (open < 0.5) o += `<path d="M0 -150 V150" stroke="${INK}" stroke-width="6"/><circle cx="-14" cy="0" r="9" fill="${INK}"/><circle cx="14" cy="0" r="9" fill="${INK}"/>`;
  if (foil > 0) { // shrink-wrap foil with shine, peeled from bottom-right corner
    const p = 1 - foil; // p=1 fully covered
    o += `<path d="M${-r - 14} ${-r - 14} H${r + 14} V${-r - 14 + (2 * r + 28) * p} L${-r - 14 + (2 * r + 28) * p} ${r + 14} H${-r - 14}Z" fill="rgba(220,240,255,.55)" stroke="${INK}" stroke-width="4"/>` +
      `<path d="M-180 -120 l90 -90 M-150 -60 l140 -140" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`;
    if (foil > 0.02 && foil < 1) { const cx = -r - 14 + (2 * r + 28) * p, cy = -r - 14 + (2 * r + 28) * p; o += `<path d="M${r + 14} ${cy} L${cx} ${r + 14} L${cx + 60 * foil} ${cy + 60 * foil}Z" fill="rgba(235,248,255,.9)" stroke="${INK}" stroke-width="4"/>`; }
  }
  return g(`translate(${x} ${y}) scale(${s})`, o);
}
function dino(x, y, s, t, ph = 0, wrap = 0, flip = 1) { // manual-style T-Rex
  const b = Math.sin(t * 5 + ph) * 6, jaw = Math.max(0, Math.sin(t * 7 + ph)) * 14;
  let o = `<path d="M-120 -60 Q-220 -40 -260 -100 Q-180 -70 -110 -110 Q-60 -170 20 -170 L30 -230 Q40 -280 110 -280 H170 Q190 -270 190 -250 V-230 H120 L110 -215 Q90 -150 60 -110 Q60 -40 20 -20 L30 0 H60 M-60 -40 L-70 0 H-40" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M120 -230 H185 Q185 ${-215 + jaw} 170 ${-212 + jaw} H118Z" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="135" cy="-258" r="7" fill="${INK}"/>` +
    `<path d="M60 -150 l26 14 l-6 12 M70 -170 l26 10" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if (wrap > 0) o += `<path d="M-280 -300 H210 V10 H-280Z" fill="rgba(210,235,255,${0.45 * wrap})" stroke="${INK}" stroke-width="4" stroke-dasharray="14 8" opacity="${wrap}"/><path d="M-240 -260 l60 -30 M150 -40 l40 -30" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${wrap}"/>`;
  return g(`translate(${x} ${y + b}) scale(${s * flip} ${s})`, o);
}
function kommode(x, y, s, t, o = {}) {
  let k = `<rect x="-120" y="-150" width="240" height="140" fill="#f0e2c2" stroke="${INK}" stroke-width="6"/>` + [0, 1, 2].map(i => `<rect x="-106" y="${-140 + i * 44}" width="212" height="38" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="${-121 + i * 44}" r="6" fill="${INK}"/>`).join('') + `<path d="M-110 -10 v16 M110 -10 v16" stroke="${INK}" stroke-width="7"/>`;
  if (o.veil) k += `<path d="M-60 -150 q60 -60 120 0" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-60 -150 q-20 60 -10 110 M60 -150 q20 60 10 110" fill="none" stroke="#bbb" stroke-width="3" stroke-dasharray="6 5"/>`;
  return g(`translate(${x} ${y}) rotate(${o.tilt || 0}) scale(${s})`, k);
}
function nightstand(x, y, s, t) { const hop = Math.abs(Math.sin(t * 8)) * 16; return g(`translate(${x} ${y - hop}) scale(${s})`, `<rect x="-50" y="-90" width="100" height="84" fill="#f0e2c2" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-80" width="80" height="30" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-65" r="4" fill="${INK}"/><path d="M-44 -6 v12 M44 -6 v12" stroke="${INK}" stroke-width="5"/><path d="M-20 -94 q20 -30 40 0" fill="none" stroke="${INK}" stroke-width="4"/>`); }
function heartS(x, y, s) { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M0 12 C-30 -10 -24 -34 -8 -32 Q0 -30 0 -20 Q0 -30 8 -32 C24 -34 30 -10 0 12Z" fill="#e3262f" stroke="${INK}" stroke-width="4"/>`); }
function fragments(t, conv) { // earth pieces: scattered -> converge into a square grid
  let o = '';
  for (let i = 0; i < 64; i++) {
    const a = rnd(i) * Math.PI * 2, d = 160 + rnd(i + 9) * 260;
    const sx = 360 + Math.cos(a + t * 0.4 * (rnd(i + 3) - 0.5)) * d, sy = 700 + Math.sin(a + t * 0.4 * (rnd(i + 3) - 0.5)) * d;
    const gx = 360 - 210 + (i % 8) * 60, gy = 700 - 210 + Math.floor(i / 8) * 60;
    const k = ease(conv * 1.3 - rnd(i + 4) * 0.3);
    const x = lerp(sx, gx, k), y = lerp(sy, gy, k), r = lerp(t * 80 * (rnd(i + 5) - 0.5), 0, k);
    o += g(`translate(${x} ${y}) rotate(${r})`, `<path d="M-28 -26 L30 -28 L28 28 L-26 26Z" fill="${i % 3 ? '#4aa3ff' : '#5cc35a'}" stroke="${INK}" stroke-width="3"/>`);
  }
  return o;
}
function hammerKey(x, y, s, t) { return g(`translate(${x} ${y}) rotate(${-30 + Math.sin(t * 14) * 30}) scale(${s})`, allen(0, 0, 1)); }
// ================= FRAME =================
const CLIP = inner => `<defs><clipPath id="pc3"><rect x="36" y="336" width="648" height="728"/></clipPath></defs><g clip-path="url(#pc3)">${inner}</g>`;
function frame(t) {
  let s = '', sh = -99, shA = 10; const bd = BD(t);
  if (t < ECK) { // 11: rebuild the earth
    const conv = clamp((t - BAUEN) / (ECK - BAUEN + 0.3));
    let inner = SPACE + stars(t, 2) + fragments(t, conv);
    inner += g(`translate(${560 - conv * 40} ${980 + Math.sin(t * 2) * 10}) rotate(${Math.sin(t * 1.4) * 10})`, man(0, 0, 0.55, { armL: [40, 10], armR: [150, 20], beard: bd, sym: '!' }) + `<circle cx="0" cy="${-232 * 0.55}" r="${70 * 0.55}" fill="rgba(200,230,255,.35)" stroke="${INK}" stroke-width="5"/>`) + hammerKey(615 - conv * 40, 860, 0.9, t);
    if (t < 0.45) { sh = 0; shA = 28; inner += burst(360, 700, 120 + t * 700, '#ffd21a', 16); }
    s = page('11', t, CLIP(inner)); cam(360, 700, 1.04 - conv * 0.04);
  } else if (t < S12) { // square earth with two doors
    const k = t - ECK, pop = eob(k / 0.35), op = clamp((t - TUER) / 0.35);
    let inner = SPACE + stars(t, 4) + sqEarth(360, 680, pop * 1.0, op);
    inner += man(560, 1010, 0.6, { armL: [20, 10], armR: [160, 10], beard: bd, sym: t > TUER ? '!?' : '?' });
    if (k < 0.4) { sh = ECK; shA = 26; inner += burst(360, 680, 150 + k * 500, '#ffd21a', 14); }
    if (t > TUER && t < TUER + 0.35) { sh = TUER; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 720, 1.0 + k * 0.01);
  } else if (t < DINO) { // 12: pull off protective foil
    const pf = clamp((t - ZIEH) / (DINO - ZIEH + 0.2)) * 0.8;
    let inner = SPACE + stars(t, 6) + sqEarth(360, 680, 1, 0, 1 - pf * 0 + 0.0001 + pf) ;
    inner = SPACE + stars(t, 6) + sqEarth(360, 680, 1, 0, Math.max(0.01, pf));
    const hx = 360 + 234 - (468 + 28) * pf * 0.5, hy = 680 + 234 - 0;
    inner += man(600, 1010, 0.6, { armL: [120, 20], armR: [150, 30], beard: bd, sweat: 2 });
    inner += `<path d="M${600 - 50} ${1010 - 150} L${360 + 234 - 200 * pf} ${680 + 234 - 200 * pf}" stroke="${INK}" stroke-width="4" stroke-dasharray="6 6"/>`;
    s = page('12', t, CLIP(inner)); cam(360, 760, 1.05 + (t - S12) * 0.02);
  } else if (t < S13) { // dinosaurs under the foil, shrink-wrapped
    const k = t - DINO, wrap = t > SCHWEISS ? eob((t - SCHWEISS) / 0.3) : 0, rise = eob(k / 0.4);
    let inner = SPACE + stars(t, 8);
    // foil flies away
    inner += g(`translate(${360 + k * 400} ${600 - k * 300}) rotate(${k * 200})`, `<rect x="-200" y="-200" width="400" height="400" fill="rgba(220,240,255,.5)" stroke="${INK}" stroke-width="4"/>`);
    inner += sqEarth(360, 820, 0.95, 0);
    inner += dino(230, 640 + (1 - rise) * 200, 0.65, t, 0, wrap) + dino(490, 640 + (1 - rise) * 200, 0.55, t, 2, wrap, -1) + dino(370, 640 + (1 - rise) * 200, 0.4, t, 4, wrap);
    if (wrap > 0) inner += g(`translate(360 410) rotate(-4) scale(${wrap})`, `<rect x="-200" y="-30" width="400" height="60" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="AB" font-size="28" fill="${INK}">MHD: 66 MIO. J. V. CHR.</text>`);
    if (k < 0.45) { sh = DINO; shA = 30; inner += burst(360, 640, 160 + k * 600, '#ffd21a', 14); }
    if (t > SCHWEISS && t < SCHWEISS + 0.3) { sh = SCHWEISS; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 700, 1.0);
  } else if (t < JG) { // 13: get help
    const k = t - S13;
    let inner = SPACE + stars(t, 9) + sqEarth(360, 900, 0.7, 0) + dino(170, 760, 0.4, t, 1, 1) + dino(560, 760, 0.35, t, 3, 1, -1);
    inner += man(360, 746, 0.6, { armL: [170 + Math.sin(t * 9) * 15, 10], armR: [170 - Math.sin(t * 9) * 15, 10], beard: bd, sym: '!!' });
    inner += bubble(360, 420, 'HILFE! (FALLS VORHANDEN)', 470);
    if (t > HILFE) { sh = HILFE; shA = 16; }
    s = page('13', t, CLIP(inner)); cam(360, 680, 1.0 + k * 0.02);
  } else if (t < END) { // Jürgen + Kommode arrive, they have a child: a nightstand
    const k = t - JG, land = clamp((t - JG) / Math.max(0.4, KOMM - JG));
    const kx = lerp(-150, 300, ease(land)), ky = lerp(400, 960, ease(land));
    let inner = SPACE + stars(t, 10) + `<rect x="36" y="960" width="648" height="104" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/>`;
    inner += dino(150, 960, 0.3, t, 1, 1);
    inner += kommode(kx, ky, 0.9, t, { veil: true, tilt: land < 1 ? 15 : 0 }) + (land < 1 ? flame(kx, ky + 6, 0.7, t) + motionLines(kx - 140, ky - 80, 120, 4, -1) : '');
    inner += man(kx + 10, ky - 128, 0.45, { jurgen: true, armL: [150, 20], armR: [30, 10] });
    if (land >= 1 && t < KOMM + 0.4) { sh = KOMM; shA = 24; inner += burst(kx, 960, 100 + (t - KOMM) * 400, '#ffd21a', 12); }
    if (t > KIND) { const p = eob((t - KIND) / 0.35); inner += g(`translate(470 960) scale(${p})`, nightstand(0, 0, 1.2, t)) + heartS(380, 640 - (t - KIND) * 30, 1.6) + heartS(460, 700 - (t - KIND) * 40, 1.1); }
    if (t > KIND && t < KIND + 0.3) { sh = KIND; shA = 12; }
    inner += man(620, 960, 0.45, { armL: [20, 10], armR: [20, 10], beard: bd, sym: t > NACHT ? '♥?' : '?' });
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0 + k * 0.015);
  } else { // end: family photo on the square earth
    const k = t - END;
    let inner = SPACE + stars(t, 11) + sqEarth(360, 760, 0.85, 1) + dino(140, 1050, 0.35, t, 1, 1) + kommode(260, 1050, 0.55, t, { veil: true }) + nightstand(370, 1050, 0.8, t) + man(260, 970, 0.32, { jurgen: true, armL: [150, 20] });
    inner += man(560, 1050, 0.5, { armL: [130, 10], armR: [20, 10], beard: Math.min(1.6, bd + k * 0.15) });
    s = page('', t, CLIP(inner)); cam(360, 760, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 11; ST.forEach((k, i) => { if (t >= k) n = 11 + i; });
  const at = ST[n - 11], kk = eob((t - at) / 0.3);
  const plan = t < S12 ? '∞' : t < S13 ? '66 MIO. JAHRE' : '66 MIO. J. + 1 TAG';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < ECK) { const c = Math.max(0, 4200 - Math.round(4200 * clamp((t - BAUEN) / (ECK - BAUEN)))); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${1 + Math.sin(t * 10) * 0.04})">🌍 Erde: ${c.toLocaleString('de-DE')} Teile übrig</div>`); }
  if (t >= ECK && t < S12) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - ECK) / 0.3)})">🌍 Erde 2.0 · jetzt eckig</div>`);
  if (t >= S12 && t < DINO) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f">⚠️ FOLIE ERST NACH AUFBAU ABZIEHEN ⚠️</div>`);
  if (t >= NACHT && t < END + 0.2) o.h.push(`<div class="pillx" style="top:360px;background:#111;transform:scale(${eob((t - NACHT) / 0.3)})">👶 Es ist ein Nachttisch!</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:440px;background:#111;font-size:22px">Schraube F: ❌ fehlt immer noch</div>`);
  if (t >= END) o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - END) / 0.3)})">💬 Was ist unter der nächsten Folie? 👇</div>`);
  if (t >= MORGEN) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 4 MORGEN</div>`);
  finishOverlay(t, o, [ECK, S12, DINO, S13, JG, END], [ECK, DINO, KOMM]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
