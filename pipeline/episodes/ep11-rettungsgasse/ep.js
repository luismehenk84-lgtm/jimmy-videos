// ================= EPISODE 080: Rettungsgasse bis zum Jupiter (§ 11 Abs. 2 StVO) =================
RED = new Set(['rettungsgasse', '200', '2', 'punkte', 'gebildet', 'jupiter', 'weihnachtsstau', 'vier', 'campingstuhl', 'energy-drink', 'musikbox', 'links', 'rechts', '11', 'mitte', 'seilwinde', 'kleinanzeigen', '80', 'vb', 'lkw', 'leitplanke', 'wald', 'frankreich', 'mond', '600', 'millionen', 'saturnring', 'glühwein', '4', '50', 'pfand', 'rettungswagen', 'daumen', 'gibts', '12', 'planet', 'stau', 'buchstaben']);
const HOOK = L[1], GEB = 5.34, LEIDER = 7.46, JIM3 = L[3], LINKS = 22.74, RECHTS = 24.38, PARA = 25.62, RECHTS2 = 31.18, SEIL = 34.04, VB = 37.22,
  LKW = 40.7, PLANKE = 43.62, WALD = 46.0, FRANK = 49.38, MOND = 50.82, GASSE = 53.02, KM = 55.1, GLUEH = 59.9, PREIS = 61.48, NOTRUF = 67.1, DAUMEN = 69.02,
  GIBTS = 75.68, AMT = 77.04, JUP = 83.7;

// ================= SET: Autobahn (driving +x, right = +z) =================
village.visible = false; road.visible = false; lane.visible = false; iss.visible = false;
const hw = new THREE.Group(); scene.add(hw);           // static: left lane + median
const right = new THREE.Group(); scene.add(right);     // everything right of the Gasse (middle + right lane, Leitplanke, Wald)
const stripeM = mat('#f2f2f2');
box(400, 0.04, 3.9, asphM, 0, 0.02, -3.85, hw).castShadow = false;                    // left lane
box(400, 0.05, 0.14, stripeM, 0, 0.03, -5.7, hw).castShadow = false;
box(400, 0.04, 7.8, asphM, 0, 0.02, 1.95, right).castShadow = false;                   // middle + right lane
for (let i = -50; i < 50; i++) { box(3, 0.05, 0.14, stripeM, i * 8, 0.03, -1.9, hw).castShadow = false; box(3, 0.05, 0.14, stripeM, i * 8, 0.03, 1.9, right).castShadow = false; }
box(400, 0.05, 0.14, stripeM, 0, 0.03, 5.7, right).castShadow = false;
const gapAsph = box(400, 0.035, 1, asphM, 0, 0.018, 0, scene); gapAsph.castShadow = false;
function rail(z, parent) { const gm = mat('#b8bec6', { m: 0.7, r: 0.35 }); box(400, 0.3, 0.06, gm, 0, 0.7, z, parent); for (let i = -100; i < 100; i++) box(0.1, 0.7, 0.1, mat('#8a9098', { m: 0.6 }), i * 4, 0.35, z + 0.06, parent); }
rail(-6.3, hw); rail(6.4, right);
const forest = new THREE.Group(); right.add(forest);
for (let i = 0; i < 60; i++) { const g = new THREE.Group(); g.position.set(-90 + rnd(i) * 180, 0, 10 + rnd(i + 3) * 26); const s = 0.9 + rnd(i + 5) * 0.8; g.scale.setScalar(s); forest.add(g);
  cyl(0.18, 0.24, 1.8, mat('#6b4628'), 0, 0.9, 0, g, 7); const f = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.6, 7), mat('#2f6a35', { flat: true })); f.position.y = 3.2; f.castShadow = true; g.add(f); }
for (let i = 0; i < 30; i++) { const g = new THREE.Group(); g.position.set(-90 + rnd(i + 40) * 180, 0, -10 - rnd(i + 43) * 24); hw.add(g); cyl(0.18, 0.24, 1.8, mat('#6b4628'), 0, 0.9, 0, g, 7); const f = new THREE.Mesh(new THREE.ConeGeometry(1.4, 3.6, 7), mat('#2f6a35', { flat: true })); f.position.y = 3.2; g.add(f); }

