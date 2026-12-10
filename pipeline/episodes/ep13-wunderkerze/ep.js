// ================= EPISODE 082: Die Wunderkerze (§ 23 Abs. 2 1. SprengV, Böller nur 31.12./1.1.) =================
RED = new Set(['böller', 'silvester', '10.000', 'euro', 'wunderkerzen', 'ganzjährig', 'erlaubt', 'gelesen', 'discounter', 'leer', '40.000', '23', 'neujahr', 'panzertape', 'wunderkerze', '312', 'meter', 'kippe', 'sonnenbrille', 'nacht', 'aus', 'zugvögel', 'sommer', 'kategorie', '1', 'enttäuscht', 'raumstation', 'stern', 'sonne', 'urlaub', 'lichtverschmutzung', '4,20', 'lichtjahr', '21', 'tage', 'mitternacht', 'böllern', 'keine', 'gekauft', 'buchstaben']);
const HOOK = L[1], WUND = 5.5, GELES = 8.88, DISC = 14.64, VIERZ = 16.08, BOEL2 = 19.96, EINE = 24.92, M312 = 27.08,
  KIPPE = 30.14, SBRILLE = 31.58, ZUG = 35.58, KAT = 41.12, ENTT = 43.38, SONNE = 48.68, EUR = 52.0, BIS = 58.64, KEINE = 63.68;
const QA = [67.36, 70.04, 72.92, 75.62];

// ================= SET: Unterwamberg, December evening =================
iss.visible = false; lane.visible = false;
house(-14, -11, '#efe6d8', '#a33b2b', 0, 7, 6, 3.6); house(-4, -11.5, '#e4ecef', '#45505e', 0, 8, 6, 3.8); house(7, -11, '#f2e3c8', '#6a4033', 0, 7, 6, 3.6);
house(-10, 11, '#e9e4d8', '#6a4033', Math.PI, 7, 6, 3.6); house(4, 11, '#f2e3c8', '#a33b2b', Math.PI, 7, 6, 3.6);
// Discounter (no real brand)
{ const g = new THREE.Group(); g.position.set(20, 0, -9); village.add(g);
  box(12, 4.2, 7, mat('#e9e9e4'), 0, 2.1, 0, g); box(12.2, 0.4, 7.2, mat('#1d4fd8'), 0, 4.3, 0, g);
  box(3.2, 2.6, 0.1, mat('#2a3540', { r: 0.1, m: 0.4 }), -2, 1.3, 3.52, g);
  const st = canvasTex(600, 120, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 600, 120); c.fillStyle = '#c41f2c'; c.font = '900 76px IN'; c.textAlign = 'center'; c.fillText('SPARFUCHS', 300, 88); });
  plane(6, 1.2, st, 1.5, 3.3, 3.56, 0, g);
  const ang = canvasTex(300, 200, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#c41f2c'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('ANGEBOT', 150, 50); c.fillStyle = '#111'; c.font = '900 30px IN'; c.fillText('Wunderkerzen', 150, 100); c.fillStyle = '#c41f2c'; c.font = '900 52px IN'; c.fillText('0,49 €', 150, 170); });
  plane(1.6, 1.07, ang, 2.6, 1.4, 3.56, 0, g); }

// ================= PROPS =================
// the giant sparkler: rod + coating with Panzertape rings
const SPX = -4, SPZ = -4, SPH = 60;
const spark = new THREE.Group(); scene.add(spark); spark.position.set(SPX, 0, SPZ);
const rod = cyl(0.14, 0.14, SPH + 6, mat('#8d939a', { m: 0.7, r: 0.4 }), 0, (SPH + 6) / 2, 0, spark, 8);
const coatG = new THREE.Group(); spark.add(coatG);
const coat = cyl(0.65, 0.65, 1, mat('#5b5b58', { r: 1 }), 0, 0.5, 0, coatG, 12);
const tapes = []; for (let i = 0; i < 26; i++) { const tp = cyl(0.69, 0.69, 0.35, mat('#b8bcc0', { r: 0.4, m: 0.3 }), 0, 0, 0, spark, 12); tapes.push(tp); }
const tipM = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff6c8', toneMapped: false })); spark.add(tipM);
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.25, 'rgba(255,220,140,0.6)'); g.addColorStop(1, 'rgba(255,180,80,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
spark.add(halo);
const tipL = new THREE.PointLight('#ffd890', 0, 400, 1.2); spark.add(tipL);
const NSP = 900, spG = new THREE.BufferGeometry(); spG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSP * 3), 3));
const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ color: '#fff0b0', size: 7, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); scene.add(sparks); sparks.visible = false;
function setSparkler(h, lit, t, scaleY = 1) { // h = current coating top (world units), lit = burning
  spark.scale.set(1, scaleY, 1); spark.visible = true;
  coat.scale.y = Math.max(0.01, h - 1.5); coat.position.y = 1.5 + (h - 1.5) / 2; coat.visible = h > 1.6;
  tapes.forEach((tp, i) => { const y = 2 + i * 2.3; tp.position.y = y; tp.visible = y < h; });
  tipM.visible = halo.visible = lit; tipL.intensity = lit ? 900 : 0;
  const top = V(SPX, h * scaleY, SPZ); tipM.position.y = h; halo.position.y = h; tipL.position.y = h + 1; halo.scale.setScalar(lit ? 22 + Math.sin(t * 40) * 3 : 0);
  sparks.visible = lit; if (lit) { const p = spG.attributes.position.array; for (let i = 0; i < NSP; i++) { const k = (t * 1.8 + rnd(i)) % 1; const th = rnd(i + 1) * 6.283, ph = Math.acos(2 * rnd(i + 2) - 1), sp = 8 + rnd(i + 3) * 18;
    p[i * 3] = top.x + Math.sin(ph) * Math.cos(th) * sp * k; p[i * 3 + 1] = top.y + Math.cos(ph) * sp * k - 9 * k * k; p[i * 3 + 2] = top.z + Math.sin(ph) * Math.sin(th) * sp * k; }
    spG.attributes.position.needsUpdate = true; }
}
// fuse spark travelling up
const fuse = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe8a0', toneMapped: false })); scene.add(fuse); fuse.visible = false;

