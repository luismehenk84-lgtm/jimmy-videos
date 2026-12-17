// ================= DER ZUG, DER NIE ANKOMMT – TAG 3 =================
RED = new Set(['3', '404', 'münchen', 'fuß', 'kassel', 'bahnhof', 'ab', 'wal', 'pfingsten', 'teich', '4']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const KAS = w(1, 3), FAHRT = w(1, 9), WAL = w(2, 5), PFI = w(3, 2), TEICH = w(3, 8);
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


// ---------- seit Tag 2: der Zug ist 4 cm groß ----------
const mini = new THREE.Group(); world.add(mini); WG.concat([LOCO]).forEach(wg => mini.add(wg.g)); mini.scale.setScalar(0.05);

// ---------- Tag 3 extras: Bahnhof Kassel auf Rädern, Wal als Ersatzverkehr, Teich ----------
const stn = new THREE.Group(); plat.add(stn);
{ box(14, 4.2, 4, mat('#d9c7a2'), -4, 2.1 + 0.9, 9.2, stn); box(14.6, 0.4, 4.6, mat('#8a3b2b'), -4, 5.3, 9.2, stn);
  const r = new THREE.Mesh(new THREE.ConeGeometry(2.0, 2.2, 4), mat('#8a3b2b', { flat: true })); r.position.set(-4, 6.4, 9.2); r.rotation.y = Math.PI / 4; stn.add(r);
  for (let i = 0; i < 5; i++) box(1.2, 1.6, 0.05, mat('#9fd0ee', { r: 0.1 }), -9.2 + i * 2.6, 3.2, 7.17, stn);
  box(1.6, 2.4, 0.05, mat('#6b3a1c'), -4, 2.1, 7.17, stn);
  const kT = canvasTex(512, 128, (g, W2, H2) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#1d3f8f'; g.lineWidth = 12; g.strokeRect(6, 6, W2 - 12, H2 - 12); g.fillStyle = '#1d3f8f'; g.font = '900 86px IN'; g.textAlign = 'center'; g.fillText('KASSEL', W2 / 2, 96); });
  const k1 = plane(8, 2, kT, -4, 7.0, 7.3, 0, stn, true); k1.rotation.x = -0.35;
  const k2 = plane(8, 2, kT, -4, 6.3, 11.6, Math.PI, stn, true); }
// wheels under platform + station
const stnWheels = [];
for (const x of [-18, -10, -2, 6, 14]) for (const z of [3.2, 11.0]) { const wh = cyl(0.75, 0.75, 0.35, mat('#222'), x, 0.75, z, stn, 16); wh.rotation.x = Math.PI / 2; const hub = cyl(0.3, 0.3, 0.38, mat('#e3262f'), x, 0.75, z, stn, 10); hub.rotation.x = Math.PI / 2; stnWheels.push(wh, hub); }
box(30, 0.9, 4, mat('#c9ccd0'), -4, 0.45, 9.2, stn); // base under building
const stnPuffs = makePuffs(12, '#9a9a9a');
// whale on a flatcar
const whale = new THREE.Group(); world.add(whale);
{ box(11, 0.35, 2.4, mat('#5a4a3a'), 0, 0.75, 0, whale); for (const x of [-4, -1.4, 1.4, 4]) for (const z of [-0.75, 0.75]) { const wh = cyl(0.42, 0.42, 0.2, mat('#222'), x, 0.45, z, whale, 12); wh.rotation.x = Math.PI / 2; }
  const wm = mat('#3f6a92', { r: 0.6 }); const body = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), wm); body.scale.set(5.2, 2.0, 2.1); body.position.set(0, 2.9, 0); body.castShadow = true; whale.add(body);
  const bel = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14), mat('#e8eef2')); bel.scale.set(4.4, 1.2, 1.7); bel.position.set(0.4, 2.2, 0); whale.add(bel);
  const tl = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.2, 14), wm); tl.rotation.z = Math.PI / 2; tl.position.set(-5.6, 3.3, 0); whale.add(tl);
  const fl = box(0.3, 0.25, 3.6, wm, -7.1, 3.6, 0, whale); fl.rotation.z = 0.35;
  for (const z of [-1.55, 1.55]) { box(0.3, 0.3, 0.1, mat('#111'), 3.6, 3.4, z * 1.06, whale); const fin = box(1.6, 0.18, 0.9, wm, 1.4, 2.0, z * 1.25, whale); fin.rotation.x = z > 0 ? 0.5 : -0.5; }
  const sm = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 6, 20, Math.PI), mat('#1b2f45')); sm.position.set(4.6, 2.75, 0); sm.rotation.set(0, Math.PI / 2, Math.PI); whale.add(sm);
  const sT = canvasTex(512, 96, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#111'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('ERSATZVERKEHR', W2 / 2, 68); });
  plane(6, 1.1, sT, 0, 1.05, -1.22, Math.PI, whale, true); plane(6, 1.1, sT, 0, 1.05, 1.22, 0, whale, true); }