// ================= PROPS =================
const CARC = ['#2a64c9', '#e8e8e8', '#9a2a2a', '#3a3f46', '#d8b24a', '#2f7a4a', '#c9ced6', '#1d1f24'];
function makeCar(c, parent = scene) {
  const g = new THREE.Group(); parent.add(g); const bm = mat(c, { r: 0.4, m: 0.4 });
  box(4.0, 0.7, 1.75, bm, 0, 0.6, 0, g); box(2.2, 0.6, 1.6, mat('#1c2a3a', { r: 0.1, m: 0.4 }), -0.3, 1.2, 0, g); box(2.3, 0.08, 1.64, bm, -0.3, 1.52, 0, g);
  for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const w = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 10); w.rotation.x = Math.PI / 2; }
  for (const z of [-0.6, 0.6]) box(0.05, 0.14, 0.35, mat('#d41a1a', { e: '#c00', ei: 0.8 }), -2.02, 0.75, z, g);
  return g;
}
function makeLkw(parent) {
  const g = new THREE.Group(); parent.add(g);
  const tr = canvasTex(512, 128, (c) => { c.fillStyle = '#f2f2f2'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#e3262f'; c.font = '900 64px IN'; c.textAlign = 'center'; c.fillText('LEBKUCHEN', 256, 88); });
  box(12, 3.2, 2.5, mat('#f2f2f2'), -1.5, 2.1, 0, g); plane(11.5, 2.8, tr, -1.5, 2.1, 1.26, 0, g); plane(11.5, 2.8, tr, -1.5, 2.1, -1.26, Math.PI, g);
  box(2.4, 2.8, 2.5, mat('#2a64c9', { r: 0.4 }), 5.8, 1.9, 0, g); box(0.05, 1.0, 2.2, mat('#1c2a3a'), 7.0, 2.5, 0, g);
  for (const x of [-6, -4.8, 2.5, 5.8]) for (const z of [-1.1, 1.1]) { const w = cyl(0.5, 0.5, 0.3, mat('#111'), x, 0.5, z, g, 12); w.rotation.x = Math.PI / 2; }
  return g;
}
function makeGolf(parent = scene) {
  const g = new THREE.Group(); parent.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#1c2a3a', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g); box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  for (const z of [-0.6, 0.6]) box(0.08, 0.35, 0.08, bodyM, -1.95, 0.95, z, g);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g);
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.4 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -2.11, 0.6, z, g); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 24, 60); c.fillStyle = '#111'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('UW-JM 1', 142, 45); });
  plane(0.55, 0.13, plate, 2.115, 0.42, 0, Math.PI / 2, g);
  box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0, g);
  for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; }
  // campingstuhl on the roof
  const chair = new THREE.Group(); g.add(chair); chair.position.set(-0.4, 1.3, 0); const cm = mat('#2a64c9', { r: 0.8 }), lm = mat('#9aa2ab', { m: 0.6 });
  box(0.6, 0.05, 0.55, cm, 0, 0.42, 0, chair); const back = box(0.05, 0.6, 0.55, cm, -0.3, 0.72, 0, chair); back.rotation.z = 0.15;
  for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) cyl(0.02, 0.02, 0.42, lm, x, 0.21, z, chair, 6);
  // Seilwinde on the right side (+z), yellow, with sticker "80 € VB"
  const winch = new THREE.Group(); g.add(winch); winch.position.set(0.4, 0.5, 0.95);
  box(0.7, 0.45, 0.3, mat('#f2c21a', { r: 0.5 }), 0, 0, 0.05, winch); const dr = cyl(0.16, 0.16, 0.5, mat('#333', { m: 0.6 }), 0, 0, 0.25, winch, 12); dr.rotation.z = Math.PI / 2;
  const st = canvasTex(160, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 160, 60); c.fillStyle = '#e3262f'; c.font = '900 32px IN'; c.textAlign = 'center'; c.fillText('80 € VB', 80, 42); });
  plane(0.5, 0.19, st, 0, 0.06, 0.205, 0, winch);
  const rope = cyl(0.025, 0.025, 1, mat('#e8e2d0', { r: 0.9 }), 0, 0, 0, scene, 6);
  return { g, chair, winch, rope };
}
// rope from winch to an anchor far right
const _a = V(), _b = V();
function setRope(golf, len) { golf.winch.getWorldPosition(_a); _a.z += 0.3; _b.copy(_a); _b.z += len; golf.rope.visible = true; golf.rope.position.copy(_a).add(_b).multiplyScalar(0.5); golf.rope.scale.set(1, len, 1); golf.rope.rotation.set(Math.PI / 2, 0, 0); }

// Stau on earth: left lane (static group) + middle/right lanes (right group)
const leftCars = [], midCars = [];
for (let i = 0; i < 12; i++) { const c = makeCar(CARC[i % 8], hw); c.position.set(-34 + i * 6.2, 0, -3.85); leftCars.push(c); }
for (let i = 0; i < 12; i++) { if (i === 6) continue; const c = makeCar(CARC[(i + 3) % 8], right); c.position.set(-37 + i * 6.2, 0, 0); midCars.push(c); }
const lkw = makeLkw(right); lkw.position.set(-13, 0, 3.85);
for (let i = 0; i < 6; i++) { const c = makeCar(CARC[(i + 5) % 8], right); c.position.set(i < 2 ? -40 + i * 6.2 : 11 + (i - 2) * 6.2, 0, 3.85); }
const golf = makeGolf(right); golf.g.position.set(0.2, 0, 0);

