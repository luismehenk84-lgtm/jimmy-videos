// ================= 2D CARTOON KIT (SVG) – used by "Nur kurz…" =================
// Load order: kit2d.js + ../kit/ui.js + ep.js  (ui.js provides captions/overlay; its shot() is unused here)
await document.fonts.load('44px AB'); await document.fonts.load('900 20px IN'); await document.fonts.load('800 20px IN');
const TIM = await (await fetch('timing.json')).json();
const L = TIM.lines.map(l => l.start), LD = TIM.lines.map(l => l.dur);
const S = {}; TIM.lines.forEach(l => { if (S[l.scene] === undefined) S[l.scene] = l.start; });
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const eob = k => { k = clamp(k); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lc = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
const D2R = Math.PI / 180;
const stage = document.getElementById('stage'), camG = document.getElementById('cam'), worldG = document.getElementById('world');
const OL = '#111';                         // outline colour
const SW = 7;                              // outline width

// ---------- camera: world point (x,y) at screen centre, zoom z ----------
const CAM = { x: 360, y: 640, z: 1, sx: 0, sy: 0, rot: 0 };
function cam(x, y, z) { CAM.x = x; CAM.y = y; CAM.z = z; }
function camKeys(t, keys) { let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const k = b === a ? 0 : ease((t - a[0]) / (b[0] - a[0])); cam(lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)); }
function shake(t, t0, amp = 22, dur = 0.7) { const k = (t - t0) / dur; if (k < 0 || k > 1) return; const a = amp * (1 - k); CAM.sx += Math.sin(t * 91) * a; CAM.sy += Math.cos(t * 77) * a; CAM.rot += Math.sin(t * 53) * a * 0.08; }
function applyCam() { camG.setAttribute('transform', `translate(${360 + CAM.sx} ${640 + CAM.sy}) rotate(${CAM.rot}) scale(${CAM.z}) translate(${-CAM.x} ${-CAM.y})`); CAM.sx = CAM.sy = CAM.rot = 0; }

