// ---------- new props ----------
const SPACE = `<rect x="36" y="336" width="648" height="728" fill="#10143a"/>`;
function stars(t, seed = 1) { let o = ''; for (let i = 0; i < 46; i++) { const x = 50 + (rnd(i * 3 + seed) * 620), y = 350 + rnd(i * 7 + seed) * 700, r = 1.5 + rnd(i * 11) * 2.5; o += `<circle cx="${x}" cy="${y}" r="${r * (0.7 + 0.3 * Math.sin(t * 4 + i))}" fill="#fff"/>`; } return o; }
function flame(x, y, s, t) { const f = 1 + Math.sin(t * 40) * 0.18; return g(`translate(${x} ${y}) scale(${s} ${s * f})`, `<path d="M-40 0 Q-30 70 0 130 Q30 70 40 0Z" fill="#ff8a1a" stroke="${INK}" stroke-width="5"/><path d="M-20 0 Q-14 40 0 80 Q14 40 20 0Z" fill="#ffd21a"/>`); }
function earth(x, y, r, rot = 0) { return g(`translate(${x} ${y}) rotate(${rot})`, `<circle r="${r}" fill="#4aa3ff" stroke="${INK}" stroke-width="6"/><path d="M${-r * 0.6} ${-r * 0.3} q${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1} q${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5}z M${r * 0.1} ${r * 0.2} q${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3} q${-r * 0.2} ${r * 0.3} ${-r * 0.5} ${r * 0.1}z" fill="#5cc35a" stroke="${INK}" stroke-width="4"/>`); }
function alien(x, y, s, t, ph = 0) { const b = Math.sin(t * 6 + ph) * 4; return g(`translate(${x} ${y + b}) scale(${s})`, `<path d="M-10 -58 l-14 -30 M10 -58 l14 -30" stroke="${INK}" stroke-width="5"/><circle cx="-24" cy="-90" r="7" fill="#7dff8a" stroke="${INK}" stroke-width="4"/><circle cx="24" cy="-90" r="7" fill="#7dff8a" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-30" rx="38" ry="34" fill="#7dff8a" stroke="${INK}" stroke-width="6"/>` +
  [-14, 0, 14].map(ex => `<circle cx="${ex}" cy="-36" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${ex}" cy="-35" r="3" fill="${INK}"/>`).join('') + `<path d="M-12 -16 q12 10 24 0" fill="none" stroke="${INK}" stroke-width="4"/>`); }
