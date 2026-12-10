// ================= EPISODE 081: Radio Jimmy FM (§ 23 Abs. 1c StVO, Blitzer-App) =================
RED = new Set(['blitzer-app', 'blitzer', '75', 'euro', '1', 'punkt', 'radio', 'erlaubt', 'goldkette', 'energy-drink', 'kippe', 'handy', '23', 'verboten', 'warnen', 'sendemast', 'golf', '40', 'musikboxen', 'wäscheständer', 'fm', 'mama', 'landkreis', 'europa', 'mars', 'ufo', 'mond', 'lichtgeschwindigkeit', '3', 'km/h', 'sendelizenz', '14', 'formulare', 'marsianisch', 'geblitzt', 'aus', 'buchstaben']);
const HOOK = L[1], WARN = 5.62, ALSO = 9.04, GOLDK = 15.84, HANDY = L[3], APP = 20.4, VERB = 25.54, RAD2 = 27.2,
  SENDE = 29.66, VIERZIG = 32.16, WAESCHE = 33.92, VFUNK = 37.78, BLITZ1 = 39.62, GRUSS = 41.4,
  LANDK = 43.5, EUROPA = 45.56, MARS = 47.34, MELDET = 50.9, MONDW = 52.38, LICHT = 53.88, TOL = 56.04,
  VZ14 = 62.28, MARSIAN = 64.44, GEBL = 67.96, AUS = 69.48;

// ================= SET: Unterwamberg main street =================
iss.visible = false; lane.visible = false;
house(-14, -11, '#efe6d8', '#a33b2b', 0, 7, 6, 3.6); house(-4, -11.5, '#e4ecef', '#45505e', 0, 8, 6, 3.8); house(7, -11, '#f2e3c8', '#6a4033', 0, 7, 6, 3.6);
house(18, -11, '#e9e4d8', '#a33b2b', 0, 7, 6, 3.6); house(30, -11, '#efe6e0', '#45505e', 0, 7, 6, 3.6);
house(-10, 11, '#e9e4d8', '#6a4033', Math.PI, 7, 6, 3.6); house(4, 11, '#f2e3c8', '#a33b2b', Math.PI, 7, 6, 3.6); house(18, 11, '#e4ecef', '#45505e', Math.PI, 7, 6, 3.6);
{ const st = canvasTex(512, 110, (c) => { c.fillStyle = '#1d3f8f'; c.fillRect(0, 0, 512, 110); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(6, 6, 500, 98); c.fillStyle = '#fff'; c.font = '900 62px IN'; c.textAlign = 'center'; c.fillText('Hauptstraße', 256, 76); });
  const g = new THREE.Group(); g.position.set(-6, 0, -4.4); village.add(g); cyl(0.04, 0.04, 2.6, mat('#9aa2ab'), 0, 1.3, 0, g, 8); plane(1.4, 0.3, st, 0, 2.45, 0.03, 0, g); }

