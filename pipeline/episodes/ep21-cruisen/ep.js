// ================= EPISODE 090: Cruisen (§ 30 Abs. 1 S. 3 StVO: unnützes Hin- und Herfahren innerorts verboten, wenn andere belästigt werden; 100 € seit 2021, früher 20 €) =================
RED = new Set(['prüfungsfrage', 'cruist', 'golf', 'hin', 'her', 'darf', 'nein', 'unnützes', '100', 'euro', '20', '400', 'runden', 'asphalt', 'weg', '4.000', 'graben', '3', 'meter', 'tief', 'gartenzaun', 'fällt', '80.000', 'grundwasser', 'kanal', 'kreuzfahrtschiff', '3.000', 'passagiere', 'filmen', 'schlauchboot', 'pfandbons', 'durchgefallen', '90']);
const DARF = 7.04, NEIN = 8.88, EUR = 11.82, FRUEH = 13.92, TROTZ = 15.6, R400 = 16.9, ASPH = 19.76, WEG = 20.38, R4K = 21.14, GRAB = 23.08, TIEF = 24.04,
  HEINZ = 26.18, ZAUN = 27.4, FAELLT = 28.16, R80 = 29.14, GRUND = 30.84, KANAL = 33.06, KAN2 = 34.58, SCHIFF = 35.6, PASS = 37.72, FILM = 40.08,
  KALT = 41.62, SCHL = 42.76, EUR2 = 43.44, PFAND = 45.76, DURCH = 48.22, DF = 49.22, ZUM = 50.68;
const QA = [57.18, 58.86, 61.1, 65.24];

// ================= SET: Unterwamberg, Dorfstraße =================
iss.visible = false; lane.visible = false; scene.add(sun.target);
const WINTER = () => { setSky('#7fa2cc', '#c3d3e6', '#eaf0f6'); hemi.intensity = 1.5; sun.intensity = 1.9; groundM.color.set('#e9eff5'); groundM.roughness = 1; groundM.metalness = 0; scene.fog.near = 60; scene.fog.far = 220; };
house(-24, -14, '#e8d8b8', '#8a3b2a', Math.PI); house(-6, -14, '#cfe0d0', '#3b4a6a', Math.PI); house(12, -14, '#e6c9c9', '#5a3a2a', Math.PI); house(30, -14, '#d8d0e8', '#7a2a2a', Math.PI); house(48, -14, '#f0e2c0', '#4a4a4a', Math.PI);
house(-20, 13, '#d8d0e8', '#7a2a2a', 0); house(9, 13, '#f0e2c0', '#4a4a4a', 0); house(28, 13, '#d0e0e8', '#7a3b2a', 0); house(46, 13, '#e8e0d0', '#3b4a6a', 0);
for (const x of [-24, -6, 12, 30, 48]) box(7.8, 0.25, 6.4, mat('#f7fbff', { r: 1 }), x, 4.75, -14, village);
for (const x of [-20, 9, 28, 46]) box(7.8, 0.25, 6.4, mat('#f7fbff', { r: 1 }), x, 4.75, 13, village);
tree(-12, 9, 1.0); tree(20, -9, 1.1); tree(38, 9, 1.0); tree(-32, -9, 1.2);
for (let i = 0; i < 30; i++) { const x = 62 + rnd(i * 3) * 160, z = (rnd(i * 5 + 1) - 0.5) * 120; if (Math.abs(z) < 8) continue; tree(x, z, 1 + rnd(i) * 0.8); }

// ---- trench world (replaces grass+road when the street is dug out) ----
const trench = new THREE.Group(); scene.add(trench);
const slabM = mat('#e9eff5', { r: 1 }), dirtM = mat('#6a4a2e', { r: 1 }), dirt2 = mat('#57391f', { r: 1 });
box(600, 1, 297, slabM, 0, -0.5, -151.5, trench); box(600, 1, 297, slabM, 0, -0.5, 151.5, trench);
const wallL = box(600, 1, 0.12, dirtM, 0, -0.5, -3.0, trench), wallR = box(600, 1, 0.12, dirtM, 0, -0.5, 3.0, trench);
const floor = box(600, 0.2, 6, dirt2, 0, -1, 0, trench);
for (const z of [-3.8, 3.8]) box(600, 0.05, 1.6, walkM, 0, 0.025, z, trench);
const waterM = new THREE.MeshStandardMaterial({ color: '#2f6fae', roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.92 });
const water = new THREE.Mesh(new THREE.PlaneGeometry(600, 6), waterM); water.rotation.x = -Math.PI / 2; trench.add(water);
function setTrench(D, wl) { // D = depth, wl = water level (negative) or null
  wallL.scale.y = wallR.scale.y = Math.max(0.01, D); wallL.position.y = wallR.position.y = -D / 2; floor.position.y = -D - 0.1;
  water.visible = wl != null; if (wl != null) water.position.y = wl;
}
// road wear (asphalt -> gravel)
const asphBase = asphM.color.clone();

