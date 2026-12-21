// ================= DER ZUG, DER NIE ANKOMMT – TAG 12 =================
RED = new Set(['12', '404', 'münchen', 'dunkeln', 'mond', 'lichtschalter', 'hinten', 'fällt', 'aus', 'festhalten', 'tunnel', 'passt', '13']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const SCHALT = w(1, 2), LICHT = w(1, 9), HINTEN = w(1, 11), FAELLT = w(2, 3), DAFUER = w(2, 5), HEUTE = w(2, 7), MOND = w(2, 9), FEST = w(2, 11), TUNNEL = w(3, 7), PASST = w(3, 8), ENDC = ENDE;
// events of earlier days are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30, LAUNCH = -9, SPACE = -8;
// ================= WORLD =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const world = new THREE.Group(); scene.add(world);
// track along x at z = 0
{ const rm = mat('#9aa0a8', { m: 0.6, r: 0.4 }); box(900, 0.12, 0.1, rm, 0, 0.12, -0.7, world); box(900, 0.12, 0.1, rm, 0, 0.12, 0.7, world); box(900, 0.06, 2.6, mat('#8a7a6a'), 0, 0.03, 0, world);
  for (let x = -450; x < 450; x += 1.2) box(0.3, 0.06, 2.0, mat('#6b4a32'), x, 0.07, 0, world); }
// fields + trees along the track
const treeN0 = [scene, village, world].map(p => p.children.length);
for (let i = 0; i < 120; i++) { const x = -420 + rnd(i) * 840, z = (rnd(i + 3) > 0.5 ? 1 : -1) * (6 + rnd(i + 7) * 30); tree(x, z, 0.8 + rnd(i + 9) * 0.8); }
[scene, village, world].forEach((p, j) => p.children.slice(treeN0[j]).forEach(c => { if (c.position.x > -22 && c.position.x < 12 && c.position.z < -4) c.visible = false; }));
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

// ---------- Tag 8 extras: Paket 404 mit Fernbedienung, Hologramm-Zug, Akku 1 %, Kuh frisst das Ladekabel ----------
// the last parcel (Nr. 404) stands opened in the living room
const RPX = HX + 0.4, RPZ = 3.4;
const rpk = new THREE.Group(); world.add(rpk); rpk.position.set(RPX, 0, RPZ);
{ const s = PS * 1.4; box(s, s * 0.8, s, pkM, 0, s * 0.4 + 0.12, 0, rpk); const fT = canvasTex(256, 128, (g, W2, H2) => { g.fillStyle = '#c4945a'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#fff'; g.fillRect(20, 18, 216, 92); g.strokeStyle = '#111'; g.lineWidth = 6; g.strokeRect(20, 18, 216, 92); g.fillStyle = '#e3262f'; g.font = '900 62px IN'; g.textAlign = 'center'; g.fillText('Nr. 404', 128, 88); });
  plane(s * 0.95, s * 0.48, fT, 0, s * 0.42 + 0.12, -s / 2 - 0.01, Math.PI, rpk, true);
  for (const sx of [-1, 1]) { const f = box(s * 0.5, 0.03, s, pkM, sx * s * 0.62, s * 0.8 + 0.2, 0, rpk); f.rotation.z = sx * 0.9; } }
// TV remote
const remote = new THREE.Group(); world.add(remote);
{ box(0.55, 0.16, 1.5, mat('#1b1b1f', { r: 0.4 }), 0, 0, 0, remote); const rb = cyl(0.14, 0.14, 0.08, new THREE.MeshBasicMaterial({ color: '#ff2a2a', toneMapped: false }), 0, 0.1, -0.45, remote, 14); remote.userData.btn = rb;
  for (let i = 0; i < 9; i++) cyl(0.06, 0.06, 0.06, mat('#9aa0a8'), -0.15 + (i % 3) * 0.15, 0.1, -0.1 + Math.floor(i / 3) * 0.22, remote, 8); }
// hologram train (loco cab at -x)
const holo = new THREE.Group(); world.add(holo);
const holoM = new THREE.MeshBasicMaterial({ color: '#4fe8ff', transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
const holoL = new THREE.LineBasicMaterial({ color: '#c8fbff', transparent: true, opacity: 0.95, toneMapped: false });
function hbox(w, h, d, x, y, z) { const g = new THREE.BoxGeometry(w, h, d); const m = new THREE.Mesh(g, holoM); m.position.set(x, y, z); holo.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), holoL); e.position.set(x, y, z); holo.add(e); return m; }
for (let i = 0; i < 4; i++) { const x = i * 6.4; hbox(6.0, 2.3, 2.5, x, 1.75, 0); hbox(6.0, 0.25, 2.5, x, 0.5, 0);
  for (let k = 0; k < 4; k++) for (const z of [-1.27, 1.27]) hbox(0.9, 0.7, 0.02, x - 2.1 + k * 1.4, 2.0, z);
  for (const xx of [-2.2, 2.2]) for (const z of [-0.8, 0.8]) { const g = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 12); const m = new THREE.Mesh(g, holoM); m.rotation.x = Math.PI / 2; m.position.set(x + xx, 0.42, z); holo.add(m); } }
hbox(1.4, 2.0, 2.4, -3.6, 1.5, 0); hbox(0.4, 1.0, 2.0, -4.3, 2.0, 0);
const holoNumT = canvasTex(256, 128, (g, W2, H2) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, W2, H2); g.fillStyle = '#bffcff'; g.font = '900 100px IN'; g.textAlign = 'center'; g.fillText('404', W2 / 2, 100); });
const holoNum = plane(3.0, 1.5, holoNumT, 0, 1.9, -1.3, Math.PI, holo, true); holoNum.material.blending = THREE.AdditiveBlending; holoNum.material.depthWrite = false;
const holoNum2 = plane(3.0, 1.5, holoNumT, 0, 1.9, 1.3, 0, holo, true); holoNum2.material.blending = THREE.AdditiveBlending; holoNum2.material.depthWrite = false;
holo.scale.setScalar(1.3); holo.visible = false;
const holoPuffs = makePuffs(14, '#7ff0ff');
// "AKKU 1 %" sign
const akkuT = canvasTex(420, 200, (g, W2, H2) => { g.fillStyle = '#111'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#e3262f'; g.lineWidth = 12; g.strokeRect(6, 6, W2 - 12, H2 - 12); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(34, 56, 150, 88); g.fillStyle = '#fff'; g.fillRect(184, 82, 16, 36); g.fillStyle = '#e3262f'; g.fillRect(44, 66, 14, 68); g.fillStyle = '#fff'; g.font = '900 62px IN'; g.textAlign = 'center'; g.fillText('AKKU', 310, 96); g.fillStyle = '#e3262f'; g.font = '900 64px IN'; g.fillText('1 %', 310, 164); });
const akku = plane(4.2, 2.0, akkuT, 0, 0, 0, 0, world, true);
// "DURCHGEFALLEN" stamp
const dgT = canvasTex(560, 150, (g, W2, H2) => { g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#d11'; g.lineWidth = 14; g.strokeRect(8, 8, W2 - 16, H2 - 16); g.fillStyle = '#d11'; g.font = '900 60px IN'; g.textAlign = 'center'; g.fillText('DURCHGEFALLEN', W2 / 2, 96); });
const dgStamp = plane(3.6, 0.96, dgT, 0, 0, 0, 0, world, true);
const fallPuffs = makePuffs(10, '#d8c8a8');
// charging cable hanging out of the cow's mouth (child of cow, local +x = head)
const cable = new THREE.Group(); cow.add(cable);
{ const cm = mat('#111', { r: 0.5 }); const c = new THREE.CatmullRomCurve3([V(1.48, 1.32, 0), V(1.75, 0.9, 0.15), V(1.95, 0.25, 0.35), V(2.4, 0.06, 0.6), V(3.1, 0.06, 0.45)]);
  const tb = new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.045, 6), cm); cable.add(tb); const plug = box(0.32, 0.18, 0.22, mat('#f4f4f4'), 3.25, 0.1, 0.45, cable); for (const z of [-0.05, 0.05]) box(0.14, 0.03, 0.03, mat('#c9a64a', { m: 0.8 }), 3.45, 0.1, 0.45 + z, cable); }
// TV news
function drawTV8(t) { if (tvMode === 'news8') return; tvMode = 'news8'; const g = tvT.userData.g, W2 = 512, H2 = 300;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#1d3f8f'); gr.addColorStop(1, '#0d1d4a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.strokeStyle = '#4fe8ff'; g.lineWidth = 5; for (let i = 0; i < 3; i++) g.strokeRect(120 + i * 92, 90, 86, 62); g.strokeRect(70, 100, 50, 52);
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 190, 44); g.fillStyle = '#fff'; g.font = '900 24px IN'; g.textAlign = 'left'; g.fillText('EILMELDUNG', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(0, 222, W2, 78); g.fillStyle = '#ffd21a'; g.font = '900 30px IN'; g.fillText('ZUG JETZT ALS HOLOGRAMM', 14, 256); g.fillStyle = '#fff'; g.font = '800 22px IN'; g.fillText('Sitzplätze: durchsichtig', 14, 288); tvT.needsUpdate = true; }

// ---------- Tag 9 extras: Mehrfachsteckdose, Kuh lädt (Akku-Schild), Esel als Ersatzverkehr (STREIK), Zzz ----------
const SPX = HX + 5.5, SPZ = -0.35; // power strip on the floor (next to the cow's mouth)
const strip = new THREE.Group(); world.add(strip); strip.position.set(SPX, 0.12, SPZ); strip.rotation.y = 0.3;
{ box(1.3, 0.2, 0.42, mat('#f4f4f4', { r: 0.4 }), 0, 0.1, 0, strip); for (let i = 0; i < 3; i++) { const s = cyl(0.13, 0.13, 0.03, mat('#cfcfcf'), -0.35 + i * 0.32, 0.21, 0, strip, 14); for (const z of [-0.05, 0.05]) cyl(0.025, 0.025, 0.04, mat('#333'), -0.35 + i * 0.32, 0.22, z, strip, 6); }
  const sw = box(0.16, 0.1, 0.24, new THREE.MeshBasicMaterial({ color: '#ff3a2a', toneMapped: false }), 0.55, 0.24, 0, strip); strip.userData.sw = sw;
  const tc = new THREE.CatmullRomCurve3([V(-0.65, 0.1, 0), V(-1.4, -0.1, 0.4), V(-2.2, -0.1, 1.6), V(-2.0, -0.1, 3.5)]); strip.add(new THREE.Mesh(new THREE.TubeGeometry(tc, 20, 0.04, 6), mat('#f4f4f4'))); }
// dynamic cable cow mouth -> plug
const cab9M = mat('#111', { r: 0.5 }); let cab9 = null;
function setCable9(a, b, sag) { if (cab9) { world.remove(cab9); cab9.geometry.dispose(); }
  const m1 = V(lerp(a.x, b.x, 0.3), Math.min(a.y, b.y) - sag * 0.6, lerp(a.z, b.z, 0.3)), m2 = V(lerp(a.x, b.x, 0.7), Math.min(a.y, b.y) - sag * 0.4 + 0.05, lerp(a.z, b.z, 0.7));
  cab9 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m1, m2, b]), 24, 0.05, 6), cab9M); world.add(cab9); }