// Jimmy: Goldkette, Dosenbier, Kippe, Sonnenbrille (on head → down), Discounter-Tüte
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch);
  const med = cyl(0.06, 0.06, 0.02, mat('#e8c040', { r: 0.2, m: 0.95 }), 0, 0.5, 0.2, jimmy.torso, 12); med.rotation.x = Math.PI / 2; }
const cig = new THREE.Group(); jimmy.head.add(cig); cig.position.set(0.08, -0.12, 0.25); cig.rotation.set(0.2, 0.4, 0);
{ const c = cyl(0.016, 0.016, 0.14, mat('#f4f4f0'), 0, 0, 0, cig, 6); c.rotation.x = Math.PI / 2; const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), new THREE.MeshBasicMaterial({ color: '#ff6a20', toneMapped: false })); e.position.z = 0.075; cig.add(e); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg);
box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesUp = () => { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); }, glassesDown = () => { sg.position.set(0, 0.05, 0.25); sg.rotation.set(0, 0, 0); };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#d8d8d8', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.12, mat('#d8a21a', { r: 0.3, m: 0.6 }), 0, 0, 0, can, 12);
const bag = new THREE.Group(); jimmy.arms[0].add(bag); bag.position.set(0, -0.95, 0.05);
{ const bt = canvasTex(200, 220, (c) => { c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 200, 220); c.fillStyle = '#c41f2c'; c.font = '900 30px IN'; c.textAlign = 'center'; c.fillText('SPARFUCHS', 100, 120); c.fillStyle = '#1d4fd8'; c.fillRect(0, 180, 200, 40); });
  const b = box(0.34, 0.42, 0.16, mat('#f4f4f0', { r: 0.9 }), 0, -0.1, 0, bag); plane(0.33, 0.4, bt, 0, -0.1, 0.082, 0, bag); }
const tape = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.045, 8, 16), mat('#b8bcc0', { m: 0.3, r: 0.4 })); jimmy.arms[1].add(tape); tape.position.set(0, -0.8, 0.1);
// shopping carts full of sparkler packs
function makeCart() { const g = new THREE.Group(); scene.add(g); const wm = mat('#c9ced6', { m: 0.8, r: 0.3 });
  box(1.2, 0.05, 0.7, wm, 0, 0.45, 0, g); for (const [x, z] of [[-0.6, 0], [0.6, 0]]) box(0.04, 0.6, 0.7, wm, x, 0.75, z, g); for (const z of [-0.35, 0.35]) box(1.2, 0.6, 0.04, wm, 0, 0.75, z, g);
  for (const x of [-0.5, 0.5]) for (const z of [-0.3, 0.3]) { const w = cyl(0.08, 0.08, 0.05, mat('#111'), x, 0.08, z, g, 10); w.rotation.x = Math.PI / 2; } box(0.04, 0.35, 0.04, wm, -0.6, 0.27, 0, g);
  const pt = canvasTex(160, 100, (c) => { c.fillStyle = '#e3262f'; c.fillRect(0, 0, 160, 100); c.fillStyle = '#ffd21a'; c.font = '900 26px IN'; c.textAlign = 'center'; c.fillText('✦ WUNDER', 80, 42); c.fillText('KERZEN', 80, 78); });
  const pm = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.7 });
  for (let i = 0; i < 40; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.22), pm); p.position.set(-0.4 + (i % 3) * 0.4 + (rnd(i) - 0.5) * 0.05, 0.55 + Math.floor(i / 6) * 0.09, -0.2 + (Math.floor(i / 3) % 2) * 0.4); p.rotation.y = (rnd(i + 4) - 0.5) * 0.4; g.add(p); }
  return g; }
const carts = [makeCart(), makeCart(), makeCart()];