// Jimmy: Goldkette, Sonnenbrille auf dem Kopf, Energy-Drink, Musikbox auf der Schulter
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 6, 20), mat('#e8c040', { r: 0.25, m: 0.9 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.05); jimmy.torso.add(ch);
  const sg = new THREE.Group(); jimmy.head.add(sg); sg.position.set(0, 0.24, 0.12); sg.rotation.x = -0.5;
  for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.02, mat('#d8b24a', { m: 0.8 }), 0, 0.01, 0, sg); }
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#d8d8d8', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.13, mat('#1d4fd8', { r: 0.3, m: 0.6 }), 0, 0, 0, can, 12);
const speaker = new THREE.Group(); jimmy.torso.add(speaker); speaker.position.set(-0.42, 0.86, -0.02);
box(0.5, 0.26, 0.22, mat('#151515', { r: 0.4 }), 0, 0, 0, speaker); for (const x of [-0.13, 0.13]) { const s = cyl(0.09, 0.09, 0.02, mat('#3a3a3a', { m: 0.5 }), x, 0, 0.115, speaker, 14); s.rotation.x = Math.PI / 2; }
box(0.4, 0.02, 0.02, mat('#2fd1ff', { e: '#2fd1ff', ei: 1.5 }), 0, -0.14, 0.11, speaker);
const bandage = box(0.17, 0.08, 0.17, mat('#fafafa'), 0, -0.72, 0); jimmy.arms[1].add(bandage);
const letter = new THREE.Group(); jimmy.arms[0].add(letter); letter.position.set(0.1, -0.75, 0.15);
{ const lt = canvasTex(200, 280, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 200, 280); c.fillStyle = '#1d3f8f'; c.font = '900 22px IN'; c.fillText('ORDNUNGSAMT', 12, 34); c.fillStyle = '#555'; for (let i = 0; i < 9; i++) c.fillRect(12, 60 + i * 18, 150 - (i % 3) * 30, 6); c.fillStyle = '#e3262f'; c.font = '900 30px IN'; c.fillText('100,00 €', 12, 260); });
  const p = plane(0.32, 0.45, lt, 0, 0, 0, 0, letter); p.material.side = THREE.DoubleSide; }

// French village (Unterwamberg drifts to France)
const dorf = new THREE.Group(); scene.add(dorf);
house(-8, 0, '#e9e4d8', '#45505e', Math.PI / 2, 7, 6, 3.6, dorf); house(4, -2, '#efe6e0', '#a33b2b', Math.PI / 2, 7, 6, 3.6, dorf); house(-2, 12, '#e4ecef', '#6a4033', 0, 7, 6, 3.6, dorf);
{ const sign = canvasTex(600, 380, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d7262e'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 78px IN'; g.fillText('Unterwamberg', w / 2, 170); g.font = '800 40px IN'; g.fillText('Département Hinterland', w / 2, 260); g.fillText('🇫🇷', w / 2, 330); });
  const g = new THREE.Group(); g.position.set(2.5, 0, 6); dorf.add(g); g.rotation.y = -0.5; cyl(0.04, 0.04, 2.3, mat('#9aa2ab'), -0.6, 1.15, -0.03, g, 8); cyl(0.04, 0.04, 2.3, mat('#9aa2ab'), 0.6, 1.15, -0.03, g, 8); plane(1.6, 1.0, sign, 0, 1.9, 0.01, 0, g);
  const pole = cyl(0.05, 0.05, 6, mat('#ddd', { m: 0.5 }), -4, 3, 7, dorf, 8);
  const fl = canvasTex(150, 100, (c) => { c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 50, 100); c.fillStyle = '#fff'; c.fillRect(50, 0, 50, 100); c.fillStyle = '#e3262f'; c.fillRect(100, 0, 50, 100); });
  const f = plane(1.8, 1.2, fl, -3.1, 5.3, 7, 0, dorf); f.material.side = THREE.DoubleSide;
  const bag = new THREE.Group(); dorf.add(bag); bag.position.set(0.5, 0, 8); for (let i = 0; i < 3; i++) { const b = cyl(0.07, 0.07, 1.4, mat('#d49a4a', { r: 0.9 }), i * 0.25, 0.7, 0, bag, 8); b.rotation.z = 0.2 * (i - 1); } }

