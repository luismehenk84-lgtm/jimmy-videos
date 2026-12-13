// ================= DER ZUG, DER NIE ANKOMMT – TAG 1 (3D, Vogelperspektive) =================
RED = new Set(['1', '404', 'münchen', '14:12', 'störung', '5', 'minuten', 'kuh', 'anwalt', 'rückwärts', 'dänemark', 'keks', 'versteigert', '3000', 'euro', 'lokführer', 'ausgestiegen', 'familie', 'märz', '2028', 'verständnis', '2']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const D = [L[1], L[2], L[3], L[4], L[5]], ANK = L[6], ENDE = L[7], TOT = TIM.total;
const T1412 = w(0, 10), KUH = w(2, 5), ANWALT = w(2, 11), RUECK = w(3, 9), DK = w(3, 11), KEKS = w(4, 8), VERST = w(4, 12), GEBOT = w(4, 15), LOK = w(5, 2), FAM = w(5, 11), MAERZ = w(6, 4), VERST2 = w(6, 10);

// ================= WORLD =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const world = new THREE.Group(); scene.add(world);
// track along x at z = 0
{ const rm = mat('#9aa0a8', { m: 0.6, r: 0.4 }); box(900, 0.12, 0.1, rm, 0, 0.12, -0.7, world); box(900, 0.12, 0.1, rm, 0, 0.12, 0.7, world); box(900, 0.06, 2.6, mat('#8a7a6a'), 0, 0.03, 0, world);
  for (let x = -450; x < 450; x += 1.2) box(0.3, 0.06, 2.0, mat('#6b4a32'), x, 0.07, 0, world); }
// fields + trees along the track
for (let i = 0; i < 120; i++) { const x = -420 + rnd(i) * 840, z = (rnd(i + 3) > 0.5 ? 1 : -1) * (6 + rnd(i + 7) * 30); tree(x, z, 0.8 + rnd(i + 9) * 0.8); }
for (let i = 0; i < 30; i++) box(14, 0.03, 8, mat(['#a8c86a', '#c9b66a', '#8fbf5a'][i % 3]), -400 + i * 28, 0.02, (i % 2 ? 1 : -1) * 16, world);
// station platform (x -20..20, z 3..7) + board
const plat = new THREE.Group(); world.add(plat); box(44, 0.9, 4, mat('#c9ccd0'), 0, 0.45, 5, plat); box(44, 0.05, 0.3, mat('#fff'), 0, 0.92, 3.2, plat);
for (const x of [0.5, 5.5]) { cyl(0.1, 0.1, 2.4, mat('#777'), x, 2.1, 6.7, plat, 8); }
const brdT = canvasTex(512, 200, () => {}); const brd = plane(6, 2.3, brdT, 3.0, 3.2, 6.6, 0, plat, true); brd.rotation.x = -0.7;
function drawBoard(l1, r1, rc, l2) { const g = brdT.userData.g; g.fillStyle = '#0d1d4a'; g.fillRect(0, 0, 512, 200); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(5, 5, 502, 190); g.textAlign = 'left'; g.font = '900 38px IN'; g.fillStyle = '#fff'; g.fillText(l1, 24, 56); g.font = '900 62px IN'; g.fillStyle = rc; g.fillText(r1, 24, 128); g.font = '900 26px IN'; g.fillStyle = '#cfd8ff'; g.fillText(l2, 24, 176); brdT.needsUpdate = true; }
// Denmark border
const dk = new THREE.Group(); world.add(dk); dk.position.set(-236, 0, 0);
{ box(0.3, 0.02, 60, mat('#e3262f'), 0, 0.05, 0, dk); cyl(0.15, 0.15, 5, mat('#777'), 0, 2.5, 4, dk, 8); const fT = canvasTex(300, 200, (g, w, h) => { g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(90, 0, 34, h); g.fillRect(0, 84, w, 34); }); const f = plane(4.5, 3, fT, 2.3, 4.2, 4, 0, dk); f.rotation.x = -0.6;
  const nT = canvasTex(400, 100, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('DANMARK', w / 2, 74); }); const n = plane(6, 1.5, nT, 0, 0.1, -6, 0, dk, true); n.rotation.x = -Math.PI / 2; }