// ================= PROPS =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#1c2a3a', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g); box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  for (const z of [-0.6, 0.6]) box(0.08, 0.35, 0.08, bodyM, -1.95, 0.95, z, g);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g);
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.4 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -2.11, 0.6, z, g); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 24, 60); c.fillStyle = '#111'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('UW-JM 1', 142, 45); });
  plane(0.55, 0.13, plate, 2.115, 0.42, 0, Math.PI / 2, g);
  box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0.0, g);
  for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; }
  // Sendemast: pole + 40 Musikboxen + Wäscheständer on top
  const mast = new THREE.Group(); g.add(mast); mast.position.set(-0.35, 1.3, 0);
  cyl(0.05, 0.05, 5.2, mat('#9aa2ab', { m: 0.6 }), 0, 2.6, 0, mast, 8);
  const boxes = [], leds = [];
  const ledM = mat('#2fd1ff', { e: '#2fd1ff', ei: 2 }), ledOff = mat('#333');
  for (let i = 0; i < 40; i++) { const lv = Math.floor(i / 4), k = i % 4; const s = new THREE.Group(); mast.add(s);
    const a = k * Math.PI / 2 + lv * 0.4; s.position.set(Math.cos(a) * 0.32, 0.2 + lv * 0.42, Math.sin(a) * 0.32); s.rotation.y = -a + Math.PI / 2;
    const col = ['#151515', '#1d4fd8', '#c41f2c', '#151515', '#2f7a4a'][i % 5];
    box(0.42, 0.34, 0.26, mat(col, { r: 0.4 }), 0, 0, 0, s); const sp = cyl(0.11, 0.11, 0.02, mat('#3a3a3a', { m: 0.5 }), 0, 0.02, 0.135, s, 12); sp.rotation.x = Math.PI / 2;
    const led = box(0.36, 0.025, 0.02, ledM, 0, -0.14, 0.135, s); leds.push(led); boxes.push(s); }
  const rack = new THREE.Group(); mast.add(rack); rack.position.y = 4.6; const rm = mat('#e8e8e8', { m: 0.4 });
  for (let k = 0; k < 4; k++) { const arm = box(2.2, 0.04, 0.04, rm, 0, 0.3, 0, rack); arm.rotation.y = k * Math.PI / 4; arm.rotation.z = 0.25 * (k % 2 ? 1 : -1) * 0; }
  for (const r of [0.45, 0.75, 1.05]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 4, 24), mat('#f2f2f2')); ring.rotation.x = Math.PI / 2; ring.position.y = 0.3; rack.add(ring); }
  // socks + undies on the line
  for (const [x, z, c] of [[0.75, 0, '#ffffff'], [-0.75, 0.1, '#c41f2c'], [0, 0.75, '#ffffff'], [0.1, -1.05, '#2a64c9']]) box(0.14, 0.32, 0.03, mat(c), x, 0.12, z, rack);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat('#ff2020', { e: '#ff2020', ei: 2 })); tip.position.y = 5.3; mast.add(tip);
  const tex = canvasTex(400, 100, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 400, 100); c.fillStyle = '#111'; c.font = '900 56px IN'; c.textAlign = 'center'; c.fillText('JIMMY FM', 200, 70); });
  const sign = plane(1.4, 0.35, tex, 0, 1.0, 0.95, 0, g); sign.visible = false;
  const sign2 = plane(1.4, 0.35, tex, 0, 1.0, -0.95, Math.PI, g); sign2.visible = false;
  return { g, mast, boxes, leds, ledM, ledOff, rack, tip, signs: [sign, sign2] };
}
const golf = makeGolf(); golf.g.position.set(0, 0, -1.6);

// Jimmy: Goldkette, Energy-Drink, Kippe hinterm Ohr, Sonnenbrille, Mikro
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch);
  const med = cyl(0.06, 0.06, 0.02, mat('#e8c040', { r: 0.2, m: 0.95 }), 0, 0.5, 0.2, jimmy.torso, 12); med.rotation.x = Math.PI / 2;
  const cig = cyl(0.016, 0.016, 0.18, mat('#f4f4f0'), 0.27, 0.07, 0.0, jimmy.head, 6); cig.rotation.x = Math.PI / 2; cyl(0.017, 0.017, 0.05, mat('#d8963a'), 0.27, 0.07, -0.08, jimmy.head, 6).rotation.x = Math.PI / 2;
  const sg = new THREE.Group(); jimmy.head.add(sg); sg.position.set(0, 0.24, 0.12); sg.rotation.x = -0.5;
  for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); }
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#d8d8d8', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.13, mat('#22c55e', { r: 0.3, m: 0.6 }), 0, 0, 0, can, 12);
const mic = new THREE.Group(); jimmy.arms[0].add(mic); mic.position.set(0, -0.8, 0.08);
cyl(0.03, 0.025, 0.22, mat('#222'), 0, 0, 0, mic, 8); const mh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mat('#888', { m: 0.7 })); mh.position.y = -0.13; mic.add(mh);
// stack of 14 forms
const forms = new THREE.Group(); jimmy.arms[0].add(forms); forms.position.set(0.15, -0.8, 0.25);
{ const ft = canvasTex(200, 280, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 200, 280); c.fillStyle = '#1d3f8f'; c.font = '900 20px IN'; c.fillText('ANTRAG SENDELIZENZ', 10, 32); c.fillStyle = '#666'; for (let i = 0; i < 10; i++) c.fillRect(10, 56 + i * 18, 170 - (i % 3) * 30, 6); c.fillStyle = '#e3262f'; c.font = '900 26px IN'; c.fillText('1 / 14', 10, 262); });
  const mt = canvasTex(200, 280, (c) => { c.fillStyle = '#d7f5d0'; c.fillRect(0, 0, 200, 280); c.fillStyle = '#1f8a4c'; c.font = '900 34px IN'; c.textAlign = 'center'; c.fillText('⊙⌇⟟⏃⋔', 100, 60); for (let i = 0; i < 8; i++) c.fillText(['⍜⟒⏚', '⋏⟟⌖⟒', '☍⊑⍀', '⏁⍜⍜', '⌰⟟⋔'][i % 5], 100, 100 + i * 22); });
  for (let i = 0; i < 14; i++) box(0.34, 0.012, 0.46, mat(i === 13 ? '#d7f5d0' : '#f6f6f2'), (rnd(i) - 0.5) * 0.03, i * 0.016, (rnd(i + 3) - 0.5) * 0.03, forms);
  const top = plane(0.34, 0.46, ft, 0, 14 * 0.016 + 0.002, 0, 0, forms); top.rotation.x = -Math.PI / 2;
  const mars_ = plane(0.3, 0.42, mt, 0.0, 0.25, 0.3, 0, forms); mars_.rotation.x = -0.4; mars_.material.side = THREE.DoubleSide; forms.userData.mars = mars_; }