const plug9 = new THREE.Group(); world.add(plug9);
{ box(0.34, 0.2, 0.24, mat('#f4f4f4'), 0, 0, 0, plug9); for (const z of [-0.05, 0.05]) box(0.14, 0.03, 0.03, mat('#c9a64a', { m: 0.8 }), 0.22, 0, z, plug9); }
// battery sign above the cow
const batT = canvasTex(440, 200, () => {}); let batV = -1;
function drawBat(p) { if (p === batV) return; batV = p; const g = batT.userData.g, W2 = 440, H2 = 200; g.clearRect(0, 0, W2, H2); g.fillStyle = '#111'; g.fillRect(0, 0, W2, H2); g.strokeStyle = p >= 100 ? '#3ad13a' : '#ffd21a'; g.lineWidth = 12; g.strokeRect(6, 6, W2 - 12, H2 - 12);
  g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(30, 56, 160, 88); g.fillStyle = '#fff'; g.fillRect(190, 82, 16, 36); g.fillStyle = p >= 100 ? '#3ad13a' : (p < 20 ? '#e3262f' : '#ffd21a'); g.fillRect(40, 66, 140 * p / 100, 68);
  g.fillStyle = '#fff'; g.font = '900 50px IN'; g.textAlign = 'center'; g.fillText('KUH', 322, 92); g.fillStyle = p >= 100 ? '#3ad13a' : '#ffd21a'; g.font = '900 62px IN'; g.fillText(p + ' %', 322, 160); batT.needsUpdate = true; }
const bat = plane(4.4, 2.0, batT, 0, 0, 0, 0, world, true);
const cowLight = new THREE.PointLight('#ffe27a', 0, 9); scene.add(cowLight);
const spark9 = makePuffs(12, '#ffe85a'), dust9 = makePuffs(16, '#d8c8a8'), donPuffs = makePuffs(12, '#ffffff'), fallPuffs9 = makePuffs(10, '#d8c8a8');
// donkey (forward = +x), with yellow ERSATZVERKEHR blanket + STREIK sign
const donkey = new THREE.Group(); world.add(donkey);
const donB = new THREE.Group(); donkey.add(donB); // body pivot (for head shake)
{ const gm = mat('#8d8a86', { r: 0.9 }), lm = mat('#e8e4dc'), dm = mat('#4a4440');
  box(1.5, 0.7, 0.62, gm, 0, 1.05, 0, donB); box(1.2, 0.36, 0.56, lm, 0.05, 0.78, 0, donB);
  for (const x of [-0.55, 0.55]) for (const z of [-0.2, 0.2]) { box(0.16, 0.72, 0.16, gm, x, 0.36, z, donB); box(0.18, 0.12, 0.18, dm, x, 0.06, z, donB); }
  const nk = box(0.36, 0.7, 0.34, gm, 0.75, 1.45, 0, donB); nk.rotation.z = -0.5; box(0.1, 0.62, 0.1, dm, 0.62, 1.55, 0, donB).rotation.z = -0.5;
  const hd = new THREE.Group(); hd.position.set(1.0, 1.75, 0); donB.add(hd); donkey.userData.head = hd;
  box(0.62, 0.36, 0.36, gm, 0.12, 0, 0, hd); box(0.26, 0.3, 0.34, lm, 0.46, -0.04, 0, hd);
  for (const z of [-0.19, 0.19]) { box(0.07, 0.07, 0.02, mat('#111'), 0.12, 0.07, z, hd); const e = box(0.1, 0.55, 0.14, gm, -0.08, 0.42, z * 0.6, hd); e.rotation.x = z > 0 ? -0.25 : 0.25; box(0.05, 0.4, 0.08, mat('#e8a8a0'), -0.04, 0.42, z * 0.6 + (z > 0 ? 0.04 : -0.04), hd).rotation.x = z > 0 ? -0.25 : 0.25; }
  const tl = box(0.08, 0.6, 0.08, gm, -0.8, 1.0, 0, donB); tl.rotation.z = 0.35; box(0.14, 0.2, 0.14, dm, -0.92, 0.7, 0, donB);
  const bT = canvasTex(512, 128, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(5, 5, W2 - 10, H2 - 10); g.fillStyle = '#111'; g.font = '900 58px IN'; g.textAlign = 'center'; g.fillText('ERSATZVERKEHR', W2 / 2, 84); });
  box(0.9, 0.04, 0.66, mat('#ffd21a'), -0.05, 1.42, 0, donB); plane(1.0, 0.28, bT, -0.05, 1.22, 0.33, 0, donB, true); plane(1.0, 0.28, bT, -0.05, 1.22, -0.33, Math.PI, donB, true); }