// ================= TRAIN =================
const WL = 6.2;
function makeWagon(num, loco = false) {
  const g = new THREE.Group(); world.add(g); const wm = mat('#f4f4f4', { r: 0.5 });
  box(WL - 0.3, 0.25, 2.5, mat('#444'), 0, 0.45, 0, g); // floor/chassis
  box(WL - 0.3, 2.2, 0.12, wm, 0, 1.6, 1.2, g); box(WL - 0.3, 2.2, 0.12, wm, 0, 1.6, -1.2, g); box(0.12, 2.2, 2.5, wm, (WL - 0.3) / 2, 1.6, 0, g); box(0.12, 2.2, 2.5, wm, -(WL - 0.3) / 2, 1.6, 0, g);
  for (const z of [1.27, -1.27]) { box(WL - 0.3, 0.3, 0.02, mat('#e3262f'), 0, 1.0, z, g); for (let i = 0; i < 4; i++) box(0.9, 0.7, 0.02, mat('#9fd0ee', { r: 0.1 }), -2.1 + i * 1.4, 1.9, z, g); }
  const roof = new THREE.Group(); roof.position.y = 2.7; g.add(roof); box(WL - 0.2, 0.22, 2.6, mat('#e9e9e9'), 0, 0, 0, roof);
  if (loco) { box(1.4, 2.0, 2.4, mat('#f4f4f4'), WL / 2 + 0.4, 1.5, 0, g); box(0.4, 1.0, 2.0, mat('#2a3550', { r: 0.1 }), WL / 2 + 1.1, 2.0, 0, g); box(1.6, 0.22, 2.5, mat('#e3262f'), WL / 2 + 0.4, 2.6, 0, g); }
  const nT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = loco ? '#e3262f' : '#ffffff'; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill(); c.lineWidth = 8; c.strokeStyle = '#111'; c.stroke(); c.fillStyle = loco ? '#fff' : '#111'; c.font = `900 ${loco ? 52 : 80}px IN`; c.textAlign = 'center'; c.fillText(loco ? 'BB' : num, 64, loco ? 82 : 92); });
  const np = plane(1.6, 1.6, nT, 0, 0.13, 0, 0, roof, true); np.rotation.x = -Math.PI / 2;
  for (const x of [-2.2, 2.2]) for (const z of [-0.75, 0.75]) { const wh = cyl(0.4, 0.4, 0.2, mat('#222'), x, 0.42, z, g, 12); wh.rotation.x = Math.PI / 2; }
  return { g, roof, num };
}
const WG = [7, 6, 5, 4, 3, 2, 1].map(n => makeWagon(String(n))); const LOCO = makeWagon('', true);
// normal order: loco at +x end, then 1,2,3…7 behind it
function placeTrain(x0, reversed = false) { // x0 = loco position
  LOCO.g.position.set(x0, 0, 0); LOCO.g.rotation.y = 0;
  const order = reversed ? [7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7];
  order.forEach((n, i) => { const wg = WG.find(q => q.num === String(n)); wg.g.position.set(x0 - (i + 1) * WL, 0, 0); });
}
const roofOff = (wg, k) => { wg.roof.position.y = 2.7 + k * 6; wg.roof.position.x = k * 3; wg.roof.rotation.z = k * 0.5; };
// interior: bistro in wagon 4, family house in wagon 7
const W4 = WG.find(q => q.num === '4'), W7 = WG.find(q => q.num === '7');
{ const b = W4.g; box(2.2, 1.0, 0.7, mat('#8a5a32'), 1.6, 1.0, -0.6, b); cyl(0.18, 0.22, 0.4, mat('#ffffff'), 1.6, 1.7, -0.6, b, 12); }
const cookie = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), mat('#d99a4e')); cookie.position.set(1.6, 1.95, -0.6); W4.g.add(cookie);
const spot = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3, 18, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6a8', transparent: true, opacity: 0.35, side: THREE.DoubleSide, toneMapped: false })); spot.position.set(1.6, 3.4, -0.6); W4.g.add(spot);
const fam = new THREE.Group(); W7.g.add(fam);
{ box(1.6, 1.0, 1.3, mat('#f2d9b3'), 1.6, 1.05, -0.3, fam); const r = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.8, 4), mat('#9c3b2b', { flat: true })); r.position.set(1.6, 1.95, -0.3); r.rotation.y = Math.PI / 4; fam.add(r);
  for (let i = 0; i < 9; i++) box(0.06, 0.4, 0.06, mat('#fff'), -2.4 + i * 0.3, 0.75, 0.9, fam); box(2.5, 0.05, 0.05, mat('#fff'), -1.2, 0.9, 0.9, fam); box(2.6, 0.02, 1.6, mat('#7fbf5a'), -1.2, 0.58, 0.2, fam); }
