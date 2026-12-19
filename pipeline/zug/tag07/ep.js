// ================= DER ZUG, DER NIE ANKOMMT – TAG 7 =================
RED = new Set(['7', '404', 'münchen', 'kuh', 'post', 'paketen', 'aufbauanleitung', 'nicht', 'hause', 'nachbarn', 'wal', 'heiligabend', 'dienstags', '8']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const POST = w(0, 15), PAK = w(1, 6), AUF = w(1, 9), NICHT = w(2, 3), NACHB = w(2, 10), WAL = w(2, 12), HEILIG = w(3, 2), DIENST = w(3, 7), ENDC = Math.max(ENDE, w(4, 1) - 1.0);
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

// ---------- Tag 5 extras: Faxgerät, Papier-Zug, Papierstau, Papier-Wagen 7, WM 2042 im TV ----------
// rubble from the broken west wall stays on the floor
{ const rm = mat('#e9d6b2'); for (let i = 0; i < 14; i++) { const c = box(0.4 + rnd(i + 70) * 0.6, 0.25 + rnd(i + 71) * 0.3, 0.4 + rnd(i + 72) * 0.5, i % 3 ? rm : mat('#c9b48e'), HX - 7 + (rnd(i + 73) - 0.3) * 3, 0.2, (rnd(i + 74) - 0.5) * 9, world); c.rotation.set(rnd(i) * 2, rnd(i + 1) * 3, rnd(i + 2) * 2); } }
// side table + fax machine in the north-east corner
const FX = HX + 4.8, FZ = 3.6;
const fax = new THREE.Group(); world.add(fax); fax.position.set(FX, 0, FZ);
{ box(1.4, 0.08, 1.1, mat('#7a4a28'), 0, 0.85, 0, fax); for (const x of [-0.6, 0.6]) for (const z of [-0.45, 0.45]) box(0.08, 0.85, 0.08, mat('#5a3418'), x, 0.42, z, fax);
  box(1.0, 0.36, 0.8, mat('#e8e8e4'), 0, 1.07, 0, fax); box(0.7, 0.06, 0.4, mat('#cfcfca'), 0, 1.3, 0.25, fax);
  const pT = canvasTex(256, 96, (g, W2, H2) => { g.fillStyle = '#9ec79a'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#123'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('FAX 📠', W2 / 2, 64); });
  const d = plane(0.5, 0.19, pT, -0.2, 1.26, -0.2, 0, fax, true); d.rotation.x = -Math.PI / 2; }
const faxLed = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#3ad13a', toneMapped: false })); faxLed.position.set(0.3, 1.27, -0.25); fax.add(faxLed);
// printed train: sheets that come out of the fax and run along the floor toward -z
function sheetTex(i) { return canvasTex(160, 240, (g, W2, H2) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#d0d0c8'; g.lineWidth = 3; g.strokeRect(2, 2, W2 - 4, H2 - 4);
  // train drawn sideways (along sheet length = y)
  g.fillStyle = '#ffffff'; g.strokeStyle = '#111'; g.lineWidth = 6; g.fillRect(30, 0, 100, H2); g.beginPath(); g.moveTo(30, 0); g.lineTo(30, H2); g.moveTo(130, 0); g.lineTo(130, H2); g.stroke();
  g.fillStyle = '#e3262f'; g.fillRect(100, 0, 12, H2); g.fillStyle = '#7fb6ea'; for (let k = 0; k < 3; k++) { g.fillRect(46, 18 + k * 76, 40, 44); g.strokeRect(46, 18 + k * 76, 40, 44); }
  g.fillStyle = '#111'; for (const y of [40, 200]) { g.beginPath(); g.arc(140, y, 14, 0, 7); g.fill(); }
  if (i === 0) { g.save(); g.translate(80, 120); g.rotate(-Math.PI / 2); g.fillStyle = '#e3262f'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('404', 0, 18); g.restore(); }
  g.fillStyle = '#888'; g.font = '700 14px IN'; g.fillText(`S. ${i + 1}/412`, 8, H2 - 8); }); }
const NSH = 11, SHL = 0.95;
const sheets = []; for (let i = 0; i < NSH; i++) { const s = plane(0.64, SHL, sheetTex(i), 0, 0, 0, 0, world, false); s.material.side = THREE.DoubleSide; s.visible = false; sheets.push(s); }
// crumpled paper balls (Papierstau)
const balls = []; { const bm = mat('#f4f4ee', { flat: true }); for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 + rnd(i + 40) * 0.1, 0), bm); b.castShadow = true; b.visible = false; world.add(b); balls.push(b); } }
const fSmoke = makePuffs(10, '#6a6a6a');
// paper wagon 7 (folded paper, drawn with a pen)
const pw = new THREE.Group(); world.add(pw); const PWX = HX + 5.0;
const pwSideT = canvasTex(512, 220, (g, W2, H2) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 7; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(10, 20); g.lineTo(W2 - 12, 16); g.lineTo(W2 - 8, H2 - 46); g.lineTo(12, H2 - 42); g.closePath(); g.stroke();
  g.fillStyle = '#e3262f'; g.beginPath(); g.moveTo(14, H2 - 80); g.lineTo(W2 - 10, H2 - 86); g.lineTo(W2 - 10, H2 - 70); g.lineTo(14, H2 - 64); g.fill();
  g.fillStyle = '#9fd0ee'; for (let k = 0; k < 4; k++) { const x = 40 + k * 100; g.fillRect(x, 46, 70, 60); g.strokeRect(x, 46 + (k % 2) * 3, 70, 60); }
  g.fillStyle = '#111'; for (const x of [80, 170, 340, 430]) { g.beginPath(); g.arc(x, H2 - 26, 22, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(462, 76, 30, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#111'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('7', 462, 92); });
const pwM = new THREE.MeshStandardMaterial({ map: pwSideT, roughness: 0.95, side: THREE.DoubleSide });
const pwEndM = new THREE.MeshStandardMaterial({ color: '#fbfbf7', roughness: 0.95, side: THREE.DoubleSide });
{ const sA = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.55), pwM); sA.position.set(0, 0.78, 0.72); pw.add(sA);
  const sB = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.55), pwM); sB.position.set(0, 0.78, -0.72); sB.rotation.y = Math.PI; pw.add(sB);
  for (const x of [-1.8, 1.8]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 1.55), pwEndM); e.position.set(x, 0.78, 0); e.rotation.y = Math.PI / 2; pw.add(e); }
  // folded roof (two slanted planes = paper fold)
  for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 0.85), pwEndM); r.position.set(0, 1.72, s * 0.36); r.rotation.set(Math.PI / 2 - s * 0.35, 0, 0); pw.add(r); }
  const fT = canvasTex(256, 256, (g, W2, H2) => { g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = '900 150px IN'; g.textAlign = 'center'; g.fillText('7', 128, 180); });
  const n = plane(1.0, 1.0, fT, 0, 2.02, 0, 0, pw, false); n.rotation.x = -Math.PI / 2; n.material.side = THREE.DoubleSide; }