// Heinz-Dieter's garden fence (falls into the trench)
const FX = 9;
const fence = new THREE.Group(); scene.add(fence); fence.position.set(FX, 0, 4.7);
{ const fm = mat('#fafafa', { r: 0.6 }); for (let i = 0; i < 15; i++) { box(0.12, 1.1, 0.06, fm, -3.5 + i * 0.5, 0.55, 0, fence); const tp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 4), fm); tp.position.set(-3.5 + i * 0.5, 1.18, 0); fence.add(tp); }
  box(7.4, 0.08, 0.05, fm, 0, 0.35, -0.05, fence); box(7.4, 0.08, 0.05, fm, 0, 0.85, -0.05, fence);
  const gz = canvasTex(256, 70, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 70); c.strokeStyle = '#1d3f8f'; c.lineWidth = 5; c.strokeRect(3, 3, 250, 64); c.fillStyle = '#1d3f8f'; c.font = '900 26px IN'; c.textAlign = 'center'; c.fillText('BETRETEN', 128, 32); c.fillText('VERBOTEN!', 128, 60); });
  plane(0.9, 0.25, gz, 0, 0.62, -0.06, Math.PI, fence); }

// ================= GOLF (tiefergelegt, Cabrio, Unterbodenbeleuchtung) =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  box(5.0, 0.55, 2.1, bodyM, 0, 0.48, 0, g); box(1.5, 0.18, 2.08, bodyM, 1.75, 0.82, 0, g); box(1.2, 0.18, 2.08, bodyM, -1.9, 0.82, 0, g);
  for (const z of [-1.0, 1.0]) { box(2.3, 0.22, 0.1, bodyM, -0.1, 0.84, z, g); box(4.9, 0.08, 0.04, mat('#ffd21a', { e: '#ffaa00', ei: 0.4 }), 0, 0.6, z * 1.06, g); }
  const ws = box(0.06, 0.5, 1.9, mat('#bfe0ff', { r: 0.05, t: 0.35 }), 0.95, 1.08, 0, g); ws.rotation.z = 0.45; ws.castShadow = false;
  box(0.45, 0.06, 2.3, mat('#c41f2c', { r: 0.4 }), -2.45, 1.25, 0, g); for (const z of [-0.8, 0.8]) box(0.08, 0.4, 0.08, bodyM, -2.45, 1.05, z, g);
  for (const z of [-0.7, 0.7]) { box(0.05, 0.14, 0.4, mat('#ffffee', { e: '#ffffcc', ei: 0.6 }), 2.51, 0.58, z, g); box(0.05, 0.14, 0.4, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -2.51, 0.58, z, g); }
  const wheels = []; for (const x of [-1.6, 1.6]) for (const z of [-1.0, 1.0]) { const wg = new THREE.Group(); wg.position.set(x, 0.32, z); g.add(wg); const w = cyl(0.32, 0.32, 0.3, mat('#111'), 0, 0, 0, wg, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.22, 0.22, 0.32, gold, 0, 0, 0, wg, 6); r.rotation.x = Math.PI / 2; wheels.push(wg); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.8), new THREE.MeshBasicMaterial({ map: glowTex, color: '#ff2fd0', transparent: true, opacity: 0.9, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.06; g.add(glow);
  box(0.15, 0.7, 0.7, mat('#333'), -0.85, 1.0, -0.45, g); box(0.15, 0.7, 0.7, mat('#333'), -0.85, 1.0, 0.45, g);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 20), mat('#111')); sw.position.set(0.3, 1.15, -0.45); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.5; g.add(sw);
  // subwoofer box on the back seat
  const sub = new THREE.Group(); sub.position.set(-1.55, 1.05, 0); g.add(sub); box(0.7, 0.6, 1.5, mat('#222'), 0, 0, 0, sub);
  const cones = []; for (const z of [-0.38, 0.38]) { const c = cyl(0.24, 0.24, 0.08, mat('#555', { m: 0.6 }), 0.36, 0, z, sub, 18); c.rotation.z = Math.PI / 2; cones.push(c); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.strokeStyle = '#111'; c.lineWidth = 4; c.strokeRect(2, 2, 256, 56); c.fillStyle = '#1d3f9a'; c.fillRect(2, 2, 28, 56); c.fillStyle = '#111'; c.font = '900 38px IN'; c.textAlign = 'center'; c.fillText('UW-JM 90', 145, 44); });
  plane(0.7, 0.16, plate, 2.52, 0.38, 0, Math.PI / 2, g); plane(0.7, 0.16, plate, -2.52, 0.38, 0, -Math.PI / 2, g);
  return { g, wheels, cones, glow };
}
const car = makeGolf();
let carPrevX = 0;
function carAt(x, y, ry, t, o = {}) { car.g.visible = true; toScene2(car.g); car.g.position.set(x, y, 0); car.g.rotation.set(o.rx || 0, ry, o.rz || 0); car.wheels.forEach(w => w.rotation.z = -(o.spin ?? x) / 0.32); car.cones.forEach(c => c.scale.set(1, 1 + 0.6 * Math.abs(Math.sin(t * 22)), 1)); car.glow.visible = o.glow !== false; car.g.updateMatrixWorld(true); }
function toScene2(o) { if (o.parent !== scene) scene.add(o); }
const CW = (x, y, z) => car.g.localToWorld(V(x, y, z));
// back-and-forth cruising: x = A sin(w t); heading turns at the ends
const cruise = (t, A, w, ph = 0) => { const x = A * Math.sin(w * t + ph), vx = Math.cos(w * t + ph); return { x, ry: Math.acos(clamp(vx * 1.6, -1, 1)), spin: Math.abs(A * (1 - Math.cos(w * t + ph))) + w * t * A * 0.6 }; };