const strike = new THREE.Group(); donkey.add(strike); strike.position.set(-0.45, 1.4, 0.0);
{ cyl(0.04, 0.04, 1.8, mat('#8a5a32'), 0, 0.9, 0, strike, 6); const sT = canvasTex(400, 200, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#e3262f'; g.lineWidth = 16; g.strokeRect(8, 8, W2 - 16, H2 - 16); g.fillStyle = '#e3262f'; g.font = '900 104px IN'; g.textAlign = 'center'; g.fillText('STREIK', W2 / 2, 136); });
  plane(1.5, 0.75, sT, 0, 1.9, 0.03, 0, strike, true); plane(1.5, 0.75, sT, 0, 1.9, -0.03, Math.PI, strike, true); }
// Zzz
const zzT = canvasTex(128, 128, (g, W2, H2) => { g.clearRect(0, 0, W2, H2); g.fillStyle = '#ffffff'; g.strokeStyle = '#1d3f8f'; g.lineWidth = 10; g.font = '900 110px IN'; g.textAlign = 'center'; g.strokeText('Z', 64, 104); g.fillText('Z', 64, 104); });
const zz = [0, 1, 2].map(() => { const p = plane(0.9, 0.9, zzT, 0, 0, 0, 0, world, true); p.visible = false; return p; });
// "SCHLÄFT BIS MÄRZ" sign
const marzT = canvasTex(480, 200, (g, W2, H2) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(8, 8, W2 - 16, H2 - 16); g.fillStyle = '#fff'; g.font = '900 52px IN'; g.textAlign = 'center'; g.fillText('BITTE NICHT', W2 / 2, 80); g.fillText('WECKEN', W2 / 2, 140); g.fillStyle = '#ffd21a'; g.font = '800 30px IN'; g.fillText('Weckzeit: März', W2 / 2, 182); });
const marz = plane(3.0, 1.25, marzT, 0, 0, 0, 0, world, true);
// TV news
function drawTV9(t) { if (tvMode === 'news9') return; tvMode = 'news9'; const g = tvT.userData.g, W2 = 512, H2 = 300;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#1d3f8f'); gr.addColorStop(1, '#0d1d4a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.fillStyle = '#f6f3ee'; g.fillRect(170, 80, 170, 100); g.fillStyle = '#2a2522'; g.fillRect(200, 95, 40, 30); g.fillRect(280, 130, 40, 30); g.strokeStyle = '#ffd21a'; g.lineWidth = 8; g.beginPath(); g.moveTo(360, 70); g.lineTo(330, 125); g.lineTo(360, 125); g.lineTo(330, 180); g.stroke();
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 190, 44); g.fillStyle = '#fff'; g.font = '900 24px IN'; g.textAlign = 'left'; g.fillText('EILMELDUNG', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(0, 222, W2, 78); g.fillStyle = '#ffd21a'; g.font = '900 30px IN'; g.fillText('KUH JETZT ELEKTRISCH', 14, 256); g.fillStyle = '#fff'; g.font = '800 22px IN'; g.fillText('Reichweite: unbekannt · Fahrgast: vergessen', 14, 288); tvT.needsUpdate = true; }
// east wall (the cow breaks through it) + chunks + stubs that stay
const eWall = room.children.find(m => m.isMesh && Math.abs(m.position.x - 7) < 0.01 && m.geometry.parameters && m.geometry.parameters.width === 0.3);
const eStubs = [box(0.3, 3, 3.2, wallM2, 7, 1.5, 3.4, room), box(0.3, 3, 1.6, wallM2, 7, 1.5, -4.2, room)];
const eChunks = []; for (let i = 0; i < 40; i++) { const c = box(0.45 + rnd(i + 600) * 0.5, 0.35 + rnd(i + 601) * 0.4, 0.4 + rnd(i + 602) * 0.5, i % 3 ? wallM2 : mat('#c9b48e'), 0, 0, 0, world); c.visible = false; eChunks.push(c); }
function burstE(t, t0, zc) { eChunks.forEach((c, i) => { const k = t - t0; c.visible = k >= 0; if (!c.visible) return; const p0 = V(HX + 7, 0.4 + rnd(i + 605) * 2.6, zc + (rnd(i + 606) - 0.5) * 4); const v = V(5 + rnd(i + 607) * 9, 2 + rnd(i + 608) * 5, (rnd(i + 609) - 0.5) * 10);
  const tl = (v.y + Math.sqrt(v.y * v.y + 4 * 4.9 * (p0.y - 0.2))) / 9.8, q = Math.min(k, tl);
  c.position.set(p0.x + v.x * q, Math.max(0.2, p0.y + v.y * q - 4.9 * q * q), p0.z + v.z * q); c.rotation.set(q * 6 * rnd(i + 610), q * 5, q * 7 * rnd(i + 611)); }); }
const eDust = makePuffs(16, '#d8c8a8');

// ---------- Tag 10 extras: Briefkasten + Hausnummer am Gleis, Schlitten mit Weihnachtsmann, Liste, Kohle, UNARTIG-Stempel, Kalender 2027 ----------
const home10 = new THREE.Group(); world.add(home10);
{ cyl(0.06, 0.06, 1.3, mat('#555'), 0, 0.65, 0, home10, 8); box(0.7, 0.5, 0.45, mat('#1d5fd8', { r: 0.4 }), 0, 1.5, 0, home10); box(0.5, 0.06, 0.02, mat('#111'), 0, 1.62, 0.23, home10);
  const nT = canvasTex(256, 96, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#111'; g.font = '900 48px IN'; g.textAlign = 'center'; g.fillText('FAHRGAST', W2 / 2, 66); });
  plane(0.6, 0.22, nT, 0, 1.38, 0.231, 0, home10, true);
  cyl(0.06, 0.06, 2.6, mat('#555'), 1.1, 1.3, 0, home10, 8);
  const hT = canvasTex(360, 240, (g, W2, H2) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(10, 10, W2 - 20, H2 - 20); g.fillStyle = '#fff'; g.font = '800 40px IN'; g.textAlign = 'center'; g.fillText('Hausnummer', W2 / 2, 72); g.font = '900 92px IN'; g.fillText('Gleis 4 ½', W2 / 2, 180); });
  plane(1.5, 1.0, hT, 1.1, 2.4, 0.07, 0, home10, true); plane(1.5, 1.0, hT, 1.1, 2.4, -0.07, Math.PI, home10, true); }
const matT = canvasTex(400, 200, (g, W2, H2) => { g.fillStyle = '#8a5a32'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#5a3a1e'; g.lineWidth = 14; g.strokeRect(7, 7, W2 - 14, H2 - 14); g.fillStyle = '#f4e4c4'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('WILLKOMMEN', W2 / 2, 120); });
const doormat = plane(2.0, 1.0, matT, 0, 0, 0, 0, world, true); doormat.rotation.x = -Math.PI / 2;
const homePuffs = makePuffs(10, '#ffffff');
// Santa + sleigh (forward = +x)
const santa = person({ shirt: '#d8202a', pants: '#d8202a', belly: 0.25, shoes: '#111', sleeve: '#d8202a' });
{ box(0.44, 0.42, 0.14, mat('#ffffff'), 0, -0.2, 0.2, santa.head); box(0.3, 0.06, 0.06, mat('#ffffff'), 0, -0.05, 0.27, santa.head);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 14), mat('#d8202a')); c.position.set(0, 0.42, -0.05); c.rotation.x = -0.4; santa.head.add(c);
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.07, 6, 16), mat('#ffffff')); r.rotation.x = Math.PI / 2; r.position.y = 0.18; santa.head.add(r);
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat('#ffffff')); p.position.set(0, 0.62, -0.3); santa.head.add(p);
  box(0.95, 0.1, 0.5, mat('#111'), 0, 0.1, 0, santa.torso); box(0.2, 0.14, 0.04, mat('#ffd21a', { m: 0.6 }), 0, 0.1, 0.27, santa.torso); }
const sleigh = new THREE.Group(); world.add(sleigh);
{ const rm = mat('#c8141e', { r: 0.4 }), gm = mat('#ffd21a', { m: 0.7, r: 0.3 });
  box(2.6, 0.7, 1.4, rm, 0, 0.75, 0, sleigh); box(0.3, 1.2, 1.4, rm, -1.2, 1.2, 0, sleigh); box(0.6, 0.4, 1.4, rm, 1.25, 1.05, 0, sleigh);
  for (const z of [-0.6, 0.6]) { box(3.2, 0.1, 0.12, gm, 0.1, 0.12, z, sleigh); box(0.1, 0.45, 0.1, gm, -0.8, 0.35, z, sleigh); box(0.1, 0.45, 0.1, gm, 0.8, 0.35, z, sleigh); const tip = box(0.5, 0.1, 0.12, gm, 1.85, 0.32, z, sleigh); tip.rotation.z = 0.7; }
  box(2.62, 0.12, 1.42, gm, 0, 1.12, 0, sleigh);
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 10), mat('#7a5a32', { r: 1 })); sack.position.set(-0.7, 1.45, 0.1); sack.scale.set(1, 1.2, 1); sleigh.add(sack);
  sleigh.add(santa.g); santa.g.position.set(0.25, 0.35, 0); santa.g.rotation.y = Math.PI / 2; santa.legs.rotation.x = -1.45; }
