// ================= DER ZUG, DER NIE ANKOMMT – TAG 4 =================
RED = new Set(['4', '404', 'münchen', 'wal', 'weichenstörung', 'wohnzimmer', 'modell', 'kanada', 'mond', 'günstig', '5']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const WEICHE = w(1, 3), WOHN = w(1, 10), MODELL = w(2, 9), KANADA = w(2, 14), MOND = w(3, 4), STEHT = w(3, 6);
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
let ALL = [pax, lokf, wife, ...kidsP, ...bidders];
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

// ---------- Tag 4 extras: Weiche, Wohnzimmer (offenes Puppenhaus), TV, Mond mit Preisschild ----------
const HX = 22; // living room center x (on the track)
const room = new THREE.Group(); world.add(room); room.position.set(HX, 0, 0);
const wallM = mat('#f1e3c8'), wallM2 = mat('#e9d6b2');
box(14, 0.1, 10, mat('#b98a5a'), 0, 0.08, 0, room); // parquet
{ const rug = box(6, 0.04, 4, mat('#b8323a'), -1, 0.15, -2.6, room); box(5.2, 0.05, 3.2, mat('#e8c25a'), -1, 0.16, -2.6, room); }
box(14, 3, 0.3, wallM, 0, 1.5, 5, room); box(14, 3, 0.3, wallM, 0, 1.5, -5, room); box(0.3, 3, 10, wallM2, 7, 1.5, 0, room);
for (const x of [-4, 2]) { box(2.6, 1.8, 0.05, mat('#9fd0ee', { r: 0.1 }), x, 1.8, 4.83, room); }
// wallpaper stripes on north wall + picture frames
for (let i = 0; i < 14; i++) box(0.12, 2.9, 0.02, mat('#e2cfa6'), -6.7 + i, 1.5, 4.84, room);
const picT = canvasTex(256, 200, (g, W2, H2) => { g.fillStyle = '#8a5a32'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#bfe3ff'; g.fillRect(16, 16, W2 - 32, H2 - 32); g.fillStyle = '#5a9a3a'; g.fillRect(16, 120, W2 - 32, 64); g.fillStyle = '#fff'; g.fillRect(70, 90, 110, 30); g.fillStyle = '#e3262f'; g.fillRect(70, 104, 110, 6); });
plane(2.2, 1.7, picT, -1, 1.9, 4.8, Math.PI, room, true);
// west wall (the one the whale breaks) – separate so we can hide it
const wWall = new THREE.Group(); room.add(wWall); box(0.3, 3, 10, wallM2, -7, 1.5, 0, wWall);
const wChunks = []; for (let i = 0; i < 46; i++) { const c = box(0.5 + rnd(i) * 0.5, 0.35 + rnd(i + 1) * 0.4, 0.4 + rnd(i + 2) * 0.5, i % 3 ? wallM2 : mat('#c9b48e'), 0, 0, 0, world); c.visible = false; wChunks.push(c); }
function burst(t, t0) { wChunks.forEach((c, i) => { const k = t - t0; c.visible = k >= 0 && k < 3; if (!c.visible) return; const p0 = V(HX - 7, 0.4 + rnd(i + 5) * 2.6, (rnd(i + 6) - 0.5) * 9); const v = V(4 + rnd(i + 7) * 9, 2 + rnd(i + 8) * 5, (rnd(i + 9) - 0.5) * 12); c.position.set(p0.x + v.x * k, Math.max(0.2, p0.y + v.y * k - 4.9 * k * k), p0.z + v.z * k); c.rotation.set(k * 6 * rnd(i), k * 5, k * 7 * rnd(i + 3)); }); }
const wDust = makePuffs(16, '#d8c8a8');
// sofa (faces +x toward TV), coffee table, lamp, plant
const sofa = new THREE.Group(); room.add(sofa); sofa.position.set(-1.5, 0, -3.4); sofa.rotation.y = 0;
{ const sm = mat('#3e6e5a'); box(1.0, 0.55, 3.6, sm, 0, 0.45, 0, sofa); box(0.4, 1.1, 3.6, sm, -0.6, 0.85, 0, sofa); box(1.2, 0.8, 0.35, sm, -0.1, 0.6, 1.95, sofa); box(1.2, 0.8, 0.35, sm, -0.1, 0.6, -1.95, sofa);
  for (const z of [-1.1, 0, 1.1]) box(0.9, 0.14, 1.05, mat('#4f8a70'), 0.05, 0.78, z, sofa); }
box(1.2, 0.1, 2.0, mat('#7a4a28'), 1.6, 0.55, -3.4, room); for (const x of [1.1, 2.1]) for (const z of [-4.2, -2.6]) box(0.08, 0.5, 0.08, mat('#5a3418'), x, 0.3, z, room);
const mug = cyl(0.12, 0.1, 0.22, mat('#e3262f'), 1.4, 0.72, -3.2, room, 10); const bowl = cyl(0.3, 0.18, 0.16, mat('#f4f4f4'), 1.8, 0.68, -3.7, room, 14);
for (let i = 0; i < 6; i++) { const ch = cyl(0.07, 0.07, 0.03, mat('#f2c04a'), 1.7 + rnd(i) * 0.2, 0.77, -3.8 + rnd(i + 2) * 0.2, room, 8); }
cyl(0.06, 0.06, 2.2, mat('#333'), -2.6, 1.1, -4.4, room, 8); { const sh = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.7, 16, 1, true), mat('#ffe7a8', { r: 0.6 })); sh.position.set(-2.6, 2.3, -4.4); sh.material.side = THREE.DoubleSide; room.add(sh); }
cyl(0.35, 0.28, 0.6, mat('#b4643a'), 6.2, 0.3, 4.2, room, 12); for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), mat('#4a9a3a')); l.position.set(6.2 + (rnd(i) - 0.5) * 0.7, 0.9 + rnd(i + 1) * 0.9, 4.2 + (rnd(i + 2) - 0.5) * 0.7); room.add(l); }
// TV in the south-east corner, angled toward the sofa + camera
const tv = new THREE.Group(); room.add(tv); tv.position.set(5.6, 0, -3.9); tv.rotation.y = -Math.PI / 2 - 0.35;
box(2.6, 0.7, 0.8, mat('#5a3418'), 0, 0.35, 0, tv); box(3.4, 2.0, 0.15, mat('#111'), 0, 1.85, 0, tv);
const tvT = canvasTex(512, 300, () => {}); const tvS = plane(3.15, 1.8, tvT, 0, 1.85, 0.09, 0, tv, true);
let tvMode = '';
function drawTV(mode, t) { const g = tvT.userData.g, W2 = 512, H2 = 300; if (mode === tvMode && mode !== 'ca') return; tvMode = mode;
  if (mode === 'prog') { const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#2a5bd7'); gr.addColorStop(1, '#0d1d4a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2); g.fillStyle = '#fff'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('ABENDPROGRAMM', W2 / 2, 130); g.font = '800 30px IN'; g.fillStyle = '#ffd21a'; g.fillText('20:15  Gemütlicher Abend', W2 / 2, 190); }
  else { // live from Canada: snowy mountains, real train 404, moose
    const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#7fb6ea'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
    g.fillStyle = '#6a7f99'; g.beginPath(); g.moveTo(0, 210); g.lineTo(90, 90); g.lineTo(170, 190); g.lineTo(260, 70); g.lineTo(360, 180); g.lineTo(440, 100); g.lineTo(512, 170); g.lineTo(512, 300); g.lineTo(0, 300); g.fill();
    g.fillStyle = '#fff'; for (const [x, y] of [[90, 90], [260, 70], [440, 100]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 26, y + 34); g.lineTo(x + 26, y + 34); g.fill(); }
    g.fillStyle = '#f4f8ff'; g.fillRect(0, 215, W2, 85); g.fillStyle = '#555'; g.fillRect(0, 238, W2, 6);
    const ox = 330 - ((t * 60) % 700); for (let i = 0; i < 5; i++) { const x = ox + i * 64; g.fillStyle = '#f4f4f4'; g.fillRect(x, 196, 60, 40); g.fillStyle = '#e3262f'; g.fillRect(x, 222, 60, 6); g.fillStyle = '#9fd0ee'; g.fillRect(x + 6, 202, 20, 12); g.fillRect(x + 32, 202, 20, 12); }
    g.fillStyle = '#e3262f'; g.font = '900 20px IN'; g.textAlign = 'left'; g.fillText('404', ox + 8, 192);
    g.fillStyle = '#5a3a22'; g.fillRect(70, 200, 60, 30); g.fillRect(122, 186, 22, 22); g.fillRect(74, 228, 8, 22); g.fillRect(118, 228, 8, 22); g.fillStyle = '#c9a06a'; g.fillRect(112, 168, 44, 8); g.fillRect(112, 160, 8, 16); g.fillRect(148, 160, 8, 16);
    g.fillStyle = '#e3262f'; g.fillRect(0, 0, 150, 44); g.fillStyle = '#fff'; g.font = '900 26px IN'; g.fillText('● LIVE', 14, 31); g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(0, 252, W2, 48); g.fillStyle = '#ffd21a'; g.font = '900 28px IN'; g.fillText('KANADA: ZUG 404 GESICHTET', 14, 286); }
  tvT.needsUpdate = true; }
const tvGlow = new THREE.PointLight('#9fc8ff', 0, 8); tvGlow.position.set(HX + 4.4, 1.9, -3.2); scene.add(tvGlow);
// family on the sofa (new neighbours) + grandpa in armchair
const famP = [person({ shirt: '#e8a83a', pants: '#3a4a63', comb: '#5a3a22', shoes: '#eee' }), person({ shirt: '#8a5ad8', pants: '#333', comb: '#c9a06a', shoes: '#eee' }), person({ shirt: '#6ab0e8', pants: '#333', shoes: '#eee' })];
const opa = person({ shirt: '#7a8a6a', pants: '#4a4a4a', glasses: true, stache: '#ddd', shoes: '#3a2a1e' });
const chair = new THREE.Group(); room.add(chair); chair.position.set(2.4, 0, 3.6); { const cm = mat('#8a3b2b'); box(1.2, 0.5, 1.2, cm, 0, 0.4, 0, chair); box(1.2, 1.2, 0.3, cm, 0, 0.9, 0.55, chair); box(0.25, 0.75, 1.2, cm, 0.6, 0.6, 0, chair); box(0.25, 0.75, 1.2, cm, -0.6, 0.6, 0, chair); }
// switch: yellow warning sign + signal before the house
const sw = new THREE.Group(); world.add(sw); sw.position.set(-6, 0, -2.6);
{ cyl(0.08, 0.08, 3, mat('#777'), 0, 1.5, 0, sw, 8); const sT = canvasTex(256, 256, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.beginPath(); g.moveTo(W2 / 2, 10); g.lineTo(W2 - 10, H2 - 20); g.lineTo(10, H2 - 20); g.closePath(); g.fill(); g.lineWidth = 14; g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#111'; g.font = '900 120px IN'; g.textAlign = 'center'; g.fillText('!', W2 / 2, 200); });
  const s = plane(2.2, 2.2, sT, 0, 3.8, 0, 0, sw, true); s.rotation.x = -0.6;
  const wT = canvasTex(400, 90, (g, W2, H2) => { g.fillStyle = '#111'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#ffd21a'; g.font = '900 52px IN'; g.textAlign = 'center'; g.fillText('WEICHE', W2 / 2, 66); }); const wp = plane(2.6, 0.6, wT, 0, 2.5, 0.05, 0, sw, true); }
const sigL = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff2a2a', toneMapped: false })); sigL.position.set(-6, 3.0, 2.4); world.add(sigL); cyl(0.08, 0.08, 3, mat('#777'), -6, 1.5, 2.4, world, 8); box(0.5, 0.9, 0.3, mat('#222'), -6, 3.0, 2.5, world);
// the moon – on sale ("günstig")
const moon = new THREE.Group(); scene.add(moon);
{ const mm = new THREE.Mesh(new THREE.SphereGeometry(9, 32, 20), new THREE.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false })); moon.add(mm);
  for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.9 + rnd(i) * 1.4, 18), new THREE.MeshBasicMaterial({ color: '#e8d79a', toneMapped: false })); const a = rnd(i + 3) * 6.28, r = rnd(i + 5) * 6; c.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); c.position.z = Math.sqrt(Math.max(0, 81 - r * r)) + 0.05; moon.add(c); }
  const tagT = canvasTex(400, 240, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.beginPath(); g.moveTo(40, 0); g.lineTo(W2, 0); g.lineTo(W2, H2); g.lineTo(40, H2); g.lineTo(0, H2 / 2); g.closePath(); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(44, H2 / 2, 14, 0, 7); g.fill(); g.fillStyle = '#e3262f'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('SALE', 230, 80); g.fillStyle = '#111'; g.font = '900 90px IN'; g.fillText('2,99 €', 225, 190); });
  const tag = plane(9, 5.4, tagT, 9, -6, 9.5, 0, moon, true); tag.rotation.z = -0.35; moon.userData.tag = tag; }