// ================= KREUZFAHRTSCHIFF (new spectacle prop) =================
function makeShip() {
  const g = new THREE.Group(); scene.add(g);
  const white = mat('#f4f6f8', { r: 0.5 }), blue = mat('#1d3f8f', { r: 0.5 });
  const hullT = canvasTex(1024, 128, (c) => { c.fillStyle = '#f4f6f8'; c.fillRect(0, 0, 1024, 128); c.fillStyle = '#1d3f8f'; c.fillRect(0, 96, 1024, 32); c.fillStyle = '#e3262f'; c.fillRect(0, 88, 1024, 8); c.fillStyle = '#1d3f8f'; c.font = '900 54px IN'; c.textAlign = 'center'; c.fillText('MS UNTERWAMBERG', 512, 64); for (let i = 0; i < 40; i++) { c.fillStyle = '#26364a'; c.beginPath(); c.arc(30 + i * 25, 18, 5, 0, 7); c.fill(); } });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(46, 5, 6.2), [new THREE.MeshStandardMaterial({ color: '#f4f6f8' }), new THREE.MeshStandardMaterial({ color: '#f4f6f8' }), white, white, new THREE.MeshStandardMaterial({ map: hullT }), new THREE.MeshStandardMaterial({ map: hullT })]);
  hull.position.y = 1.5; hull.castShadow = true; g.add(hull);
  const bow = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 5, 3, 1, false, 0, Math.PI), white); bow.position.set(23, 1.5, 0); bow.rotation.y = 0; bow.scale.set(1.6, 1, 1); g.add(bow);
  const winT = canvasTex(512, 64, (c) => { c.fillStyle = '#f4f6f8'; c.fillRect(0, 0, 512, 64); c.fillStyle = '#26364a'; for (let i = 0; i < 26; i++) c.fillRect(6 + i * 19.5, 14, 13, 30); c.fillStyle = '#7fb0e0'; c.fillRect(0, 54, 512, 10); });
  const winM = new THREE.MeshStandardMaterial({ map: winT });
  for (let d = 0; d < 4; d++) { const L = 38 - d * 5; const m = new THREE.Mesh(new THREE.BoxGeometry(L, 1.6, 5.4 - d * 0.4), [white, white, white, white, winM, winM]); m.position.set(-2 - d * 1.5, 4.8 + d * 1.6, 0); m.castShadow = true; g.add(m); }
  const fun = new THREE.Group(); fun.position.set(-12, 11.5, 0); g.add(fun); box(2.4, 3.2, 2.0, mat('#e3262f'), 0, 0, 0, fun); box(2.45, 0.5, 2.05, mat('#111'), 0, 1.45, 0, fun);
  // passengers on the top deck: instanced, each with a phone flash
  const NP = 90; const pI = new THREE.InstancedMesh(new THREE.BoxGeometry(0.35, 0.9, 0.35), new THREE.MeshStandardMaterial({ roughness: 0.6 }), NP); g.add(pI);
  const fl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.16, 0.05), new THREE.MeshBasicMaterial({ color: '#ffffff' }), NP); g.add(fl);
  { const m4 = new THREE.Matrix4(), cols = ['#ff3fa0', '#1ad0ff', '#ffd21a', '#ff5a1a', '#7a3aff', '#2fd36a', '#f2f2f2'];
    for (let i = 0; i < NP; i++) { const deck = i % 3, x = -18 + (i / NP) * 36 - deck * 1.2, z = deck === 0 ? 2.75 : (deck === 1 ? 2.55 : 2.35), y = 4.0 + deck * 1.6 + 0.45; const zz = z - deck * 0.25;
      m4.makeTranslation(x, y + 0.0, zz + 0.15); pI.setMatrixAt(i, m4); pI.setColorAt(i, new THREE.Color(cols[i % 7])); m4.makeTranslation(x, y + 0.25, zz + 0.45); fl.setMatrixAt(i, m4); } }
  box(46, 0.15, 0.08, mat('#ddd', { m: 0.6 }), 0, 4.2, 3.1, g);
  return { g, fun, fl, pI };
}
const ship = makeShip();
function shipAt(x, z, ry, y = -0.9) { ship.g.visible = true; ship.g.position.set(x, y, z); ship.g.rotation.set(0, ry, 0); ship.g.updateMatrixWorld(true); }