const sleighTrail = makePuffs(14, '#fff6b0');
// the list (scroll)
const listT = canvasTex(400, 520, (g, W2, H2) => { g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#d8c79c'; g.fillRect(0, 0, W2, 26); g.fillRect(0, H2 - 26, W2, 26);
  g.fillStyle = '#c8141e'; g.font = '900 56px IN'; g.textAlign = 'center'; g.fillText('DIE LISTE', W2 / 2, 90);
  g.textAlign = 'left'; g.fillStyle = '#1f8a4c'; g.font = '900 38px IN'; g.fillText('ARTIG:', 30, 160); g.fillStyle = '#111'; g.font = '800 34px IN'; ['Kuh', 'Wal', 'Esel (schläft)', 'Opa'].forEach((s, i) => g.fillText('✓ ' + s, 44, 205 + i * 42));
  g.fillStyle = '#c8141e'; g.font = '900 38px IN'; g.fillText('UNARTIG:', 30, 400); g.font = '900 44px IN'; g.fillText('✗ FAHRGAST', 44, 456); });
const list10 = plane(1.8, 2.34, listT, 0, 0, 0, 0, world, true);
// coal lump
const coal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), mat('#1a1a1c', { r: 0.6, m: 0.2 })); coal.scale.set(1.2, 0.85, 1); coal.castShadow = true; world.add(coal);
const coalPuffs = makePuffs(14, '#3a3a3a');
const unT = canvasTex(520, 200, (g, W2, H2) => { g.clearRect(0, 0, W2, H2); g.strokeStyle = '#e3262f'; g.lineWidth = 16; g.strokeRect(10, 10, W2 - 20, H2 - 20); g.fillStyle = '#e3262f'; g.font = '900 112px IN'; g.textAlign = 'center'; g.fillText('UNARTIG', W2 / 2, 140); });
const unStamp = plane(3.2, 1.23, unT, 0, 0, 0, 0, world, true);
const calT = canvasTex(360, 380, (g, W2, H2) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#c8141e'; g.fillRect(0, 0, W2, 110); g.fillStyle = '#fff'; g.font = '900 60px IN'; g.textAlign = 'center'; g.fillText('DEZ 2027', W2 / 2, 80);
  g.fillStyle = '#111'; g.font = '900 190px IN'; g.fillText('24', W2 / 2, 290); g.fillStyle = '#1f8a4c'; g.font = '800 34px IN'; g.fillText('Heiligabend', W2 / 2, 350); });
const cal10 = plane(1.8, 1.9, calT, 0, 0, 0, 0, world, true);
// TV news Tag 10
function drawTV10(t) { if (tvMode === 'news10') return; tvMode = 'news10'; const g = tvT.userData.g, W2 = 512, H2 = 300;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#6fa8e8'); gr.addColorStop(1, '#d8e8f6'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.fillStyle = '#8a4a32'; for (const x of [300, 380]) { g.fillRect(x, 70, 52, 152); g.fillStyle = '#2f7a4a'; g.beginPath(); g.arc(x + 26, 72, 28, Math.PI, 0); g.fill(); g.fillStyle = '#8a4a32'; }
  g.fillStyle = '#f6f3ee'; g.fillRect(90, 140, 150, 70); g.fillStyle = '#2a2522'; g.fillRect(115, 150, 34, 24); g.fillRect(185, 175, 30, 22); g.fillStyle = '#f6f3ee'; g.fillRect(225, 115, 50, 44); for (const x of [100, 130, 200, 225]) g.fillRect(x, 205, 12, 20);
  g.fillStyle = '#e3262f'; g.fillRect(0, 0, 190, 44); g.fillStyle = '#fff'; g.font = '900 24px IN'; g.textAlign = 'left'; g.fillText('EILMELDUNG', 12, 31);
  g.fillStyle = 'rgba(0,0,0,.8)'; g.fillRect(0, 222, W2, 78); g.fillStyle = '#ffd21a'; g.font = '900 28px IN'; g.fillText('KUH IN MÜNCHEN ANGEKOMMEN', 14, 256); g.fillStyle = '#fff'; g.font = '800 22px IN'; g.fillText('Pünktlich · Fahrgäste an Bord: 0', 14, 288); tvT.needsUpdate = true; }


// ---------- Tag 11 extras: Dampflok 404, Schaufel, Kohlestücke, Kesselglut, Raketenstart, Mond mit Bahnsteigschild, Taschenlampe ----------
const steam = new THREE.Group(); world.add(steam); // forward = +x, nose at x = 3.75, open cab back at x = -3.3
const boilM = mat('#1c1c20', { r: 0.45, m: 0.3, e: '#ff2a00', ei: 0 });
{ const rd = mat('#d8202a', { r: 0.5 }), bk = mat('#1a1a1d', { r: 0.5 }), gd = mat('#e8b93a', { m: 0.7, r: 0.3 });
  box(7.0, 0.3, 1.9, rd, 0.1, 0.95, 0, steam);
  const b = cyl(0.85, 0.85, 4.3, boilM, 0.9, 2.0, 0, steam, 24); b.rotation.z = Math.PI / 2;
  const sb = cyl(0.92, 0.92, 0.7, bk, 3.1, 2.0, 0, steam, 24); sb.rotation.z = Math.PI / 2;
  for (const x of [-0.6, 0.7, 2.0]) { const r = cyl(0.88, 0.88, 0.1, gd, x, 2.0, 0, steam, 24); r.rotation.z = Math.PI / 2; }
  cyl(0.42, 0.26, 1.2, bk, 3.0, 3.3, 0, steam, 16); cyl(0.46, 0.46, 0.14, gd, 3.0, 3.9, 0, steam, 16);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 10), gd); dm.position.set(0.9, 2.9, 0); steam.add(dm); cyl(0.2, 0.2, 0.5, bk, -0.2, 2.95, 0, steam, 10);
  // cab, open at the back
  for (const z of [-0.98, 0.98]) { box(1.8, 1.0, 0.1, rd, -2.3, 1.6, z, steam); box(0.25, 0.9, 0.1, rd, -3.08, 2.5, z, steam); box(0.25, 0.9, 0.1, rd, -1.52, 2.5, z, steam); }
  box(0.1, 1.9, 1.9, rd, -1.45, 2.05, 0, steam); box(2.2, 0.16, 2.4, bk, -2.3, 3.0, 0, steam);
  const nT = canvasTex(256, 110, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(5, 5, W2 - 10, H2 - 10); g.fillStyle = '#111'; g.font = '900 86px IN'; g.textAlign = 'center'; g.fillText('404', W2 / 2, 86); });
  plane(1.3, 0.56, nT, -2.3, 1.65, -1.04, Math.PI, steam, true); plane(1.3, 0.56, nT, -2.3, 1.65, 1.04, 0, steam, true); plane(0.9, 0.39, nT, 3.47, 2.0, 0, Math.PI / 2, steam, true);
  const top = plane(1.7, 0.75, nT, -2.3, 3.1, 0, 0, steam, true); top.rotation.set(-Math.PI / 2, 0, Math.PI);
  for (const z of [-0.6, 0.6]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff3b0', toneMapped: false })); l.position.set(3.6, 1.25, z); steam.add(l); const bf = cyl(0.2, 0.2, 0.25, bk, 3.7, 0.9, z, steam, 12); bf.rotation.z = Math.PI / 2; } }
const stWheels = []; for (const [x, r] of [[-2.4, 0.5], [-0.9, 0.72], [0.65, 0.72], [2.6, 0.45]]) for (const z of [-0.95, 0.95]) { const g = new THREE.Group(); steam.add(g); g.position.set(x, r + 0.08, z); g.userData.r = r; const wl = cyl(r, r, 0.18, mat('#c8141e', { r: 0.5 }), 0, 0, 0, g, 20); wl.rotation.x = Math.PI / 2;
  for (let k = 0; k < 3; k++) { const s = box(r * 1.7, 0.1, 0.2, mat('#1a1a1d'), 0, 0, 0, g); s.rotation.z = k * Math.PI / 3; } stWheels.push(g); }
const rods = [-1.08, 1.08].map(z => box(1.9, 0.13, 0.08, mat('#c9c9c9', { m: 0.7, r: 0.3 }), -0.1, 0.8, z, steam));
const fireM = new THREE.MeshBasicMaterial({ color: '#ff8a1a', toneMapped: false }); { const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 1.0), fireM); f.position.set(-1.52, 1.75, 0); steam.add(f); }
const fireL = new THREE.PointLight('#ff7a1a', 0, 9); steam.add(fireL); fireL.position.set(-2.9, 1.9, 0);
// rocket flame out of the cab
const flame11 = new THREE.Group(); steam.add(flame11); flame11.position.set(-3.2, 1.7, 0); for (const [r, h, c] of [[0.95, 4.2, '#ff5a1a'], [0.65, 3.0, '#ffb21a'], [0.35, 1.8, '#fff6c0']]) { const f = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18), new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.9 })); f.rotation.z = Math.PI / 2; f.position.x = -h / 2; flame11.add(f); }
const smoke11 = []; for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshStandardMaterial({ color: '#eceff2', roughness: 1, transparent: true, opacity: 0.8 })); s.visible = false; world.add(s); smoke11.push(s); }
// chimney smoke: particle i was born at t0i at the chimney position posAt(t0i)
function chimney(t, t0, t1, posAt, col = '#eceff2', rise = 3.2) { const life = 2.2, n = smoke11.length, dt = life / n; const last = Math.floor(t / dt);
  for (let j = 0; j < n; j++) { const b = (last - j) * dt, s = smoke11[(((last - j) % n) + n) % n], k = (t - b) / life; s.visible = b >= t0 && b <= t1 && k < 1 && k >= 0; if (!s.visible) continue; const p = posAt(b), q = last - j;
    s.position.set(p.x + (rnd(q) - 0.6) * 1.6 * k, p.y + rise * k * (0.8 + rnd(q + 1) * 0.4), p.z + (rnd(q + 2) - 0.5) * 1.4 * k); s.scale.setScalar(0.5 + k * 2.1); s.material.opacity = 0.85 * (1 - k * k); s.material.color.set(col); } }