// Heinz-Dieter with Zollstock + clipboard
const heinz = makeHeinz();
const zoll = new THREE.Group(); heinz.arms[0].add(zoll); zoll.position.set(0, -0.8, 0.1);
for (let i = 0; i < 10; i++) box(0.04, 0.2, 0.015, mat(i % 2 ? '#f2c230' : '#e8b820'), 0, -i * 0.2 + 1.0, 0, zoll);
const clip = new THREE.Group(); heinz.arms[1].add(clip); clip.position.set(0, -0.78, 0.15);
{ const ct = canvasTex(200, 260, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 200, 260); c.fillStyle = '#1d3f8f'; c.font = '900 22px IN'; c.fillText('PRÜFBERICHT', 12, 34); c.fillStyle = '#111'; c.font = '800 20px IN'; c.fillText('Länge: 312 m', 12, 80); c.fillText('Kategorie: 1', 12, 112); c.fillText('Verstoß:', 12, 160); c.fillStyle = '#e3262f'; c.font = '900 30px IN'; c.fillText('KEINER', 12, 200); });
  box(0.3, 0.4, 0.02, mat('#8a5a2a'), 0, 0, 0, clip); plane(0.27, 0.35, ct, 0, -0.01, 0.012, 0, clip); }

// camping chair + can pile
const chair = new THREE.Group(); scene.add(chair);
{ const fm = mat('#333', { m: 0.6 }), cm = mat('#1d4fd8'); box(0.6, 0.05, 0.55, cm, 0, 0.45, 0, chair); box(0.6, 0.6, 0.05, cm, 0, 0.8, -0.27, chair);
  for (const x of [-0.3, 0.3]) for (const z of [-0.25, 0.25]) { const l = cyl(0.02, 0.02, 0.6, fm, x, 0.22, z, chair, 6); l.rotation.x = z > 0 ? 0.3 : -0.3; } }
const cans = []; for (let i = 0; i < 63; i++) { const c = cyl(0.05, 0.05, 0.2, mat(i % 3 ? '#d8a21a' : '#22c55e', { m: 0.7, r: 0.3 }), 0, 0, 0, scene, 8); c.rotation.z = Math.PI / 2; c.rotation.y = rnd(i) * 6; c.visible = false; cans.push(c); }
// letter from the Amt
const letter = new THREE.Group(); jimmy.arms[0].add(letter); letter.position.set(0.05, -0.85, 0.15);
{ const lt = canvasTex(220, 300, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 220, 300); c.fillStyle = '#1d3f8f'; c.font = '900 20px IN'; c.fillText('ORDNUNGSAMT', 12, 32); c.fillStyle = '#111'; c.font = '800 17px IN'; c.fillText('Lichtverschmutzung', 12, 76); c.fillText('Reichweite: 9 Lj.', 12, 104); c.fillStyle = '#e3262f'; c.font = '900 28px IN'; c.fillText('37,80 €', 12, 160); c.fillStyle = '#666'; for (let i = 0; i < 5; i++) c.fillRect(12, 190 + i * 18, 180 - i * 20, 5); });
  const p = plane(0.3, 0.41, lt, 0, 0, 0, 0, letter); p.rotation.x = -0.5; p.material.side = THREE.DoubleSide; }

// migrating birds
const birds = []; const bm = mat('#2a2a2a');
for (let i = 0; i < 14; i++) { const b = new THREE.Group(); scene.add(b); box(0.5, 0.18, 0.18, bm, 0, 0, 0, b); const w1 = box(0.25, 0.03, 0.8, bm, 0, 0, 0.4, b), w2 = box(0.25, 0.03, 0.8, bm, 0, 0, -0.4, b); b.userData = { w1, w2 }; b.visible = false; birds.push(b); }
function flyBirds(t, k) { birds.forEach((b, i) => { const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1; b.visible = true; b.position.set(lerp(-24, 22, k) - row * 3, 16 + rnd(i) * 2, -2 + side * row * 3.5); b.scale.setScalar(3); const f = Math.sin(t * 12 + i) * 0.6; b.userData.w1.rotation.x = f; b.userData.w2.rotation.x = -f; b.userData.w1.position.y = b.userData.w2.position.y = 0; }); }

// neighbour fireworks at midnight
const FW = 7, fws = [];
for (let j = 0; j < FW; j++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(160 * 3), 3)); const col = ['#ff3b3b', '#3bff7a', '#ffd21a', '#3bb8ff', '#ff5bd8', '#ffffff', '#ff9a2a'][j];
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size: 9, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); scene.add(p); p.visible = false; fws.push(p); }
function fireworks(t, t0) { fws.forEach((p, j) => { const per = 1.7, ph = ((t - t0) + j * 0.53) / per; const k = ph % 1, n = Math.floor(ph); p.visible = t > t0 && k < 0.85; if (!p.visible) return;
  const c = V(-16 + ((j * 7 + n * 3) % 9) * 4.2, 14 + rnd(j + n * 7) * 6, -14 + rnd(j * 3 + n) * 6); const a = p.geometry.attributes.position.array;
  for (let i = 0; i < 160; i++) { const th = rnd(i + j) * 6.283, ph2 = Math.acos(2 * rnd(i * 3 + 1) - 1), r = 6 * eob(k / 0.6); a[i * 3] = c.x + Math.sin(ph2) * Math.cos(th) * r; a[i * 3 + 1] = c.y + Math.cos(ph2) * r - 3 * k * k; a[i * 3 + 2] = c.z + Math.sin(ph2) * Math.sin(th) * r; }
  p.geometry.attributes.position.needsUpdate = true; p.material.opacity = 1 - k / 0.85; }); }