const spout = []; { const m = new THREE.MeshStandardMaterial({ color: '#cfeaff', transparent: true, opacity: 0.85, roughness: 0.2 }); for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), m); s.visible = false; world.add(s); spout.push(s); } }
function doSpout(t, t0, at) { spout.forEach((s, i) => { const k = ((t - t0) * 1.3 + i / spout.length) % 1; s.visible = t > t0; if (!s.visible) return; const a = rnd(i) * 6.28; const r = k * 2.2 * (0.4 + rnd(i + 5)); s.position.set(at.x + Math.cos(a) * r, at.y + Math.sin(k * Math.PI) * 5.5 * (0.7 + 0.3 * rnd(i + 2)), at.z + Math.sin(a) * r); s.scale.setScalar(1 - k * 0.5); }); }
// pond next to the track
const pond = new THREE.Group(); world.add(pond); pond.position.set(-2, 0, -7);
{ const p = new THREE.Mesh(new THREE.CircleGeometry(4.5, 32), mat('#3d8fd0', { r: 0.15 })); p.rotation.x = -Math.PI / 2; p.position.y = 0.06; pond.add(p);
  const rim = new THREE.Mesh(new THREE.RingGeometry(4.4, 5.0, 32), mat('#8a7a5a')); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.05; pond.add(rim);
  for (let i = 0; i < 9; i++) { const a = rnd(i + 30) * 6.28; cyl(0.05, 0.05, 1.2, mat('#5a8a3a'), Math.cos(a) * 4.7, 0.6, Math.sin(a) * 4.7, pond, 5); }
  for (let i = 0; i < 3; i++) { const d = new THREE.Group(); pond.add(d); d.position.set(-2 + i * 1.8, 0.2, 1 - i); box(0.5, 0.3, 0.32, mat('#ffd21a'), 0, 0, 0, d); box(0.25, 0.25, 0.25, mat('#ffd21a'), 0.25, 0.25, 0, d); box(0.15, 0.06, 0.12, mat('#f08a2a'), 0.42, 0.22, 0, d); } }
