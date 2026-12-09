// ================= EPISODE 079: Jimmy zeigt, wie man ein Auto vorheizt (§ 30 Abs. 1 StVO, unnötiges Laufenlassen des Motors) =================
RED = new Set(['vorheizt', 'kenn', 'isch', '18', 'eingefroren', 'verboten', '30', '10', '60', 'einweggrills', '239', 'gespart', 'warm', 'glüht', 'schnee', 'liegestuhl', 'asphalt', 'sinkt', 'erdkern', 'dosenbier', '12742', 'neuseeland', 'sommer', 'schaf', 'erdkern-maut', '2', '50', 'leer', 'buchstaben']);
const HOOK = L[1], GOLF = 10.44, FROZEN = 12.6, VERB = 17.48, PARA = 18.68, ZEHN = 22.32, KAUFT = 26.48, MACHT = 28.28, SUM = 29.02,
  GESPART = 32.24, WARM = 36.96, GLUEHT = 39.74, HEINZ = 45.66, SINKT = 51.3, KERN = 52.36, SITZEN = 54.8, DOSE = 56.5, NZ = 61.94, SOMMER = 63.34,
  SCHAF = 65.34, MAUT = 66.4, ZWEI = 68.22, LEER = 72.48;
const GX = 6, GZ = -1.5; // parked Golf, front +x

// ================= SET: Unterwamberg, minus 18 Grad =================
house(-20, -11, '#e9e4d8', '#45505e', Math.PI); house(-4, -11, '#efe6e0', '#a33b2b', Math.PI); house(12, -11, '#e4ecef', '#6a4033', Math.PI); house(28, -11, '#efe3c9', '#a33b2b', Math.PI);
house(-22, 10.5, '#f3efe6', '#45505e'); house(-38, 10.5, '#e8e0d0', '#8a3a2e'); house(30, 10.5, '#e4ecef', '#a33b2b'); house(46, 10.5, '#efe3c9', '#45505e');
[[-30, -16], [40, -15], [62, 15], [-12, 15], [16, 16]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.4));
// snow caps on roofs/ground patches that melt
const snowM = mat('#f4f8fb', { r: 1 }); const snowCaps = [];
[[-20, -11], [-4, -11], [12, -11], [28, -11], [-22, 10.5], [30, 10.5]].forEach(([x, z]) => { const s = box(7.6, 0.18, 1.2, snowM, x, 5.9, z, village); snowCaps.push(s); });

// ================= PROPS =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#1c2a3a', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  const body = box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g);
  box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  // spoiler
  for (const z of [-0.6, 0.6]) box(0.08, 0.35, 0.08, bodyM, -1.95, 0.95, z, g);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g);
  // lights, plate, racing stripe
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.4 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.4 }), -2.11, 0.6, z, g); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 24, 60); c.fillStyle = '#111'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('UW-JM 1', 142, 45); });
  plane(0.55, 0.13, plate, 2.115, 0.42, 0, Math.PI / 2, g);
  box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0, g);
  const wheels = []; for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; wheels.push(w); }
  // frost + icicles
  const frost = new THREE.Group(); g.add(frost); const fm = mat('#eef6ff', { r: 0.9, t: 0.85 });
  box(4.26, 0.1, 1.86, fm, 0, 0.82, 0, frost); box(2.16, 0.52, 1.66, fm, -0.35, 1.02, 0, frost); box(2.26, 0.12, 1.7, fm, -0.35, 1.32, 0, frost);
  const im = mat('#dff2ff', { r: 0.2, t: 0.8 });
  for (let i = 0; i < 16; i++) { const x = -2.0 + i * 0.27, z = i % 2 ? 0.93 : -0.93; const c = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.18 + rnd(i) * 0.15, 6), im); c.rotation.x = Math.PI; c.position.set(x, 0.12, z); frost.add(c); }
  // campingstuhl on the roof
  const chair = new THREE.Group(); g.add(chair); chair.position.set(-0.4, 1.3, 0); const cm = mat('#2a64c9', { r: 0.8 }), lm = mat('#9aa2ab', { m: 0.6 });
  box(0.6, 0.05, 0.55, cm, 0, 0.42, 0, chair); const back = box(0.05, 0.6, 0.55, cm, -0.3, 0.72, 0, chair); back.rotation.z = 0.15;
  for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) cyl(0.02, 0.02, 0.42, lm, x, 0.21, z, chair, 6);
  for (const z of [-0.3, 0.3]) box(0.5, 0.04, 0.06, cm, 0, 0.62, z, chair);
  // glow light under car
  const glow = new THREE.PointLight('#ff6a1a', 0, 14, 1.5); glow.position.set(0, 0.3, 0); g.add(glow);
  const exhaust = V(-2.15, 0.3, 0.55);
  return { g, bodyM, frost, chair, glow, wheels, exhaust };
}
const golf = makeGolf();

