// ================= TEIL 13 =================
RED = new Set(['13', '41', 'universum', 'universum.', 'restposten', '5', 'euro', 'selbstaufbau', '42', 'urknall', 'nicht', 'drinnen', 'sonne', 'glühbirne', '25', 'watt', '43', 'schranktür', 'klemmt', 'klick', 'schrank', 'auch', '2957']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const KAUF = L[1], S42 = L[2], KNALL = L[3], S43 = L[4], TUER = L[5], END = L[6];
const UNI0 = w(0, 8), FUENF = w(1, 1), SELBST = w(1, 4), URK = w(2, 5), NICHT = w(2, 6), ZUEND = w(3, 1), NEU = w(3, 3), SONNE = w(3, 6), WATT = w(3, 10), SCHL = w(4, 2), KLEMMT = w(5, 2), DRUECKT = w(5, 4), KLICK = w(5, 5), DAS = w(5, 6), ERAUCH = w(5, 11), ZAHL = w(6, 1), MORGEN = w(6, 4);
const BOOMT = ZUEND + 0.42;
const ST = [0, S42, S43];
// ---------- new props ----------
function priceTag(x, y, s, r) { return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, `<path d="M-170 -100 H120 L190 0 L120 100 H-170Z" fill="#ffd21a" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><circle cx="130" cy="0" r="16" fill="#0b0b0f" stroke="${INK}" stroke-width="6"/><text x="-30" y="-46" text-anchor="middle" font-family="AB" font-size="34" fill="${INK}">UNIVERSEN</text><text x="-30" y="26" text-anchor="middle" font-family="AB" font-size="70" fill="#e3262f" stroke="${INK}" stroke-width="3">5 €</text><text x="-30" y="76" text-anchor="middle" font-family="IN" font-weight="900" font-size="26" fill="${INK}">RESTPOSTEN</text>`); }
function bomb(x, y, s, t, fuse = 1, lit = false) { // fuse: remaining length 0..1
  const fl = 90 * fuse, ex = 40 + fl * 0.7, ey = -80 - fl * 0.6;
  let o = `<path d="M30 -62 Q${30 + fl * 0.3} ${-90 - fl * 0.2} ${ex} ${ey}" fill="none" stroke="#9a6b3a" stroke-width="9" stroke-linecap="round"/><rect x="14" y="-80" width="34" height="26" rx="4" fill="#555" stroke="${INK}" stroke-width="5" transform="rotate(30 31 -67)"/><circle cx="0" cy="0" r="80" fill="#22232b" stroke="${INK}" stroke-width="8"/><path d="M-50 -30 Q-40 -56 -14 -62" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/><text x="0" y="12" text-anchor="middle" font-family="AB" font-size="30" fill="#ffd21a">URKNALL</text><text x="0" y="44" text-anchor="middle" font-family="IN" font-weight="900" font-size="17" fill="#fff">1 STÜCK</text>`;
  if (lit) o += burst(ex, ey, 26 + Math.sin(t * 50) * 8, '#ffd21a', 8) + burst(ex, ey, 13, '#ff8a1a', 6);
  return g(`translate(${x} ${y}) scale(${s})`, o);
}
const match = (lit, t) => `<path d="M0 0 L30 -30" stroke="#c8955a" stroke-width="7" stroke-linecap="round"/><circle cx="31" cy="-31" r="8" fill="#e3262f" stroke="${INK}" stroke-width="3"/>` + (lit ? `<path d="M31 -40 q-12 -18 0 -40 q12 22 0 40Z" fill="#ff8a1a" stroke="${INK}" stroke-width="3" transform="scale(1 ${1 + Math.sin(t * 40) * 0.15})"/>` : '');
function bulb(x, y, s, t, on = 1) { // the new sun: a 25 W light bulb on a cable
  let o = `<path d="M0 -700 V-120" stroke="${INK}" stroke-width="7"/>`;
  if (on > 0) o += `<circle r="${170 + Math.sin(t * 7) * 8}" fill="#ffe680" opacity="${0.35 * on}"/>` + [...Array(12)].map((_, i) => `<path d="M0 0 L${Math.cos(i / 12 * 6.283) * 190} ${Math.sin(i / 12 * 6.283) * 190}" stroke="#ffd21a" stroke-width="8" opacity="${on}" stroke-linecap="round" stroke-dasharray="0 120 70"/>`).join('');
  o += `<rect x="-36" y="-128" width="72" height="58" rx="6" fill="#9aa1ad" stroke="${INK}" stroke-width="6"/><path d="M-36 -110 H36 M-36 -92 H36" stroke="${INK}" stroke-width="4"/><path d="M-30 -72 Q-90 -40 -90 10 A90 90 0 0 0 90 10 Q90 -40 30 -72Z" fill="${on > 0.5 ? '#fff6b8' : '#e8e8e8'}" stroke="${INK}" stroke-width="7"/><path d="M-16 -70 V-20 L-26 0 L-14 10 L-2 0 L10 10 L22 0 L16 -20 V-70" fill="none" stroke="${on > 0.5 ? '#ff8a1a' : '#888'}" stroke-width="5" stroke-linejoin="round"/><text x="0" y="62" text-anchor="middle" font-family="AB" font-size="26" fill="${INK}">25 W</text>`;
  return g(`translate(${x} ${y}) rotate(${Math.sin(t * 2.4) * 6} 0 -700) scale(${s})`, o);
}
function uniInside(t, wd, h) { // the universe stuffed into the wardrobe body
  let o = `<rect x="${-wd / 2}" y="${-h}" width="${wd}" height="${h}" fill="#10143a"/>`;
  for (let i = 0; i < 30; i++) o += `<circle cx="${-wd / 2 + 10 + rnd(i * 3 + 5) * (wd - 20)}" cy="${-h + 10 + rnd(i * 7 + 5) * (h - 20)}" r="${1.5 + rnd(i) * 3}" fill="#fff" opacity="${0.6 + 0.4 * Math.sin(t * 5 + i)}"/>`;
  o += g(`translate(${wd * 0.18} ${-h * 0.62}) scale(.32)`, bulb(0, 0, 1, t, 1)) + wPlanet(-wd * 0.22, -h * 0.72, 0.36, t) + wPlanet(wd * 0.2, -h * 0.22, 0.3, t, '#ff4fd8', 14) + moon(-wd * 0.25, -h * 0.25, 26, t);
  return o;
}
function uniWardrobe(x, y, h, open, t, o = {}) { // open 0 = closed, 1 = doors wide open; doors swing past edge-on at 0.5
  const wd = h * 0.55; let s = `<rect x="${-wd / 2 - 8}" y="${-h - 8}" width="${wd + 16}" height="${h + 8}" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += uniInside(t, wd, h);
  if (o.seams) s += `<path d="M0 ${-h} V0" stroke="#ffd21a" stroke-width="${8 + Math.sin(t * 9) * 3}"/>`;
  const door = side => { const pw = (wd / 2) * Math.cos(open * Math.PI), hx = side * wd / 2, fx = hx - side * pw, sk = 26 * Math.sin(open * Math.PI);
    return `<path d="M${hx} ${-h} L${fx} ${-h - sk} V${sk} L${hx} 0Z" fill="${Math.abs(pw) < 4 ? INK : '#f6f0e0'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + (open < 0.5 ? `<circle cx="${fx + side * 16}" cy="${-h / 2}" r="8" fill="${INK}"/>` : ''); };
  s += door(-1) + door(1);
  if (open < 0.02) s += `<path d="M0 ${-h} V0" stroke="${o.seams ? '#ffd21a' : INK}" stroke-width="${o.seams ? 9 : 5}"/><circle cx="18" cy="${-h / 2 + 40}" r="9" fill="${o.seams ? '#ffd21a' : INK}"/>`;
  s += `<rect x="${-wd / 2 - 16}" y="${-h - 30}" width="${wd + 32}" height="26" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  return g(`translate(${x} ${y}) rotate(${o.rot || 0} 0 0)`, s);
}
function debris(t, k) { // shop flying apart after the big bang
  let o = ''; const items = [i => wardrobe(0, 40, 90), i => `<circle r="26" fill="${['#ff4fd8', '#4aa3ff', '#7dff8a', '#ffd21a'][i % 4]}" stroke="${INK}" stroke-width="5"/>`, i => bigScrew(0, 0, 0.4), i => plank(0, 0, 120, 22, 0, '')];
  for (let i = 0; i < 16; i++) { const a = rnd(i * 13) * 6.283, v = 300 + rnd(i * 5) * 500; o += g(`translate(${360 + Math.cos(a) * v * k} ${700 + Math.sin(a) * v * k}) rotate(${k * (300 + i * 60)})`, items[i % 4](i)); }
  o += g(`translate(${360 - 520 * k} ${700 - 300 * k}) rotate(${-k * 700})`, kommode(0, 0, 0.7, t) + man(0, -140, 0.5, { screw: false, jurgen: true, armL: [150, 10], armR: [150, 10] }));
  o += g(`translate(${360 + 480 * k} ${720 - 380 * k}) rotate(${k * 900})`, man(0, 80, 0.5, { screw: true, armL: [150, 10], armR: [150, 10], beard: BEARD, sym: '!!' }));
  o += g(`translate(${360 + 200 * k} ${700 + 420 * k}) rotate(${k * 500})`, nightstand(0, 0, 0.9, t));
  return o;
}

function frame(t) {
  let s = '', sh = -99, shA = 10;
  if (t < KAUF) { // 41: price tag for universes crashes into the void
    const drop = eob(t / 0.35), sw = Math.sin(t * 5) * 7 * Math.exp(-t * 0.4), up = t > 0.9, go = t >= UNI0;
    let inner = `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f"/><path d="M360 300 L80 1000 H640Z" fill="#ffe680" opacity=".14"/><ellipse cx="360" cy="1000" rx="290" ry="44" fill="#ffe680"/>`;
    inner += `<path d="M${430 + sw * 3} 300 V${lerp(-400, 540, drop)}" stroke="${INK}" stroke-width="6"/>` + priceTag(430 + sw * 3, lerp(-300, 640, drop), 1.0, sw * 2);
    if (t < 0.6) inner += big(250, 930, 'RUMMS!', 86, '#ffd21a');
    const mx = go ? lerp(190, 300, ease((t - UNI0) / 0.8)) : 190;
    inner += man(mx, 1000, 0.7, up ? { screw: true, armL: [150 + Math.sin(t * 14) * 15, 10], armR: go ? [100, -20] : [150 - Math.sin(t * 14) * 15, 10], beard: BEARD, sym: go ? '' : '!!', walk: go ? t * 14 : null, propR: go ? g('scale(.5)', voucher(0, 0, 1, 0, 1)) : '' } : { sit: true, screw: true, armL: [20, 10], armR: [80, -30], beard: BEARD, sym: t > 0.3 ? '!' : '' });
    if (t < 0.5) { sh = 0.15; shA = 40; } else if (up && t < 1.3) { sh = 0.9; shA = 8; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.03 + t * 0.006);
  } else if (t < S42) { // till: Jürgen sells the universe
    const k = t - KAUF, land = eob(k / 0.3), V = t >= FUENF, O = t >= SELBST, op = O ? ease((t - SELBST) / 0.25) : 0;
    let inner = shopBg(t) + shopSign(180, 525, 'KASSE 1', 270) + `<rect x="540" y="742" width="100" height="42" fill="#111" stroke="${INK}" stroke-width="5"/><text x="590" y="774" text-anchor="middle" font-family="AB" font-size="28" fill="#7dff8a">5,00</text>`;
    inner += man(560, 1060, 1.0, { screw: false, jurgen: true, armL: [40 + Math.sin(t * 9) * 25, 50], armR: V ? [130, 20] : [40, 50], headTilt: Math.sin(t * 4) * 5 });
    inner += `<rect x="30" y="930" width="670" height="150" fill="#1d3f8f" stroke="${INK}" stroke-width="8"/><rect x="20" y="916" width="690" height="28" fill="#ffd21a" stroke="${INK}" stroke-width="7"/>`;
    if (O) { inner += burst(400, 820, 120 + op * 160 + Math.sin(t * 20) * 10, '#ffe680', 16); for (let i = 0; i < 10; i++) { const a = -0.3 - rnd(i * 3) * 2.5, v = 380 * op * (0.6 + rnd(i) * 0.6); inner += i % 2 ? screw(400 + Math.cos(a) * v, 820 + Math.sin(a) * v + 300 * op * op, 1.3, t * 400 + i * 40) : `<circle cx="${400 + Math.cos(a) * v}" cy="${820 + Math.sin(a) * v + 300 * op * op}" r="14" fill="${['#ff4fd8', '#4aa3ff', '#7dff8a'][i % 3]}" stroke="${INK}" stroke-width="4"/>`; } }
    inner += bigBox(400, lerp(600, 916, land), 0.62, op, 'UNIVERSUM');
    if (O) inner += booklet(400, lerp(820, 740, eob((t - SELBST) / 0.35)), lerp(0.6, 1.4, eob((t - SELBST) / 0.35)), Math.sin(t * 6) * 6, 'UNIVERSUM') + big(400, 545, '13,8 MRD.', 64, '#e3262f') + big(400, 598, 'SCHRITTE', 44, '#ffd21a');
    inner += man(150, 1066, 0.75, { screw: true, armL: [20, 10], armR: V ? [20, 10] : [100, -10], beard: BEARD, sym: O ? '!!' : '', sweat: O ? 2 : 0 });
    if (V && t < FUENF + 0.45) { const p = ease((t - FUENF) / 0.45); inner += g(`translate(${lerp(230, 520, p)} ${lerp(860, 800, p) - Math.sin(p * 3.14) * 120}) rotate(${p * 360})`, voucher(0, 0, 0.3, 0, 1)); }
    if (k < 0.35) { sh = KAUF; shA = 22; } if (O && t < SELBST + 0.5) { sh = SELBST; shA = 34; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02 + k * 0.01);
  } else if (t < BOOMT) { // 42: the big bang, indoors
    const k = t - S42, land = eob(k / 0.3), lit = t >= URK, fuse = t < ZUEND ? 1 : clamp(1 - (t - ZUEND) / (BOOMT - ZUEND));
    let inner = shopBg(t) + `<rect x="36" y="1010" width="648" height="60" fill="#9aa1ad" stroke="${INK}" stroke-width="6"/>`;
    inner += bomb(470, lerp(500, 935, land), 1.05, t, fuse, lit && t >= ZUEND - 0.3);
    if (k < 0.4) inner += big(470, 700, 'PLONK', 70, '#ffd21a');
    const reach = t >= ZUEND - 0.3;
    inner += man(reach ? 300 : 230, 1012, 0.8, { screw: true, armL: [20, 10], armR: reach ? [80, 10] : [60, 30], propR: lit ? match(true, t) : match(false, t), beard: BEARD, sym: t >= NICHT && t < ZUEND - 0.3 ? '?' : t >= ZUEND ? '!!' : '', sweat: t >= ZUEND ? 2 : 0 });
    if (t >= NICHT && t < ZUEND) { const p = eob((t - NICHT) / 0.3); inner += g(`translate(360 560) scale(${p})`, `<circle r="150" fill="#fff" stroke="#e3262f" stroke-width="22"/>` + house(0, 70, 0.9) + bomb(0, 30, 0.3, t, 1, true) + `<path d="M-106 -106 L106 106" stroke="#e3262f" stroke-width="22" stroke-linecap="round"/>`) + big(360, 770, 'NICHT DRINNEN!', 50, '#e3262f'); }
    if (k < 0.35) { sh = S42; shA = 24; } else if (t >= ZUEND) { sh = t - 0.2; shA = 10; }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.02 + (t >= ZUEND ? (t - ZUEND) * 0.25 : 0));
  } else if (t < S43) { // BOOM → new universe with a light bulb as sun
    const kb = t - BOOMT;
    let inner = '';
    if (t < NEU) { inner = `<rect x="36" y="336" width="648" height="728" fill="#fff"/>` + burst(360, 700, 260 + kb * 900, '#ffd21a', 18) + burst(360, 700, 140 + kb * 600, '#ff8a1a', 14) + debris(t, ease(kb / 0.8)) + big(360, 560, 'BUMM!!', 130 + Math.sin(t * 30) * 8, '#e3262f'); sh = BOOMT; shA = 70; }
    else {
      const k = t - NEU, gr = ease(k / 0.6), on = t >= WATT ? ((Math.floor(t * 9) % 3 === 0) ? 0.15 : 1) : 1;
      inner = SPACE + g(`translate(360 700) scale(${0.3 + 0.7 * gr}) translate(-360 -700)`, stars(t, 77) + wPlanet(170, 470, 0.5, t) + wPlanet(590, 940, 0.45, t, '#ff4fd8', 12) + sqEarth(250, 860, 0.42) + moon(130, 680, 34, t));
      if (t >= SONNE) inner += bulb(500, lerp(-200, 560, eob((t - SONNE) / 0.4)), 1.05, t, on);
      else inner += `<circle cx="500" cy="560" r="${40 + Math.sin(t * 6) * 4}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 10"/><text x="500" y="572" text-anchor="middle" font-family="AB" font-size="34" fill="#fff">?</text>`;
      inner += g(`translate(330 ${830 + Math.sin(t * 2) * 14}) rotate(${Math.sin(t * 1.3) * 12})`, man(0, 0, 0.5, { screw: true, armL: [150 + Math.sin(t * 3) * 20, 20], armR: t >= WATT ? [150, 40] : [120, 30], beard: BEARD, sym: t >= WATT ? '?' : '' }));
      if (on < 0.5) inner += `<rect x="36" y="336" width="648" height="728" fill="#000" opacity=".55"/>`;
      if (t >= WATT) inner += big(360, 1030, '25 WATT', 70 + Math.sin(t * 12) * 4, '#ffd21a');
      if (k < 0.35) { sh = NEU; shA = 20; } if (t >= SONNE && t < SONNE + 0.6) { sh = SONNE + 0.25; shA = 22; }
    }
    s = page('', t, CLIP(inner)); cam(360, 740, 1.03);
  } else if (t < END) { // 43 + 44: close the wardrobe door
    const pop = t - S43;
    let open = 1, earthIn = 0, gone = t >= KLICK;
    if (t >= KLEMMT && t < DRUECKT) { const k = t - KLEMMT; open = 0.62 + 0.38 * Math.abs(Math.cos(k * 7)) * Math.exp(-k * 1.2); }
    else if (t >= DRUECKT && t < KLICK) { const k = clamp((t - DRUECKT) / (KLICK - DRUECKT)); open = lerp(0.6, 0.02, ease(k)) + Math.sin(t * 60) * 0.02 * (1 - k); earthIn = k; }
    else if (gone) open = 0;
    else if (t >= SCHL) open = 1 - 0.4 * ease((t - SCHL) / (KLEMMT - SCHL)) * 0;
    const hop = gone && t >= ERAUCH ? Math.abs(Math.sin((t - ERAUCH) * 11)) * 16 : 0, rot = gone && t >= ERAUCH ? Math.sin(t * 22) * 1.5 : 0;
    let inner = PAPERBG + FLOORG;
    if (gone) inner += `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f" opacity="${clamp((t - DAS) / 0.6) * 0.25}"/>`;
    inner += g(`translate(0 ${-hop})`, uniWardrobe(430, 1010, 520, open, t, { seams: gone, rot }));
    if (!gone) { // jammed square earth in the doorway
      const ep = eob(pop / 0.3), sq = earthIn;
      inner += g(`translate(430 ${lerp(760, 700, ep) + sq * 30}) scale(${lerp(0.3, 1, ep) * (1 - sq * 0.55)} ${lerp(0.3, 1, ep) * (1 - sq * 0.4)})`, sqEarth(0, 0, 0.45));
      if (pop < 0.5) inner += big(430, 960, 'PLOPP!', 78, '#ffd21a');
      if (t >= KLEMMT && t < DRUECKT) inner += big(430, 960, 'KLEMMT', 72 + Math.sin(t * 30) * 5, '#e3262f');
    }
    // the fitter: walks over, pushes, vanishes inside at KLICK
    if (!gone) {
      const push = t >= DRUECKT, kp = push ? clamp((t - DRUECKT) / (KLICK - DRUECKT)) : 0;
      const mx = t < SCHL ? 150 : push ? lerp(220, 360, kp) : lerp(150, 200, ease((t - SCHL) / 0.6));
      inner += man(mx, 1012, lerp(0.75, 0.55, kp), { screw: true, tilt: push ? 18 : t >= KLEMMT ? 8 : 0, armL: push ? [60, 0] : [20, 10], armR: t >= SCHL ? [92, 0] : [20, 10], beard: BEARD, sym: push ? '!!' : t >= KLEMMT ? '!' : '', sweat: push ? 3 : 0, walk: t >= SCHL && t < SCHL + 0.6 ? t * 14 : null, shake: push ? t : 0 });
    } else { // screw F falls to the floor where he stood
      const f = clamp((t - KLICK) / 0.45), by = f < 1 ? lerp(820, 1000, f * f) : 1000 - Math.abs(Math.sin((t - KLICK - 0.45) * 9)) * 30 * Math.exp(-(t - KLICK) * 3);
      inner += screw(250, by, 2.6, f * 400 + 20);
      if (t < KLICK + 0.6) inner += big(430, 640, '*KLICK*', 84, '#7dff8a') + checkCircle(600, 760, true);
      if (t >= ERAUCH) { inner += big(330, 700, 'KLOPF', 56, '#e3262f'); inner += bubble(540, 680, 'Hallo?', 190); }
    }
    if (pop < 0.35) { sh = S43; shA = 22; } if (t >= DRUECKT && t < KLICK) { sh = t - 0.2; shA = 9; } if (gone && t < KLICK + 0.5) { sh = KLICK; shA = 34; } if (t >= ERAUCH && t < ERAUCH + 0.4) { sh = ERAUCH; shA = 14; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.02 + (gone ? (t - KLICK) * 0.01 : 0));
  } else { // closed universe-wardrobe, knocking, screw F outside
    const k = t - END, hop = Math.abs(Math.sin(k * 11)) * (Math.floor(k * 2) % 2 ? 14 : 0), back = t >= ZAHL + 0.5;
    let inner = PAPERBG + FLOORG + `<rect x="36" y="336" width="648" height="728" fill="#0b0b0f" opacity=".25"/>`;
    inner += g(`translate(0 ${-hop})`, uniWardrobe(430, 1010, 520, 0, t, { seams: true, rot: hop ? Math.sin(t * 22) * 1.5 : 0 }));
    inner += screw(250, 1000, 2.6, 20) + bubble(540, 680, 'Hallo??', 200);
    if (hop > 2) inner += big(330, 700, 'KLOPF', 50, '#e3262f');
    if (back) { const p = 1 + Math.sin(t * 12) * 0.12; inner += `<circle cx="248" cy="1000" r="${44 * p}" fill="none" stroke="#e3262f" stroke-width="8"/><path d="M130 820 L215 960 M215 960 l-30 -12 M215 960 l4 -32" stroke="#e3262f" stroke-width="11" stroke-linecap="round" fill="none"/>` + big(170, 790, 'SCHRAUBE F!', 40, '#ffd21a'); }
    if (k < 0.4) { sh = END; shA = 16; }
    s = page('', t, CLIP(inner)); cam(360, 760, 1.04 + k * 0.01);
  }
  worldG.innerHTML = s; shake(t, sh, shA); applyCam();
  ov(t);
}
function ov(t) {
  const o = makeOverlay();
  let n = 41; ST.forEach((k, i) => { if (t >= k) n = 41 + i; });
  const at = ST[n - 41], kk = eob((t - at) / 0.3);
  const pill = (a, b, col, txt, top = 360) => { if (t >= a && t < b) o.h.push(`<div class="pillx" style="top:${top}px;background:${col};transform:scale(${eob((t - a) / 0.3)})">${txt}</div>`); };
  const bis = t < BOOMT ? 'UMGETAUSCHT' : t < KLICK ? '3 SEKUNDEN 🎉' : 'EINGESCHLOSSEN';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${bis}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  pill(0, UNI0, '#e3262f', '🏷️ SONDERANGEBOT: UNIVERSEN');
  pill(KAUF, SELBST, '#1d3f8f', '🎫 Bezahlt mit: Gutschein');
  pill(SELBST, S42, '#e3262f', '📦 Inhalt: 1 Universum (lose)');
  pill(URK, NICHT, '#1d3f8f', '🔥 Zündschnur: 2 cm');
  pill(NEU, WATT, '#3fae4a', '✅ Universum: fertig (3 Sek.)');
  pill(WATT, S43, '#1d3f8f', '💡 Sonne: 25 Watt · Fassung E27');
  pill(KLEMMT, KLICK, '#e3262f', '🚪 Tür klemmt: Erde im Weg');
  pill(DAS, END, '#1d3f8f', '🔒 Inhalt: 1 Universum + 1 Monteur');
  pill(END, 1e9, '#e3262f', '💬 Wer macht die Tür auf? 👇');
  if (t >= MORGEN) o.h.push(`<div class="next" style="top:450px;transform:translateX(-50%) scale(${eob((t - MORGEN) / 0.3)})">🔧 TEIL 14 MORGEN</div>`);
  finishOverlay(t, o, [KAUF, S42, BOOMT, S43, END], [0.12, SELBST, BOOMT, KLICK]);
}
stage.insertAdjacentHTML('afterbegin', DEFS);
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