const pwPuffs = makePuffs(12, '#ffffff');
// whale spout arc onto the paper wagon
function doArc(t, t0, from, to) { spout.forEach((s, i) => { const k = ((t - t0) * 1.4 + i / spout.length) % 1; s.visible = t > t0; if (!s.visible) return; const j = (rnd(i) - 0.5) * 0.8;
  s.position.set(lerp(from.x, to.x, k) + j * 0.4, lerp(from.y, to.y, k) + Math.sin(k * Math.PI) * 4.0, lerp(from.z, to.z, k) + j); s.scale.setScalar(1 - k * 0.3); }); }
// TV: World Cup 2042
function drawTV5(mode, t) { if (mode !== 'wm') return drawTV(mode, t); const g = tvT.userData.g, W2 = 512, H2 = 300; tvMode = 'wm';
  g.fillStyle = '#2f9a3f'; g.fillRect(0, 0, W2, H2); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#2a8c39' : '#33a544'; g.fillRect(i * 64, 0, 64, H2); }
  g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(20, 40, W2 - 40, 220); g.beginPath(); g.moveTo(W2 / 2, 40); g.lineTo(W2 / 2, 260); g.stroke(); g.beginPath(); g.arc(W2 / 2, 150, 40, 0, 7); g.stroke();
  const bx = 256 + Math.sin(t * 3) * 150, by = 150 + Math.cos(t * 4.3) * 60; g.fillStyle = '#fff'; g.beginPath(); g.arc(bx, by, 14, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(bx, by, 5, 0, 7); g.fill();
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 210, 44); g.fillStyle = '#fff'; g.font = '900 26px IN'; g.textAlign = 'left'; g.fillText('● WM 2042', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.75)'; g.fillRect(0, 252, W2, 48); g.fillStyle = '#ffd21a'; g.font = '900 26px IN'; g.fillText('0:0 · NACHSPIELZEIT: 16 JAHRE', 14, 286); tvT.needsUpdate = true; }

// ---------- Tag 6 extras: Kuh kauft die Bahn (Zugchefin-Mütze, Preisschild), Klage gegen das Faxgerät, Bobbycar-Ersatzverkehr, Kalender 30. Februar ----------
// paper balls from the Tag-5 paper jam stay on the floor
const CX = HX + 3.4, CZ = -1.9; // cow spot in the living room
const cowCap = new THREE.Group(); cow.add(cowCap); cowCap.position.set(1.15, 1.78, 0);
{ cyl(0.3, 0.3, 0.2, mat('#1d3f8f'), 0, 0, 0, cowCap, 18); cyl(0.31, 0.31, 0.07, mat('#e3262f'), 0, -0.06, 0, cowCap, 18); box(0.25, 0.03, 0.4, mat('#111'), 0.28, -0.08, 0, cowCap);
  const bT = canvasTex(128, 64, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#111'; g.font = '900 34px IN'; g.textAlign = 'center'; g.fillText('CHEF', W2 / 2, 46); }); const b = plane(0.36, 0.18, bT, 0.31, 0.02, 0, Math.PI / 2, cowCap, true); }
const tagSale = plane(3.6, 2.16, canvasTex(400, 240, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.beginPath(); g.moveTo(40, 0); g.lineTo(W2, 0); g.lineTo(W2, H2); g.lineTo(40, H2); g.lineTo(0, H2 / 2); g.closePath(); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(44, H2 / 2, 14, 0, 7); g.fill(); g.fillStyle = '#e3262f'; g.font = '900 50px IN'; g.textAlign = 'center'; g.fillText('BAHN', 230, 80); g.fillStyle = '#111'; g.font = '900 90px IN'; g.fillText('2,99 €', 225, 190); }), 0, 0, 0, 0, world, true);
const stampT = canvasTex(420, 150, (g, W2, H2) => { g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#d11'; g.lineWidth = 14; g.strokeRect(8, 8, W2 - 16, H2 - 16); g.fillStyle = '#d11'; g.font = '900 78px IN'; g.textAlign = 'center'; g.fillText('VERKLAGT', W2 / 2, 104); });
const stamp = plane(2.4, 0.86, stampT, 0, 0, 0, 0, world, true);
const lawP = plane(1.1, 1.1, canvasTex(256, 256, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 12; g.strokeRect(6, 6, W2 - 12, H2 - 12); g.fillStyle = '#111'; g.font = '900 150px IN'; g.textAlign = 'center'; g.fillText('§', W2 / 2, 180); }), 0, 0, 0, 0, world, true);
const klPuffs = makePuffs(10, '#ffffff'), cowPuffs = makePuffs(12, '#d8c8a8'), bobPuffs = makePuffs(10, '#ffffff');
// red bobby car with yellow ERSATZVERKEHR sign (forward = +x)
const bobby = new THREE.Group(); world.add(bobby);
{ const rm = mat('#e3262f', { r: 0.35 }); box(1.3, 0.38, 0.55, rm, 0, 0.42, 0, bobby); box(0.42, 0.22, 0.5, rm, -0.3, 0.68, 0, bobby); box(0.25, 0.45, 0.4, rm, 0.58, 0.62, 0, bobby);
  cyl(0.03, 0.03, 0.6, mat('#222'), 0.62, 0.9, 0, bobby, 6).rotation.x = Math.PI / 2;
  for (const x of [-0.42, 0.45]) for (const z of [-0.3, 0.3]) { const wh = cyl(0.2, 0.2, 0.14, mat('#111'), x, 0.2, z, bobby, 12); wh.rotation.x = Math.PI / 2; }
  for (const z of [-0.12, 0.12]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat('#fff')); e.position.set(0.71, 0.66, z); bobby.add(e); }
  cyl(0.03, 0.03, 1.4, mat('#777'), -0.62, 1.2, 0, bobby, 6);
  const sT = canvasTex(512, 128, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(5, 5, W2 - 10, H2 - 10); g.fillStyle = '#111'; g.font = '900 60px IN'; g.textAlign = 'center'; g.fillText('ERSATZVERKEHR', W2 / 2, 84); });
  plane(1.6, 0.4, sT, -0.62, 2.0, 0.02, 0, bobby, true); plane(1.6, 0.4, sT, -0.62, 2.0, -0.02, Math.PI, bobby, true); }
const BCX = HX - 10.5, BCZ = -4.5, BCR = 2.3; // circle outside the broken west wall
const ring = new THREE.Mesh(new THREE.RingGeometry(BCR - 0.15, BCR + 0.15, 40), new THREE.MeshBasicMaterial({ color: '#7a6a52', transparent: true, opacity: 0.6 })); ring.rotation.x = -Math.PI / 2; ring.position.set(BCX, 0.05, BCZ); world.add(ring);
// wall calendar: 30. Februar
const cal = new THREE.Group(); world.add(cal); cal.position.set(HX + 4.6, 2.0, 4.82);
{ const cT = canvasTex(256, 300, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#e3262f'; g.fillRect(0, 0, W2, 80); g.fillStyle = '#fff'; g.font = '900 46px IN'; g.textAlign = 'center'; g.fillText('FEBRUAR', W2 / 2, 58); g.fillStyle = '#111'; g.font = '900 170px IN'; g.fillText('30', W2 / 2, 245); g.strokeStyle = '#e3262f'; g.lineWidth = 10; g.beginPath(); g.arc(W2 / 2, 185, 104, 0, 7); g.stroke(); g.fillStyle = '#888'; g.font = '700 22px IN'; g.fillText('Ankunft Zug 404', W2 / 2, 288); });
  plane(1.7, 2.0, cT, 0, 0, 0, Math.PI, cal, true); box(1.8, 0.12, 0.06, mat('#555'), 0, 1.05, 0.02, cal); }
// TV news
function drawTV6(t) { if (tvMode === 'news') return; tvMode = 'news'; const g = tvT.userData.g, W2 = 512, H2 = 300;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#1d3f8f'); gr.addColorStop(1, '#0d1d4a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.fillStyle = '#f6f3ee'; g.fillRect(170, 70, 170, 110); g.fillStyle = '#2a2522'; g.fillRect(200, 90, 40, 30); g.fillRect(280, 130, 40, 30); g.fillStyle = '#e8a8a0'; g.fillRect(300, 80, 40, 30); g.fillStyle = '#1d3f8f'; g.fillRect(205, 55, 90, 22);
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 190, 44); g.fillStyle = '#fff'; g.font = '900 24px IN'; g.textAlign = 'left'; g.fillText('EILMELDUNG', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(0, 222, W2, 78); g.fillStyle = '#ffd21a'; g.font = '900 30px IN'; g.fillText('KUH KAUFT BAHN', 14, 256); g.fillStyle = '#fff'; g.font = '800 22px IN'; g.fillText('Kaufpreis: 2,99 € · Anwalt zufrieden', 14, 288); tvT.needsUpdate = true; }

// ---------- Tag 7 extras: Zug per Post (404 Pakete), Benachrichtigungskarte, Paketshop Wal, Nikolausmütze ----------
// cow keeps the CHEF cap; bobby car keeps circling outside the west wall
const PKX = HX + 5.0, PKZ = 0.9; // parcel pile spot (on top of the soggy paper wagon)
const pkLabelT = canvasTex(256, 256, (g, W2, H2) => { g.fillStyle = '#c4945a'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#e9dcae'; g.fillRect(W2 / 2 - 26, 0, 52, H2); g.fillStyle = '#fff'; g.fillRect(30, 150, 150, 84); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(30, 150, 150, 84); g.fillStyle = '#e3262f'; g.font = '900 56px IN'; g.textAlign = 'center'; g.fillText('404', 105, 212); });
const pkM = mat('#c4945a', { r: 0.9 }), pkTopM = new THREE.MeshStandardMaterial({ map: pkLabelT, roughness: 0.9 });
const PS = 0.78, NPK = 40;
const parcels = []; for (let i = 0; i < NPK; i++) { const g = new THREE.Group(); world.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(PS, PS * 0.8, PS), pkM); b.castShadow = true; g.add(b);
  const lid = new THREE.Mesh(new THREE.PlaneGeometry(PS * 0.98, PS * 0.98), pkTopM); lid.rotation.x = -Math.PI / 2; lid.position.y = PS * 0.4 + 0.01; g.add(lid); g.userData.lid = lid; g.visible = false; parcels.push(g); }
function stackPos(layers, cx, cz, y0, gap) { const out = []; layers.forEach((n, L) => { const cols = Math.ceil(Math.sqrt(n * 1.4)), rows = Math.ceil(n / cols); for (let k = 0; k < n; k++) { const c = k % cols, r = Math.floor(k / cols), j = out.length;
  out.push([V(cx + (c - (cols - 1) / 2) * gap + (rnd(j + 300) - 0.5) * 0.12 + (L % 2) * 0.2, y0 + PS * 0.4 + L * PS * 0.82, cz + (r - (rows - 1) / 2) * gap + (rnd(j + 301) - 0.5) * 0.12), (rnd(j + 302) - 0.5) * 0.5]); } }); return out; }
const PILE = stackPos([12, 9, 7, 5, 4, 3], PKX, PKZ, 0.12, 0.82);
const TOWER = stackPos([8, 8, 7, 6, 5, 4, 2], HX - 2.5 - 0.3, 0, 4.55, 0.8);
// wheels + bolts that pop out of the opened parcel
const pkWheels = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); world.add(g); const wh = cyl(0.34, 0.34, 0.16, mat('#222'), 0, 0, 0, g, 14); wh.rotation.x = Math.PI / 2; const hb = cyl(0.14, 0.14, 0.18, mat('#e3262f'), 0, 0, 0, g, 10); hb.rotation.x = Math.PI / 2; g.visible = false; pkWheels.push(g); }
const bolts = []; for (let i = 0; i < 8; i++) { const b = cyl(0.04, 0.04, 0.22, mat('#c9c9c9', { m: 0.7 }), 0, 0, 0, world, 6); b.visible = false; bolts.push(b); }
const pkPuffs = makePuffs(12, '#d8c8a8'), towPuffs = makePuffs(10, '#ffffff');
// Benachrichtigungskarte (yellow "we missed you" card)
const cardT = canvasTex(560, 360, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 12; g.strokeRect(6, 6, W2 - 12, H2 - 12); g.fillStyle = '#111'; g.fillRect(6, 6, W2 - 12, 70); g.fillStyle = '#ffd21a'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText('BENACHRICHTIGUNG', W2 / 2, 56);
  g.fillStyle = '#111'; g.font = '800 30px IN'; g.fillText('Wir haben Sie leider', W2 / 2, 122); g.fillText('nicht angetroffen.', W2 / 2, 158); g.font = '800 26px IN'; g.fillText('Ihre Sendung (404 Pakete) liegt', W2 / 2, 206); g.fillText('beim Nachbarn:', W2 / 2, 238);
  g.fillStyle = '#e3262f'; g.font = '900 84px IN'; g.fillText('WAL', W2 / 2, 326); });