// 60 Einweggrills under the car
const grills = new THREE.Group(); scene.add(grills); const coalM = mat('#2a2622', { r: 1, e: '#ff3a00', ei: 0 });
{ const al = mat('#c9ced6', { r: 0.3, m: 0.9 }), gr = mat('#555', { m: 0.7 });
  for (let i = 0; i < 12; i++) for (let k = 0; k < 5; k++) { const x = -2.75 + i * 0.5, z = -1.2 + k * 0.6;
    box(0.44, 0.08, 0.5, al, x, 0.05, z, grills); box(0.4, 0.025, 0.46, coalM, x, 0.095, z, grills); box(0.44, 0.012, 0.02, gr, x, 0.11, z - 0.12, grills); box(0.44, 0.012, 0.02, gr, x, 0.11, z + 0.12, grills); } }

// shopping cart piled with grill packs
function makeCart() {
  const g = new THREE.Group(); scene.add(g); const wm = mat('#b8bec6', { r: 0.3, m: 0.8 });
  box(1.0, 0.04, 0.6, wm, 0, 0.35, 0, g);
  for (const z of [-0.3, 0.3]) box(1.0, 0.5, 0.03, wm, 0, 0.6, z, g); for (const x of [-0.5, 0.5]) box(0.03, 0.5, 0.6, wm, x, 0.6, 0, g);
  cyl(0.02, 0.02, 0.6, mat('#c41f2c'), -0.65, 0.95, 0, g, 6).rotation.x = Math.PI / 2; for (const z of [-0.3, 0.3]) box(0.2, 0.03, 0.03, wm, -0.58, 0.9, z, g).rotation.z = -0.5;
  for (const [x, z] of [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]]) { cyl(0.015, 0.015, 0.3, wm, x, 0.2, z, g, 6); const w = cyl(0.06, 0.06, 0.04, mat('#222'), x, 0.06, z, g, 10); w.rotation.x = Math.PI / 2; }
  const pack = canvasTex(256, 128, (c) => { c.fillStyle = '#f2c21a'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#111'; c.font = '900 34px IN'; c.textAlign = 'center'; c.fillText('EINWEG', 128, 50); c.fillText('GRILL', 128, 88); c.fillStyle = '#e3262f'; c.font = '900 26px IN'; c.fillText('3,99 €', 128, 120); });
  const pm = new THREE.MeshStandardMaterial({ map: pack, roughness: 0.8 });
  for (let i = 0; i < 3; i++) for (let k = 0; k < 7; k++) { const b = box(0.32, 0.2, 0.5, pm, -0.33 + i * 0.33, 0.48 + k * 0.21, 0, g); b.rotation.y = (rnd(i * 7 + k) - 0.5) * 0.3; }
  return g;
}
const cart = makeCart();

// Jimmy with Assi-Requisiten: Goldkette, Sonnenbrille auf dem Kopf, Dosenbier
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 6, 20), mat('#e8c040', { r: 0.25, m: 0.9 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.05); jimmy.torso.add(ch);
  const sg = new THREE.Group(); jimmy.head.add(sg); sg.position.set(0, 0.24, 0.12); sg.rotation.x = -0.5;
  for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.02, mat('#d8b24a', { m: 0.8 }), 0, 0.01, 0, sg); }
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.055, 0.055, 0.2, mat('#d8d8d8', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.056, 0.056, 0.12, mat('#1d6a3a', { r: 0.4, m: 0.5 }), 0, 0, 0, can, 12);
const key = box(0.03, 0.12, 0.02, mat('#d8d8d8', { m: 0.9, r: 0.3 }), 0, -0.8, 0.1); jimmy.arms[0].add(key);