// ================= SCHLAUCHBOOT =================
const dinghy = new THREE.Group(); scene.add(dinghy);
{ const om = mat('#ff6a1a', { r: 0.6 }); for (const z of [-0.6, 0.6]) { const c = cyl(0.3, 0.3, 2.6, om, 0, 0.3, z, dinghy, 14); c.rotation.z = Math.PI / 2; const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), om); s.position.set(1.3, 0.3, z); dinghy.add(s); }
  const bk = cyl(0.3, 0.3, 1.5, om, -1.3, 0.3, 0, dinghy, 14); bk.rotation.x = Math.PI / 2; box(2.6, 0.08, 1.2, mat('#333'), 0, 0.08, 0, dinghy);
  const pt = canvasTex(256, 48, (c) => { c.fillStyle = '#ff6a1a'; c.fillRect(0, 0, 256, 48); c.fillStyle = '#fff'; c.font = '900 36px IN'; c.textAlign = 'center'; c.fillText('POLIZEI', 128, 38); });
  plane(1.2, 0.22, pt, 0, 0.32, 0.91, 0, dinghy); }

// ================= CAST =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#1a8fe0', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
box(0.012, 0.012, 0.09, mat('#fafafa'), 0.25, 0.08, 0.02, jimmy.head); // Kippe hinterm Ohr
// Pfandbon roll (long paper strip)
const bons = new THREE.Group(); jimmy.arms[0].add(bons); bons.position.set(0, -0.8, 0.1);
{ const bt = canvasTex(64, 512, (c) => { c.fillStyle = '#fbfaf2'; c.fillRect(0, 0, 64, 512); c.fillStyle = '#333'; for (let y = 10; y < 512; y += 64) { c.font = '800 11px IN'; c.fillText('PFAND', 8, y + 14); c.fillText('0,25 €', 8, y + 30); c.fillRect(6, y + 40, 52, 1); } });
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.4), new THREE.MeshStandardMaterial({ map: bt, side: THREE.DoubleSide })); b.position.y = -0.7; bons.add(b); }
const jMats = []; jimmy.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); jMats.push([o.material, o.material.color.clone()]); } });
const soot = (k) => jMats.forEach(([m, c]) => m.color.copy(c).lerp(new THREE.Color('#2a2622'), k));
const drive = (t) => { car.g.add(jimmy.g); sit(jimmy, -0.45, 0.52, -0.45, Math.PI / 2); jimmy.g.position.y = -0.18; jimmy.legs.rotation.x = -1.45; jimmy.arms[0].rotation.set(-1.25, 0, 0.15); jimmy.arms[1].rotation.set(-0.4, 0, -1.25); can.visible = true; bons.visible = false; glassesOn(true); jimmy.head.rotation.set(0, Math.sin(t * 2) * 0.1 - 0.5, 0); jimmy.torso.rotation.z = Math.sin(t * 11) * 0.04; };
const onRoof = (t) => { car.g.add(jimmy.g); stand(jimmy, -0.4, 0, Math.PI / 2 + 0.6); jimmy.g.position.y = 0.92; glassesOn(true); can.visible = true; bons.visible = false; };
const heinz = makeHeinz();
const kalt = makeCop(true);
const kelle = new THREE.Group(); kalt.arms[1].add(kelle); kelle.position.set(0, -0.75, 0.05);
{ cyl(0.02, 0.02, 0.35, mat('#ddd'), 0, -0.15, 0, kelle, 6); const kt = canvasTex(128, 128, (c) => { c.fillStyle = '#d42020'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 40, 0, 7); c.fill(); });
  const d = plane(0.36, 0.36, kt, 0, -0.45, 0.02, 0, kelle); d.material.side = THREE.DoubleSide; }