const card = plane(4.2, 2.7, cardT, 0, 0, 0, 0, world, true);
// Paketshop sign
const shopT = canvasTex(520, 300, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#1d3f8f'; g.lineWidth = 14; g.strokeRect(7, 7, W2 - 14, H2 - 14); g.fillStyle = '#1d3f8f'; g.fillRect(7, 7, W2 - 14, 92); g.fillStyle = '#fff'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('PAKETSHOP WAL', W2 / 2, 72);
  g.fillStyle = '#111'; g.font = '800 34px IN'; g.fillText('Öffnungszeiten:', W2 / 2, 156); g.fillStyle = '#e3262f'; g.font = '900 58px IN'; g.fillText('nur DIENSTAGS', W2 / 2, 226); g.fillStyle = '#555'; g.font = '700 26px IN'; g.fillText('Abholung nur mit Ausweis', W2 / 2, 270); });
const shop = plane(3.6, 2.08, shopT, 0, 0, 0, 0, world, true);
// Santa hat for the whale (Heiligabend)
const hat = new THREE.Group(); world.add(hat);
{ const c = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.0, 18), mat('#d8202a')); c.position.y = 1.0; c.rotation.z = -0.35; hat.add(c); const r = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.2, 8, 22), mat('#ffffff')); r.rotation.x = Math.PI / 2; hat.add(r);
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), mat('#ffffff')); p.position.set(0.62, 1.85, 0); hat.add(p); }
// TV news
function drawTV7(t) { if (tvMode === 'news7') return; tvMode = 'news7'; const g = tvT.userData.g, W2 = 512, H2 = 300;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#1d3f8f'); gr.addColorStop(1, '#0d1d4a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  for (let i = 0; i < 6; i++) { const x = 150 + (i % 3) * 72, y = 70 + Math.floor(i / 3) * 62; g.fillStyle = '#c4945a'; g.fillRect(x, y, 64, 54); g.fillStyle = '#e9dcae'; g.fillRect(x + 26, y, 12, 54); }
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 190, 44); g.fillStyle = '#fff'; g.font = '900 24px IN'; g.textAlign = 'left'; g.fillText('EILMELDUNG', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(0, 222, W2, 78); g.fillStyle = '#ffd21a'; g.font = '900 30px IN'; g.fillText('ZUG KOMMT PER POST', 14, 256); g.fillStyle = '#fff'; g.font = '800 22px IN'; g.fillText('Sendungsverfolgung: „irgendwo“', 14, 288); tvT.needsUpdate = true; }
// ================= FRAME =================
const WXF = HX - 2.5;
const BALLP = balls.map((b, i) => [V(FX - 0.3 + (rnd(i + 80) - 0.5) * 2.2, 0.18 + rnd(i + 81) * 0.25 + (i > 13 ? 0.22 : 0), FZ - 1.3 + (rnd(i + 82) - 0.5) * 1.6), 0.55 + rnd(i + 83) * 0.25]);
const WETC = new THREE.Color('#a9b9c6');
const bill = (o) => o.quaternion.copy(camera.quaternion);
const OPEN = NPK - 1;
const fallT = (i) => PAK - 0.7 + i * 0.04, moveT = (i) => NACHB + 0.15 + i * 0.055;
const WV = [V(-2.2, 3.6, -1.4), V(-1.0, 4.2, -2.4), V(-2.8, 3.0, 0.4)];
function placeParcels(t) {
  parcels.forEach((g, i) => { const [pp, pr] = PILE[i], [tp, tr] = TOWER[i]; const f0 = fallT(i), m0 = moveT(i);
    g.visible = t > f0; if (!g.visible) return; g.scale.setScalar(1);
    if (t < f0 + 0.5) { const k = (t - f0) / 0.5; g.position.set(pp.x, lerp(16, pp.y, k * k), pp.z); g.rotation.set(k * 1.5, pr + k * 2, 0); }
    else if (t < m0) { g.position.copy(pp); g.rotation.set(0, pr, 0); if (t < f0 + 0.62) g.scale.set(1.12, 0.85, 1.12); }
    else if (t < m0 + 0.6) { const k = ease((t - m0) / 0.6); g.position.set(lerp(pp.x, tp.x, k), lerp(pp.y, tp.y, k) + Math.sin(k * Math.PI) * 4.5, lerp(pp.z, tp.z, k)); g.rotation.set(0, lerp(pr, tr, k) + k * 6.28, 0); }
    else { g.position.copy(tp); g.rotation.set(0, tr, 0); const wob = t > WAL + 0.15 ? Math.sin(t * 7 + i) * 0.03 : 0; g.rotation.z = wob; }
    g.userData.lid.visible = !(i === OPEN && t > AUF);
  });
  // opened parcel: wheels + bolts pop out
  const p0 = PILE[OPEN][0]; const kk = t - AUF;
  pkWheels.forEach((wg, k) => { wg.visible = kk > 0; if (!wg.visible) return; const v = WV[k]; const tl = (v.y + Math.sqrt(v.y * v.y + 4 * 4.9 * (p0.y + 0.4 - 0.34))) / 9.8; const q = Math.min(kk, tl);
    wg.position.set(p0.x + v.x * q + (kk > tl ? v.x * 0.3 * Math.min(1, kk - tl) : 0), Math.max(0.34, p0.y + 0.4 + v.y * q - 4.9 * q * q), p0.z + v.z * q); wg.rotation.set(0, k, -kk * 5 * (kk < tl + 1 ? 1 : 0)); });
  bolts.forEach((b, k) => { b.visible = kk > 0; if (!b.visible) return; const a = rnd(k + 500) * 6.28, sp = 1 + rnd(k + 501) * 1.5, vy = 3 + rnd(k + 502) * 2; const tl = (vy + Math.sqrt(vy * vy + 4 * 4.9 * (p0.y + 0.4))) / 9.8, q = Math.min(kk, tl);
    b.position.set(p0.x + Math.cos(a) * sp * q, Math.max(0.05, p0.y + 0.4 + vy * q - 4.9 * q * q), p0.z + Math.sin(a) * sp * q); b.rotation.set(kk * 9, k, kk < tl ? kk * 7 : Math.PI / 2); });
}
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX, 0, 0); sun.position.set(HX + 15, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  // leftovers: soggy paper wagon 7 (now under the parcel pile), paper balls, calendar 30. Februar
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, t > PAK ? 0.12 : 0.38, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  cal.scale.setScalar(1.4); lawP.visible = false; stamp.visible = false; tagSale.visible = false; cowPuffs.forEach(s => s.visible = false); klPuffs.forEach(s => s.visible = false);
  drawTV7(t); tvGlow.intensity = 1.2;
  // family + opa
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); });
  famP[0].arms[0].rotation.set(-1.0, 0, 0);
  if (t > PAK && t < D2) famP.forEach(p => p.head.rotation.y = -0.7);
  if (t > NACHB && t < ANK) famP.forEach(p => p.head.rotation.y = 0.6);
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI);
  if (t > DIENST && t < DIENST + 1.4) { opa.head.rotation.y = 0.9; opa.arms[0].rotation.set(-2.4, 0, 0.3); }
  // cow = Zugchefin with lawyer, stays in the living room
  cow.visible = true; cow.position.set(CX, 0, CZ); cow.rotation.set(0, Math.PI * 0.75, 0); cow.scale.setScalar(1.15); law.visible = true; law.children[law.children.length - 1].visible = !((t > D1 && t < D2) || (t > HEILIG - 0.3 && t < ENDC)); cowCap.visible = true; cowCap.scale.setScalar(1);
  if (t > POST && t < POST + 0.5) cow.position.y = Math.sin((t - POST) / 0.5 * Math.PI) * 0.35;
  // passenger circles on the bobby car outside, with the 1:87 model
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2;
  bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  const fx = Math.cos(rb), fz = -Math.sin(rb); sit(pax, bx - fx * 0.2, 0.62, bz - fz * 0.2, rb + Math.PI / 2); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25); pax.head.rotation.z = Math.sin(t * 6) * 0.15;
  mini.position.set(pax.g.position.x + fx * 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, pax.g.position.z + fz * 0.5); mini.rotation.set(0, rb + Math.PI / 2 - Math.PI / 2, 0); placeTrain(0.9);
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // parcels
  placeParcels(t);
  pkPuffs.forEach(s => s.visible = false); if (t > PAK - 0.2) puff(pkPuffs, t, PAK - 0.2, V(PKX, 0.6, PKZ), 2.6);
  towPuffs.forEach(s => s.visible = false); if (t > moveT(NPK - 1) + 0.6) puff(towPuffs, t, moveT(NPK - 1) + 0.6, V(wx - 0.3, 9.5, 0), 1.8);
  spout.forEach(s => s.visible = false); if (t > WAL + 0.15 && t < HEILIG + 1.2) doSpout(t, WAL + 0.15, V(wx + 2.6, 4.8, 0));
  // card, shop sign, hat
  card.visible = t > NICHT && t < NACHB + 0.4; if (card.visible) { card.position.set(BCX, 3.6, BCZ + 0.3); bill(card); card.scale.setScalar(0.8 * eob(clamp((t - NICHT) / 0.3))); }
  shop.visible = t > DIENST - 0.5; if (shop.visible) { shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.8 * eob(clamp((t - DIENST + 0.5) / 0.3))); }
  hat.visible = t > HEILIG; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(t > HEILIG ? 1.1 * eob(clamp((t - HEILIG) / 0.35)) : 0.01);
  // camera
  if (t < POST - 0.6) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [POST - 0.6, [HX - 4, 17, -17], [HX + 2, 1.5, -0.5], 46]]);
  else if (t < D1) shot(t, [[POST - 0.6, [HX - 1, 10, -12.5], [HX + 4.2, 1.6, -2.4], 46], [D1, [HX - 0.5, 9, -11.5], [HX + 4.2, 1.6, -2.4], 46]]);
  else if (t < D2) shot(t, [[D1, [HX + 0.5, 12, -11], [PKX - 0.5, 1.6, PKZ - 0.5], 46], [D2, [HX + 0.5, 10.5, -9.5], [PKX - 0.8, 1.3, PKZ - 0.5], 46]]);
  else if (t < NACHB - 0.2) shot(t, [[D2, [HX - 8, 9.5, -13], [BCX, 2.4, BCZ], 46], [NACHB - 0.2, [HX - 11, 9, -14], [BCX, 2.8, BCZ], 46]]);
  else if (t < HEILIG - 0.3) shot(t, [[NACHB - 0.2, [HX - 2, 17, -19], [HX, 4, 0.5], 46], [HEILIG - 0.3, [HX - 3, 15, -16.5], [wx, 5, 0], 46]]);
  else if (t < ENDC) shot(t, [[HEILIG - 0.3, [wx + 9, 12.5, -14.5], [wx + 3.2, 5.0, 0], 46], [ENDC, [wx + 9.5, 11.5, -13], [wx + 3.6, 4.6, 0], 46]]);
  else shot(t, [[ENDC, [HX - 6, 14, -24], [HX - 3, 3, -1], 50], [TOT, [HX - 16, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > PAK - 0.2) camShake(t, PAK - 0.2, 0.25, 1.2);
  if (t > moveT(NPK - 1) + 0.6) camShake(t, moveT(NPK - 1) + 0.6, 0.2, 0.5);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [POST, 'PER POST 📦'], [PAK, '404 PAKETE 📦'], [AUF, 'OHNE ANLEITUNG ❌'], [NICHT, 'NICHT ANGETROFFEN 🚪'], [WAL, 'BEIM WAL 🐋'], [HEILIG, 'HEILIGABEND 🎄']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>7</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, POST, D1, 'ZUGCHEFIN ENTSCHEIDET', '📦 Zug kommt per Post', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, PAK, AUF, 'LIEFERUNG', '📦 404 Pakete', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, AUF, D2, 'AUFBAUANLEITUNG', '❌ liegt nicht bei', { cls: 'red', top: 340, right: 30 });
  o.chip(t, NICHT, WAL, 'ZUSTELLUNG', '🚪 nicht angetroffen', { cls: 'red', top: 340, right: 30 });
  o.chip(t, WAL, HEILIG, 'ABGEGEBEN BEIM', '🐋 Nachbarn: Wal', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, HEILIG, ENDC, 'ANKUNFT', '🎄 Heiligabend · nur dienstags', { cls: 'red', top: 340, right: 30 });
  if (t >= HEILIG + 0.8 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - HEILIG - 0.8) / 0.3)})">Holst DU ihn beim Wal ab? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 8</div>`);
  finishOverlay(t, o, [POST - 0.6, D1, D2, NACHB - 0.2, HEILIG - 0.3, ENDC], [PAK - 0.2]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