// ---------- primitives ----------
const g = (tr, inner) => `<g transform="${tr}">${inner}</g>`;
const limb = (pts, col, w) => { const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'); return `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w + SW * 2}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
function arm(sx, sy, side, a1, a2, col, w = 32, l1 = 115, l2 = 105) { // side -1 = screen-left arm; a1: 0 down, 90 outward, 180 up; a2 elbow bend (toward inside)
  const e = [sx + side * Math.sin(a1 * D2R) * l1, sy + Math.cos(a1 * D2R) * l1];
  const a = a1 - a2; const h = [e[0] + side * Math.sin(a * D2R) * l2, e[1] + Math.cos(a * D2R) * l2];
  return { svg: limb([[sx, sy], e, h], col, w), hand: h }; }
const hearts = '#hearts';

// ---------- character ----------
// o: {skin, top, topStyle:'tank'|'shirt'|'coat'|'chef', bottom:'boxers'|'pants', pants, hair, hairStyle:'messy'|'bald'|'side'|'bun', glasses, stache, hat:'chef',
//     belly(0..1), eyes:'wide'|'normal'|'angry'|'x'|'happy'|'closed', mouth:'smile'|'teeth'|'o'|'frown'|'scream'|'grin'|'smirk', look:[dx,dy], blush, icicle(0..1),
//     armL:[a1,a2], armR:[a1,a2], walk(phase or null), legSpread, tilt(deg), squash, shiver, prop:{R: svg-at-right-hand}}
function chr(x, y, s, o) {
  const skin = o.skin || '#f2c49b', top = o.top || '#fff', belly = (o.belly || 0) * 40;
  let out = '';
  const jx = o.shiver ? Math.sin(o.shiver * 90) * 4 : 0;
  // legs
  const lw = 40, hipY = -205;
  const legs = [-1, 1].map(side => { const sw = o.walk != null ? Math.sin(o.walk + (side > 0 ? Math.PI : 0)) * 28 : 0; const spread = o.legSpread ?? 0;
    const hx = side * 40, fx = side * (38 + spread) + Math.sin(sw * D2R) * 200, fy = -Math.cos(sw * D2R) * 200 * 0.02 - (o.walk != null ? Math.max(0, Math.sin(o.walk + (side > 0 ? Math.PI : 0))) * 22 : 0);
    const col = o.bottom === 'pants' ? (o.pants || '#3a4a63') : skin;
    return limb([[hx, hipY], [fx, fy - 12]], col, lw) + `<ellipse cx="${fx + side * 4}" cy="${fy}" rx="38" ry="13" fill="${o.shoes || '#2f6fd0'}" stroke="${OL}" stroke-width="${SW}"/>`; }).join('');
  out += legs;
  // bottoms
  if (o.bottom !== 'pants') out += `<path d="M-84 -300 H84 L90 -172 Q44 -162 6 -180 L0 -152 L-6 -180 Q-44 -162 -90 -172 Z" fill="url(${o.boxer || hearts})" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/><rect x="-86" y="-310" width="172" height="22" rx="8" fill="#fff" stroke="${OL}" stroke-width="${SW}"/>`;
  else out += `<path d="M-86 -310 H86 L84 -190 H-84 Z" fill="${o.pants || '#3a4a63'}" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  // torso
  const tw = 92 + belly;
  if (o.topStyle === 'shirt' || o.topStyle === 'chef' || o.topStyle === 'coat') out += `<path d="M${-tw} -470 Q${-tw - 14} -380 ${-tw + 4} -300 H${tw - 4} Q${tw + 14} -380 ${tw} -470 Q60 -505 0 -500 Q-60 -505 ${-tw} -470Z" fill="${top}" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>` + (o.topStyle === 'chef' ? `<path d="M-20 -490 L-20 -310 M20 -490 L20 -310" stroke="${OL}" stroke-width="4"/><circle cx="-36" cy="-440" r="7" fill="${OL}"/><circle cx="-36" cy="-390" r="7" fill="${OL}"/><circle cx="36" cy="-440" r="7" fill="${OL}"/><circle cx="36" cy="-390" r="7" fill="${OL}"/>` : '') + (o.topStyle === 'coat' ? `<path d="M0 -495 V-300" stroke="${OL}" stroke-width="5"/>` : '');
  else out += `<path d="M${-tw} -470 Q${-tw - 8} -380 ${-tw + 6} -296 H${tw - 6} Q${tw + 8} -380 ${tw} -470 Q60 -500 36 -490 Q30 -455 0 -452 Q-30 -455 -36 -490 Q-60 -500 ${-tw} -470Z" fill="${top}" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  // arms
  const aL = arm(-tw + 6, -455, -1, ...(o.armL || [12, 10]), o.sleeve && o.topStyle !== 'tank' ? top : skin), aR = arm(tw - 6, -455, 1, ...(o.armR || [12, 10]), o.sleeve && o.topStyle !== 'tank' ? top : skin);
  const handL = `<circle cx="${aL.hand[0]}" cy="${aL.hand[1]}" r="23" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/>`, handR = `<circle cx="${aR.hand[0]}" cy="${aR.hand[1]}" r="23" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/>`;
  const armsSvg = aL.svg + handL + aR.svg + handR + (o.propR ? g(`translate(${aR.hand[0]} ${aR.hand[1]})`, o.propR) : '') + (o.propL ? g(`translate(${aL.hand[0]} ${aL.hand[1]})`, o.propL) : '');
  if (!o.armsFront) out += armsSvg;
  // neck + head
  out += `<rect x="-22" y="-510" width="44" height="44" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/>`;
  out += g(`translate(${jx} 0) rotate(${o.headTilt || 0} 0 -560)`, head(o, skin));
  if (o.armsFront) out += armsSvg;
  return g(`translate(${x} ${y}) rotate(${o.tilt || 0}) scale(${s * (o.flip ? -1 : 1)} ${s * (o.squash || 1)})`, out);
}
function head(o, skin) {
  let h = '';
  h += `<ellipse cx="-118" cy="-610" rx="22" ry="32" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/><ellipse cx="118" cy="-610" rx="22" ry="32" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/>`;
  h += `<ellipse cx="0" cy="-620" rx="118" ry="128" fill="${skin}" stroke="${OL}" stroke-width="${SW}"/>`;
  const hc = o.hair || '#5a3820';
  if (o.hairStyle === 'messy' || !o.hairStyle) h += `<path d="M-112 -660 Q-130 -760 -40 -750 Q-30 -800 30 -770 Q90 -800 100 -730 Q140 -720 112 -660 Q80 -700 40 -690 Q10 -720 -20 -690 Q-60 -715 -112 -660Z" fill="${hc}" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  if (o.hairStyle === 'side') h += `<path d="M-116 -640 Q-120 -760 0 -752 Q110 -752 116 -650 Q60 -720 -30 -700 Q-80 -690 -116 -640Z" fill="${hc}" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  if (o.hairStyle === 'bald') h += `<path d="M-118 -620 Q-122 -665 -100 -680 Q-96 -640 -112 -600Z M118 -620 Q122 -665 100 -680 Q96 -640 112 -600Z" fill="${hc}" stroke="${OL}" stroke-width="5"/><path d="M-50 -720 Q0 -740 40 -725" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".6"/>`;
  if (o.frost) h += `<path d="M-60 -742l10 14 10-14M20 -762l10 14 10-14M80 -728l8 12 8-12" fill="#fff" stroke="${OL}" stroke-width="4" opacity="${o.frost}"/>`;
  // brows
  const br = o.eyes === 'angry' ? ['M-84 -700 L-22 -676', 'M84 -700 L22 -676'] : o.eyes === 'wide' ? ['M-82 -706 Q-50 -726 -20 -700', 'M82 -706 Q50 -726 20 -700'] : ['M-80 -692 Q-50 -706 -22 -690', 'M80 -692 Q50 -706 22 -690'];
  if (o.brows !== false) h += br.map(d => `<path d="${d}" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/>`).join('');
  // eyes
  const [lx, ly] = o.look || [0, 0];
  if (o.eyes === 'x') h += [-48, 48].map(cx => `<path d="M${cx - 22} -662 l44 44 M${cx + 22} -662 l-44 44" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>`).join('');
  else if (o.eyes === 'happy' || o.eyes === 'closed') h += [-48, 48].map(cx => `<path d="M${cx - 26} -632 Q${cx} ${o.eyes === 'happy' ? -664 : -620} ${cx + 26} -632" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`).join('');
  else { const big = o.eyes === 'wide' ? 1.15 : 1, pr = o.eyes === 'wide' ? 10 : 15; h += [-48, 48].map(cx => `<ellipse cx="${cx}" cy="-640" rx="${34 * big}" ry="${40 * big}" fill="#fff" stroke="${OL}" stroke-width="${SW}"/><circle cx="${cx + lx * 14}" cy="${-634 + ly * 14}" r="${pr}" fill="${OL}"/><circle cx="${cx + lx * 14 + 4}" cy="${-638 + ly * 14}" r="4" fill="#fff"/>`).join('');
    if (o.eyes === 'angry') h += [-48, 48].map(cx => `<path d="M${cx - 38} -690 L${cx + 38} ${cx < 0 ? -656 : -690} L${cx + 38} -700 L${cx - 38} -700Z" fill="${skin}"/>`).join(''); }
  if (o.glasses) h += `<g fill="none" stroke="${OL}" stroke-width="8"><circle cx="-48" cy="-640" r="44"/><circle cx="48" cy="-640" r="44"/><path d="M-4 -640 H4"/></g>`;
  // nose
  h += `<ellipse cx="0" cy="-592" rx="${o.bigNose ? 30 : 20}" ry="${o.bigNose ? 24 : 16}" fill="${o.nose || lc(skin, '#e8705a', 0.35)}" stroke="${OL}" stroke-width="${SW}"/>`;
  if (o.icicle) h += `<path d="M-7 -578 L0 ${-578 + 46 * o.icicle} L8 -578Z" fill="#e6f6ff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.stache) h += `<path d="M-70 -560 Q-36 -590 0 -566 Q36 -590 70 -560 Q40 -548 0 -556 Q-40 -548 -70 -560Z" fill="${o.stache}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`;
  // mouth
  const m = o.mouth || 'smile';
  if (m === 'smile') h += `<path d="M-46 -548 Q0 -508 46 -548" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`;
  if (m === 'grin') h += `<path d="M-56 -552 Q0 -486 56 -552Z" fill="#7a1f1f" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-50 -550 H50 L44 -536 H-44Z" fill="#fff"/>`;
  if (m === 'smirk') h += `<path d="M-30 -540 Q20 -530 52 -560" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`;
  if (m === 'frown') h += `<path d="M-42 -520 Q0 -556 42 -520" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>`;
  if (m === 'o') h += `<ellipse cx="0" cy="-534" rx="22" ry="28" fill="#7a1f1f" stroke="${OL}" stroke-width="${SW}"/>`;
  if (m === 'scream') h += `<path d="M-50 -560 Q0 -575 50 -560 Q56 -490 0 -478 Q-56 -490 -50 -560Z" fill="#7a1f1f" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/><ellipse cx="0" cy="-494" rx="24" ry="12" fill="#e8607a"/><path d="M-40 -560 H40 V-548 H-40Z" fill="#fff"/>`;
  if (m === 'teeth') { const c = o.shiver ? Math.abs(Math.sin(o.shiver * 40)) * 10 : 0; h += `<rect x="-48" y="${-562 - c / 2}" width="96" height="${38 + c}" rx="12" fill="#fff" stroke="${OL}" stroke-width="${SW}"/><path d="M-48 -543H48M-24 -562V-524M0 -562V-524M24 -562V-524" fill="none" stroke="${OL}" stroke-width="5"/>`; }
  if (o.blush) h += `<ellipse cx="-82" cy="-585" rx="22" ry="12" fill="${o.blush}"/><ellipse cx="82" cy="-585" rx="22" ry="12" fill="${o.blush}"/>`;
  if (o.sweat) h += `<path d="M106 -700 q14 26 0 34 q-14 -8 0 -34Z" fill="#9fd8ff" stroke="${OL}" stroke-width="5"/>`;
  if (o.hat === 'chef') h += `<path d="M-90 -730 Q-140 -830 -60 -850 Q-40 -920 20 -890 Q90 -930 110 -850 Q160 -820 90 -730Z" fill="#fff" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/><rect x="-92" y="-750" width="184" height="44" rx="10" fill="#fff" stroke="${OL}" stroke-width="${SW}"/>`;
  return h;
}

// ---------- props ----------
function pigeon(x, y, s, t, o = {}) { const f = o.flap ?? Math.sin(t * 30); const fl = o.flip ? -1 : 1;
  return g(`translate(${x} ${y}) scale(${s * fl} ${s})`, `
  <path d="M-40 20 L-90 40 L-80 10Z" fill="#7d838e" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  <ellipse cx="0" cy="0" rx="62" ry="44" fill="#9aa1ad" stroke="${OL}" stroke-width="6"/>
  ${o.legs !== false ? `<path d="M-10 40 V64 M14 40 V64" stroke="#e86a4a" stroke-width="7" stroke-linecap="round"/>` : ''}
  <g transform="rotate(${-20 - f * 40} -5 -10)"><path d="M-5 -10 Q-70 -60 -40 -110 Q10 -60 20 -10Z" fill="#7d838e" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/></g>
  <circle cx="52" cy="-34" r="30" fill="#9aa1ad" stroke="${OL}" stroke-width="6"/><path d="M36 -12 Q52 4 70 -12" fill="#5c9a7e" stroke="${OL}" stroke-width="5"/>
  <circle cx="60" cy="-42" r="9" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="63" cy="-42" r="4" fill="${OL}"/><path d="M78 -36 L98 -28 L78 -22Z" fill="#f2b33d" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  ${o.angry ? `<path d="M46 -60 L72 -52" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>` : ''}`); }
function bag41(x, y, s, rot = 0) { return g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, `
  ${[...Array(7)].map((_, i) => `<ellipse cx="${-50 + i * 17}" cy="${-92 - (i % 2) * 10}" rx="22" ry="15" fill="#d99a4e" stroke="${OL}" stroke-width="5"/>`).join('')}
  <path d="M-70 -90 L70 -90 L62 60 L-62 60Z" fill="#d9b98a" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  <text x="0" y="10" text-anchor="middle" font-family="AB" font-size="64" fill="#5a3a1c">41</text><text x="0" y="40" text-anchor="middle" font-family="IN" font-weight="900" font-size="16" fill="#5a3a1c">BRÖTCHEN</text>`); }