const B1 = makeBoom(), B2 = makeBoom();
const dust = makePuffs(14, '#8a8078'), dust2 = makePuffs(14, '#b9a58a'), splash = makePuffs(18, '#cfe6ff'), smoke = makePuffs(14, '#333333');

// ================= HELPERS =================
const pw = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0])); return keys[keys.length - 1][1]; };
const camOpenAt = (x) => [[x * 0.6 + 2.5, 2.4, -9.0], [x * 0.85, 0.9, 0], 52];
const OPEN = (t) => cruise(t, 11, 0.62);
const qEl = document.querySelector('.top .q');

// ================= FRAME =================
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true; snow.visible = false;
  WINTER(); toScene(jimmy); jimmy.g.scale.setScalar(1); jimmy.g.rotation.set(0, 0, 0); jimmy.torso.rotation.set(0, 0, 0); soot(0);
  stand(heinz, FX + 0.5, 7.2, Math.PI); heinz.g.visible = true; kalt.g.visible = false; dinghy.visible = false; ship.g.visible = false; trench.visible = false;
  fence.visible = true; fence.position.set(FX, 0, 4.7); fence.rotation.set(0, 0, 0);
  asphM.color.copy(asphBase);
  [B1, B2].forEach(b => boom(b, t, -99, V(0, 0, 0))); [dust, dust2, splash, smoke].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  qEl.textContent = t >= DARF && t < S.quiz ? 'Darf Jimmy im Dorf hin und her cruisen?' : 'Wie verhalten Sie sich richtig?';
  let shakeT = -99, shakeA = 0.3;
  const dug = t >= R4K && t < S.quiz;
  if (dug) { grass.visible = false; road.visible = false; trench.visible = true; }
  if (t >= FAELLT && t < S.quiz) fence.visible = false;

  if (t < NEIN) { // HOOK: Golf cruises back and forth through the village
    const c = OPEN(t); carAt(c.x, 0, c.ry, t, { spin: c.spin }); drive(t);
    if (t < DARF - 0.3) shot(t, [[0, ...camOpenAt(c.x)]]);
    else { const P0 = CW(3.2, 1.0, -2.2), L0 = CW(-0.3, 1.5, -0.45); shot(t, [[DARF - 0.3, P0.toArray(), L0.toArray(), 44], [NEIN, P0.toArray(), L0.toArray(), 40]]); }
  } else if (t < TROTZ) { // legal: Heinz-Dieter at his fence, fingers in his ears, the Golf whooshes past
    const c = cruise(t, 14, 1.4); carAt(c.x, 0, c.ry, t, { spin: c.spin }); drive(t);
    stand(heinz, FX + 0.3, 6.0, Math.PI); heinz.arms[0].rotation.set(-2.6, 0, 1.2); heinz.arms[1].rotation.set(-2.6, 0, -1.2); heinz.head.rotation.set(0, 0, Math.sin(t * 6) * 0.08);
    shot(t, [[NEIN, [FX - 0.6, 1.4, -2.6], [FX + 0.3, 1.6, 6.0], 44], [TROTZ, [FX - 0.4, 1.4, -1.8], [FX + 0.3, 1.7, 6.0], 38]]);
  } else if (t < R4K) { // time-lapse: 400 laps, the asphalt grinds away
    const w = 2 + clamp((t - TROTZ) / 1.5) * 9; const c = cruise(t, 8, w); carAt(c.x, 0, c.ry, t, { spin: c.spin * 3 }); drive(t);
    const wear = clamp((t - R400) / (WEG - R400)); asphM.color.copy(asphBase).lerp(new THREE.Color('#9a8a70'), wear);
    puff(dust, t, R400 + 0.3, V(-8, 0.4, 0), 6); puff(dust2, t, ASPH - 0.2, V(6, 0.4, 0), 6); if (t > WEG) puff(dust, t, WEG, V(0, 0.4, 0), 8);
    stand(heinz, FX + 0.3, 6.0, Math.PI); heinz.arms[0].rotation.set(-2.6, 0, 1.2); heinz.arms[1].rotation.set(-2.6, 0, -1.2);
    if (t < ASPH - 0.2) shot(t, [[TROTZ, [-2, 5, -11], [0, 0.4, 0], 58], [ASPH - 0.2, [-1, 6, -11], [0, 0.2, 0], 60]]);
    else { shot(t, [[ASPH - 0.2, [3, 1.2, -6], [-2, 0.2, 0], 50], [R4K, [3.5, 1.3, -6], [-2, 0.2, 0], 52]]); shakeT = WEG; shakeA = 0.12; }
  } else if (t < R80) { // the trench: 3 m deep – Heinz-Dieter's fence falls in
    const D = pw(t, [[R4K, 0.4], [TIEF, 3.0]]); setTrench(D, null);
    const c = cruise(t, 12, 2.2); carAt(c.x, -D, c.ry, t, { spin: c.spin }); drive(t);
    puff(dust, t, GRAB - 0.3, V(c.x, 0.5, 0), 4); puff(dust2, t, TIEF - 0.2, V(-c.x * 0.5, 0.5, 0), 4);
    if (t < HEINZ) { shot(t, [[R4K, [-3, 8, -8.5], [0, -1, 0], 58], [TIEF, [-3, 10, -9], [0, -2.5, 0], 58], [HEINZ, [-3.5, 10.5, -9.5], [0, -2.6, 0], 56]]); if (t > TIEF) { shakeT = TIEF; shakeA = 0.15; } }
    else {
      const fk = clamp((t - FAELLT) / 0.6); fence.visible = true; fence.rotation.x = -fk * 1.4; fence.position.set(FX, -fk * fk * 3.0, 4.7 - fk * 1.6);
      stand(heinz, FX + 0.3, 6.6, Math.PI); heinz.arms[0].rotation.set(-1.2 * clamp((t - FAELLT) / 0.3), 0, 0.4); heinz.head.rotation.x = 0.4;
      if (t > FAELLT + 0.4) { puff(dust, t, FAELLT + 0.4, V(FX, -2, 2.5), 3); shakeT = FAELLT + 0.4; shakeA = 0.12; }
      shot(t, [[HEINZ, [FX - 3.5, 2.6, -2.2], [FX, 0.6, 4.8], 52], [R80, [FX - 3.0, 2.8, -2.6], [FX, 0.2, 4.5], 54]]);
    }
  } else if (t < SCHIFF) { // groundwater – the Dorfstraße is a canal
    const wl = pw(t, [[R80, -3.0], [GRUND - 0.2, -3.0], [GRUND + 1.5, -0.4]]); setTrench(3.0, wl);
    const bob = Math.sin(t * 2.2) * 0.06; const fl = Math.max(-3.0, wl - 0.25);
    const c = t < GRUND ? cruise(t, 8, 2.0) : { x: pw(t, [[GRUND, 8 * Math.sin(2 * GRUND)], [SCHIFF, -3]]), ry: Math.PI * 0.05, spin: 0 };
    carAt(c.x, fl + (t > GRUND ? bob : 0), c.ry, t, { spin: c.spin, rz: t > GRUND ? Math.sin(t * 1.7) * 0.05 : 0 }); drive(t);
    if (t > GRUND - 0.4) { puff(splash, t, GRUND - 0.3, V(c.x + 3, -1.5, 0), 5); boom(B1, t, GRUND - 0.3, V(c.x + 4, -2.5, 0), 1.6); }
    if (t < KANAL - 0.2) { shot(t, [[R80, [-3, 10, -9], [0, -2.5, 0], 58], [KANAL - 0.2, [-2, 9, -9], [2, -1.2, 0], 58]]); if (t > GRUND - 0.3) { shakeT = GRUND - 0.3; shakeA = 0.25; } }
    else { scene.fog.far = 400; shot(t, [[KANAL - 0.2, [-40, 30, -26], [10, -1, 0], 52], [SCHIFF, [-44, 32, -24], [14, -1, 0], 50]]); }
  } else if (t < KALT) { // cruise ship turns into the canal – 3000 passengers film Jimmy
    setTrench(3.0, -0.4); scene.fog.far = 400;
    const bob = Math.sin(t * 2.2) * 0.06; carAt(-3, -0.65 + bob, Math.PI * 0.05, t, { rz: Math.sin(t * 1.7) * 0.05, spin: 0 });
    const sx = pw(t, [[SCHIFF, 80], [PASS, 42], [KALT, 30]]); shipAt(sx, 0, Math.PI, -1.2 + Math.sin(t * 0.9) * 0.08);
    const flashOn = t > FILM - 0.3; ship.fl.material.color.set(flashOn && Math.sin(t * 40) > 0 ? '#ffffff' : '#7fa0c0');
    if (t < FILM) { drive(t); shot(t, [[SCHIFF, [-12, 6, -11], [sx - 6, 4, 0], 58], [FILM, [-12, 5, -11], [sx - 10, 4, 0], 56]]); }
    else { onRoof(t); jimmy.arms[0].rotation.set(-2.9, 0, 0.3); jimmy.arms[1].rotation.set(-0.3, 0, -0.5);
      shot(t, [[FILM, [4, 1.2, -6], [-3, 1.6, 0], 44], [KALT, [3.4, 1.0, -5.4], [-3, 1.8, 0], 40]]); }
  } else if (t < DURCH) { // Kaltenbach in a dinghy – 100 €, paid in Pfandbons
    setTrench(3.0, -0.4); scene.fog.far = 400; shipAt(30, 0, Math.PI, -1.2 + Math.sin(t * 0.9) * 0.08); ship.fl.material.color.set(Math.sin(t * 40) > 0 ? '#ffffff' : '#7fa0c0');
    const bob = Math.sin(t * 2.2) * 0.06; carAt(-3, -0.65 + bob, Math.PI * 0.05, t, { rz: Math.sin(t * 1.7) * 0.05, spin: 0 });
    const dx = pw(t, [[KALT, -14], [SCHL + 0.4, -7.2]]); dinghy.visible = true; dinghy.position.set(dx, -0.45 + Math.sin(t * 2.5) * 0.05, -0.6); dinghy.rotation.set(0, 0, Math.sin(t * 2) * 0.04);
    kalt.g.visible = true; toScene(kalt); stand(kalt, dx, -0.6, Math.PI / 2); kalt.g.position.y = -0.4; kalt.legs.rotation.x = -1.4; kalt.g.position.y = -0.62 + Math.sin(t * 2.5) * 0.05;
    if (t < PFAND) { drive(t); kalt.arms[1].rotation.set(t > EUR2 ? -1.6 : -0.6, 0, 0); shot(t, [[KALT, [-7, 2.6, -8], [-5.4, 0.6, -0.3], 54], [EUR2 - 0.2, [-6.5, 2.4, -7.5], [-5.4, 0.6, -0.3], 50], [PFAND, [-6.2, 2.3, -7.2], [-5.4, 0.6, -0.3], 48]]); }
    else { drive(t); bons.visible = true; jimmy.arms[0].rotation.set(-1.6, 0, 1.3); jimmy.head.rotation.set(0, -0.8, 0); kalt.arms[1].rotation.set(-1.2, 0, 0); kalt.head.rotation.set(0.3, 0, 0);
      const J = CW(-0.45, 1.1, -0.45); shot(t, [[PFAND, [J.x + 1.6, J.y + 0.7, J.z - 3.4], J.toArray(), 50], [DURCH, [J.x + 1.4, J.y + 0.6, J.z - 3.0], J.toArray(), 46]]); }
  } else if (t < S.quiz) { // Durchgefallen: ship horn + funnel soot onto Jimmy
    setTrench(3.0, -0.4); scene.fog.far = 400; shipAt(30, 0, Math.PI, -1.2); ship.fl.material.color.set('#7fa0c0');
    const bob = Math.sin(t * 2.2) * 0.06; carAt(-3, -0.65 + bob, Math.PI * 0.05, t, { rz: Math.sin(t * 1.7) * 0.05, spin: 0 }); onRoof(t);
    jimmy.arms[0].rotation.set(-0.2, 0, 0.2); jimmy.arms[1].rotation.set(-1.0, 0, -0.2); glassesOn(false); soot(clamp((t - DURCH - 0.3) / 0.4) * 0.85);
    puff(smoke, t, DURCH, V(-1.5, 2.8, -0.4), 2.5); boom(B2, t, DURCH, V(-2.8, 2.4, 0), 2.2); shakeT = DURCH; shakeA = 0.3;
    const J = CW(0, 1.9, 0); shot(t, [[DURCH, [J.x + 3.6, J.y + 0.2, J.z - 4.6], J.toArray(), 44], [S.quiz, [J.x + 3.0, J.y + 0.1, J.z - 3.9], J.toArray(), 40]]);
  } else { // QUIZ: back to the opening shot (loop)
    const tt = t - TIM.total; const c = OPEN(tt); carAt(c.x, 0, c.ry, t, { spin: c.spin }); drive(t);
    shot(t, [[S.quiz, [5, 4.5, -12], [0, 1.2, 0], 56], [TIM.total, ...camOpenAt(c.x)]]);
  }
  sun.target.position.set(camera.position.x, 0, camera.position.z + 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18);
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= BUSSGELD-ZÄHLER =================
const FINES = [[0, '0 €', 'RUNDEN: 1'], [EUR, '100 €', 'RUNDEN: 12'], [R400, '100 €', 'RUNDEN: 400'], [WEG, '40.000 €', 'RUNDEN: 400'], [R4K, '40.000 €', 'RUNDEN: 4.000'], [TIEF, '2,4 MIO €', 'RUNDEN: 4.000'],
  [FAELLT, '2,4 MIO € + 1 ZAUN', 'RUNDEN: 4.000'], [R80, '2,4 MIO €', 'RUNDEN: 80.000'], [KANAL, '80 MIO €', 'RUNDEN: 80.000'], [PASS, '120 MIO €', '+ 1 SCHIFF'],
  [EUR2, '100 €', 'RUNDEN: 80.000'], [DF, '100 €', '+ 1 KANAL']];