const hideFw = () => fws.forEach(p => p.visible = false);

// ================= SPACE =================
const SY = SP.y;
const star = new THREE.Sprite(halo.material.clone()); space.add(star); star.position.set(0, -38.5, -40);
const starCore = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), new THREE.MeshBasicMaterial({ color: '#fffbe0', toneMapped: false })); space.add(starCore); starCore.position.copy(star.position);
const sunG = new THREE.Group(); space.add(sunG); sunG.position.set(520, 60, -420);
{ const s = new THREE.Mesh(new THREE.IcosahedronGeometry(60, 2), new THREE.MeshBasicMaterial({ color: '#ffc21a', toneMapped: false })); sunG.add(s);
  const sh = new THREE.Sprite(halo.material.clone()); sh.scale.setScalar(260); sunG.add(sh);
  const ut = canvasTex(512, 200, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 512, 200); c.strokeStyle = '#e3262f'; c.lineWidth = 12; c.strokeRect(6, 6, 500, 188); c.fillStyle = '#111'; c.font = '900 62px IN'; c.textAlign = 'center'; c.fillText('BIN IM', 256, 88); c.fillStyle = '#e3262f'; c.fillText('URLAUB', 256, 162); });
  const CAMW = V(230, SP.y + 45, 30); const dir = V(-290, -15, 450).normalize();
  const sign = plane(70, 27, ut, dir.x * 66, -28, dir.z * 66, 0, sunG, true); sunG.userData.sign = sign;
  const shades = new THREE.Group(); sunG.add(shades); shades.position.set(dir.x * 60, 14, dir.z * 60); for (const x of [-18, 18]) box(26, 12, 4, mat('#111', { m: 0.5, r: 0.1 }), x, 0, 0, shades); box(12, 3, 3, mat('#111'), 0, 2, 0, shades); sunG.userData.shades = shades;
  scene.updateMatrixWorld(true); sign.lookAt(CAMW); shades.lookAt(CAMW); }