// ================= FRAME =================
const PX0 = -46, PXS = 3.4, PXE = -26;
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  sun.target.position.set(-10, 0, 0); sun.position.set(5, 40, -25);
  drawBoard('404  München Hbf', 'OSTERN', '#ff6b6b', 'Zug wird getragen');
  // station drives away
  const fk = Math.max(0, t - FAHRT); const off = 7 * fk * fk; plat.position.x = off;
  stnWheels.forEach((wh, i) => { if (i % 2 === 0) wh.rotation.y = -off / 0.75; });
  stnPuffs.forEach(s => s.visible = false); if (t > FAHRT) puff(stnPuffs, t, FAHRT, V(off - 30, 1.2, 9), 3);
  // cow on platform as station chief (with lawyer kit), rides along
  cow.visible = true; law.visible = true; cow.position.set(off - 14, 0.9, 5.2); cow.rotation.y = Math.PI; cow.scale.setScalar(0.8);
  // whale
  let wx = -80; if (t > D2) wx = lerp(-80, -24, eob(clamp((t - D2 - 0.2) / (WAL - D2 + 0.3)))); if (t > ANK) wx = lerp(-24, -2, ease(clamp((t - ANK - 0.3) / 2.6)));
  whale.position.set(wx, 0, 0); whale.visible = t > D2;
  if (t > ANK + 0.3 && t < ANK + 2.9) whale.rotation.z = Math.sin(t * 9) * 0.02; else whale.rotation.z = 0;
  spout.forEach(s => s.visible = false); if (t > TEICH - 0.1) doSpout(t, TEICH - 0.1, V(wx + 2.4, 5.0, 0));
  // passenger
  let px = Math.min(PX0 + t * PXS, PXE), pz = -2.2, walking = t < (PXE - PX0) / PXS;
  const jump = clamp((t - WAL - 0.2) / 0.6);
  if (t < WAL + 0.2) { stand(pax, px, pz, Math.PI / 2); pax.g.position.y = 0.05; if (walking) walk(pax, t); }
  else { const x = lerp(px, wx + 1.2, jump), y = lerp(0.05, 4.95, jump) + Math.sin(jump * Math.PI) * 1.5, z = lerp(pz, 0, jump); px = x; pz = z;
    if (jump < 1) { stand(pax, x, z, Math.PI / 2); pax.g.position.y = y; } else { sit(pax, x, y, z, Math.PI / 2); } }
  pax.g.scale.setScalar(0.9);
  if (t > FAHRT + 0.2 && t < D2 + 1) pax.head.rotation.y = 0.5;
  // tiny train in his arms
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  mini.position.set(pax.g.position.x + 0.5, pax.g.position.y + (jump >= 1 ? 0.95 + 0.0 : 0.95) * 0.9 + 0.05, pz); mini.rotation.set(0, 0, 0); placeTrain(0.9);
  // camera
  if (t < D1) shot(t, [[0, [px + 5, 6, -10], [px - 0.5, 1.2, -1.5], 40], [4.0, [px + 5, 7, -11], [px - 0.5, 1.2, -1.5], 40], [D1, [-36, 14, -20], [-22, 1, 0], 42]]);
  else if (t < FAHRT) shot(t, [[D1, [-36, 14, -20], [-22, 1, 0], 42], [FAHRT, [-38, 20, -24], [-14, 1, 4], 46]]);
  else if (t < D2) shot(t, [[FAHRT, [-38, 20, -24], [-14, 1, 4], 46], [D2, [-40, 22, -26], [-4 + off * 0.3, 1, 4], 48]]);
  else if (t < ANK) shot(t, [[D2, [-12, 10, -24], [-32, 2.5, 0], 46], [WAL, [-14, 10, -23], [-26, 2.8, 0], 46], [ANK, [-16, 11, -22], [-24, 3.5, 0], 46]]);
  else if (t < ENDE) shot(t, [[ANK, [-34, 15, -24], [-22, 3.5, 0], 46], [ANK + 2.9, [-12, 17, -27], [-3, 3, -2], 46], [ENDE, [-10, 16, -26], [-3, 3, -2], 46]]);
  else shot(t, [[ENDE, [-10, 18, -30], [-2, 2, -2], 44], [TOT, [-20, 50, -55], [0, 0, 0], 46]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'ZU FUSS 🚶'], [KAS, 'KASSEL ✅'], [FAHRT, 'BAHNHOF WEG 💨'], [WAL, 'WAL 🐋'], [PFI, 'PFINGSTEN 🌸']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>3</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, FAHRT + 0.2, D2, 'BAHNHOF KASSEL', '🚉💨 fährt ab', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, WAL, PFI, 'ERSATZVERKEHR', '🐋 1 Wal', { cls: 'yel', top: 340, right: 30 });
  if (t >= ANK && t < ENDE) { const km = Math.max(0, Math.round(388 - (t - ANK) * 3)); o.h.push(`<div class="calc" style="top:420px">🐋 noch <b>${km} km</b> bis München</div>`); }
  o.chip(t, PFI, ENDE, 'ANKUNFT', '🌸 PFINGSTEN', { cls: 'red', top: 340, right: 30 });
  if (t >= TEICH + 0.3 && t < ENDE + 0.2) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - TEICH - 0.3) / 0.3)})">Wal oder zu Fuß? 👇</div>`);
  if (t >= ENDE + 0.2) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.2) / 0.3)})">🚆 MORGEN: TAG 4</div>`);
  finishOverlay(t, o, [D1, FAHRT, D2, ANK, ENDE], [FAHRT, WAL]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