function astro(x, y, s, t) { return g(`translate(${x} ${y}) rotate(${Math.sin(t * 1.3) * 14})`, man(0, 0, s, { armL: [140 + Math.sin(t * 3) * 20, 20], armR: [120, 30] }) + `<circle cx="0" cy="${-232 * s}" r="${70 * s}" fill="rgba(200,230,255,.35)" stroke="${INK}" stroke-width="5"/>`); }
// ================= FRAME =================
function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < S9) { // 8: let go of the wardrobe -> rocket
    const k = t - LOS; const vib = k < 0 ? Math.sin(t * 60) * (2 + t * 1.2) : 0;
    const wy = k < 0 ? FLOOR : FLOOR - Math.pow(k, 2) * 900 - k * 300;
    let inner = floorLine + g(`translate(${vib} 0)`, wardrobe(330, wy, 420)) + flame(330, wy + 4, k < 0 ? 0.6 + t * 0.08 : 1.3, t);
    for (let i = 0; i < 6; i++) { const pk = ((t * 0.9 + i / 6) % 1); inner += `<circle cx="${250 + i * 32 + Math.sin(i + t) * 20}" cy="${FLOOR - 10 - pk * 120}" r="${18 + pk * 30}" fill="#ddd" stroke="${INK}" stroke-width="4" opacity="${1 - pk}"/>`; }
    inner += man(k < 0 ? 470 : 470, FLOOR, 0.9, { armL: k < 0 ? [100, 10] : [170, 0], armR: k < 0 ? [100, 10] : [170, 0], sweat: k < 0 ? 3 : 0, sym: k < 0 ? '!!' : '?' });
    if (k > 0) inner += plank(510, FLOOR - 330, 34, 90, 10, ''); // he is left holding a door handle
    if (k > 0 && k < 0.5) { sh = LOS; shA = 24; inner += burst(330, FLOOR - 40, 160 + k * 200, '#ffd21a', 14); }
    s = page('8', t, inner); cam(360, 700 - (k > 0 ? Math.min(k, 1.2) * 120 : 0), 1.0 + Math.min(t, 4) * 0.02);
  } else if (t < JG) { // 9: space
    const k = t - S9;
    s = page('9', t, SPACE + stars(t) + earth(360, 1180, 330, t * 4) + g(`translate(${250 + Math.sin(t * 0.6) * 40} ${700 + Math.cos(t * 0.8) * 30}) rotate(${t * 25})`, wardrobe(0, 120, 240) + flame(0, 124, 0.5, t)) +
      astro(lerp(-80, 540, clamp(k / 4)), 900, 0.6, t) + `<path d="M${lerp(-80, 540, clamp(k / 4))} 830 Q 560 1100 700 1150" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="8 8"/>`);
    cam(360, 720, t < WELT ? 1.0 : 0.96);
  } else if (t < S10) { // Jürgen + aliens inside the wardrobe
    const open = clamp((t - JG - 0.2) / 0.5);
    let inner = SPACE + stars(t, 3) + `<rect x="190" y="420" width="340" height="560" fill="#fff" stroke="${INK}" stroke-width="7"/>` +
      `<rect x="200" y="430" width="320" height="540" fill="#ffe9a8"/>` +
      g(`translate(190 420) scale(${1 - open * 0.85} 1)`, `<rect width="170" height="560" fill="#fff" stroke="${INK}" stroke-width="6"/>`) +
      g(`translate(530 420) scale(${-(1 - open * 0.85)} 1)`, `<rect width="170" height="560" fill="#fff" stroke="${INK}" stroke-width="6"/>`) +
      man(360, 960, 0.75, { jurgen: true, armL: [30, 10], armR: [150 + Math.sin(t * 9) * 25, 30] });
    if (t > w(2, 6) - 0.1) { const pk = eob((t - w(2, 6) + 0.1) / 0.3); inner += alien(270, 960, 0.9 * pk, t, 0) + alien(450, 960, 0.9 * pk, t, 2) + alien(360, 560, 0.7 * pk, t, 4); }
    s = page('', t, inner); cam(360, 700, 1.02 + (t - JG) * 0.02);
    if (t > ALIEN && t < ALIEN + 0.3) { sh = ALIEN; shA = 8; }
  } else if (t < ERD) { // 10: does it wobble? -> the Earth wobbles
    const poke = t > w(3, 7) ? Math.sin((t - w(3, 7)) * 12) * 10 * Math.exp(-(t - w(3, 7)) * 0.2) : 0;
    const ew = t > ERDE_W ? Math.sin((t - ERDE_W) * 14) * (6 + (t - ERDE_W) * 10) : 0;
    s = page('10', t, SPACE + stars(t, 5) + g(`translate(360 1000) rotate(${ew})`, earth(0, 0, 300, 0) + g(`translate(0 -300) rotate(${poke})`, wardrobe(0, 0, 220)) + man(-150, -270, 0.45, { armL: [80, 10], armR: [80, 10], sym: t > ERDE_W ? '!!!' : '' })));
    if (t > ERDE_W) { sh = ERDE_W; shA = 6 + (t - ERDE_W) * 8; }
    cam(360, 760, 1.0);
  } else { // the Earth is now 4200 parts
    const k = t - ERD; let inner = SPACE + stars(t, 7);
    for (let i = 0; i < 70; i++) { const a = rnd(i) * Math.PI * 2, sp = 60 + rnd(i + 9) * 260, d = Math.min(k, 6) * sp * 0.35; const x = 360 + Math.cos(a) * (d + rnd(i + 2) * 200 * Math.min(1, k * 3)), y = 760 + Math.sin(a) * (d + rnd(i + 2) * 200 * Math.min(1, k * 3));
      inner += g(`translate(${x} ${y}) rotate(${k * 60 * (rnd(i + 5) - 0.5)})`, `<path d="M-14 -10 L16 -14 L12 14 L-12 12Z" fill="${i % 3 ? '#4aa3ff' : '#5cc35a'}" stroke="${INK}" stroke-width="3"/>`) + (i % 9 === 0 ? `<text x="${x}" y="${y + 34}" text-anchor="middle" font-family="IN" font-weight="900" font-size="18" fill="#fff">#${1 + Math.floor(rnd(i) * 4199)}</text>` : ''); }
    inner += g(`translate(${360 + Math.sin(t) * 30} ${760}) rotate(${t * 20})`, wardrobe(0, 110, 200)) + astro(560, 980, 0.5, t);
    if (k < 0.5) { sh = ERD; shA = 26; inner += burst(360, 760, 120 + k * 600, '#ffd21a', 16); }
    s = page('', t, inner); cam(360, 720, 1.0);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 8; ST.forEach((k, i) => { if (t >= k) n = 8 + i; });
  const at = ST[n - 8], kk = eob((t - at) / 0.3);
  const plan = t < S9 ? '2 JAHRE' : t < S10 ? '40 LICHTJAHRE' : '∞';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (t < LOS) o.h.push(`<div class="pillx" style="top:360px;background:#e3262f;transform:scale(${1 + Math.sin(t * 10) * 0.04})">⚠️ NICHT LOSLASSEN ⚠️</div>`);
  if (t >= ERD && t < END + 1) { const c = Math.round(4200 * clamp((t - ERD) / 1.6)); o.h.push(`<div class="pillx" style="top:360px;transform:scale(${eob((t - ERD) / 0.3)})">🌍 Erde: ${c.toLocaleString('de-DE')} Teile</div>`); }
  if (t >= FF && t < END) o.h.push(`<div class="pillx" style="top:1090px;background:#111">Schraube F: ❌ fehlt</div>`);
  if (t >= END) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - END) / 0.3)})">🔧 TEIL 3 MORGEN</div>`);
  finishOverlay(t, o, [S9, JG, S10, ERD], [LOS, ALIEN, ERDE_W, ERD]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