// Herr Kaltenbach with phone
const cop = makeCop(true);
const phone = new THREE.Group(); cop.arms[1].add(phone); phone.position.set(0, -0.78, 0.12);
{ box(0.14, 0.26, 0.02, mat('#111', { r: 0.2, m: 0.5 }), 0, 0, 0, phone);
  const pt = canvasTex(140, 260, (c) => { c.fillStyle = '#0f172a'; c.fillRect(0, 0, 140, 260); c.fillStyle = '#e3262f'; c.beginPath(); c.arc(70, 90, 44, 0, 7); c.fill(); c.font = '900 50px IN'; c.textAlign = 'center'; c.fillText('📸', 70, 108); c.fillStyle = '#fff'; c.font = '900 18px IN'; c.fillText('BLITZER', 70, 170); c.fillText('WARNER PRO', 70, 194); c.fillStyle = '#22c55e'; c.fillText('AKTIV ●', 70, 232); });
  const s = plane(0.125, 0.235, pt, 0, 0, 0.012, 0, phone, true); }

// Blitzer (roadside + moon)
function makeBlitzer(parent = scene, s = 1) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s);
  cyl(0.08, 0.08, 1.8, mat('#9aa2ab', { m: 0.6 }), 0, 0.9, 0, g, 8);
  box(0.5, 0.9, 0.5, mat('#3a3f46', { r: 0.5 }), 0, 2.2, 0, g); box(0.52, 0.12, 0.52, mat('#c9ced6'), 0, 2.7, 0, g);
  for (const y of [2.0, 2.4]) { const l = cyl(0.12, 0.12, 0.04, mat('#111', { r: 0.1 }), 0, y, 0.26, g, 14); l.rotation.x = Math.PI / 2; }
  const fm = mat('#ffffff', { e: '#ffffff', ei: 0 }); box(0.36, 0.14, 0.03, fm, 0, 2.6, 0.26, g);
  const fl = new THREE.PointLight('#ffffff', 0, 30, 1.5); fl.position.set(0, 2.4, 1.2); g.add(fl);
  return { g, fm, fl, flash(t, t0) { const k = clamp(1 - (t - t0) / 0.35); const on = t >= t0 && k > 0; fm.emissiveIntensity = on ? 3 * k : 0; fl.intensity = on ? 15 * k : 0; } };
}
const roadBlitz = makeBlitzer(village); roadBlitz.g.position.set(12, 0, 3.6); roadBlitz.g.rotation.y = Math.PI;

// radio rings (village)
const RING_N = 6, rings = [];
for (let i = 0; i < RING_N; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.04, 6, 48), new THREE.MeshBasicMaterial({ color: '#2fd1ff', transparent: true, opacity: 0, toneMapped: false, fog: false })); scene.add(r); rings.push(r); }
function emit(t, c, rMax, period, thick = 1, vertical = false) {
  rings.forEach((r, i) => { const k = ((t / period) + i / RING_N) % 1; r.visible = true; r.position.copy(c); const R = 0.5 + k * rMax; r.scale.set(R, R, R * 0 + thick * Math.max(1, R * 0.02)); r.material.opacity = (1 - k) * 0.85; r.rotation.set(vertical ? 0 : Math.PI / 2, 0, 0); });
}
const hideRings = () => rings.forEach(r => r.visible = false);