// cow (with lawyer kit)
const cow = new THREE.Group(); world.add(cow);
const spotT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f6f3ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2522'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(i) * w, rnd(i + 4) * h, 14 + rnd(i + 9) * 26, 10 + rnd(i + 2) * 18, 0, 0, 7); g.fill(); } });
const cowM = new THREE.MeshStandardMaterial({ map: spotT, roughness: 0.9 });
{ box(1.7, 0.85, 0.8, cowM, 0, 1.15, 0, cow); for (const x of [-0.65, 0.65]) for (const z of [-0.27, 0.27]) box(0.18, 0.78, 0.18, mat('#efe9e0'), x, 0.39, z, cow);
  const h = new THREE.Group(); h.position.set(1.15, 1.45, 0); cow.add(h); box(0.55, 0.5, 0.48, cowM, 0, 0, 0, h); box(0.24, 0.3, 0.44, mat('#e8a8a0'), 0.32, -0.12, 0, h);
  for (const z of [-0.17, 0.17]) { const hn = cyl(0.03, 0.05, 0.2, mat('#efe2c4'), -0.05, 0.33, z, h, 6); } }
const law = new THREE.Group(); cow.add(law);
{ box(0.06, 0.5, 0.14, mat('#1d3f8f'), 1.45, 1.0, 0, law); const gm = mat('#111'); for (const z of [-0.12, 0.12]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 16), gm); r.position.set(1.43, 1.55, z); r.rotation.y = Math.PI / 2; law.add(r); }
  box(0.7, 0.5, 0.18, mat('#6b3a1c'), 0.2, 0.5, 0.55, law); const pT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#111'; g.font = '900 150px IN'; g.textAlign = 'center'; g.fillText('§', w / 2, 180); }); const p = plane(1.4, 1.4, pT, 0.3, 3.2, 0, 0, law, true); p.rotation.x = -0.8; }

// ================= CAST =================
const pax = person({ shirt: '#6fa0d8', pants: '#3a4a63', glasses: true, comb: '#3a2a1c', shoes: '#3a2a1e', bag: true });
const lokf = person({ shirt: '#1d3f8f', pants: '#1d2a4a', cap: '#1d3f8f', stache: '#777', shoes: '#222' });
const wife = person({ shirt: '#d84a7a', pants: '#333', comb: '#c9a06a', shoes: '#eee' });
const kidsP = [0, 1, 2].map(i => person({ shirt: ['#ffd21a', '#6ab0e8', '#8ac06a'][i], pants: '#333', shoes: '#eee' }));
const bidders = [0, 1, 2, 3].map(i => person({ shirt: ['#e86a4a', '#6ab0e8', '#8ac06a', '#d8a8c8'][i], pants: '#333', glasses: i % 2 === 0, comb: ['#3a2a1c', '#111', '#c9a06a', '#222'][i] }));
const paddles = bidders.map((b, i) => { const p = new THREE.Group(); b.arms[0].add(p); p.position.set(0, -0.75, 0); cyl(0.02, 0.02, 0.5, mat('#8a5a32'), 0, -0.2, 0, p, 6); const d = cyl(0.25, 0.25, 0.03, mat('#fff'), 0, -0.5, 0, p, 16); d.rotation.x = Math.PI / 2; return p; });
const ALL = [pax, lokf, wife, ...kidsP, ...bidders];
// put cast inside wagons
W4.g.add(...bidders.map(b => b.g)); W7.g.add(lokf.g, wife.g, ...kidsP.map(k => k.g));