const blast11 = makePuffs(22, '#f2f2f2'), blastB = makePuffs(18, '#ffb060'), mDust = makePuffs(18, '#fff0c0'), pDust = makePuffs(12, '#fff0c0');
// shovel (held by the passenger)
const shovel = new THREE.Group(); pax.torso.add(shovel); shovel.position.set(0, 0.35, 0.3); { cyl(0.035, 0.035, 1.5, mat('#8a5a32'), 0, 0, 0.35, shovel, 8).rotation.x = Math.PI / 2; box(0.5, 0.06, 0.55, mat('#8f979f', { m: 0.7, r: 0.35 }), 0, 0, 1.3, shovel); }
const shovelCoal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), coal.material); shovelCoal.position.set(0, 0.16, 1.3); shovel.add(shovelCoal);
const bits = []; for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15 + rnd(i + 900) * 0.1, 0), coal.material); b.castShadow = true; b.visible = false; world.add(b); bits.push(b); }
const pile11 = new THREE.Group(); world.add(pile11); for (let i = 0; i < 24; i++) { const a = rnd(i + 910) * 6.28, r = rnd(i + 911) * 0.95; const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), coal.material); b.castShadow = true; b.position.set(Math.cos(a) * r, 0.15 + (0.95 - r) * 0.9 * rnd(i + 912), Math.sin(a) * r); b.rotation.set(i, i * 2, 0); pile11.add(b); }
// the moon (in space)
const MR = 7; const moonG = new THREE.Group(); space.add(moonG);
const moonM = new THREE.MeshStandardMaterial({ color: '#f6e6b0', roughness: 0.95, emissive: '#fff0b0', emissiveIntensity: 0.1 }), cratM = new THREE.MeshStandardMaterial({ color: '#d2bf84', roughness: 1, emissive: '#e0cf90', emissiveIntensity: 0.1 });
{ const m = new THREE.Mesh(new THREE.SphereGeometry(MR, 48, 32), moonM); m.receiveShadow = true; moonG.add(m);
  for (let i = 0; i < 26; i++) { const n = V(rnd(i + 940) * 2 - 1, rnd(i + 941) * 2 - 1, -rnd(i + 942)).normalize(); const r = 0.35 + rnd(i + 943) * 0.75; const c = new THREE.Mesh(new THREE.CircleGeometry(r, 22), cratM); c.position.copy(n).multiplyScalar(MR + 0.02 - r * r / (2 * MR) + r * r / (2 * MR)); c.lookAt(n.clone().multiplyScalar(MR * 3)); c.receiveShadow = true; 
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 8, 26), moonM); rim.position.copy(c.position); rim.quaternion.copy(c.quaternion); moonG.add(c, rim); } }
const moonSaleT = canvasTex(400, 240, (g, W2, H2) => { g.fillStyle = '#ffd21a'; g.beginPath(); g.moveTo(40, 0); g.lineTo(W2, 0); g.lineTo(W2, H2); g.lineTo(40, H2); g.lineTo(0, H2 / 2); g.closePath(); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(44, H2 / 2, 14, 0, 7); g.fill(); g.fillStyle = '#e3262f'; g.font = '900 54px IN'; g.textAlign = 'center'; g.fillText('SALE', 230, 80); g.fillStyle = '#111'; g.font = '900 90px IN'; g.fillText('2,99 €', 225, 190); });
const moonSale = plane(4.2, 2.5, moonSaleT, 0, 0, 0, 0, moonG, true);
const mSignT = canvasTex(520, 260, () => {}); let mSignV = '';
function drawMSign(v) { if (v === mSignV) return; mSignV = v; const g = mSignT.userData.g, W2 = 520, H2 = 260; const neu = v === 'neu'; g.fillStyle = neu ? '#e3262f' : '#1d3f8f'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#fff'; g.lineWidth = 14; g.strokeRect(10, 10, W2 - 20, H2 - 20); g.fillStyle = '#fff'; g.textAlign = 'center';
  g.font = neu ? '900 84px IN' : '900 100px IN'; g.fillText(neu ? 'NEUMOND' : 'MOND', W2 / 2, 122); g.fillStyle = '#ffd21a'; g.font = '900 50px IN'; g.fillText(neu ? 'heute geschlossen' : 'Gleis 1 · Endstation', W2 / 2, 200); mSignT.needsUpdate = true; }
const mSign = new THREE.Group(); moonG.add(mSign); cyl(0.08, 0.08, 3.0, mat('#888'), 0, 1.5, 0, mSign, 8); const mSignP = plane(3.8, 1.9, mSignT, 0, 3.7, -0.1, Math.PI, mSign, true);
// flashlight
const torch = new THREE.Group(); pax.arms[1].add(torch); torch.position.set(0, -0.72, 0.05); { const c = cyl(0.07, 0.07, 0.36, mat('#333'), 0, -0.1, 0, torch, 10); const h = cyl(0.12, 0.08, 0.14, mat('#ffd21a'), 0, -0.32, 0, torch, 12);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.1, 5, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3a8', transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); beam.position.y = -2.9; torch.add(beam); }
const torchL = new THREE.PointLight('#ffe9a0', 0, 12); space.add(torchL);
earth.material = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });

// ---------- Tag 12 extras: Riesen-Lichtschalter auf dem Mond, Mond als Zug (Nabe 404), Berg mit zu kleinem Tunnel ----------
const sw12 = new THREE.Group(); moonG.add(sw12); // front = -z
box(3.0, 3.8, 0.35, mat('#f4f4f0', { r: 0.4 }), 0, 2.3, 0, sw12); box(2.0, 2.5, 0.2, mat('#d6d6d0'), 0, 2.0, -0.12, sw12);
const rock12 = new THREE.Group(); sw12.add(rock12); rock12.position.set(0, 2.0, -0.25); box(1.7, 2.2, 0.3, mat('#ffffff', { r: 0.3 }), 0, 0, 0, rock12);
const swLed = box(0.3, 0.16, 0.06, new THREE.MeshBasicMaterial({ color: '#ff3a2a', toneMapped: false }), 0, 0.75, -0.17, rock12);
const swT = canvasTex(480, 110, (g, W2, H2) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, W2, H2); g.fillStyle = '#fff'; g.font = '900 62px IN'; g.textAlign = 'center'; g.fillText('MOND AN/AUS', W2 / 2, 78); });
plane(2.8, 0.64, swT, 0, 3.75, -0.2, Math.PI, sw12, true);
const hub12T = canvasTex(512, 512, (g, W2) => { g.clearRect(0, 0, W2, W2); g.fillStyle = '#e3262f'; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 256, 222, 0, 7); g.fill(); g.fillStyle = '#e3262f'; g.textAlign = 'center'; g.font = '900 170px IN'; g.fillText('404', 256, 270); g.fillStyle = '#1d3f8f'; g.font = '900 74px IN'; g.fillText('MÜNCHEN', 256, 360); g.fillStyle = '#111'; g.font = '800 40px IN'; g.fillText('ZUG', 256, 120); });
const hub12 = plane(6.4, 6.4, hub12T, 0, 0, 0, Math.PI, world, true);
const TX = -62; const berg = new THREE.Group(); world.add(berg); berg.position.set(TX, 0, 0); // cliff face at local x = 0, facing -x
{ const st = mat('#8d8578', { r: 1, flat: true }), gr = mat('#5f9a45', { r: 1, flat: true }), br = mat('#a5533a', { r: 0.9 });
  box(24, 21, 30, st, 12, 10.5, 0, berg); box(25, 1.2, 31, gr, 12.2, 21.4, 0, berg);
  for (let i = 0; i < 26; i++) { const e = i % 2 ? -1 : 1, r = 3 + rnd(i + 700) * 3.5; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), i % 3 ? st : gr); m.position.set(3 + rnd(i + 701) * 20, rnd(i + 702) * 14, e * (14 + rnd(i + 703) * 4)); m.rotation.set(i, i * 2, 0); m.castShadow = m.receiveShadow = true; berg.add(m); }
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + rnd(i + 720) * 3, 0), gr); m.position.set(5 + rnd(i + 721) * 16, 21, (rnd(i + 722) - 0.5) * 26); m.castShadow = true; berg.add(m); }
  // portal: 4.5 m high
  const bl = new THREE.MeshBasicMaterial({ color: '#050507' }); box(0.1, 3.2, 3.6, bl, -0.05, 1.6, 0, berg); const a = cyl(1.8, 1.8, 0.1, bl, -0.05, 3.0, 0, berg, 28); a.rotation.z = Math.PI / 2;
  for (const z of [-2.1, 2.1]) box(0.6, 3.2, 0.6, br, -0.15, 1.6, z, berg); for (let i = 0; i <= 10; i++) { const an = Math.PI * i / 10; const b = box(0.6, 0.75, 0.6, br, -0.15, 3.0 + Math.sin(an) * 2.1, Math.cos(an) * 2.1, berg); b.rotation.x = an === 0 ? 0 : -an + Math.PI / 2; }
  const T1 = canvasTex(560, 300, (g, W2, H2) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, W2, H2); g.strokeStyle = '#fff'; g.lineWidth = 14; g.strokeRect(10, 10, W2 - 20, H2 - 20); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 92px IN'; g.fillText('TUNNEL', W2 / 2, 120); g.fillStyle = '#ffd21a'; g.font = '900 60px IN'; g.fillText('nach MÜNCHEN', W2 / 2, 210); g.fillStyle = '#fff'; g.font = '800 36px IN'; g.fillText('nur noch 2 km', W2 / 2, 262); });
  plane(7.4, 4.0, T1, -0.3, 14.5, -9.3, -Math.PI / 2, berg, true);
  const T2 = canvasTex(300, 300, (g) => { g.clearRect(0, 0, 300, 300); g.fillStyle = '#e3262f'; g.beginPath(); g.arc(150, 150, 146, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(150, 150, 108, 0, 7); g.fill(); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 74px IN'; g.fillText('4,5 m', 150, 176); });
  plane(4.4, 4.4, T2, -0.3, 9.6, -9.3, -Math.PI / 2, berg, true); }
trees.forEach(g => { g.userData.s = g.scale.x; if (g.position.x > TX - 1 && g.position.x < TX + 28 && Math.abs(g.position.z) < 22) g.visible = false; });
const land12 = makePuffs(26, '#e8d8b0'), hit12 = makePuffs(26, '#cfc6b4'), splat12 = makePuffs(12, '#ffffff'), click12 = makePuffs(14, '#fff6b0'), push12 = makePuffs(10, '#d8c8a8');
const chunks12 = []; for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3 + rnd(i + 740) * 0.5, 0), mat('#8d8578', { flat: true })); c.castShadow = true; c.visible = false; world.add(c); chunks12.push(c); }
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