// ================= SPACE (inside kit's `space` group at SP) =================
const SY = SP.y;
const marsP = new THREE.Mesh(new THREE.IcosahedronGeometry(30, 2), mat('#c1502e', { flat: true })); space.add(marsP); marsP.position.set(620, 40, -260);
const luna = new THREE.Group(); space.add(luna); luna.position.set(0, 420, 0);
const moonM = new THREE.Mesh(new THREE.IcosahedronGeometry(20, 3), mat('#bdbdbd', { r: 1, flat: true })); moonM.position.y = -20; luna.add(moonM);
for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(1.0 + rnd(i) * 1.8, 12), mat('#8f8f8f')); const d = V(rnd(i) - 0.5, 0.6 + rnd(i + 1) * 0.4, rnd(i + 2) - 0.5).normalize(); c.position.copy(d.clone().multiplyScalar(20.03)); c.position.y -= 20; c.lookAt(V(c.position.x * 2, c.position.y * 2 + 20, c.position.z * 2)); luna.add(c); }
const moonBlitz = makeBlitzer(luna); moonBlitz.g.position.set(0, -0.15, 0);
{ const st = canvasTex(256, 64, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 64); c.strokeStyle = '#e3262f'; c.lineWidth = 8; c.strokeRect(4, 4, 248, 56); c.fillStyle = '#111'; c.font = '900 38px IN'; c.textAlign = 'center'; c.fillText('c + 3 km/h', 128, 46); }); plane(0.9, 0.22, st, 0, 1.45, 0.09, 0, moonBlitz.g); }
// UFO
const ufo = new THREE.Group(); luna.add(ufo);
{ const d = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 10), mat('#aeb8c4', { m: 0.8, r: 0.3 })); d.scale.y = 0.28; ufo.add(d);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#7fe3ff', transparent: true, opacity: 0.6, roughness: 0.1 })); dome.position.y = 0.4; ufo.add(dome);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat(i % 2 ? '#ffd21a' : '#22c55e', { e: i % 2 ? '#ffd21a' : '#22c55e', ei: 2 })); l.position.set(Math.cos(a) * 1.95, 0, Math.sin(a) * 1.95); ufo.add(l); }
  const alien = new THREE.Group(); ufo.add(alien); alien.position.y = 0.45; const am = mat('#7bd88f', { r: 0.6 });
  const ah = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), am); ah.scale.set(1, 1.2, 1); ah.position.y = 0.3; alien.add(ah);
  for (const x of [-0.12, 0.12]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat('#111', { r: 0.1 })); e.scale.set(1, 1.4, 0.6); e.position.set(x, 0.36, 0.26); alien.add(e); }
  const ph = box(0.08, 0.16, 0.03, mat('#111'), 0.3, 0.25, 0.15, alien); ph.rotation.z = 0.4; }
const beam = box(400, 0.25, 0.25, mat('#fff8c0', { e: '#fff8c0', ei: 4 }), 0, 0, 0, luna); beam.visible = false;