// ================= FRAME =================
const tmp = V(0, 0, 0);
function birdCam(t, keys) { shot(t, keys); }
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); cow.visible = false; law.visible = false; fam.visible = false; spot.visible = false; cookie.visible = true;
  let shakeT = -99, shakeA = 0.15;
  const sunAt = (x) => { sun.target.position.set(x, 0, 0); sun.position.set(x + 15, 40, 25); };
  if (t < D[1]) { // station: on time, then +5 min
    placeTrain(14); sunAt(0);
    const late = t > D[0]; drawBoard('404  München Hbf', late ? `+${Math.min(5, Math.ceil((t - D[0]) * 3))} MIN` : '14:12', late ? '#ff6b6b' : '#ffd21a', 'über Fulda · Würzburg · Gl. 7');
    stand(pax, 1.6, 4.3, 0); pax.g.position.y = 0.95; pax.g.scale.setScalar(0.9); if (late) { pax.arms[0].rotation.set(0, 0, 0.6); pax.arms[1].rotation.set(0, 0, -0.6); pax.head.rotation.x = -0.3; } else pax.arms[1].rotation.set(0, 0, -2.4 + Math.sin(t * 8) * 0.3);
    birdCam(t, [[0, [-4, 34, 26], [2, 0, 1], 40], [T1412, [0, 22, 15], [3, 1, 3], 40], [D[1], [2, 16, 12], [3, 2, 4], 40]]);
  } else if (t < D[2]) { // the cow, now with a lawyer
    placeTrain(14); sunAt(30); cow.visible = true; cow.position.set(26, 0, 0); cow.rotation.y = Math.PI; law.visible = t > ANWALT - 0.3;
    if (law.visible && t < ANWALT + 0.4) { shakeT = ANWALT - 0.3; shakeA = 0.1; }
    birdCam(t, [[D[1], [6, 40, 26], [20, 0, 0], 40], [KUH, [20, 16, 12], [25, 0.5, 0], 40], [D[2], [24, 10, 8], [26, 1, 0], 38]]);
  } else if (t < D[3]) { // reversed order, backwards to Denmark
    const k = clamp((t - D[2]) / (D[3] - D[2])); const x0 = lerp(14, -205, ease(clamp(k * 1.15))); placeTrain(x0, t > w(3, 7) - 0.3); sunAt(x0 - 20);
    birdCam(t, [[D[2], [x0 - 10, 60, 40], [x0 - 20, 0, 0], 40], [D[3], [x0 - 34, 52, 34], [x0 - 40, 0, 0], 42]]);
    camera.position.set(x0 - 14 - k * 20, 58, 38); camera.lookAt(x0 - 24 - k * 20, 0, 0);
  } else if (t < D[4]) { // bistro auction (roof lifted)
    placeTrain(-205, true); sunAt(-205 + 0); const bx = W4.g.position.x; roofOff(W4, clamp((t - D[3]) / 0.8));
    spot.visible = t > KEKS - 0.2; cookie.rotation.y = t * 2;
    const bids = t > VERST - 0.2;
    bidders.forEach((b, i) => { b.g.visible = true; b.g.position.set(-2.2 + i * 1.0, 0.55, 0.6 - (i % 2) * 0.6); b.g.rotation.y = 0; b.g.scale.setScalar(0.6);
      const up = bids && Math.sin(t * 6 + i * 2) > 0; b.arms[0].rotation.set(up ? -3.0 : 0, 0, 0); paddles[i].visible = up; b.head.rotation.x = -0.4; });
    birdCam(t, [[D[3], [bx - 6, 30, 18], [bx, 0, 0], 40], [KEKS, [bx + 1, 13, 6], [bx + 1, 1, -0.4], 40], [VERST, [bx - 1, 15, 8], [bx, 1, 0], 42], [D[4], [bx - 1, 14, 7], [bx, 1, 0], 42]]);
  } else if (t < ANK) { // driver founded a family in car 7
    placeTrain(-205, true); sunAt(-215); const bx = W7.g.position.x; roofOff(W7, clamp((t - D[4]) / 0.8)); fam.visible = true;
    const famOn = t > FAM - 0.3; lokf.g.visible = true; lokf.g.position.set(0.2, 0.55, 0.2); lokf.g.scale.setScalar(0.6); lokf.arms[1].rotation.set(0, 0, -2.3 + Math.sin(t * 6) * 0.3);
    if (famOn) { wife.g.visible = true; wife.g.position.set(-0.6, 0.55, 0.3); wife.g.scale.setScalar(0.58); kidsP.forEach((k, i) => { k.g.visible = true; k.g.position.set(-1.4 - i * 0.5, 0.55, 0.5 - (i % 2) * 0.3); k.g.scale.setScalar(0.32); k.arms[0].rotation.set(0, 0, 2.6); k.arms[1].rotation.set(0, 0, -2.6); k.g.position.y = 0.55 + Math.abs(Math.sin(t * 7 + i)) * 0.15; }); }
    birdCam(t, [[D[4], [bx - 6, 18, 10], [bx, 0, 0], 40], [ANK, [bx - 1, 9, 5], [bx - 0.5, 0.8, 0], 40]]);
  } else { // back at the station: March 2028
    placeTrain(14); sunAt(0); cow.visible = true; law.visible = true; cow.position.set(4.8, 0.9, 4.1); cow.rotation.y = -0.4; cow.scale.setScalar(0.7);
    const late = t > MAERZ; drawBoard('404  München Hbf', late ? 'MÄRZ 2028' : '???', '#ff6b6b', 'Grund: Kuh (anwaltl. vertreten)');
    stand(pax, 1.6, 4.3, 0); pax.g.position.y = 0.95; pax.g.scale.setScalar(0.9); pax.arms[0].rotation.set(0, 0, 2.8); pax.arms[1].rotation.set(0, 0, -2.8); pax.head.rotation.x = -0.5;
    if (late && t < MAERZ + 0.5) { shakeT = MAERZ; shakeA = 0.12; }
    birdCam(t, [[ANK, [2, 26, 18], [3, 1, 4], 40], [MAERZ, [2, 14, 11], [3, 2, 4], 40], [TOT, [0, 40, 28], [3, 0, 2], 40]]);
  }
  cow.scale.setScalar(cow.visible && t >= ANK ? 0.7 : 1);
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'PÜNKTLICH ✅'], [D[0], '+5 MIN'], [ANWALT, '+3 STD'], [DK, '+2 TAGE'], [GEBOT, '+6 WOCHEN'], [FAM, '+1 JAHR'], [MAERZ, '+3 JAHRE']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">VERSPÄTUNG: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>1</div>`);
  D.forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, ANWALT, D[2], 'DIE KUH', '⚖️ HAT EINEN ANWALT', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, DK, D[3], 'RÜCKWÄRTS BIS', '🇩🇰 DÄNEMARK', { cls: 'red', top: 340, right: 30 });
  if (t >= GEBOT && t < D[4]) { const v = Math.round(3000 * ease((t - GEBOT) / 0.8)); o.h.push(`<div class="calc" style="top:420px">🍪 AKTUELLES GEBOT: <b>${v.toLocaleString('de-DE')} €</b></div>`); }
  o.chip(t, FAM, ANK, 'WAGEN 7', '🏡 NEUE FAMILIE', { cls: 'yel', top: 340, right: 30 });
  if (t >= ENDE + 0.2) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.2) / 0.3)})">🚆 MORGEN: TAG 2</div>`);
  if (t >= VERST2 && t < ENDE + 0.2) o.h.push(`<div class="pillx" style="top:330px;transform:scale(${eob((t - VERST2) / 0.3)})">Wo wärst DU ausgestiegen? 👇</div>`);
  finishOverlay(t, o, [D[0], D[1], D[2], D[3], KEKS, VERST, D[4], ANK, ENDE], [ANWALT, MAERZ]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