const bobAt = (t) => { const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2; return [bx, bz, rb]; };
const DX = HX - 15.4, DZ = 0, RX = DX - 0.1, PZ = -1.5; // donkey asleep on the track, passenger lies next to it (since Tag 9)
const MBX = RX - 2.8, MBZ = 2.6; // mailbox + house number
const YU = V(0, 1, 0), XU = V(1, 0, 0), SS = 0.85;
const N1 = V(Math.sin(0.34), Math.cos(0.34), 0), N2 = V(Math.sin(-0.30), Math.cos(-0.30), -0.42).normalize(), N3 = V(0.02, 1, 0.30).normalize(), N4 = V(Math.sin(-0.62), Math.cos(-0.62), -0.12).normalize(), N5 = V(Math.sin(-0.56), Math.cos(-0.56), -0.30).normalize();
const IMP = N1.clone().multiplyScalar(MR + 3.75 * SS - 1.5);
const CLICK = HINTEN + 0.3, WALK = LICHT - 0.15, LAND = HEUTE + 0.15, HITT = TUNNEL + 0.05, SPL = HITT + 0.4;
const X0 = -116, X1 = TX - 6.5;
const mxAt = (t) => { const r0 = LAND + 0.35; if (t < r0) return X0; if (t >= HITT) return X1 - 0.5 * Math.sin(clamp((t - HITT) / 0.5) * Math.PI); const k = (t - r0) / (HITT - r0); return lerp(X0, X1, 0.25 * k * k + 0.75 * k); };
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); scene.environmentIntensity = 0.4; hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX - 8, 0, 0); sun.position.set(HX + 7, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, 0.12, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  cal.scale.setScalar(1.4); lawP.visible = false; stamp.visible = false; tagSale.visible = false; cowPuffs.forEach(s => s.visible = false); klPuffs.forEach(s => s.visible = false);
  holo.visible = false; holoPuffs.forEach(s => s.visible = false); akku.visible = false; dgStamp.visible = false; fallPuffs.forEach(s => s.visible = false);
  drawTV10(t); tvGlow.intensity = 1.2;
  // family on the sofa: cheers when the cow arrives in Munich
  const cheer = t > LAUNCH && t < SPACE;
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1);
    if (cheer) { p.arms[0].rotation.set(-2.9 + Math.sin(t * 12 + i) * 0.2, 0, 0.3); p.arms[1].rotation.set(-2.9 - Math.sin(t * 12 + i) * 0.2, 0, -0.3); p.g.position.y += Math.abs(Math.sin(t * 9 + i)) * 0.15; } });
  stand(opa, HX + 5.2, 1.15, -Math.PI / 2 - 0.4); opa.head.rotation.x = 0.1;
  if (cheer) { opa.arms[0].rotation.set(-2.9, 0, 0.3); opa.arms[1].rotation.set(-2.9, 0, -0.3); opa.g.position.y = 0.05 + Math.abs(Math.sin(t * 8)) * 0.15; }
  remote.visible = true; remote.scale.setScalar(0.8); remote.position.set(HX + 2.4, 0.95, 3.45); remote.rotation.set(0, 0.4, 0); remote.userData.btn.material.color.set('#ff2a2a');
  rpk.rotation.z = 0;
  // cow is gone (Munich); Tag 9 leftovers
  cow.visible = false; law.visible = false; cowCap.visible = false; cowLight.intensity = 0; cowM.emissiveIntensity = 0;
  cable.visible = true; plug9.visible = true; plug9.position.set(SPX + 2.0, 0.1, SPZ - 0.6); plug9.rotation.set(0, 0.9, 0); if (cab9) cab9.visible = false;
  strip.visible = true; strip.position.set(SPX, 0.12, SPZ); strip.rotation.set(0, 0.3, 0); strip.userData.sw.material.color.set('#ff3a2a');
  spark9.forEach(s => s.visible = false); bat.visible = false; dust9.forEach(s => s.visible = false); eDust.forEach(s => s.visible = false);
  eWall.visible = false; eStubs.forEach(s => s.visible = true); burstE(99, 0, CZ);
  // bobby car keeps circling, empty
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const [bx, bz, rb] = bobAt(t); bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  // donkey asleep (tipped over) + Zzz + BITTE NICHT WECKEN
  donkey.visible = true; donkey.position.set(DX, 0, DZ); donkey.scale.setScalar(1.25); donkey.rotation.set(-Math.PI / 2 * 0.98, 0, 0); donkey.userData.head.rotation.set(0, 0, -0.2); donB.position.y = 0;
  strike.visible = false; donPuffs.forEach(s => s.visible = false); fallPuffs9.forEach(s => s.visible = false);
  zz.forEach((z, i) => { const k = ((t + 10) * 0.6 + i / 3) % 1; z.visible = true; z.position.set(DX + 1.3 + k * 0.8 + Math.sin(k * 6 + i) * 0.3, 0.8 + k * 3.2, DZ + 2.0 - k * 0.3); bill(z); z.scale.setScalar(0.5 + k * 0.9); z.material.opacity = 1 - k * k; });
  marz.visible = true; marz.position.set(DX - 0.4, 2.3, DZ + 1.2); bill(marz); marz.scale.setScalar(0.7);
  // home + doormat stay (since Tag 10)
  home10.visible = true; home10.position.set(MBX, 0, MBZ); home10.rotation.set(0, Math.PI + 0.35, 0); home10.scale.setScalar(1);
  doormat.visible = true; doormat.position.set(RX, 0.03, PZ); doormat.rotation.set(-Math.PI / 2, 0, 0); doormat.scale.setScalar(1.6);
  [homePuffs, sleighTrail, coalPuffs, blast11, blastB, mDust, pDust].forEach(a => a.forEach(s => s.visible = false)); smoke11.forEach(s => s.visible = false); bits.forEach(s => s.visible = false);
  sleigh.visible = false; list10.visible = false; unStamp.visible = false; cal10.visible = false;
  mini.position.set(RX + 1.1, 0.1, PZ - 0.9); mini.rotation.set(0, 0.3, 0.3); placeTrain(0.9);
  const inSpace = t < DAFUER; space.visible = inSpace; stars.visible = inSpace; world.visible = true;
  shovel.visible = false; torch.visible = false; torchL.intensity = 0; flame11.visible = false; pile11.visible = false; coal.visible = false; steam.visible = inSpace; fireL.intensity = 6; boilM.emissiveIntensity = 0.15;
  [land12, hit12, splat12, click12, push12].forEach(a => a.forEach(s => s.visible = false)); chunks12.forEach(c => c.visible = false);
  if (steam.parent !== space) space.add(steam); smoke11.forEach(s => { if (s.parent !== space) space.add(s); });
  const parP = inSpace ? space : scene; if (pax.g.parent !== parP) parP.add(pax.g); const parM = inSpace ? space : world; if (moonG.parent !== parM) parM.add(moonG);
  pax.g.quaternion.identity(); stand(pax, 0, 0, Math.PI); pax.g.scale.setScalar(1);
  sw12.visible = mSign.visible = moonSale.visible = inSpace; hub12.visible = !inSpace; berg.visible = !inSpace;
  const mx = mxAt(t);
  if (inSpace) {
    const on = t >= CLICK ? clamp((t - CLICK) / 0.08) : 0, fl = on * (1 + 0.8 * Math.max(0, 1 - (t - CLICK) / 0.5));
    setSky('#05060f', '#0a0c1e', '#131530'); scene.fog.near = 5000; scene.fog.far = 9000; placeStars(SP, 600, 1);
    hemi.intensity = lerp(0.42, 0.8, on); sun.intensity = lerp(0.35, 2.6, on); scene.environmentIntensity = lerp(0.12, 0.38, on);
    sun.target.position.set(0, SP.y + 6, 0); sun.position.set(-14, SP.y + 28, -26);
    moonM.emissiveIntensity = 0.42 * fl; cratM.emissiveIntensity = 0.32 * fl; moonG.position.set(0, 0, 0); moonG.rotation.set(0, 0, 0);
    earth.scale.setScalar(0.2); earth.position.set(-32, -14, 150); earth.rotation.set(0.3, t * 0.05, 0);
    // loco sticks in the moon ... until it literally "fällt aus"
    steam.scale.setScalar(SS); steam.quaternion.setFromUnitVectors(XU, N1.clone().negate()); steam.rotateX(-Math.PI / 2 + 0.5); steam.position.copy(IMP);
    const fk = t - FAELLT; if (fk < 0 && fk > -0.7) steam.rotateZ(Math.sin(t * 40) * 0.03);
    if (fk > 0) { steam.position.addScaledVector(N1, 5 * Math.min(fk, 1) ).add(V(3.2 * fk * fk + 1.2 * fk, -8 * fk * fk, -3 * fk)); steam.rotateZ(-fk * 2.4); }
    chimney(t, -5, FAELLT, () => IMP.clone().addScaledVector(N1, 3.2 * SS), on ? '#d8d8dc' : '#4a4a55', 2.6);
    sw12.quaternion.setFromUnitVectors(YU, N4); sw12.position.copy(N4).multiplyScalar(MR - 0.35); rock12.rotation.x = lerp(0.16, -0.16, on); swLed.material.color.set(on ? '#3aff5a' : '#ff3a2a');
    if (t > CLICK) puff(click12, t, CLICK, V(0, SP.y, 0).addScaledVector(N4, MR + 2.4), 3);
    mSign.quaternion.setFromUnitVectors(YU, N3); mSign.position.copy(N3).multiplyScalar(MR - 0.1); drawMSign(on ? 'mond' : 'neu');
    moonSale.position.set(-5.4, -1.2, -5.6); moonSale.rotation.set(0, Math.PI, -0.3 + Math.sin(t * 2) * 0.05);
    const wk = ease(clamp((t - WALK) / (CLICK - 0.3 - WALK))), jp = clamp((t - (CLICK - 0.3)) / 0.55), n = N2.clone().lerp(N5, wk).normalize();
    pax.g.quaternion.setFromUnitVectors(YU, n); pax.g.position.copy(n).multiplyScalar(MR - 0.03);
    if (t < SCHALT) { pax.g.rotateY(Math.PI + 0.3); pax.g.position.addScaledVector(n, -0.72); pax.legs.rotation.x = -1.45; }
    else if (t < WALK) { pax.g.rotateY(Math.PI + Math.sin((t - SCHALT) * 4) * 0.9); pax.g.position.addScaledVector(n, Math.sin(clamp((t - SCHALT) / 0.3) * Math.PI) * 0.4); }
    else if (t < CLICK + 0.25) { pax.g.rotateY(t < CLICK - 0.3 ? -Math.PI / 2 : -0.35); pax.g.position.addScaledVector(n, wk < 1 ? Math.abs(Math.sin((t - WALK) * 9)) * 0.45 : Math.sin(jp * Math.PI) * 1.4); pax.legs.rotation.x = Math.sin(t * 20) * 0.5; if (wk >= 1) { pax.arms[0].rotation.x = pax.arms[1].rotation.x = -1.9; } }
    else { const cheerF = t < D2; pax.g.rotateY(t > FAELLT ? Math.PI * 0.75 : Math.PI); pax.g.position.addScaledVector(n, cheerF ? Math.abs(Math.sin((t - CLICK) * 7)) * 0.5 : 0); const a = t > FAELLT ? -2.4 : cheerF ? -2.9 : 0; pax.arms[0].rotation.set(a, 0, -0.4); pax.arms[1].rotation.set(a, 0, 0.4); if (t > FAELLT) pax.head.rotation.x = 0.15; }
    if (t < WALK) { torch.visible = true; pax.arms[1].rotation.set(-1.45 + Math.sin(t * 1.6) * 0.12, 0, -0.35 + Math.sin(t * 2.1) * 0.35); pax.head.rotation.y = Math.sin(t * 2.1) * 0.35; torchL.intensity = 22; torchL.position.copy(n).multiplyScalar(MR + 1.7).add(V(0.3, 0, -1.9)); }
    else if (!on) { torchL.intensity = 18; torchL.position.copy(N4).multiplyScalar(MR + 2.6).add(V(0.6, 0, -2.6)); }
  } else {
    // ---- the moon is the train ----
    moonM.emissiveIntensity = 0.3; cratM.emissiveIntensity = 0.16; hemi.intensity = 1.1; sun.intensity = 2.0;
    const fk = clamp((t - DAFUER) / (LAND - DAFUER)), bn = t > LAND ? Math.abs(Math.sin(clamp((t - LAND) / 0.45) * Math.PI)) * 1.3 : 0; const my = MR + 0.1 + (1 - fk * fk) * 34 + bn;
    moonG.position.set(mx, my, 0); moonG.rotation.set(0, 0, -(mx - X0) / MR); hub12.position.set(mx, my, -MR - 0.12); hub12.rotation.z = Math.sin(t * 3) * 0.05;
    sun.target.position.set(mx, 0, 0); sun.position.set(mx - 14, 44, -24);
    trees.forEach(g => { const f = Math.abs(g.position.z) < 8.5 && t > LAND ? clamp((mx + 3.5 - g.position.x) / 2.5) * (g.position.x > X0 - 7 ? 1 : 0) : 0; g.scale.set(g.userData.s * (1 + f * 0.5), g.userData.s * lerp(1, 0.05, f), g.userData.s * (1 + f * 0.5)); });
    if (t > LAND) puff(land12, t, LAND, V(X0, 0.6, -6), 9); if (t > HITT) puff(hit12, t, HITT, V(TX - 1.5, 4, -4), 6);
    const top = my + MR - 0.02;
    if (t < HITT) { // log-rolling on top of the moon
      pax.g.position.set(mx, top, 0); pax.g.rotation.set(0, -Math.PI / 2 - 0.35, 0); pax.g.scale.setScalar(1.35);
      if (t < LAND + 0.35) { pax.g.position.y += 0.9 * (1 - fk) + bn * 0.7; pax.arms[0].rotation.set(-3.0, 0, 0.5 + Math.sin(t * 20) * 0.3); pax.arms[1].rotation.set(-3.0, 0, -0.5 - Math.sin(t * 20) * 0.3); pax.legs.rotation.x = Math.sin(t * 22) * 0.4; }
      else { pax.g.position.y += Math.abs(Math.sin(t * 13)) * 0.25; pax.legs.rotation.x = Math.sin(t * 26) * 0.85; pax.torso.rotation.x = 0.25; pax.torso.rotation.z = Math.sin(t * 5) * 0.2; pax.arms[0].rotation.set(Math.sin(t * 26) * 1.3, 0, 0.7); pax.arms[1].rotation.set(-Math.sin(t * 26) * 1.3, 0, -0.7); }
    } else if (t < ENDC) { // splat against the cliff, slide down onto the moon
      const q = clamp((t - HITT) / (SPL - HITT)), sl = ease(clamp((t - SPL - 0.35) / 0.9)); pax.g.scale.setScalar(1.35);
      pax.g.position.set(lerp(X1, TX - 0.45, q), lerp(MR * 2, 16.2, q) + Math.sin(q * Math.PI) * 1.5 - sl * 4.4, -0.6 * q - 1.2 * sl); pax.g.rotation.set(0, Math.PI / 2, q < 1 ? -q * 6.28 : 0);
      if (q >= 1) { pax.g.scale.set(1.5, 1.35, 0.6); pax.arms[0].rotation.set(0, 0, 2.2); pax.arms[1].rotation.set(0, 0, -2.2); puff(splat12, t, SPL, V(TX - 0.6, 16.5, -0.6), 2.5); } else { pax.arms[0].rotation.set(-3, 0, 0.6); pax.arms[1].rotation.set(-3, 0, -0.6); }
    } else { // pushing the moon
      const px = X1 - 5.75; pax.g.scale.setScalar(1.35); pax.g.position.set(px + Math.sin(t * 9) * 0.12, 0.12, -2.6); pax.g.rotation.set(0, Math.PI / 2, 0); pax.torso.rotation.x = 0.45; pax.arms[0].rotation.set(-1.7, 0, 0.1); pax.arms[1].rotation.set(-1.7, 0, -0.1); pax.legs.rotation.x = 0.35 + Math.sin(t * 18) * 0.5;
      puff(push12, ENDC + ((t - ENDC) % 0.8), ENDC, V(px - 0.8, 0.2, -2.6), 0.9); moonG.position.x += Math.sin(t * 9) * 0.05;
    }
    if (t > HITT) chunks12.forEach((c, i) => { const k = t - HITT; c.visible = true; const y0 = 3 + rnd(i + 750) * 9, vy = 2 + rnd(i + 751) * 5, tl = (vy + Math.sqrt(vy * vy + 19.6 * y0)) / 9.8, q = Math.min(k, tl); c.position.set(TX - 0.5 - rnd(i + 752) * 6 * q, Math.max(0.25, y0 + vy * q - 4.9 * q * q), -5 - rnd(i + 753) * 4 - rnd(i + 754) * 4 * q); c.rotation.set(q * 5, q * 4 + i, 0); });
  }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false);
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  const Y = SP.y;
  if (t < D1) shot(t, [[0, [-4, Y + 11.6, -15.5], [-0.9, Y + 8.6, 0], 50], [D1, [-3.6, Y + 11, -13.5], [-1.1, Y + 8.4, 0], 50]]);
  else if (t < WALK) shot(t, [[D1, [-3, Y + 13, -21], [-0.6, Y + 8.4, 0], 50], [WALK, [-4, Y + 12.4, -18], [-1.8, Y + 8.2, 0], 50]]);
  else if (t < D2) shot(t, [[WALK, [-6, Y + 11.4, -13.5], [-3.6, Y + 8.2, 0], 50], [CLICK, [-6, Y + 11.2, -13], [-3.6, Y + 8.2, 0], 50], [CLICK + 0.5, [-4, Y + 14, -25], [-0.8, Y + 6.6, 0], 50], [D2, [-3, Y + 14, -26], [-0.2, Y + 7.0, 0], 50]]);
  else if (t < DAFUER) shot(t, [[D2, [-2, Y + 14, -24], [0.6, Y + 7.8, 0], 50], [DAFUER, [-1, Y + 14, -27], [1.4, Y + 6.2, 0], 50]]);
  else if (t < MOND) shot(t, [[DAFUER, [X0 - 12, 22, -42], [X0 + 1, 12, 0], 50], [MOND, [X0 - 11, 22, -38], [X0 + 2, 9, 0], 50]]);
  else if (t < ANK) { const c = [mx - 11, 22, -36]; shot(t, [[MOND, c, [mx + 2, 8.6, 0], 50], [ANK, [mx - 15, 25, -31], [mx + 2.5, 8.6, 0], 50]]); }
  else if (t < HITT) shot(t, [[ANK, [mx - 21, 26, -36], [mx + 3.5, 8.5, 0], 52], [HITT, [X1 - 24, 23, -29], [X1 + 4.5, 9.5, -2], 52]]);
  else if (t < ENDC) shot(t, [[HITT, [X1 - 24, 23, -29], [X1 + 4.5, 9.5, -2], 52], [ENDC, [X1 - 20, 23, -25], [X1 + 4.5, 11, -2], 50]]);
  else shot(t, [[ENDC, [X1 - 20, 9.5, -19], [X1 - 2, 5.0, -1], 50], [TOT, [X1 - 25, 15, -26], [X1 + 1, 6.5, -1], 52]]);
  if (t > CLICK) camShake(t, CLICK, 0.25, 0.4); if (t > FAELLT && inSpace) camShake(t, FAELLT, 0.3, 0.5); if (t > LAND) camShake(t, LAND, 1.0, 0.8); if (t > HITT) camShake(t, HITT, 1.0, 0.9); if (t > MOND && t < HITT) camera.position.y += Math.sin(t * 40) * 0.05;
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM DUNKELN AUF DEM MOND 🌑'], [LICHT, 'LICHTSCHALTER GESUCHT 🔦'], [CLICK, 'MOND IST WIEDER AN 🌕'], [FAELLT, 'ZUG FÄLLT AUS 🚂⬇️'], [MOND, 'DER MOND FÄHRT EIN 🌕'], [HITT, 'MOND STECKT FEST ⛰️']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>12</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, 0.6, D1, 'MOND', '🌑 aus', { cls: 'red', top: 340, right: 30 });
  o.chip(t, CLICK, FAELLT, 'MOND', '💡 an', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, FAELLT, DAFUER, 'ZUG 404', '⬇️ fällt aus', { cls: 'red', top: 340, left: 30 });
  o.chip(t, MOND, FEST, 'ERSATZVERKEHR', '🌕 Mond', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, FEST, ANK, 'HALTEGRIFFE', '0 Stück', { cls: 'red', top: 340, right: 30 });
  o.chip(t, HITT, ENDC, 'TUNNEL 4,5 M · MOND', '3.474 km', { cls: 'red', top: 340, right: 30 });
  if (t >= PASST + 0.2 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - PASST - 0.2) / 0.3)})">Passt der da durch? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 13</div>`);
  finishOverlay(t, o, [D1, WALK, D2, DAFUER, ANK, ENDC], [CLICK, LAND, HITT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