// ================= FRAME =================
const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
const MT = V(-0.35, 6.6, -1.6); // mast top (world, golf at rest)
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true;
  groundM.color.set('#6a8f4f'); setSky('#7fa3cf', '#bcd0e2', '#e4ebf0'); scene.fog.near = 60; scene.fog.far = 260; hemi.intensity = 1.4; sun.intensity = 2.2;
  golf.g.position.set(0, 0, -1.6); golf.g.rotation.set(0, 0, 0); golf.mast.visible = false; golf.rack.visible = false; golf.signs.forEach(s => s.visible = false);
  golf.boxes.forEach(b => b.visible = true); golf.leds.forEach(l => l.material = golf.ledM); golf.tip.material.emissiveIntensity = Math.floor(t * 2) % 2 ? 2 : 0.3;
  toScene(jimmy); stand(jimmy, 0.6, 0.2, 0); can.visible = true; mic.visible = false; forms.visible = false;
  toScene(cop); stand(cop, 2.6, 0.9, -Math.PI / 2); phone.visible = false;
  hideRings(); roadBlitz.flash(t, -9); moonBlitz.flash(t, -9); beam.visible = false; ufo.visible = false;
  let shake = 0;
  const swig = () => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
  const spaceSet = () => {
    grass.visible = false; road.visible = false; village.visible = false; space.visible = true; jimmy.g.visible = false; cop.g.visible = false; golf.g.visible = false;
    setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.8; sun.intensity = 3.0;
  };
  golf.g.visible = true;
  const mastOn = (n = 40, rack = true) => { golf.mast.visible = true; golf.rack.visible = rack; golf.boxes.forEach((b, i) => b.visible = i < n); golf.signs.forEach(s => s.visible = true); };
  const moonSet = () => { spaceSet(); earth.position.set(-260, 300, -760); placeStars(camera.position, 1000, 1); };

  if (t < HOOK) { cop.g.visible = false; // flash-forward: moon Blitzer flashes; then the Golf-Sendemast
    if (t < WARN) {
      moonSet(); ufo.visible = true; ufo.position.set(9, 4.5, -3); ufo.rotation.set(0.15, t * 0.6, 0.1);
      beam.visible = t > 1.6 && t < 2.2; beam.position.set(lerp(-200, 200, clamp((t - 1.6) / 0.6)), 2.4, 1.2);
      moonBlitz.flash(t, 2.0); moonBlitz.flash(t, t > 3.9 ? 3.9 : 2.0);
      shotS(t, [[0, [3.5, 422.4, 7.5], [0, 421.9, 0], 44], [WARN, [5.5, 423.2, 9.5], [1.5, 422.2, 0], 46]]); placeStars(camera.position, 1000, 1);
    } else {
      mastOn(); emit(t, MT, 40, 1.4); jimmy.g.visible = true; stand(jimmy, 0.6, 0.3, 0.3); mic.visible = true; can.visible = true; jimmy.arms[0].rotation.set(-2.2, 0, 0.2); swig();
      if (t < ALSO) shot(t, [[WARN, [9, 4, 7.6], [0, 3.5, -1.6], 54], [ALSO, [9, 5, 7.6], [0, 4.2, -1.6], 54]]);
      else shot(t, [[ALSO, [2.6, 1.7, 4.2], [0.6, 1.6, 0.2], 40], [HOOK, [8.5, 6, 7.6], [0, 4.2, -1.6], 52]]);
    }
  } else if (t < S.legal) { // Verkehrskontrolle
    if (t < HANDY) {
      if (t < GOLDK) shot(t, [[HOOK, [6, 2.6, 7.5], [1.4, 1.2, -0.4], 44], [GOLDK, [5, 2.2, 7.5], [1.4, 1.2, -0.4], 42]]);
      else shot(t, [[GOLDK, [0.75, 1.75, 2.1], [0.6, 1.55, 0.2], 40], [HANDY, [1.0, 1.8, 2.0], [0.6, 1.7, 0.2], 36]]);
      swig(); jimmy.head.rotation.y = 0.2;
    } else { phone.visible = true; cop.arms[1].rotation.set(-1.3, 0.3, 0); cop.head.rotation.x = 0.4;
      shot(t, [[HANDY, [1.0, 1.9, 3.4], [2.2, 1.3, 1.0], 38], [S.legal, [1.1, 1.85, 3.0], [2.2, 1.3, 1.0], 32]]); }
  } else if (t < S.mast) { // § 23
    phone.visible = true; cop.arms[1].rotation.set(-1.3, 0.3, 0); swig();
    if (t < RAD2) shot(t, [[S.legal, [1.6, 2.0, 6.5], [1.6, 1.3, 0.5], 40], [RAD2, [1.6, 2.0, 5.8], [1.6, 1.3, 0.5], 40]]);
    else { jimmy.head.rotation.x = -0.3; jimmy.arms[0].rotation.set(0, 0, 0.6); shot(t, [[RAD2, [0.9, 1.8, 2.6], [0.6, 1.8, 0.2], 36], [S.mast, [1.0, 1.85, 2.3], [0.6, 1.85, 0.2], 32]]); }
  } else if (t < S.onair) { // Sendemast build-up
    cop.g.visible = false; const n = Math.floor(40 * clamp((t - (SENDE + 0.3)) / (WAESCHE - SENDE - 0.5))); mastOn(Math.max(1, n), t > WAESCHE);
    stand(jimmy, 1.2, 0.4, -0.4); jimmy.arms[0].rotation.set(-2.8 + Math.sin(t * 12) * 0.3, 0, 0); jimmy.arms[1].rotation.set(-2.8 + Math.cos(t * 12) * 0.3, 0, 0); can.visible = false;
    if (t < VIERZIG) shot(t, [[S.mast, [8.5, 2.5, 7.5], [0, 1.8, -1.6], 44], [VIERZIG, [8.5, 4, 7.5], [0, 3, -1.6], 46]]);
    else if (t < WAESCHE) shot(t, [[VIERZIG, [-6, 3.5, 7], [0, 3.5, -1.6], 46], [WAESCHE, [-6, 5, 7], [0, 4.5, -1.6], 46]]);
    else shot(t, [[WAESCHE, [-2.5, 7.2, 3.5], [-0.35, 6.0, -1.6], 40], [S.onair, [-2.0, 7.0, 3.2], [-0.35, 6.0, -1.6], 38]]);
  } else if (t < S.reach) { // Radio Jimmy FM on air
    cop.g.visible = false; mastOn(); emit(t, MT, 45, 1.3); mic.visible = true; stand(jimmy, 0.8, 0.5, 0.2); jimmy.arms[0].rotation.set(-2.0, 0, 0.3); swig(); jimmy.head.rotation.x = Math.sin(t * 9) * 0.06;
    if (t < VFUNK) shot(t, [[S.onair, [9, 3.5, 7.5], [0, 4, -1.6], 52], [VFUNK, [9.5, 4, 7.8], [0, 4.5, -1.6], 52]]);
    else if (t < BLITZ1) shot(t, [[VFUNK, [1.6, 1.75, 2.3], [0.8, 1.7, 0.5], 36], [BLITZ1, [1.7, 1.75, 2.2], [0.8, 1.7, 0.5], 34]]);
    else if (t < GRUSS) { roadBlitz.flash(t, BLITZ1 + 0.4); shot(t, [[BLITZ1, [7, 1.8, 8], [12, 1.8, 3.6], 40], [GRUSS, [7.5, 1.9, 8.2], [12, 2, 3.6], 38]]); emit(t, MT, 60, 1.3); }
    else { jimmy.arms[1].rotation.set(-2.9, 0, 0.4); can.visible = false; shot(t, [[GRUSS, [1.5, 1.8, 3.4], [0.8, 1.9, 0.5], 40], [S.reach, [1.6, 1.9, 3.2], [0.8, 1.9, 0.5], 38]]); }
  } else if (t < S.ufo) { // Reichweite: Landkreis, Europa, Mars
    if (t < EUROPA) { cop.g.visible = false; mastOn(); emit(t, MT, 160, 1.6, 3); shot(t, [[S.reach, [10, 18, 30], [0, 2, -1.6], 50], [EUROPA, [20, 90, 120], [0, 0, -1.6], 55]]); jimmy.g.visible = false; }
    else { spaceSet(); earth.position.set(0, -260, -40); placeStars(camera.position, 1500, 1);
      const c = V(0, SY - 260, -40); rings.forEach((r, i) => { const k = ((t / 1.6) + i / RING_N) % 1; r.visible = true; r.position.copy(c); const R = 225 + k * 600; r.scale.set(R, R, R * 0.02); r.material.opacity = (1 - k) * 0.8; r.rotation.set(0, 0, 0); });
      if (t < MARS) shotS(t, [[EUROPA, [0, -120, 520], [0, -200, -40], 50], [MARS, [60, -90, 600], [100, -180, -60], 50]]);
      else shotS(t, [[MARS, [200, 40, 200], [620, 40, -260], 40], [S.ufo, [430, 45, -60], [620, 40, -260], 34]]); }
  } else if (t < S.moon) { // UFO calls in
    moonSet(); ufo.visible = true; ufo.position.set(7, 5 + Math.sin(t * 2) * 0.3, -2); ufo.rotation.set(0.1, t * 0.5, 0.05);
    if (t < MELDET) shotS(t, [[S.ufo, [12, 426, 9], [7, 425, -2], 40], [MELDET, [11, 426.3, 7.5], [7, 425.2, -2], 36]]);
    else shotS(t, [[MELDET, [9, 424, 8], [3, 421.5, 0], 44], [S.moon, [4, 422.6, 6], [0, 421.9, 0], 40]]);
  } else if (t < S.fine) { // light speed + 3 km/h tolerance
    moonSet(); ufo.visible = true; ufo.position.set(7, 5, -2); ufo.rotation.set(0.1, t * 0.5, 0.05);
    for (const f of [LICHT + 0.3, LICHT + 1.3]) if (t > f - 0.25 && t < f + 0.25) { beam.visible = true; beam.position.set(lerp(-200, 200, (t - f + 0.25) / 0.5), 2.4, 1.6); }
    moonBlitz.flash(t, t > LICHT + 1.3 ? LICHT + 1.3 : LICHT + 0.3); if (t > LICHT && t < LICHT + 2) shake = 0.03;
    if (t < TOL) shotS(t, [[S.moon, [-6, 422.2, 9], [0, 422, 0], 46], [TOL, [-7, 422.5, 10], [0, 422, 0], 46]]);
    else shotS(t, [[TOL, [1.4, 422.6, 3.6], [0, 422.1, 0], 40], [S.fine, [1.3, 422.6, 3.2], [0, 422.1, 0], 38]]);
  } else if (t < S.end) { // Sendelizenz forms
    mastOn(); cop.g.visible = false; forms.visible = true; can.visible = false; stand(jimmy, 0.8, 0.5, 0.2); jimmy.arms[0].rotation.set(-1.25, 0, 0.35); jimmy.head.rotation.x = 0.35;
    forms.userData.mars.visible = t > MARSIAN - 0.2;
    if (t < VZ14) shot(t, [[S.fine, [3.5, 2.2, 6], [0.8, 1.4, 0.5], 40], [VZ14, [3.2, 2.1, 5.4], [0.8, 1.4, 0.5], 38]]);
    else shot(t, [[VZ14, [1.5, 2.2, 2.4], [0.85, 1.35, 0.9], 40], [S.end, [1.45, 2.1, 2.2], [0.85, 1.35, 0.9], 36]]);
  } else { // drives off, gets flashed – radio was off
    mastOn(); jimmy.g.visible = false; cop.g.visible = false; golf.leds.forEach(l => l.material = golf.ledOff); golf.tip.material.emissiveIntensity = 0.1;
    const x = 12 + (Math.min(t, S.quiz) - GEBL) * 4; golf.g.position.set(x, 0, -1.6);
    roadBlitz.flash(t, GEBL);
    if (t < GEBL - 0.2) shot(t, [[S.end, [x + 4, 2.4, 6], [x, 1.8, -1.6], 46], [GEBL - 0.2, [x + 4, 2.4, 6], [x, 1.8, -1.6], 46]]);
    else if (t < AUS) shot(t, [[GEBL - 0.2, [16.5, 1.9, 6.5], [12, 1.4, -0.5], 46], [AUS, [17, 2.0, 6.8], [13, 1.6, -0.8], 46]]);
    else if (t < S.quiz) shot(t, [[AUS, [x + 2.2, 3.4, 4.0], [x - 0.35, 3.0, -1.6], 44], [S.quiz, [x + 2.2, 3.4, 4.0], [x - 0.35, 3.2, -1.6], 42]]);
    else shot(t, [[S.quiz, [36, 6, 9], [27, 3, -1.6], 46], [TIM.total, [37, 7, 9.5], [27, 3, -1.6], 46]]);
  }
  if (shake) { camera.position.x += Math.sin(t * 71) * shake; camera.position.y += Math.sin(t * 53 + 1) * shake; }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'RADIO', 'JIMMY FM', 'PRÜFUNGSFRAGE 081', { top: 280, bSize: 56 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 1.9, WARN, 'BLITZER-APP AM STEUER', '💶 75 € + 1 PUNKT', { cls: 'red', top: 470, size: 30 });
  o.chip(t, WARN + 0.3, ALSO, 'WARNUNG IM RADIO', '📻 ERLAUBT', { cls: 'yel', top: 470 });
  o.chip(t, ALSO + 0.6, HOOK, 'JIMMY', '📻 IST JETZT RADIO', { top: 470 });
  o.chip(t, S.stop + 0.3, GOLDK, 'UNTERWAMBERG', '🚓 VERKEHRSKONTROLLE', { top: 240, size: 30 });
  o.chip(t, GOLDK, HANDY, 'AUSSTATTUNG', '📿 GOLD · 🥤 ENERGY · 🚬 OHR', { top: 240, size: 26 });
  o.chip(t, APP, S.legal, 'GEFUNDEN', '📱 BLITZER-APP', { cls: 'red', top: 240 });
  o.para(t, S.legal + 0.3, RAD2 - 0.2, '§ 23 Abs. 1c StVO (sinngemäß)', 'BLITZERWARNER', 'Wer ein Fahrzeug führt, darf kein Gerät betreiben, das Verkehrsüberwachung anzeigt oder stört. Auch keine App.', { top: 210 });
  o.chip(t, VERB, RAD2, 'BUSSGELD', '💶 75 € + 1 PUNKT', { cls: 'red', top: 640, size: 30 });
  o.chip(t, RAD2, S.mast, 'RADIO-WARNUNG', '📻 ERLAUBT', { cls: 'yel', top: 240 });
  o.chip(t, SENDE + 0.2, VIERZIG, 'BAUVORHABEN', '📡 SENDEMAST', { top: 240 });
  o.chip(t, VIERZIG, S.onair, 'BAUTEILE', '🔊 × 40 MUSIKBOXEN', { top: 240 });
  o.chip(t, WAESCHE, S.onair, '+ ANTENNE', '🧦 WÄSCHESTÄNDER', { cls: 'yel', top: 340 });
  o.chip(t, S.onair + 0.3, VFUNK, 'ON AIR', '📻 JIMMY FM 87,6', { cls: 'red', top: 240 });
  o.chip(t, VFUNK + 0.2, BLITZ1, 'VERKEHRSFUNK', '🎙️ LIVE AUS DEM GOLF', { top: 240 });
  o.chip(t, BLITZ1 + 0.3, GRUSS, 'BLITZER', '📸 HAUPTSTRASSE', { cls: 'red', top: 240 });
  o.chip(t, GRUSS, S.reach, 'GRUSS AN', '👋 MAMA', { top: 240 });
  o.chip(t, LANDK, EUROPA, 'REICHWEITE', '📡 LANDKREIS', { top: 240 });
  o.chip(t, EUROPA + 0.1, MARS, 'REICHWEITE', '🇪🇺 EUROPA', { top: 240 });
  o.chip(t, MARS, S.ufo, 'REICHWEITE', '🔴 MARS', { cls: 'red', top: 240 });
  o.chip(t, S.ufo + 0.4, MELDET, 'HÖRERANRUF', '📞 1 UFO', { top: 240 });
  o.chip(t, MELDET + 0.3, S.moon, 'GEMELDET', '📸 BLITZER AUF DEM MOND', { cls: 'red', top: 240, size: 30 });
  o.chip(t, LICHT, TOL, 'GEMESSEN', '⚡ 299.792 KM/S', { top: 240 });
  o.chip(t, TOL + 0.3, S.fine, 'TOLERANZ', '📏 3 KM/H', { cls: 'red', top: 240 });
  o.chip(t, S.fine + 0.3, VZ14, 'ORDNUNGSAMT', '📻 SENDELIZENZ NÖTIG', { top: 240, size: 30 });
  o.chip(t, VZ14, S.end, 'ANTRAG', '📄 × 14 FORMULARE', { cls: 'red', top: 240 });
  o.stamp(t, MARSIAN, S.end, '👽 1× MARSIANISCH', { green: true, left: 90, size: 44 });
  o.chip(t, S.end + 0.3, GEBL, 'JIMMY', '🚗 FÄHRT LOS', { top: 240 });
  o.stamp(t, GEBL + 0.1, AUS, '📸 GEBLITZT', { left: 160, size: 54 });
  o.chip(t, AUS + 0.2, S.quiz, 'RADIO JIMMY FM', '📻 WAR AUS', { cls: 'red', top: 240 });
  o.quiz(t, S.quiz, 'Was ist beim Fahren erlaubt?', ['Blitzerwarnung im Radio.', 'Blitzer-App.', 'Sendemast aus Musikboxen.', 'Den Mond fragen.'], [74.16, 76.56, 77.9, 81.22], L[13]);
  finishOverlay(t, o, [WARN, ALSO, HOOK, GOLDK, HANDY, S.legal, RAD2, S.mast, VIERZIG, WAESCHE, S.onair, VFUNK, BLITZ1, GRUSS, S.reach, EUROPA, MARS, S.ufo, MELDET, S.moon, TOL, S.fine, VZ14, S.end, GEBL - 0.2, AUS, S.quiz], [2.0, LICHT + 0.3, GEBL]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