function roll(x, y, s = 1, r = 0) { return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="30" ry="20" fill="#d99a4e" stroke="${OL}" stroke-width="5"/><path d="M-12 -14 Q0 -2 -4 14 M8 -16 Q18 -2 12 14" stroke="#a4682a" stroke-width="4" fill="none"/></g>`; }
function truck(x, y, s, t, o = {}) { const wr = t * 8; return g(`translate(${x} ${y}) scale(${s})`, `
  <rect x="-520" y="-430" width="620" height="330" rx="18" fill="#f07a1a" stroke="${OL}" stroke-width="8"/>
  <rect x="-600" y="-400" width="110" height="300" rx="12" fill="#d9661a" stroke="${OL}" stroke-width="8"/><rect x="-585" y="-360" width="80" height="180" rx="10" fill="#151515" stroke="${OL}" stroke-width="6"/>
  <path d="M100 -340 H230 Q280 -340 290 -260 L300 -100 H100Z" fill="#f07a1a" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M130 -320 H220 Q255 -318 262 -250 H130Z" fill="#9fd0ee" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="-470" y="-330" width="520" height="90" rx="10" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="-210" y="-268" text-anchor="middle" font-family="AB" font-size="62" fill="#f07a1a">MÜLLABFUHR</text>
  <rect x="150" y="-380" width="60" height="40" rx="8" fill="${Math.sin(t * 12) > 0 ? '#ffd21a' : '#ff9a1a'}" stroke="${OL}" stroke-width="6"/>
  ${[-420, -120, 200].map(wx => `<g transform="translate(${wx} -100) rotate(${wr * 57})"><circle r="70" fill="#222" stroke="${OL}" stroke-width="8"/><circle r="28" fill="#bbb" stroke="${OL}" stroke-width="6"/><path d="M0 -28V28M-28 0H28" stroke="${OL}" stroke-width="5"/></g>`).join('')}
  ${o.inside || ''}`); }
function snowflakes(t, x0, y0, w, h, n = 40) { let s = ''; for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i) * w + Math.sin(t + i) * 20) % w + w) % w, y = y0 + ((rnd(i + 9) * h + t * (60 + rnd(i + 3) * 60)) % h); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${5 + rnd(i + 5) * 6}" fill="#fff" stroke="${OL}" stroke-width="2.5"/>`; } return s; }
function burst(x, y, r, col = '#ffd21a', n = 12) { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * 0.55 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`; }
function motionLines(x, y, len, n = 4, dir = -1) { let s = ''; for (let i = 0; i < n; i++) s += `<path d="M${x} ${y + i * 26 - n * 13} h${dir * len * (0.6 + rnd(i) * 0.4)}" stroke="${OL}" stroke-width="7" stroke-linecap="round"/>`; return s; }
function cloud(x, y, s, txt = '') { return g(`translate(${x} ${y}) scale(${s})`, `<path d="M-90 30 q-30-50 20-60 q10-45 60-30 q40-30 70 10 q50 0 40 50 q25 40-25 50 q-25 30-70 10 q-40 25-70 0 q-50 5-25-30z" fill="#fff" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>${txt}`); }
const DEFS = `<defs>
<pattern id="hearts" width="34" height="30" patternUnits="userSpaceOnUse"><rect width="34" height="30" fill="#2f6fd0"/><path d="M10 8c-3-4-9-1-6 4l6 6 6-6c3-5-3-8-6-4z" fill="#ff3b4e"/><path d="M27 22c-2-3-7-1-5 3l5 5 5-5c2-4-3-6-5-3z" fill="#ff3b4e"/></pattern>
<pattern id="brick" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="#f2d9b3"/><path d="M0 40H80M0 20H80M40 0V20M0 20V40M80 20V40" stroke="#ddbf93" stroke-width="3"/></pattern>
<pattern id="tiles" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#f4ead6"/><path d="M0 0H60V60" fill="none" stroke="#e2d3b4" stroke-width="3"/></pattern>
<linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa9d6"/><stop offset="1" stop-color="#cfe0f0"/></linearGradient>
</defs>`;