// ================= SPACE =================
const SY = SP.y;
const cosmos = new THREE.Group(); scene.add(cosmos); cosmos.position.set(0, SY, 0);
const ribbon = box(760, 0.3, 12, asphM, 360, -0.15, 0, cosmos); ribbon.castShadow = false;
for (let i = 0; i < 180; i++) box(2.5, 0.32, 0.18, mat('#fff', { e: '#fff', ei: 0.4 }), -15 + i * 4.2, -0.13, -5.5, cosmos).castShadow = false;
const spaceStau = [];
for (let i = 0; i < 95; i++) { if (i === 3) continue; const c = makeCar(CARC[i % 8], cosmos); c.position.set(-20 + i * 7.2, 0, 8.5); spaceStau.push(c); }
const sideStrip = box(760, 0.3, 4, asphM, 360, -0.15, 8.5, cosmos); sideStrip.castShadow = false;
const moonM = mat('#bdbdbd', { r: 1, flat: true });
const moon = new THREE.Mesh(new THREE.IcosahedronGeometry(10, 2), moonM); cosmos.add(moon);
for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(1.2 + rnd(i) * 1.5, 12), mat('#8f8f8f')); const d = V(rnd(i) - 0.5, rnd(i + 1) - 0.3, rnd(i + 2) + 0.2).normalize(); c.position.copy(d.multiplyScalar(10.02)); c.lookAt(c.position.clone().multiplyScalar(2)); moon.add(c); }
const jupTex = canvasTex(64, 256, (c) => { const cols = ['#d8b48a', '#b0784a', '#efd9b8', '#c08858', '#e8cfa8', '#a8653a', '#f0dcc0', '#b9825a']; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % 8]; c.fillRect(0, i * 16, 64, 16); } c.fillStyle = '#b5482a'; c.beginPath(); c.ellipse(32, 170, 14, 7, 0, 0, 7); c.fill(); });
const jupiter = new THREE.Mesh(new THREE.SphereGeometry(90, 40, 30), new THREE.MeshStandardMaterial({ map: jupTex, roughness: 0.9 })); jupiter.position.set(820, 10, -40); cosmos.add(jupiter);
const saturn = new THREE.Group(); cosmos.add(saturn); saturn.position.set(330, -10, -95);
new THREE.Mesh(); { const sm = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 24), mat('#e2c88a', { r: 0.9 })); saturn.add(sm);
  const ringTex = canvasTex(256, 8, (c) => { for (let i = 0; i < 32; i++) { c.fillStyle = ['#d8c28e', '#b9a06a', '#efe0b6', '#a88f5a'][i % 4]; c.fillRect(i * 8, 0, 8, 8); } });
  const rg = new THREE.RingGeometry(40, 66, 64, 1); const uv = rg.attributes.uv, pos = rg.attributes.position; for (let i = 0; i < uv.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (r - 40) / 26, 0.5); }
  const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: ringTex, side: THREE.DoubleSide, roughness: 0.9 })); ring.rotation.x = -Math.PI / 2; saturn.add(ring); }