ALL = ALL.concat(famP, [opa]);
// ================= FRAME =================
const WX0 = -62, WHIT = HX - 7 - 5.8, WSTOP = HX - 2.5;
function WX(t) { if (t < WOHN) return lerp(WX0, WHIT, t / WOHN); const k = clamp((t - WOHN) / 1.3); return lerp(WHIT, WSTOP, 1 - (1 - k) * (1 - k)); }
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; cow.visible = false; stnPuffs.forEach(s => s.visible = false);
  sun.target.position.set(10, 0, 0); sun.position.set(25, 40, -25);
  // whale
  const wx = WX(t); whale.position.set(wx, 0, 0); whale.visible = true;
  whale.rotation.z = (t > WOHN && t < WOHN + 1.3) ? Math.sin(t * 14) * 0.025 : 0;
  // wall breaks
  wWall.visible = t < WOHN; burst(t, WOHN); wDust.forEach(s => s.visible = false); if (t > WOHN) puff(wDust, t, WOHN, V(HX - 7, 1.2, 0), 4);
  // signal blinks after WEICHE
  sigL.material.color.set(t > WEICHE && Math.floor(t * 4) % 2 ? '#ffd21a' : '#ff2a2a'); sw.rotation.z = t > WEICHE ? Math.sin((t - WEICHE) * 10) * 0.06 * Math.max(0, 1 - (t - WEICHE) / 2) : 0;
  // TV
  drawTV(t >= KANADA ? 'ca' : 'prog', t); tvGlow.intensity = 1.2;
  // family on sofa: watches TV, turns to whale at the crash, turns back
  const look = (t > WOHN + 0.3 && t < D2 + 0.4) ? -1.0 : 0;
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); p.head.rotation.y = look * (i === 1 ? 1.2 : 1); });
  if (look) famP[2].arms[1].rotation.set(-2.6 + Math.sin(t * 12) * 0.3, 0, 0); // kid waves at whale
  famP[0].arms[0].rotation.set(-1.0, 0, 0); // holds remote
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI); if (t > KANADA) opa.head.rotation.y = 0.9;
  // after the crash: everybody keeps calm; at Kanada everybody leans to the TV
  if (t > KANADA) famP.forEach(p => { p.g.rotation.z = -0.08; });  else famP.forEach(p => { p.g.rotation.z = 0; });
  // passenger rides on the whale, holding the model train
  const px = wx + 1.2; sit(pax, px, 4.95, 0, Math.PI / 2); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  if (t > MODELL - 0.2 && t < KANADA) pax.head.rotation.x = 0.55; // looks down at the model
  if (t >= KANADA) { pax.head.rotation.y = -0.6; }
  if (t > WOHN - 0.3 && t < WOHN + 0.6) pax.arms[1].rotation.set(-3.0, 0, -0.4);
  mini.position.set(pax.g.position.x + 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, 0); mini.rotation.set(0, 0, 0); placeTrain(0.9);
  if (t > MODELL && t < KANADA) mini.position.y += Math.abs(Math.sin((t - MODELL) * 6)) * 0.08;
  // whale spout soaks the family at the end
  spout.forEach(s => s.visible = false); if (t > STEHT) doSpout(t, STEHT, V(wx + 2.4, 5.0, -1.5));
  // moon rises (on sale)
  const mk = ease(clamp((t - ANK) / 2.6)); moon.visible = t > ANK - 0.5; moon.position.set(HX + 10, lerp(-14, 34, mk), 140); moon.rotation.y = Math.PI;
  moon.userData.tag.visible = t > MOND; if (t > MOND) moon.userData.tag.scale.setScalar(eob((t - MOND) / 0.35)); moon.userData.tag.rotation.z = -0.35 + Math.sin(t * 3) * 0.05;
  // camera
  const W0 = WX(0), Wd = WX(D1), Ww = WX(WEICHE);
  if (t < D1) shot(t, [[0, [W0 + 13, 13, -15], [W0 + 1, 4.5, 0], 46], [D1, [Wd + 14, 14, -16], [Wd + 1, 4.5, 0], 46]]);
  else if (t < WOHN) shot(t, [[D1, [Wd + 14, 14, -16], [Wd + 1, 4.5, 0], 46], [WEICHE, [Ww - 4, 16, -20], [Ww + 10, 2, 0], 46], [WOHN, [HX - 22, 20, -24], [HX - 4, 1.5, 0], 46]]);
  else if (t < D2) shot(t, [[WOHN, [HX - 22, 20, -24], [HX - 4, 1.5, 0], 46], [D2, [HX - 14, 22, -20], [HX, 1.5, 0], 48]]);
  else if (t < KANADA) shot(t, [[D2, [HX - 8, 15, -15], [HX + 1, 3.5, -1], 46], [MODELL, [HX - 8, 15, -9], [WSTOP + 1.5, 5.5, 0], 38], [KANADA - 0.2, [HX - 8, 15, -9], [WSTOP + 1.5, 5.5, 0], 38]]);
  else if (t < ANK) shot(t, [[KANADA - 0.2, [HX - 6, 11.5, -9.5], [HX + 4.5, 2.2, -3.2], 42], [ANK, [HX - 7, 12, -10.5], [HX + 4.5, 2.2, -3.2], 42]]);
  else if (t < ENDE) shot(t, [[ANK, [HX - 7, 12, -10.5], [HX + 4.5, 2.2, -3.2], 42], [MOND - 0.3, [HX - 6, 12, -26], [HX + 6, 16, 40], 52], [ENDE, [HX - 6, 12, -26], [HX + 4, 10, 30], 52]]);
  else shot(t, [[ENDE, [HX - 6, 14, -24], [HX, 3, 0], 50], [TOT, [HX - 16, 44, -46], [HX, 0, 6], 50]]);
  if (t > WOHN) camShake(t, WOHN, 0.5, 0.9);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'AUF DEM WAL 🐋'], [WEICHE, 'WEICHE ⚠️'], [WOHN, 'WOHNZIMMER 🛋️'], [MODELL, 'NUR MODELL 🧸'], [KANADA, 'IN KANADA 🇨🇦'], [MOND, 'MONDABHÄNGIG 🌙']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>4</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, WEICHE, WOHN, 'WEICHENSTÖRUNG', '⚠️ falsch abgebogen', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, WOHN + 0.2, D2, 'NEUER HALT', '🛋️ Wohnzimmer', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, MODELL, KANADA, 'ZUG IN DEN ARMEN', '🧸 nur Modell 1:87', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, KANADA, ANK, 'ECHTER ZUG 404', '🇨🇦 Kanada (live im TV)', { cls: 'red', top: 340, right: 30 });
  o.chip(t, MOND, ENDE, 'ANKUNFT', '🌙 wenn der Mond günstig steht', { cls: 'red', top: 340, right: 30, size: 22 });
  if (t >= STEHT + 0.2 && t < ENDE + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - STEHT - 0.2) / 0.3)})">Modell oder echt? 👇</div>`);
  if (t >= ENDE + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.4) / 0.3)})">🚆 MORGEN: TAG 5</div>`);
  finishOverlay(t, o, [D1, WOHN, D2, ANK, ENDE], [WOHN, KANADA]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