// Heinz-Dieter im Liegestuhl
const heinz = makeHeinz();
for (const x of [-0.09, 0.09]) box(0.12, 0.07, 0.02, mat('#111', { r: 0.1 }), x, 0.04, 0.27, heinz.head);
const lieg = new THREE.Group(); scene.add(lieg);
{ const stripes = canvasTex(64, 256, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#e3262f'; c.fillRect(0, i * 32, 64, 32); } });
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.6), new THREE.MeshStandardMaterial({ map: stripes, side: THREE.DoubleSide, roughness: 0.9 })); cloth.rotation.x = -Math.PI / 2 + 0.55; cloth.position.set(0, 0.55, 0); lieg.add(cloth);
  const wd = mat('#a87a48'); for (const x of [-0.32, 0.32]) { const a = box(0.04, 0.04, 1.6, wd, x, 0.55, 0, lieg); a.rotation.x = 0.55; const b = box(0.04, 0.04, 1.0, wd, x, 0.35, 0.2, lieg); b.rotation.x = -0.7; } }

// lava pool + steam
const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#ff6a10', toneMapped: false })); pool.rotation.x = -Math.PI / 2; scene.add(pool);
const steam = makePuffs(14, '#ffffff');

// Erdkern: lava rocks + core
const kern = new THREE.Group(); scene.add(kern); const KY = -600;
const rocks = []; for (let i = 0; i < 90; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4 + rnd(i) * 1.6, 0), new THREE.MeshStandardMaterial({ color: '#3a1a0e', emissive: rnd(i + 4) > 0.5 ? '#ff4a00' : '#ffaa20', emissiveIntensity: 0.4 + rnd(i + 9) * 1.2, flatShading: true })); kern.add(r); rocks.push(r); }
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(30, 3), new THREE.MeshBasicMaterial({ color: '#ffb030', toneMapped: false, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })); kern.add(core);

// Neuseeland: Strand, Meer, Farne, Schaf mit Mautstation
const nz = new THREE.Group(); scene.add(nz);
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 300), mat('#2a8fc4', { r: 0.2, m: 0.2 })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.05, -170); nz.add(sea);
  for (let i = 0; i < 14; i++) { const x = -40 + i * 7 + rnd(i) * 3, z = 12 + rnd(i + 3) * 10; const p = new THREE.Group(); p.position.set(x, 0, z); nz.add(p); const h = 3 + rnd(i) * 2;
    cyl(0.15, 0.22, h, mat('#6b4628'), 0, h / 2, 0, p, 7); for (let k = 0; k < 7; k++) { const f = box(2.2, 0.05, 0.5, mat('#3f8a3a', { flat: true }), 1.0, 0, 0, new THREE.Group()); const holder = f.parent; holder.position.y = h; holder.rotation.set(0, k / 7 * 6.28, -0.35); p.add(holder); } } }