// ================= FRAME =================
const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true; iss.visible = false;
  groundM.color.set('#5d7a4a'); setSky('#0b1230', '#1c2a5a', '#3a3f66'); scene.fog.near = 60; scene.fog.far = 300; hemi.intensity = 0.55; sun.intensity = 0.35;
  toScene(jimmy); stand(jimmy, SPX + 2.0, SPZ + 2.6, -0.3); glassesUp(); can.visible = true; bag.visible = false; tape.visible = false; letter.visible = false; cig.visible = true;
  toScene(heinz); heinz.g.visible = false; chair.visible = false; cans.forEach(c => c.visible = false);
  carts.forEach(c => c.visible = false); birds.forEach(b => b.visible = false); hideFw(); fuse.visible = false; snow.visible = false;
  setSparkler(SPH, false, t); sparks.visible = false;
  let shake = 0;
  const bright = (k = 1) => { setSky(lc('#0b1230', '#6fb0ff', k), lc('#1c2a5a', '#cfe6ff', k), lc('#3a3f66', '#fff4d8', k)); hemi.intensity = lerp(0.55, 1.6, k); sun.intensity = lerp(0.35, 2.4, k); };
  const spaceSet = () => { grass.visible = false; road.visible = false; village.visible = false; space.visible = true; jimmy.g.visible = false; spark.visible = false; sparks.visible = false;
    setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.8; sun.intensity = 3.0; earth.position.set(0, -260, -40); };
  const swig = () => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
  // burn height: lit at SBRILLE, slow until burn scene, fast during burn, out at end
  const H = t < S.burn ? lerp(SPH, SPH - 4, clamp((t - SBRILLE) / (S.burn - SBRILLE))) : lerp(SPH - 4, 1.6, clamp((t - S.burn - 0.5) / (S.end - S.burn - 0.8)));

  if (t < HOOK) { // flash-forward: new star on Earth seen from space, then the giant sparkler
    if (t < WUND) { spaceSet(); iss.visible = true; iss.position.set(-14, -4, 18); iss.rotation.set(0.3, t * 0.08, 0.2); star.scale.setScalar(26 + Math.sin(t * 30) * 3); placeStars(camera.position, 1000, 1);
      shotS(t, [[0, [-30, 6, 60], [0, -38, -40], 42], [WUND, [-24, 2, 48], [0, -38, -40], 34]]); placeStars(camera.position, 1000, 1); }
    else { bright(0.85); setSparkler(SPH - 1, true, t); glassesDown(); swig(); jimmy.head.rotation.x = -0.35;
      if (t < GELES) shot(t, [[WUND, [SPX + 2.5, 2.5, SPZ + 58], [SPX, 30, SPZ], 64], [GELES, [SPX + 2.5, 2.5, SPZ + 50], [SPX, 34, SPZ], 64]]);
      else shot(t, [[GELES, [SPX + 3.0, 2.1, SPZ + 6.2], [SPX + 2.0, 1.95, SPZ + 2.6], 40], [HOOK, [SPX + 2.8, 2.05, SPZ + 5.6], [SPX + 2.0, 1.95, SPZ + 2.6], 36]]); }
  } else if (t < S.legal) { // Discounter: Jimmy pushes out three carts of sparklers
    spark.visible = false; jimmy.g.rotation.y = -Math.PI / 2;
    const k = clamp((t - S.buy) / (S.legal - S.buy)); const jx = lerp(19, 13, k); stand(jimmy, jx, -3.8, -Math.PI / 2); walk(jimmy, t); jimmy.arms[0].rotation.x = -1.2; jimmy.arms[1].rotation.x = -1.2;
    carts.forEach((c, i) => { c.visible = t > S.buy + 0.2 + i * 0 && (i === 0 || t > VIERZ - 0.3 + i * 0.25); c.position.set(jx - 1.1 - i * 1.35, 0, -3.8); });
    if (t < DISC) shot(t, [[S.buy, [12, 3.5, 8], [18, 2.0, -6], 48], [DISC, [12.5, 3.0, 7], [17, 1.6, -5], 46]]);
    else if (t < VIERZ) shot(t, [[DISC, [jx - 3, 1.7, -1.0], [jx - 1.2, 1.0, -3.8], 42], [VIERZ, [jx - 3.2, 1.8, -0.8], [jx - 1.4, 0.9, -3.8], 40]]);
    else shot(t, [[VIERZ, [jx - 6, 3.2, 3.5], [jx - 2.5, 0.8, -3.8], 44], [S.legal, [jx - 7, 3.8, 4.5], [jx - 3, 0.8, -3.8], 46]]);
  } else if (t < S.build) { // § 23 — Jimmy reads the Discounter-Prospekt / back home
    spark.visible = false; stand(jimmy, SPX + 2.0, SPZ + 2.6, -0.2); swig(); carts.forEach((c, i) => { c.visible = true; c.position.set(SPX - 0.5 + i * 1.4, 0, SPZ + 0.4); c.rotation.y = 0.3; });
    if (t < BOEL2) shot(t, [[S.legal, [SPX + 4, 2.2, SPZ + 8], [SPX + 1, 1.0, SPZ + 1], 44], [BOEL2, [SPX + 4, 2.4, SPZ + 7.5], [SPX + 1, 1.0, SPZ + 1], 42]]);
    else shot(t, [[BOEL2, [SPX + 3.0, 2.1, SPZ + 6.0], [SPX + 2.0, 1.95, SPZ + 2.6], 38], [S.build, [SPX + 2.8, 2.05, SPZ + 5.5], [SPX + 2.0, 1.95, SPZ + 2.6], 34]]);
  } else if (t < S.light) { // Panzertape → 312 m
    const g = clamp((t - (S.build + 0.3)) / (M312 - S.build - 0.3)); setSparkler(SPH, false, t, lerp(0.03, 1, g * g));
    tape.visible = true; can.visible = false; stand(jimmy, SPX + 1.0, SPZ + 1.0, -0.6); jimmy.arms[1].rotation.set(-1.6 + Math.sin(t * 10) * 0.5, 0, 0); jimmy.arms[0].rotation.set(-1.4, 0, 0);
    if (t < EINE) shot(t, [[S.build, [SPX + 3, 1.8, SPZ + 4.5], [SPX + 0.3, 1.2, SPZ + 0.3], 40], [EINE, [SPX + 3.2, 1.8, SPZ + 4.2], [SPX + 0.3, 1.4, SPZ + 0.3], 38]]);
    else if (t < M312) shot(t, [[EINE, [SPX + 2.5, 2.5, SPZ + 12], [SPX, 4, SPZ], 50], [M312, [SPX + 2.5, 2.5, SPZ + 40], [SPX, 18, SPZ], 60]]);
    else shot(t, [[M312, [SPX + 2.5, 2.5, SPZ + 40], [SPX, 18, SPZ], 60], [S.light, [SPX + 2.5, 2.5, SPZ + 58], [SPX, 30, SPZ], 64]]);
  } else if (t < S.glow) { // lit with the Kippe, fuse runs up, glasses down
    const lit = t > SBRILLE - 0.4; setSparkler(SPH, lit, t); if (lit) bright(clamp((t - SBRILLE + 0.4) / 1.2) * 0.9);
    stand(jimmy, SPX + 0.9, SPZ + 0.9, -0.7); can.visible = true;
    if (t < KIPPE + 0.6) { jimmy.arms[0].rotation.set(-1.5, 0, 0.2); cig.visible = t < KIPPE - 0.2; shot(t, [[S.light, [SPX + 2.6, 1.6, SPZ + 3.2], [SPX + 0.3, 1.4, SPZ + 0.3], 36], [KIPPE + 0.6, [SPX + 2.2, 1.5, SPZ + 2.6], [SPX + 0.3, 1.4, SPZ + 0.3], 32]]); }
    else if (t < SBRILLE - 0.4) { const f = clamp((t - KIPPE - 0.6) / (SBRILLE - 0.4 - KIPPE - 0.6)); fuse.visible = true; fuse.position.set(SPX, 1.5 + f * (SPH - 1.5), SPZ + 0.7);
      shot(t, [[KIPPE + 0.6, [SPX + 2.5, 2.5, SPZ + 58], [SPX, 22, SPZ], 64], [SBRILLE - 0.4, [SPX + 2.5, 2.5, SPZ + 58], [SPX, 32, SPZ], 64]]); }
    else { if (t > SBRILLE + 0.2) glassesDown(); jimmy.head.rotation.x = -0.4; jimmy.arms[0].rotation.set(t < SBRILLE + 0.3 ? -2.8 : 0, 0, 0);
      shot(t, [[SBRILLE - 0.4, [SPX + 2.6, 2.2, SPZ + 3.4], [SPX + 0.9, 1.8, SPZ + 0.9], 36], [S.glow, [SPX + 2.4, 2.0, SPZ + 3.1], [SPX + 0.9, 1.9, SPZ + 0.9], 33]]); }
  } else if (t < S.heinz) { // night is cancelled, migrating birds return
    bright(1); setSparkler(H, true, t); glassesDown(); swig(); stand(jimmy, SPX + 2.0, SPZ + 2.6, -0.3); jimmy.arms[1].rotation.set(-1.1, 0, -0.15);
    if (t < ZUG) shot(t, [[S.glow, [40, 45, 70], [-4, 22, -4], 60], [ZUG, [46, 52, 80], [-4, 26, -4], 62]]);
    else { flyBirds(t, clamp((t - ZUG + 0.3) / (S.heinz - ZUG + 0.3))); jimmy.head.rotation.x = -0.5; shot(t, [[ZUG, [-2, 2, 26], [-10, 16, -2], 58], [S.heinz, [-2, 2, 26], [2, 17, -2], 58]]); }
  } else if (t < S.space) { // Heinz-Dieter measures — Kategorie 1, deeply disappointed
    bright(1); setSparkler(H, true, t); glassesDown(); swig(); stand(jimmy, SPX + 3.4, SPZ + 1.0, -1.2);
    stand(heinz, SPX + 0.9, SPZ + 0.9, 0.5); heinz.arms[0].rotation.set(-2.6, 0, 0); heinz.arms[1].rotation.set(-1.0, 0, 0); heinz.head.rotation.x = -0.4;
    if (t > KAT) { heinz.arms[1].rotation.set(-1.3, 0, 0); heinz.head.rotation.x = 0.3; }
    if (t > ENTT) { heinz.arms[0].rotation.set(-0.2, 0, 0.1); heinz.arms[1].rotation.set(-0.3, 0, -0.1); heinz.head.rotation.x = 0.55; heinz.torso.rotation.x = 0.15; }
    if (t < KAT) shot(t, [[S.heinz, [SPX + 4.2, 2.0, SPZ + 5.5], [SPX + 0.9, 1.9, SPZ + 0.9], 40], [KAT, [SPX + 3.8, 2.4, SPZ + 5], [SPX + 0.9, 2.3, SPZ + 0.9], 38]]);
    else if (t < ENTT) shot(t, [[KAT, [SPX + 1.7, 2.0, SPZ + 3.4], [SPX + 1.0, 1.6, SPZ + 1.0], 34], [ENTT, [SPX + 1.6, 2.0, SPZ + 3.1], [SPX + 1.0, 1.65, SPZ + 1.0], 30]]);
    else shot(t, [[ENTT, [SPX + 1.4, 2.0, SPZ + 4.4], [SPX + 0.9, 1.7, SPZ + 0.9], 38], [S.space, [SPX + 1.3, 1.95, SPZ + 4.0], [SPX + 0.9, 1.7, SPZ + 0.9], 35]]);
  } else if (t < S.amt) { // ISS reports a new star; the sun applies for holiday
    spaceSet(); star.scale.setScalar(26 + Math.sin(t * 30) * 3); sunG.userData.sign.visible = t > SONNE + 0.6; sunG.userData.shades.visible = t > SONNE + 0.6;
    if (t < SONNE) { iss.visible = true; iss.position.set(-14, -4, 18); iss.rotation.set(0.3, t * 0.08, 0.2); shotS(t, [[S.space, [-20, 0, 34], [-14, -4, 18], 46], [SONNE, [-30, 6, 60], [0, -38, -40], 40]]); }
    else shotS(t, [[SONNE, [200, 40, 60], [520, 60, -420], 40], [S.amt, [260, 50, 0], [520, 50, -420], 36]]);
    placeStars(camera.position, 1000, 1);
  } else if (t < S.burn) { // Lichtverschmutzung letter
    bright(1); setSparkler(H, true, t); glassesDown(); chair.visible = true; chair.position.set(SPX + 2.2, 0, SPZ + 2.6); chair.rotation.y = -0.3;
    sit(jimmy, SPX + 2.2, 0.48, SPZ + 2.55, -0.3); letter.visible = true; jimmy.arms[0].rotation.set(-1.2, 0, 0.3); jimmy.head.rotation.x = 0.3; swig();
    if (t < EUR) shot(t, [[S.amt, [SPX + 5, 2.4, SPZ + 8], [SPX + 2.2, 1.2, SPZ + 2.6], 40], [EUR, [SPX + 4.6, 2.2, SPZ + 7.4], [SPX + 2.2, 1.2, SPZ + 2.6], 38]]);
    else shot(t, [[EUR, [SPX + 3.4, 2.1, SPZ + 5.4], [SPX + 2.2, 1.05, SPZ + 2.8], 38], [S.burn, [SPX + 3.3, 2.0, SPZ + 5.1], [SPX + 2.2, 1.05, SPZ + 2.8], 35]]);
  } else if (t < S.end) { // 21 days time-lapse, cans pile up
    bright(1); setSparkler(H, true, t); glassesDown(); chair.visible = true; chair.position.set(SPX + 2.2, 0, SPZ + 2.6); chair.rotation.y = -0.3; sit(jimmy, SPX + 2.2, 0.48, SPZ + 2.55, -0.3);
    jimmy.arms[1].rotation.set(Math.sin(t * 6) > 0.3 ? -2.4 : -1.1, 0, -0.15); jimmy.head.rotation.x = -0.4;
    const day = Math.floor(1 + 20 * clamp((t - S.burn - 0.5) / (S.end - S.burn - 0.8))); cans.forEach((c, i) => { c.visible = i < day * 3; c.position.set(SPX + 2.2 + (rnd(i) - 0.5) * 2.4, 0.06 + Math.floor(i / 20) * 0.1, SPZ + 3.4 + (rnd(i + 9) - 0.5) * 1.4); });
    letItSnow(t, V(SPX + 2, 0, SPZ + 2), 14);
    if (t < BIS) shot(t, [[S.burn, [SPX + 2.5, 2.5, SPZ + 58], [SPX, 30, SPZ], 64], [BIS, [SPX + 2.5, 2.5, SPZ + 30], [SPX, 8, SPZ], 56]]);
    else shot(t, [[BIS, [SPX + 6, 2.2, SPZ + 9], [SPX + 1, 1.4, SPZ + 1.5], 44], [S.end, [SPX + 5.5, 2.0, SPZ + 8.5], [SPX + 1, 1.4, SPZ + 1.5], 42]]);
  } else { // midnight: neighbours' fireworks; Jimmy has none
    setSparkler(1.6, false, t); cig.visible = true; glassesUp(); stand(jimmy, SPX + 2.4, SPZ + 3.0, -0.2); can.visible = false;
    fireworks(t, S.end + 0.2); cans.forEach((c, i) => { c.visible = true; c.position.set(SPX + 2.2 + (rnd(i) - 0.5) * 2.4, 0.06 + Math.floor(i / 20) * 0.1, SPZ + 3.4 + (rnd(i + 9) - 0.5) * 1.4); });
    if (t > KEINE - 0.2) { bag.visible = true; jimmy.arms[0].rotation.set(-1.4, 0, 0.2); bag.rotation.x = Math.PI; jimmy.head.rotation.x = 0.35; }
    else { jimmy.head.rotation.x = -0.5; }
    if (t < KEINE - 0.2) shot(t, [[S.end, [SPX + 4, 1.6, SPZ + 9], [SPX - 1, 9, SPZ - 8], 60], [KEINE - 0.2, [SPX + 4, 1.6, SPZ + 9], [SPX, 11, SPZ - 8], 60]]);
    else if (t < S.quiz) shot(t, [[KEINE - 0.2, [SPX + 3.2, 2.0, SPZ + 7.0], [SPX + 2.4, 1.6, SPZ + 3.0], 44], [S.quiz, [SPX + 3.1, 1.95, SPZ + 6.6], [SPX + 2.4, 1.6, SPZ + 3.0], 42]]);
    else shot(t, [[S.quiz, [SPX + 10, 3, SPZ + 22], [SPX - 2, 12, SPZ - 8], 56], [TIM.total, [SPX + 11, 3.5, SPZ + 24], [SPX - 2, 13, SPZ - 8], 56]]);
  }
  if (shake) { camera.position.x += Math.sin(t * 71) * shake; camera.position.y += Math.sin(t * 53 + 1) * shake; }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'DIE', 'WUNDERKERZE', 'PRÜFUNGSFRAGE 082', { top: 280, bSize: 52 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 1.9, WUND, 'BÖLLER VOR SILVESTER', '💶 BIS 10.000 €', { cls: 'red', top: 470, size: 30 });
  o.chip(t, WUND + 0.3, GELES, 'WUNDERKERZEN', '✨ GANZJÄHRIG ERLAUBT', { cls: 'yel', top: 470, size: 30 });
  o.chip(t, GELES + 0.4, HOOK, 'JIMMY', '📖 HAT DAS GELESEN', { top: 470 });
  o.chip(t, S.buy + 0.2, DISC, 'DATUM', '📅 10. DEZEMBER', { top: 240 });
  o.chip(t, DISC, VIERZ, 'DISCOUNTER', '🛒 LEERGEKAUFT', { cls: 'red', top: 240 });
  o.chip(t, VIERZ + 0.1, S.legal, 'EINKAUF', '✨ × 40.000 WUNDERKERZEN', { top: 240, size: 28 });
  o.para(t, S.legal + 0.3, S.build, '§ 23 Abs. 2 1. SprengV (sinngemäß)', 'SILVESTERBÖLLER', 'Feuerwerk der Kategorie 2 dürfen Erwachsene nur am 31. Dezember und 1. Januar abbrennen. Wunderkerzen sind Kategorie 1.', { top: 210 });
  o.chip(t, BOEL2 + 0.4, S.build, 'BUSSGELD (JE NACH LAND)', '💶 BIS 10.000 €', { cls: 'red', top: 680, size: 30 });
  o.chip(t, S.build + 0.2, EINE, 'BAUMATERIAL', '🩶 PANZERTAPE', { top: 240 });
  o.chip(t, EINE, M312, 'ERGEBNIS', '✨ 1 WUNDERKERZE', { cls: 'yel', top: 240 });
  o.chip(t, M312, S.light, 'LÄNGE', '📏 312 METER', { cls: 'red', top: 240 });
  o.chip(t, S.light + 0.3, SBRILLE - 0.4, 'ZÜNDQUELLE', '🚬 1 KIPPE', { top: 240 });
  o.chip(t, SBRILLE, S.glow, 'SCHUTZAUSRÜSTUNG', '🕶️ SONNENBRILLE', { cls: 'yel', top: 240 });
  o.chip(t, S.glow + 0.2, ZUG, 'UNTERWAMBERG', '🌙 NACHT FÄLLT AUS', { cls: 'red', top: 240 });
  o.chip(t, ZUG, S.heinz, 'ZUGVÖGEL', '🐦 SIND ZURÜCK', { top: 240 });
  o.chip(t, S.heinz + 0.3, KAT, 'ORTSVORSTEHER', '📏 MISST NACH', { top: 240 });
  o.chip(t, KAT, ENTT, 'ERGEBNIS', '✅ KATEGORIE 1', { cls: 'yel', top: 240 });
  o.stamp(t, ENTT, S.space, '😞 ENTTÄUSCHT', { blue: true, left: 120, size: 50 });
  o.chip(t, S.space + 0.3, SONNE, 'RAUMSTATION MELDET', '⭐ NEUER STERN', { top: 240 });
  o.chip(t, SONNE + 0.3, S.amt, 'DIE SONNE', '🏖️ BEANTRAGT URLAUB', { cls: 'yel', top: 240 });
  o.chip(t, S.amt + 0.3, EUR, 'ORDNUNGSAMT', '💡 LICHTVERSCHMUTZUNG', { top: 240, size: 30 });
  o.stamp(t, EUR, S.burn, '4,20 € / LICHTJAHR', { left: 90, size: 44 });
  { const day = Math.floor(1 + 20 * clamp((t - S.burn - 0.5) / (S.end - S.burn - 0.8))); o.chip(t, S.burn + 0.3, BIS, 'BRENNDAUER', `📅 TAG ${day} / 21`, { cls: 'red', top: 240 }); }
  o.chip(t, BIS, S.end, 'BIS', '🕛 31.12. · 24:00', { top: 240 });
  o.chip(t, S.end + 0.3, KEINE, 'SILVESTER', '🎆 BÖLLERN ERLAUBT', { cls: 'yel', top: 240 });
  o.stamp(t, KEINE, S.quiz, '0 BÖLLER', { left: 170, size: 60 });
  o.quiz(t, S.quiz, 'Wann darf man böllern?', ['Wenn die Sonne Urlaub hat.', 'An Silvester und Neujahr.', 'Ab 300 Metern Wunderkerze.', 'Ab dem 10. Dezember.'], QA, L[13]);
  finishOverlay(t, o, [WUND, GELES, HOOK, DISC, VIERZ, S.legal, BOEL2, S.build, EINE, M312, S.light, KIPPE + 0.6, SBRILLE - 0.4, S.glow, ZUG, S.heinz, KAT, ENTT, S.space, SONNE, S.amt, EUR, S.burn, BIS, S.end, KEINE - 0.2, S.quiz], [SBRILLE - 0.4]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