const mars = new THREE.Mesh(new THREE.IcosahedronGeometry(7, 2), mat('#c1502e', { flat: true })); mars.position.set(200, 25, 70); cosmos.add(mars);
// Mama's Glühwein stand on the Saturn ring (ring top at y=0 in saturn space)
const mama = makeMama(); const stand_ = new THREE.Group(); saturn.add(stand_); stand_.position.set(0, 0, 52);
{ box(2.6, 1.1, 1.0, mat('#7a3b22'), 0, 0.55, 0, stand_); for (const x of [-1.25, 1.25]) cyl(0.05, 0.05, 3.4, mat('#7a3b22'), x, 1.7, -0.4, stand_, 6); box(2.9, 0.1, 1.4, mat('#c41f2c'), 0, 3.45, -0.3, stand_);
  const gt = canvasTex(400, 140, (c) => { c.fillStyle = '#c41f2c'; c.fillRect(0, 0, 400, 140); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px IN'; c.fillText('GLÜHWEIN', 200, 62); c.fillStyle = '#ffd21a'; c.font = '900 36px IN'; c.fillText('4,50 € + PFAND', 200, 116); });
  plane(2.4, 0.84, gt, 0, 2.95, -0.35, 0, stand_);
  for (let i = 0; i < 4; i++) { const m = cyl(0.08, 0.07, 0.16, mat('#e8e2d0'), -0.8 + i * 0.5, 1.18, 0.2, stand_, 10); cyl(0.07, 0.07, 0.02, mat('#7a1020'), -0.8 + i * 0.5, 1.26, 0.2, stand_, 10); }
  const pot = cyl(0.3, 0.3, 0.45, mat('#9aa2ab', { m: 0.7 }), 0.9, 1.33, -0.1, stand_, 14); }
const steam = makePuffs(8, '#ffffff');
// Rettungswagen
function makeRTW() {
  const g = new THREE.Group(); scene.add(g); const wm = mat('#f4f4f4', { r: 0.5 });
  box(4.4, 2.5, 2.2, wm, -0.6, 1.55, 0, g); box(1.6, 1.7, 2.1, wm, 2.4, 1.15, 0, g); box(0.05, 0.8, 1.9, mat('#1c2a3a'), 3.22, 1.55, 0, g);
  const tx = canvasTex(512, 96, (c) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#e3262f'; c.fillRect(0, 60, 512, 30); c.fillStyle = '#e3262f'; c.font = '900 46px IN'; c.textAlign = 'center'; c.fillText('RETTUNGSDIENST', 256, 50); });
  plane(4.3, 0.8, tx, -0.6, 1.7, 1.11, 0, g); plane(4.3, 0.8, tx, -0.6, 1.7, -1.11, Math.PI, g);
  for (const x of [-2.0, 2.3]) for (const z of [-0.95, 0.95]) { const w = cyl(0.4, 0.4, 0.25, mat('#111'), x, 0.4, z, g, 12); w.rotation.x = Math.PI / 2; }
  const blueA = mat('#1d5bff', { e: '#1d5bff', ei: 3 }), blueB = mat('#1d5bff', { e: '#1d5bff', ei: 3 });
  box(0.3, 0.2, 0.6, blueA, 1.9, 2.15, -0.5, g); box(0.3, 0.2, 0.6, blueB, 1.9, 2.15, 0.5, g);
  const bl = new THREE.PointLight('#3a6bff', 0, 30, 1.5); bl.position.set(1.9, 3, 0); g.add(bl);
  return { g, blueA, blueB, bl };
}
const rtw = makeRTW();

const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
// ================= FRAME =================
function frame(t) {
  grass.visible = true; hw.visible = right.visible = true; gapAsph.visible = true; dorf.visible = false; cosmos.visible = false; earth.visible = false; stars.visible = false;
  groundM.color.set('#6a8f4f'); setSky('#5c7fb0', '#a9bdd4', '#dbe4ec'); scene.fog.near = 50; scene.fog.far = 220; hemi.intensity = 1.4; sun.intensity = 2.2;
  right.position.set(0, 0, 0); right.add(golf.g); golf.g.position.set(0.2, 0, 0); golf.rope.visible = false; golf.winch.visible = false; golf.chair.visible = true;
  leftCars.forEach(c => c.position.z = -3.85);
  toScene(jimmy); jimmy.g.visible = true; can.visible = true; speaker.visible = true; bandage.visible = false; letter.visible = false;
  mama.g.visible = false; rtw.g.visible = false; steam.forEach(s => s.visible = false); rtw.bl.intensity = 0;
  let shake = 0, D = 0;
  const onRoof = () => { golf.g.add(jimmy.g); sit(jimmy, -0.35, 1.3 + 0.47, 0, Math.PI / 2); jimmy.arms[1].rotation.set(-1.3 + (Math.sin(t * 1.3) > 0.85 ? -0.6 : 0), 0, -0.15); jimmy.arms[0].rotation.set(-2.6, 0, 0.3); jimmy.head.rotation.y = 0.15 * Math.sin(t * 2); };
  const gapTo = (d) => { D = d; right.position.z = d; gapAsph.scale.z = Math.max(0.01, d + 0.01); gapAsph.position.z = -1.9 + d / 2; };
  const blue = (on) => { const a = Math.floor(t * 6) % 2; rtw.blueA.emissiveIntensity = on && a ? 4 : 0.2; rtw.blueB.emissiveIntensity = on && !a ? 4 : 0.2; rtw.bl.intensity = on ? 30 + 20 * a : 0; };
  const spaceSet = () => {
    grass.visible = false; hw.visible = right.visible = false; gapAsph.visible = false; cosmos.visible = true; earth.visible = true;
    placeStars(V(camera.position.x, camera.position.y, camera.position.z), 1000, 1); setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 6000; hemi.intensity = 0.7; sun.intensity = 3.0;
    cosmos.add(golf.g); golf.g.position.set(0, 0, 8.5); golf.chair.visible = true;
    moon.position.set(110, 4, -32); mars.visible = true;
  };
  const spaceStars = () => placeStars(camera.position, 1000, 1);

  if (t < HOOK) { // flash-forward: Golf in space, ribbon to Jupiter, RTW with blue lights rushing past
    spaceSet(); onRoof(); golf.winch.visible = true;
    rtw.g.visible = true; cosmos.add(rtw.g); const rx = lerp(-60, 120, clamp(t / HOOK)); rtw.g.position.set(rx, 0, -1); rtw.g.rotation.set(0, 0, 0); blue(true);
    moon.position.set(110, 4, lerp(-6, -32, clamp((t - 1) / 4)));
    if (t < GEB) shotS(t, [[0, [6, 2.6, 15], [0, 2.0, 8.5], 46], [GEB, [8, 3.2, 17], [2, 2.0, 7], 46]]);
    else if (t < LEIDER) shotS(t, [[GEB, [-25, 14, 30], [30, 0, 0], 48], [LEIDER, [-28, 16, 33], [30, 0, 0], 48]]);
    else shotS(t, [[LEIDER, [-10, 6, 10], [400, 10, -20], 40], [HOOK, [-14, 9, 14], [500, 10, -30], 36]]);
    spaceStars();
  } else if (t < S.legal) { // Weihnachtsstau
    if (t < JIM3) { onRoof(); shot(t, [[HOOK, [-30, 26, 34], [0, 0, 0], 40], [JIM3, [-24, 20, 28], [0, 0, 0], 40]]); }
    else { onRoof(); shot(t, [[JIM3, [3.2, 2.7, 4.6], [0.0, 1.9, 0.0], 42], [S.legal, [2.8, 2.6, 3.9], [0.0, 2.0, 0.0], 40]]); }
  } else if (t < S.winch) { // the rule: left goes left, everyone else right
    onRoof(); const kl = clamp((t - LINKS) / 1.2), kr = clamp((t - RECHTS) / 1.2);
    leftCars.forEach(c => c.position.z = -3.85 - 1.0 * ease(kl)); gapTo(0.9 * ease(kr));
    shot(t, [[S.legal, [0, 34, 10], [0, 0, 0], 40], [S.winch, [0, 30, 8], [0, 0, 0], 40]]);
  } else if (t < S.pull) { // Jimmy, Seilwinde 80 € VB
    leftCars.forEach(c => c.position.z = -4.85); gapTo(0.9); golf.winch.visible = true;
    toScene(jimmy); stand(jimmy, 0.3, 2.5, 0.2); jimmy.arms[1].rotation.set(-0.4, 0, 0);
    if (t < SEIL) { jimmy.arms[0].rotation.set(-0.2, 0, 2.6); shot(t, [[S.winch, [4.5, 2.0, 9.0], [0.3, 1.2, 2.2], 42], [SEIL, [4.0, 1.9, 8.2], [0.3, 1.2, 2.2], 42]]); }
    else { setRope(golf, 60 * clamp((t - SEIL) / 1.5)); jimmy.arms[0].rotation.set(-1.2, 0, 0.2);
      if (t < VB) shot(t, [[SEIL, [5.5, 2.0, 7.0], [0.5, 0.8, 2.0], 42], [VB, [5.0, 1.9, 6.5], [0.5, 0.8, 2.0], 40]]);
      else shot(t, [[VB, [2.4, 1.3, 4.2], [0.6, 0.6, 1.95], 36], [S.pull, [2.2, 1.25, 4.0], [0.6, 0.6, 1.95], 34]]); }
  } else if (t < S.land) { // he pulls: Lkw, Leitplanke, Wald
    leftCars.forEach(c => c.position.z = -4.85); golf.winch.visible = true;
    const d = 0.9 + 7 * ease(clamp((t - LKW) / 1.6)) + 12 * ease(clamp((t - PLANKE) / 1.6)) + 40 * ease(clamp((t - WALD) / 1.6)); gapTo(d);
    golf.g.add(jimmy.g); stand(jimmy, 0.2, 1.4, Math.PI / 2); jimmy.g.position.y = 0.05; jimmy.arms[0].rotation.set(-1.5, 0, 0); jimmy.arms[1].rotation.set(-1.5, 0, 0); jimmy.torso.rotation.x = -0.25; can.visible = false;
    setRope(golf, 80); shake = t > LKW ? 0.03 : 0;
    if (t < PLANKE) shot(t, [[S.pull, [-14, 6, -12], [0, 1, 4], 46], [PLANKE, [-12, 8, -14], [0, 1, d * 0.5 + 3], 50]]);
    else if (t < WALD) shot(t, [[PLANKE, [-6, 10, -14], [0, 0, 12], 54], [WALD, [-6, 14, -16], [0, 0, 18], 56]]);
    else shot(t, [[WALD, [-30, 40, -30], [0, 0, 20], 50], [S.land, [-40, 70, -40], [0, 0, 40], 50]]);
  } else if (t < S.space) { // Unterwamberg drifts to France
    hw.visible = right.visible = false; gapAsph.visible = false; dorf.visible = true; groundM.color.set('#7aa356'); jimmy.g.visible = false;
    dorf.position.set(0, 0, -lerp(0, 18, (t - S.land) / (S.space - S.land)));
    shot(t, [[S.land, [12, 3.5, 16], [0, 2.0, 4], 46], [S.space, [11, 3.2, 14], [0, 2.0, 0], 46]]);
    if (t > FRANK) shake = 0.02;
  } else if (t < S.saturn) { // space: moon gets out of the way; gap 600 Mio km
    spaceSet(); onRoof(); golf.winch.visible = true; setRope(golf, 400);
    const km = clamp((t - MOND) / 1.6); moon.position.set(110, 4, lerp(-1, -34, ease(km)));
    if (t < GASSE) shotS(t, [[S.space, [70, 10, 30], [110, 4, -10], 48], [GASSE, [74, 12, 34], [110, 4, -20], 48]]);
    else shotS(t, [[GASSE, [-40, 60, 40], [200, 0, -10], 50], [S.saturn, [-60, 90, 60], [300, 0, -20], 50]]);
    spaceStars();
  } else if (t < S.rtw) { // Mama sells Glühwein on the Saturn ring
    spaceSet(); onRoof();
    mama.g.visible = true; saturn.add(mama.g); stand(mama, 0.4, 51.0, 0); mama.g.position.y = 0.02; mama.arms[0].rotation.set(-1.2, 0, 0);
    if (t > PREIS) mama.arms[1].rotation.set(-0.5, 0, -2.4);
    puff(steam, t, t - ((t - S.saturn) % 1.6), V(330 + 0.9, SY - 10 + 1.7, -95 + 51.9), 0.5); steam.forEach(p => p.scale.multiplyScalar(0.25));
    const sp = V(330, SY - 10, -95);
    if (t < GLUEH) shot(t, [[S.saturn, [sp.x + 60, sp.y + 30, sp.z + 110], [sp.x, sp.y, sp.z + 30], 44], [GLUEH, [sp.x + 14, sp.y + 6, sp.z + 66], [sp.x, sp.y + 1, sp.z + 52], 44]]);
    else shot(t, [[GLUEH, [sp.x + 2.0, sp.y + 2.3, sp.z + 58.5], [sp.x + 0.2, sp.y + 1.9, sp.z + 51.5], 46], [S.rtw, [sp.x + 1.8, sp.y + 2.2, sp.z + 57.8], [sp.x + 0.2, sp.y + 1.9, sp.z + 51.5], 44]]);
    spaceStars();
  } else if (t < S.end) { // RTW arrives, Jimmy's thumb; fine notice
    spaceSet(); golf.winch.visible = true;
    rtw.g.visible = true; cosmos.add(rtw.g); blue(true);
    const ra = clamp((t - S.rtw) / (NOTRUF - S.rtw)); rtw.g.position.set(lerp(-90, 1.5, ease(ra)), 0, 2.2); rtw.g.rotation.set(0, 0, 0);
    toScene(jimmy); cosmos.add(jimmy.g); stand(jimmy, -2.6, 5.6, -0.5); jimmy.g.position.y = 0.05; can.visible = false;
    if (t < S.fine) {
      if (t < NOTRUF) { jimmy.arms[1].rotation.set(0, 0, -0.3); shotS(t, [[S.rtw, [-8, 2.6, 14], [-20, 1.5, 2], 44], [NOTRUF, [-6, 3.0, 13], [-2, 1.5, 3], 44]]); }
      else { bandage.visible = t > DAUMEN; jimmy.arms[1].rotation.set(-2.9, 0, 0.1); jimmy.head.rotation.x = -0.1;
        shotS(t, [[NOTRUF, [-0.6, 2.0, 9.2], [-2.6, 1.9, 5.6], 40], [S.fine, [-0.8, 2.0, 8.6], [-2.6, 2.0, 5.6], 38]]); }
    } else { letter.visible = true; jimmy.arms[0].rotation.set(-1.3, 0, 0.5); jimmy.head.rotation.x = 0.3; bandage.visible = true; jimmy.arms[1].rotation.set(0, 0, -0.3); blue(false);
      if (t < GIBTS) shotS(t, [[S.fine, [0.2, 2.4, 9.2], [-2.6, 1.5, 5.6], 40], [GIBTS, [0.0, 2.3, 8.8], [-2.6, 1.5, 5.6], 38]]);
      else if (t < AMT) shotS(t, [[GIBTS, [-1.6, 2.1, 7.2], [-2.4, 1.6, 5.8], 34], [AMT, [-1.7, 2.1, 7.0], [-2.4, 1.6, 5.8], 32]]);
      else shotS(t, [[AMT, [-1.8, 2.0, 6.9], [-2.45, 1.45, 5.9], 30], [S.end, [-1.9, 2.0, 6.7], [-2.45, 1.45, 5.9], 28]]); }
    if (t < S.fine) spaceStars(); else spaceStars();
  } else { // the Stau is still there – all the way to Jupiter
    spaceSet(); onRoof(); golf.winch.visible = true;
    if (t < S.quiz) {
      if (t < JUP) shotS(t, [[S.end, [-6, 3.2, 14], [0, 2.0, 8.5], 44], [JUP, [-9, 4.5, 17], [10, 1.5, 8.5], 44]]);
      else shotS(t, [[JUP, [-20, 12, 24], [300, 0, 0], 40], [S.quiz, [-30, 20, 34], [500, 10, -20], 40]]);
    } else shotS(t, [[S.quiz, [-30, 20, 34], [500, 10, -20], 40], [TIM.total, [-40, 26, 44], [600, 10, -30], 40]]);
    spaceStars();
  }
  if (shake) { camera.position.x += Math.sin(t * 71) * shake; camera.position.y += Math.sin(t * 53 + 1) * shake; }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'RETTUNGSGASSE', 'BIS ZUM JUPITER', 'PRÜFUNGSFRAGE 080', { top: 280, bSize: 50 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 2.1, GEB, 'KEINE RETTUNGSGASSE', '💶 200 € + 2 PUNKTE', { cls: 'red', top: 470, size: 30 });
  o.chip(t, LEIDER + 0.3, HOOK, 'GASSENBREITE', '📏 BIS JUPITER', { top: 470 });
  o.chip(t, S.stau + 0.3, JIM3, 'A 7, 24.12.', '🚗🚗🚗 STILLSTAND: 4 H', { top: 240, size: 30 });
  o.chip(t, JIM3 + 0.9, S.legal, 'AUSSTATTUNG', '🥤 ENERGY · 🔊 BOX · 🪑 STUHL', { top: 240, size: 26 });
  o.para(t, S.legal + 0.3, PARA + 1.8, '§ 11 Abs. 2 StVO (sinngemäß)', 'RETTUNGSGASSE', 'Bei Stau: Gasse zwischen dem äußerst linken und dem rechts daneben liegenden Fahrstreifen.', { top: 210 });
  o.chip(t, PARA + 1.9, S.winch, 'GANZ LINKS', '⬅ NACH LINKS · ALLE ANDEREN ➡', { top: 240, size: 26 });
  o.chip(t, S.winch + 0.3, RECHTS2, 'JIMMY', '🚘 MITTE', { top: 240 });
  o.chip(t, RECHTS2 + 0.2, SEIL, 'ALSO', '➡ RECHTS', { cls: 'yel', top: 240 });
  o.chip(t, SEIL + 0.3, S.pull, 'KLEINANZEIGEN', '🪝 SEILWINDE', { top: 240 });
  o.chip(t, VB, S.pull, 'PREIS', '💶 80 € VB', { cls: 'red', top: 340, size: 34 });
  o.chip(t, LKW + 0.5, PLANKE, 'GASSE', '📏 8 M', { top: 240 });
  o.chip(t, PLANKE + 0.5, WALD, 'GASSE', '📏 20 M', { top: 240 });
  o.chip(t, WALD + 0.5, S.land, 'GASSE', '📏 3 KM', { cls: 'red', top: 240 });
  o.stamp(t, FRANK, S.space, '🇫🇷 FRANKREICH', { blue: true, left: 110, size: 50 });
  o.chip(t, MOND + 0.6, GASSE, 'MOND', '🌕 WEICHT AUS', { top: 240 });
  o.chip(t, KM, S.saturn, 'GASSENBREITE', '📏 600.000.000 KM', { cls: 'red', top: 240, size: 32 });
  o.chip(t, GLUEH, PREIS, 'SATURNRING', '🍷 GLÜHWEIN', { top: 240 });
  o.chip(t, PREIS, S.rtw, 'PREIS', '💶 4,50 € + PFAND', { cls: 'red', top: 240, size: 32 });
  o.chip(t, S.rtw + 1.0, NOTRUF, 'EINSATZ', '🚑 RETTUNGSWAGEN', { top: 240 });
  o.chip(t, NOTRUF + 0.4, DAUMEN, 'NOTRUF VON', '📞 JIMMY', { top: 240 });
  o.stamp(t, DAUMEN + 0.6, S.fine, '👍 DAUMEN GEQUETSCHT', { left: 60, size: 40 });
  o.chip(t, S.fine + 0.4, GIBTS, 'ZU BREITE RETTUNGSGASSE', '📖 BUSSGELD: ?', { top: 240 });
  o.stamp(t, GIBTS, AMT, 'NICHT VORGESEHEN', { blue: true, left: 100 });
  o.chip(t, AMT + 0.4, S.end, 'SONDERNUTZUNG', '🪐 12,50 € × 8 PLANETEN', { top: 240, size: 28 });
  o.chip(t, AMT + 1.8, S.end, 'SUMME', '🧾 100,00 €', { cls: 'red', top: 340, size: 34 });
  o.chip(t, S.end + 0.4, JUP, 'STAU', '🚗 IMMER NOCH DA', { top: 240 });
  o.chip(t, JUP + 0.4, S.quiz, 'STAULÄNGE', '📏 BIS ZUM JUPITER', { cls: 'red', top: 240, size: 32 });
  o.quiz(t, S.quiz, 'Wo kommt auf drei Spuren die Rettungsgasse hin?', ['Zwischen ganz links und Mitte.', 'Zum Mond.', 'Durch den Jupiter.', 'Zu Mama an den Glühweinstand.'], [91.26, 94.32, 96.64, 99.26], L[14]);
  finishOverlay(t, o, [GEB, LEIDER, HOOK, JIM3, S.legal, S.winch, SEIL, VB, S.pull, PLANKE, WALD, S.land, S.space, GASSE, S.saturn, GLUEH, S.rtw, NOTRUF, S.fine, GIBTS, AMT, S.end, JUP, S.quiz], [FRANK, DAUMEN]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