function makeSheep() {
  const g = new THREE.Group(); scene.add(g); const wool = mat('#f6f3ec', { r: 1, flat: true }), blk = mat('#1a1a1a', { r: 0.8 });
  for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), wool); s.position.set(-0.35 + (i % 3) * 0.35, 0.75 + (i > 5 ? 0.2 : 0) + rnd(i) * 0.1, -0.22 + Math.floor(i / 3) % 2 * 0.44); s.castShadow = true; g.add(s); }
  for (const [x, z] of [[-0.35, -0.2], [0.35, -0.2], [-0.35, 0.2], [0.35, 0.2]]) cyl(0.06, 0.06, 0.55, blk, x, 0.28, z, g, 6);
  const head = new THREE.Group(); head.position.set(0.65, 1.0, 0); g.add(head); box(0.34, 0.3, 0.28, blk, 0, 0, 0, head); for (const z of [-0.1, 0.1]) box(0.05, 0.06, 0.02, mat('#fff'), 0.17, 0.05, z, head);
  for (const z of [-0.2, 0.2]) box(0.08, 0.04, 0.16, blk, -0.05, 0.08, z, head);
  const cap = cyl(0.17, 0.17, 0.1, mat('#22356b'), 0, 0.2, 0, head, 10);
  return { g, head };
}
const sheep = makeSheep();
const booth = new THREE.Group(); scene.add(booth);
{ box(1.4, 2.4, 1.4, mat('#f3efe6'), 0, 1.2, 0, booth); box(1.6, 0.15, 1.6, mat('#c41f2c'), 0, 2.48, 0, booth); box(0.05, 0.8, 1.0, mat('#9fc6e0', { t: 0.4 }), 0.71, 1.5, 0, booth);
  const sign = canvasTex(400, 200, (c) => { c.fillStyle = '#ffd100'; c.fillRect(0, 0, 400, 200); c.strokeStyle = '#111'; c.lineWidth = 10; c.strokeRect(5, 5, 390, 190); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 52px IN'; c.fillText('ERDKERN-', 200, 80); c.fillText('MAUT', 200, 135); c.fillStyle = '#e3262f'; c.font = '900 40px IN'; c.fillText('2,50 €', 200, 182); });
  plane(1.4, 0.7, sign, 0, 3.0, 0.75, 0, booth); plane(1.4, 0.7, sign, 0, 3.0, -0.75, Math.PI, booth); }
const boom = new THREE.Group(); booth.add(boom); boom.position.set(0.3, 1.0, 1.0);
{ const st = canvasTex(256, 16, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#e3262f'; c.fillRect(i * 32, 0, 32, 16); } }); const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 4.0), new THREE.MeshStandardMaterial({ map: st })); b.position.z = 2.0; b.rotation.y = 0; boom.add(b); }
const ticket = box(0.25, 0.32, 0.02, mat('#fff'), 0, -0.2, 0.18); sheep.head.add(ticket);
const sand = makePuffs(14, '#d8c08a');

const snowC = V(0, 0, 0);
function frame(t) {
  village.visible = road.visible = grass.visible = true; nz.visible = false; kern.visible = false; sheep.g.visible = false; booth.visible = false; earth.visible = false; stars.visible = false;
  groundM.color.set('#dfe7ea'); setSky('#8aa6c8', '#c6d3df', '#e6ecf0'); scene.fog.near = 40; scene.fog.far = 170; hemi.intensity = 1.4; sun.intensity = 1.7; snowCaps.forEach(s => s.visible = true);
  golf.g.visible = true; golf.g.position.set(GX, 0, GZ); golf.g.rotation.set(0, 0, 0); golf.frost.visible = true; golf.chair.visible = false; golf.glow.intensity = 0; golf.bodyM.emissive.set('#000'); golf.bodyM.emissiveIntensity = 1;
  grills.visible = false; grills.position.set(GX, 0, GZ); coalM.emissiveIntensity = 0; cart.visible = false; pool.visible = false; steam.forEach(s => s.visible = false); sand.forEach(s => s.visible = false);
  toScene(jimmy); jimmy.g.visible = true; can.visible = true; key.visible = false; heinz.g.visible = false; lieg.visible = false;
  let snowing = true, shake = 0;
  const onRoof = () => { golf.chair.visible = true; golf.g.add(jimmy.g); sit(jimmy, -0.35, 1.3 + 0.47, 0, Math.PI / 2); jimmy.arms[1].rotation.set(-1.3 + (Math.sin(t * 1.3) > 0.85 ? -0.6 : 0), 0, -0.15); jimmy.arms[0].rotation.set(0, 0, 0.25); };
  const heat = (k) => { coalM.emissiveIntensity = 0.3 + k * 2.2; golf.bodyM.emissive.set('#ff3a00'); golf.bodyM.emissiveIntensity = k; golf.glow.intensity = 6 + k * 40; golf.frost.visible = k < 0.25; };
  const steamOn = (t0) => puff(steam, t, t - ((t - t0) % 1.6), V(golf.g.position.x, golf.g.position.y + 1.6, golf.g.position.z), 2.5);

  if (t < HOOK) { // flash-forward: glowing Golf on 60 grills in the snow, Jimmy on the roof with Dosenbier
    grills.visible = true; heat(0.85 + 0.1 * Math.sin(t * 6)); onRoof(); steamOn(0);
    shot(t, [[0, [GX + 4.6, 1.0, 5.0], [GX - 0.2, 1.4, GZ], 50], [HOOK, [GX + 3.6, 0.8, 4.2], [GX - 0.2, 1.6, GZ], 50]]); shake = 0.02;
  } else if (t < S.cold) { // aerial
    stand(jimmy, GX + 2.5, 1.5, Math.PI);
    shot(t, [[HOOK, [-24, 22, 30], [GX, 0, -2], 44], [S.cold, [-18, 16, 26], [GX, 0, -2], 44]]);
  } else if (t < S.legal) {
    stand(jimmy, GX + 1.0, 0.4, Math.PI / 2 + 0.6); jimmy.arms[1].rotation.set(-1.2, 0, 0);
    if (t < GOLF) shot(t, [[S.cold, [GX + 7, 1.8, 7], [GX + 1, 1.0, GZ], 46], [GOLF, [GX + 6, 1.6, 6.2], [GX + 1, 1.0, GZ], 46]]);
    else if (t < FROZEN) shot(t, [[GOLF, [GX - 7.5, 1.2, 7.5], [GX - 0.5, 0.7, GZ], 40], [FROZEN, [GX - 6.8, 1.0, 6.8], [GX - 0.3, 0.7, GZ], 40]]);
    else { jimmy.arms[0].rotation.set(-1.0, 0, 0.3); jimmy.head.rotation.x = 0.3;
      shot(t, [[FROZEN, [GX + 3.5, 2.6, 6.5], [GX - 0.2, 0.9, GZ], 42], [S.legal, [GX + 3.0, 2.4, 5.8], [GX - 0.2, 0.9, GZ], 40]]); }
  } else if (t < S.shop) { // would like to idle the engine
    stand(jimmy, GX + 1.0, 0.4, Math.PI / 2 + 0.6); key.visible = true; jimmy.arms[0].rotation.set(-1.4, 0, 0.2); jimmy.head.rotation.y = -0.4;
    if (t < VERB) puff(steam, t, t - ((t - S.legal) % 1.6), V(GX - 2.6, 0.4, GZ + 0.55), 1.2);
    if (t < ZEHN) shot(t, [[S.legal, [GX - 7, 2.2, 6], [GX - 1.5, 0.8, GZ], 46], [ZEHN, [GX - 7.5, 2.6, 6.5], [GX - 1.5, 0.8, GZ], 46]]);
    else { jimmy.arms[0].rotation.set(0, 0, 0.2); jimmy.arms[1].rotation.set(0, 0, -0.2); jimmy.head.rotation.x = 0.2;
      shot(t, [[ZEHN, [GX + 2.6, 1.7, 2.6], [GX + 1.0, 1.6, 0.4], 40], [S.shop, [GX + 2.4, 1.7, 2.3], [GX + 1.0, 1.6, 0.4], 38]]); }
  } else if (t < S.grill) { // discounter run: cart full of grills
    cart.visible = true; can.visible = false;
    const k = clamp((t - S.shop) / (MACHT - S.shop)); const cx = lerp(GX + 14, GX + 3.2, ease(k)); cart.position.set(cx, 0, 1.4); cart.rotation.y = 0;
    stand(jimmy, cx + 0.95, 1.4, -Math.PI / 2); jimmy.arms[0].rotation.set(-1.2, 0, 0); jimmy.arms[1].rotation.set(-1.2, 0, 0); if (k < 1) walk(jimmy, t), jimmy.arms[0].rotation.x = jimmy.arms[1].rotation.x = -1.2;
    if (t < MACHT) shot(t, [[S.shop, [cx - 4, 1.8, 6.5], [cx, 1.0, 1.4], 46], [MACHT, [cx - 3.5, 1.7, 6.0], [cx, 1.0, 1.4], 46]]);
    else if (t < GESPART) shot(t, [[MACHT, [GX + 1.0, 2.6, 6.8], [GX + 3.6, 1.2, 1.4], 42], [GESPART, [GX + 1.2, 2.4, 6.2], [GX + 3.6, 1.3, 1.4], 40]]);
    else { jimmy.head.rotation.y = -0.4; jimmy.arms[0].rotation.set(-0.3, 0, 2.5); can.visible = true; jimmy.arms[1].rotation.set(-1.4, 0, 0);
      shot(t, [[GESPART, [GX + 1.3, 1.8, 4.4], [GX + 4.1, 1.5, 1.4], 40], [S.grill, [GX + 1.5, 1.8, 4.1], [GX + 4.1, 1.5, 1.4], 38]]); }
  } else if (t < S.melt) { // grills under the car, glowing
    grills.visible = true; const k = t < WARM ? 0.0 : t < GLUEHT ? 0.25 : clamp(0.4 + (t - GLUEHT) / 1.5 * 0.6);
    heat(k); if (t >= GLUEHT) steamOn(GLUEHT);
    if (t < WARM) { stand(jimmy, GX + 1.8, 0.2, Math.PI / 2 + 0.3); jimmy.legs.rotation.x = 0; jimmy.torso.rotation.x = 0.6; jimmy.arms[0].rotation.set(-1.2, 0, 0);
      shot(t, [[S.grill, [GX + 4.5, 0.5, 3.0], [GX, 0.15, GZ], 46], [WARM, [GX + 4.0, 0.4, 2.6], [GX, 0.15, GZ], 46]]);
    } else { onRoof();
      if (t < GLUEHT) shot(t, [[WARM, [GX + 5, 2.0, 4.5], [GX, 1.3, GZ], 46], [GLUEHT, [GX + 4.6, 2.0, 4.1], [GX, 1.3, GZ], 46]]);
      else { shake = 0.02; shot(t, [[GLUEHT, [GX + 3.5, 0.7, 3.8], [GX, 1.3, GZ], 52], [S.melt, [GX + 3.0, 0.6, 3.4], [GX, 1.4, GZ], 52]]); } }
  } else if (t < S.sink) { // the village melts into summer
    grills.visible = true; heat(1); onRoof(); steamOn(S.melt);
    const k = clamp((t - S.melt) / 2.6); groundM.color.set(lc('#dfe7ea', '#6aa84f', k)); setSky(lc('#8aa6c8', '#3f86e0', k), lc('#c6d3df', '#8fc0f2', k), lc('#e6ecf0', '#d8ecff', k)); sun.intensity = 1.7 + k; snowCaps.forEach(s => { s.visible = k < 0.95; s.scale.y = 1 - k; }); snowing = k < 0.5;
    if (t < HEINZ) shot(t, [[S.melt, [GX - 22, 14, 22], [GX, 0, GZ], 46], [HEINZ, [GX - 16, 10, 18], [GX, 0, GZ], 46]]);
    else { lieg.visible = true; lieg.position.set(GX - 9, 0, 3.6); lieg.rotation.y = 0.73; sit(heinz, GX - 9, 0.6, 3.6, 0.73); heinz.torso.rotation.x = -0.45; heinz.arms[0].rotation.set(0, 0, 2.6); heinz.arms[1].rotation.set(0, 0, -2.6);
      shot(t, [[HEINZ, [GX - 5.5, 1.6, 7.5], [GX - 9, 0.7, 3.6], 44], [S.sink, [GX - 5.8, 1.5, 7.2], [GX - 9, 0.7, 3.6], 42]]); }
  } else if (t < S.nz) { // asphalt melts, Golf sinks through the Erdkern
    groundM.color.set('#6aa84f'); setSky('#3f86e0', '#8fc0f2', '#d8ecff'); snowCaps.forEach(s => s.visible = false); snowing = false;
    if (t < KERN) { grills.visible = t < SINKT; heat(1); onRoof(); pool.visible = true; pool.position.set(GX, 0.07, GZ); pool.scale.setScalar(lerp(1.5, 4.2, clamp((t - S.sink) / 2.5)));
      const d = clamp((t - SINKT) / (KERN - SINKT)); golf.g.position.y = -2.0 * d * d; steamOn(S.sink); shake = 0.05;
      shot(t, [[S.sink, [GX + 6.5, 3.5, 6.5], [GX, 0.6, GZ], 48], [KERN, [GX + 5.5, 4.5, 5.5], [GX, 0, GZ], 50]]);
    } else { // inside the earth
      village.visible = road.visible = grass.visible = false; kern.visible = true; scene.fog.near = 10; scene.fog.far = 60; setSky('#2a0500', '#5a1200', '#8a2a00'); hemi.intensity = 0.5; sun.intensity = 0.3;
      golf.g.position.set(0, KY, 0); golf.g.rotation.set(0, 0, Math.sin(t * 0.7) * 0.15); heat(1); onRoof(); golf.glow.intensity = 30;
      const fall = (t - KERN) * 40; rocks.forEach((r, i) => { const a = rnd(i) * 6.28, rad = 6 + rnd(i + 2) * 14; r.position.set(Math.cos(a) * rad, KY + (((rnd(i + 5) * 120 + fall) % 120) - 60), Math.sin(a) * rad); r.rotation.set(t * rnd(i), t * rnd(i + 1), 0); });
      core.position.set(0, KY - 45 + (t - KERN) * 40, 0); core.visible = Math.abs(core.position.y - KY) < 60;
      if (t < SITZEN) shot(t, [[KERN, [9, KY + 3, 9], [0, KY + 0.5, 0], 56], [SITZEN, [7, KY + 2, 8], [0, KY + 1, 0], 54]]);
      else shot(t, [[SITZEN, [2.4, KY + 2.6, 2.8], [-0.35, KY + 2.4, 0], 42], [S.nz, [2.2, KY + 2.6, 2.4], [-0.35, KY + 2.4, 0], 40]]);
      if (t > DOSE && t < DOSE + 1.2) jimmy.arms[1].rotation.set(-2.6, 0, -0.5);
    }
  } else { // Neuseeland
    village.visible = road.visible = false; grass.visible = true; nz.visible = true; groundM.color.set('#e8d49a'); setSky('#2f7ae0', '#8fc8f2', '#e8f4ff'); hemi.intensity = 1.6; sun.intensity = 3.0; snowing = false;
    const pop = clamp((t - (L[9] + 1.0)) / 1.2); golf.g.position.set(0, lerp(-2.5, 0, eob(pop)), 0); heat(clamp(1 - (t - NZ) / 4)); if (pop > 0 && pop < 1) puff(sand, t, L[9] + 1.0, V(0, 0.5, 0), 3);
    sheep.g.visible = true; booth.visible = true; booth.position.set(5.5, 0, -2.5); sheep.g.position.set(4.6, 0, 0.2); sheep.g.rotation.y = Math.PI; boom.rotation.x = 0; ticket.visible = t > ZWEI;
    if (t < S.end) {
      onRoof();
      if (t < NZ) shot(t, [[L[9], [7, 2.0, 9], [0, 0.6, 0], 48], [NZ, [8, 3.0, 10], [1, 0.8, 0], 48]]);
      else if (t < SCHAF) shot(t, [[NZ, [-9, 4, 12], [1, 1, -2], 50], [SCHAF, [-11, 5, 14], [1, 1, -2], 50]]);
      else if (t < ZWEI) { sheep.head.rotation.z = 0.15 * Math.sin(t * 3); shot(t, [[SCHAF, [1.5, 1.6, 4.5], [4.8, 1.3, 0.2], 44], [ZWEI, [2.0, 1.4, 4.0], [4.8, 1.2, 0.2], 42]]); }
      else { sheep.head.rotation.z = 0.1; shot(t, [[ZWEI, [3.2, 1.35, 2.6], [5.3, 1.05, 0.2], 40], [S.end, [3.3, 1.3, 2.4], [5.3, 1.05, 0.2], 38]]); }
    } else if (t < S.quiz) { // battery dead
      stand(jimmy, 0.6, 1.2, Math.PI / 2 + 0.5); key.visible = true; jimmy.arms[0].rotation.set(-1.3, 0, 0.1); golf.chair.visible = true;
      if (t > LEER) { jimmy.head.rotation.x = 0.45; jimmy.arms[0].rotation.set(0, 0, 0.1); jimmy.torso.rotation.x = 0.15; }
      shot(t, [[S.end, [4.8, 1.9, 6.2], [0.2, 1.0, 0.3], 44], [S.quiz, [4.4, 1.8, 5.6], [0.2, 1.1, 0.3], 42]]);
    } else { onRoof(); sheep.head.rotation.z = 0.15 * Math.sin(t * 2);
      shot(t, [[S.quiz, [-12, 9, 14], [2, 0, -1], 46], [TIM.total, [-15, 11, 17], [2, 0, -1], 46]]); }
  }
  if (snowing && village.visible) letItSnow(t, snowC.set(camera.position.x, 0, camera.position.z), 22); else snow.visible = false;
  if (shake) { camera.position.x += Math.sin(t * 71) * shake; camera.position.y += Math.sin(t * 53 + 1) * shake; }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'JIMMY ZEIGT IHNEN:', 'AUTO VORHEIZEN IM WINTER', 'PRÜFUNGSFRAGE 079', { top: 280, bSize: 42 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 4.2, HOOK, 'EXPERTE', '😎 „KENN ISCH“', { top: 420 });
  o.chip(t, S.cold + 0.3, GOLF, 'AUSSENTEMPERATUR', '🥶 −18 °C', { top: 240 });
  o.chip(t, GOLF + 0.3, FROZEN, 'FAHRZEUG', '🏁 GOLF, TIEFERGELEGT', { top: 240, size: 30 });
  o.stamp(t, FROZEN + 0.5, S.legal, 'EINGEFROREN', { blue: true, left: 140 });
  o.para(t, VERB, ZEHN - 0.1, '§ 30 Abs. 1 StVO (sinngemäß)', 'UMWELTSCHUTZ', 'Es ist verboten, Fahrzeugmotoren unnötig laufen zu lassen.', { top: 210 });
  o.chip(t, ZEHN, S.shop, 'MOTOR WARMLAUFEN', '💶 10 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, S.shop + 0.3, KAUFT, 'JIMMY ZAHLT', '❌ KEINE 10 €', { top: 240 });
  o.chip(t, KAUFT + 0.3, MACHT, 'DISCOUNTER', '🛒 60 EINWEGGRILLS', { top: 240, size: 32 });
  o.chip(t, SUM, GESPART, '60 × 3,99 €', '🧾 239,40 €', { cls: 'red', top: 240, size: 34 });
  o.stamp(t, GESPART + 0.6, S.grill, 'GESPART: 10 €', { green: true, left: 120 });
  o.chip(t, S.grill + 0.4, WARM, 'HEIZSYSTEM', '🔥 60 GRILLS', { top: 240 });
  o.chip(t, WARM + 0.2, GLUEHT, 'NACH 4 MIN', '🌡 WARM', { cls: 'yel', top: 240 });
  o.chip(t, GLUEHT + 0.3, S.melt, 'NACH 8 MIN', '🌡 GLÜHT', { cls: 'red', top: 240 });
  o.chip(t, S.melt + 1.0, HEINZ, 'UNTERWAMBERG', '☀ SCHNEE: WEG', { top: 240 });
  o.chip(t, HEINZ + 0.6, S.sink, 'HEINZ-DIETER', '🏖 LIEGESTUHL', { top: 240 });
  o.chip(t, S.sink + 0.5, SINKT, 'ASPHALT', '🫠 FLÜSSIG', { cls: 'red', top: 240 });
  o.chip(t, KERN + 0.2, SITZEN, 'TIEFE', '⬇ 6.371 KM', { top: 240 });
  o.chip(t, KERN + 1.0, SITZEN, 'ERDKERN', '🌡 SEHR WARM', { cls: 'red', top: 340, size: 30 });
  o.chip(t, DOSE, S.nz, 'JIMMY', '🍺 ENTSPANNT', { cls: 'yel', top: 240 });
  o.chip(t, L[9] + 0.4, NZ, 'STRECKE', '📏 12.742 KM', { top: 240 });
  o.stamp(t, NZ, SCHAF, 'NEUSEELAND', { blue: true, left: 130 });
  o.chip(t, SOMMER + 0.3, SCHAF, 'DORT', '☀ SOMMER, 28 °C', { cls: 'yel', top: 240, size: 34 });
  o.chip(t, MAUT, S.end, 'KASSIERER', '🐑 SCHAF', { top: 240 });
  o.chip(t, ZWEI, S.end, 'ERDKERN-MAUT', '🎫 2,50 €', { cls: 'red', top: 340, size: 34 });
  o.chip(t, S.end + 0.4, LEER, 'RÜCKFAHRT', '🔑 KLICK.', { top: 240 });
  o.stamp(t, LEER + 0.1, S.quiz, '🔋 BATTERIE LEER', { left: 90, size: 46 });
  o.quiz(t, S.quiz, 'Wie lange darf man den Motor im Stand laufen lassen?', ['Gar nicht – unnötiges Laufenlassen ist verboten.', 'Bis er glüht.', 'Bis Neuseeland.', '60 Grills lang.'], [77.8, 79.66, 81.7, 84.22], L[13]);
  finishOverlay(t, o, [HOOK, S.cold, GOLF, FROZEN, S.legal, ZEHN, S.shop, MACHT, GESPART, S.grill, WARM, GLUEHT, S.melt, HEINZ, S.sink, KERN, SITZEN, S.nz, NZ, SCHAF, ZWEI, S.end, S.quiz], [GLUEHT, LEER]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