function fineBox(t) {
  let i = 0; while (i < FINES.length - 1 && t >= FINES[i + 1][0]) i++; const f = FINES[i]; const k = clamp((t - f[0]) / 0.3); const sc = i > 0 && k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1;
  const green = t >= EUR2 && t < DF;
  return `<div style="position:absolute;right:24px;top:318px;background:rgba(15,15,18,.9);border:3px solid ${green ? '#2fd36a' : '#ffd21a'};border-radius:12px;padding:6px 14px 8px;text-align:right;transform-origin:right top;transform:scale(${sc});box-shadow:0 4px 14px rgba(0,0,0,.5)">
  <div style="font:800 12px IN;letter-spacing:1.5px;color:#bbb">BUSSGELD</div><div style="font:${f[1].length > 12 ? 26 : 36}px/1.1 AB;color:${green ? '#2fd36a' : '#ffd21a'}">${f[1]}</div><div style="font:800 13px IN;color:#fff;margin-top:2px">${f[2]}</div></div>`;
}

function ov(t) {
  const o = makeOverlay();
  o.h.push(fineBox(t));
  o.chip(t, 0.0, 2.2, '', 'PRÜFUNGSFRAGE 090', { cls: 'yel', top: 330, size: 30 });
  o.chip(t, 2.2, DARF, 'UNTERWAMBERG', '🚗 HIN · HER · HIN · HER', { top: 330, size: 26 });
  o.chip(t, DARF, NEIN, 'PRÜFUNGSFRAGE', 'DARF ER DAS?', { cls: 'red', top: 330, size: 40 });
  o.para(t, NEIN + 0.1, TROTZ - 0.1, '§ 30 Abs. 1 StVO (sinngemäß)', 'UNNÜTZES HIN- UND HERFAHREN', 'Innerorts verboten, wenn andere dadurch belästigt werden. Bußgeld: 100 € (bis 2021: 20 €).', { top: 330 });
  o.chip(t, R400, ASPH, 'RUNDEN', '🔁 400', { cls: 'yel', top: 330, size: 36 });
  o.chip(t, WEG, R4K, 'ASPHALT', '💨 WEG', { cls: 'red', top: 330 });
  o.chip(t, GRAB, HEINZ, 'GRABEN', '⛏️ 3 METER TIEF', { top: 330 });
  o.chip(t, FAELLT, R80, 'HEINZ-DIETERS GARTENZAUN', '🪦 FÄLLT REIN', { cls: 'red', top: 330, size: 26 });
  o.chip(t, GRUND, KANAL, 'RUNDE 80.000', '💦 GRUNDWASSER', { top: 330 });
  o.chip(t, KANAL, SCHIFF, 'DORFSTRASSE', '🛶 JETZT: KANAL', { cls: 'yel', top: 330 });
  o.chip(t, PASS, FILM, 'MS UNTERWAMBERG', '🚢 3.000 PASSAGIERE', { top: 330, size: 26 });
  o.chip(t, FILM, KALT, 'ALLE', '📱 FILMEN JIMMY', { cls: 'red', top: 330 });
  o.stamp(t, EUR2, PFAND, '100 € · HIN UND HER', { left: 60, top: 560, size: 44 });
  o.chip(t, PFAND, DURCH, 'BEZAHLT IN', '🧾 PFANDBONS', { cls: 'yel', top: 330 });
  o.stamp(t, DF, S.quiz, 'DURCHGEFALLEN #90', { left: 70, top: 540, size: 46 });
  o.quiz(t, S.quiz, 'Was kostet unnützes Hin- und Herfahren im Ort?', ['Nichts.', '100 Euro.', '80 Euro VB.', 'Ein Schiff.'], QA, QA[3] + 1.6);
  finishOverlay(t, o, [DARF - 0.3, NEIN, TROTZ, ASPH - 0.2, R4K, HEINZ, R80, KANAL - 0.2, SCHIFF, FILM, KALT, PFAND, DURCH, S.quiz], [WEG, TIEF, FAELLT + 0.4, GRUND - 0.3, DURCH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
