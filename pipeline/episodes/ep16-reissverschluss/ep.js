// ================= EPISODE 085: Der Reißverschluss (§ 7 Abs. 4 StVO Reißverschlussverfahren; nicht reinlassen = Behinderung § 1 Abs. 2, 20 €) =================
RED = new Set(['reißverschluss', 'ende', 'einfädeln', 'erde', 'zugezogen', 'baustelle', 'links', 'endet', 'kenn', 'isch', '7', 'abwechselnd', 'engstelle', 'keinen', '20', 'euro', 'kleinanzeigen', '400', 'kilometer', '80', 'vb', 'schieber', 'geschweißt', 'vollgas', 'rasten', 'eins', 'leitplanken', 'küssen', '30', 'zentimeter', 'seitwärts', '300', 'alpen', 'äquator', 'zu', 'all', 'perfekt', 'eingefädelt', 'kein', 'bußgeld', 'trotzdem', '2031', 'buchstaben']);
const HOOK = L[1], JIM0 = 4.9, ERDE = 6.54, BAU = 9.56, LINKS = 11.66, KENN = 14.24, P7 = 16.16, ABW = 17.6, WER = 21.64, EUR20 = 23.48,
  KLEIN = 24.6, RV = 26.94, KM = 27.74, EUR80 = 29.64, SCHIEB = 32.06, GOLFW = 33.24, VOLL = 35.88, SPUR = 37.34, RAST = 37.94, ZWEI = 40.32, EINS = 41.6,
  LEIT = 43.48, KUSS = 44.34, DORF = 45.88, CM30 = 46.76, HEINZ = 49.56, SEIT = 51.26, TEMPO = 52.44, ALPEN = 54.78, AEQ = 56.52, ERDEZU = 57.88,
  GOLF2 = 60.16, ALL = 61.34, KALT = 62.38, PERF = 63.76, KEIN = 66.32, BAUST = 67.76, Y2031 = 69.5;
const QA = [75.84, 78.78, 82.3, 84.88];
const DROP = RV + 0.5; // zipper crate lands

// ================= SET =================
iss.visible = false; lane.visible = false;
scene.add(sun.target);
// village houses (will be zipped together: z0 ±11 -> ±3.15 = 30 cm street)
const HS = [[2, -11, '#efe6d8', '#a33b2b', Math.PI], [14, -11, '#e4ecef', '#45505e', Math.PI], [26, -11, '#f2e3c8', '#6a4033', Math.PI], [38, -11, '#efe6e0', '#a33b2b', Math.PI],
  [8, 11, '#e9e4d8', '#6a4033', 0], [20, 11, '#f2e3c8', '#a33b2b', 0], [32, 11, '#efe6e0', '#45505e', 0]];
const SQ = []; // squeezable: {o, x, z0, f, sz}
HS.forEach(([x, z, w, r, ry]) => { const g = house(x, z, w, r, ry, 7, 6, 3.6); SQ.push({ o: g, x, z0: z, f: 3.15 / 11, sz: 1 }); });
[[-2, -16], [44, -16], [12, 16], [42, 17]].forEach(([x, z], i) => { tree(x, z, 0.9 + rnd(i) * 0.4); SQ.push({ o: trees[trees.length - 1], x, z0: z, f: 0.3, sz: 1 }); });
// Leitplanken along the Autobahn part
const railM = mat('#c9ced4', { r: 0.3, m: 0.8 });
for (let x = -128; x < -8; x += 4) for (const s of [-1, 1]) { const g = new THREE.Group(); scene.add(g); g.position.set(x, 0, s * 3.3); box(4.05, 0.32, 0.08, railM, 0, 0.62, 0, g); cyl(0.05, 0.05, 0.7, railM, 0, 0.35, 0, g, 6); SQ.push({ o: g, x, z0: s * 3.3, f: 0.06 / 3.3, sz: 1 }); }
// Stau: car pairs on both lanes
const CARC = ['#2a64c9', '#e8e8e8', '#c43c2c', '#3a7a3a', '#d8b24a', '#555a62', '#8a3a9a', '#e88a2a'];
function car(col) { const g = new THREE.Group(); scene.add(g); const m = mat(col, { r: 0.35, m: 0.4 });
  box(3.8, 0.6, 1.7, m, 0, 0.55, 0, g); box(2.0, 0.5, 1.5, m, -0.3, 1.1, 0, g); box(2.02, 0.36, 1.52, mat('#7fa6c8', { r: 0.05, m: 0.4 }), -0.3, 1.12, 0, g);
  for (const x of [-1.25, 1.25]) for (const z of [-0.8, 0.8]) { const w = cyl(0.3, 0.3, 0.22, mat('#111'), x, 0.3, z, g, 12); w.rotation.x = Math.PI / 2; }
  for (const z of [-0.55, 0.55]) box(0.05, 0.12, 0.3, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -1.92, 0.65, z, g);
  return g; }
const cars = [];
for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const x = -92 + i * 5.4 + (s > 0 ? 1.2 : 0); const c = car(CARC[(i * 2 + (s > 0 ? 1 : 0)) % 8]); c.position.set(x, 0, s * 1.6); cars.push(c); SQ.push({ o: c, x, z0: s * 1.6, f: 0.04, sz: 0.55 }); }
const PAIR = cars[12]; // the featured pair: i=6
// Baustelle: cones, lane-ends sign, construction board
const coneM = mat('#f26a1a', { r: 0.6 }), stripeM = mat('#ffffff');
for (let i = 0; i < 9; i++) { const x = -60 + i * 2.5, z = lerp(2.7, 0.9, clamp(i / 6)); const c = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.75, 10), coneM); c.position.set(x, 0.38, z); scene.add(c); cyl(0.17, 0.2, 0.1, stripeM, x, 0.45, z, scene, 10); }
const laneSignT = canvasTex(400, 400, (c) => { c.fillStyle = '#ffd100'; c.fillRect(0, 0, 400, 400); c.strokeStyle = '#111'; c.lineWidth = 12; c.strokeRect(10, 10, 380, 380);
  c.fillStyle = '#111'; c.fillRect(110, 60, 36, 300); c.beginPath(); c.moveTo(80, 90); c.lineTo(128, 30); c.lineTo(176, 90); c.fill();
  c.fillRect(250, 220, 36, 140); c.beginPath(); c.moveTo(268, 220); c.lineTo(160, 110); c.lineTo(190, 100); c.lineTo(286, 200); c.fill(); c.beginPath(); c.moveTo(150, 80); c.lineTo(205, 75); c.lineTo(165, 130); c.fill(); });
{ const g = new THREE.Group(); g.position.set(-66, 0, 4.6); scene.add(g); cyl(0.05, 0.05, 2.6, mat('#9aa2ab'), 0, 1.3, 0, g, 8); plane(1.4, 1.4, laneSignT, 0, 2.4, 0.06, 0, g); }
const boardT = canvasTex(600, 360, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 600, 360); c.strokeStyle = '#d42020'; c.lineWidth = 16; c.strokeRect(8, 8, 584, 344); c.fillStyle = '#111'; c.textAlign = 'center';
  c.font = '900 64px IN'; c.fillText('BAUSTELLE', 300, 100); c.font = '800 36px IN'; c.fillText('A 7 · Unterwamberg', 300, 160); c.font = '700 32px IN'; c.fillText('Voraussichtliche', 300, 225); c.fillText('Fertigstellung:', 300, 262); c.fillStyle = '#d42020'; c.font = '900 64px IN'; c.fillText('2031', 300, 330); });
const BX = -42, BZ = 5.2;
{ const g = new THREE.Group(); g.position.set(BX, 0, BZ); scene.add(g); for (const x of [-1.3, 1.3]) cyl(0.06, 0.06, 3.2, mat('#9aa2ab'), x, 1.6, 0, g, 8); plane(3.2, 1.92, boardT, 0, 2.3, 0.08, 0, g); }
// Alpen (z0 ±48 -> ±9, they slam together)
const ALP = []; const rockM = mat('#8d8f96', { r: 1, flat: true }), capM = mat('#f6f9ff', { r: 0.9, flat: true });
for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = 105 + i * 13 + (s > 0 ? 6 : 0), h = 26 + rnd(i * 3 + s) * 20; const g = new THREE.Group(); scene.add(g);
  const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.55, h, 7), rockM); m.position.y = h / 2; g.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(h * 0.55 * 0.3, h * 0.3, 7), capM); c.position.y = h * 0.86; g.add(c);
  const z0 = s * 48; g.position.set(x, 0, z0); ALP.push(g); SQ.push({ o: g, x, z0, f: 9 / 48, sz: 1 }); }

// ================= ZIPPER (instanced teeth along the centre line) =================
const ZX0 = -112, ZX1 = 230, ZN = Math.floor((ZX1 - ZX0) / 0.6);
const toothM = mat('#d8b24a', { r: 0.25, m: 0.9 });
const teeth = [0, 1].map(() => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.16, 0.62), toothM, ZN); m.castShadow = true; scene.add(m); return m; });
const tapeM = mat('#1d1f24', { r: 0.9 });
const tapes = [0, 1].map(() => box(ZX1 - ZX0, 0.06, 0.5, tapeM, (ZX0 + ZX1) / 2, 0.05, 0));
const _m = new THREE.Matrix4();
function setZip(sx, vis = true) {
  teeth.forEach(t => t.visible = vis); tapes.forEach(t => t.visible = false); if (!vis) return;
  for (let i = 0; i < ZN; i++) for (const s of [0, 1]) { const x = ZX0 + i * 0.6 + s * 0.3; const k = ease((sx - x) / 3); const z = (s ? -1 : 1) * lerp(1.2, 0.15, k);
    _m.makeTranslation(x, 0.12, z); teeth[s].setMatrixAt(i, _m); }
  teeth.forEach(t => t.instanceMatrix.needsUpdate = true);
  tapes[0].position.z = 1.55; tapes[1].position.z = -1.55; // tape halves stay open far ahead (cheap)
}
function squeeze(sx) { SQ.forEach(q => { const k = ease((sx - q.x) / 5); q.o.position.z = q.z0 * lerp(1, q.f, k); q.o.scale.z = lerp(1, q.sz, k); }); }
// zipper roll (delivery) – giant spool
const spool = new THREE.Group(); scene.add(spool);
{ const s = cyl(2.2, 2.2, 1.6, toothM, 0, 0, 0, spool, 24); s.rotation.x = Math.PI / 2; const c = cyl(2.25, 2.25, 0.4, tapeM, 0, 0, 0, spool, 24); c.rotation.x = Math.PI / 2;
  const tag = canvasTex(300, 100, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 300, 100); c.fillStyle = '#111'; c.font = '900 50px IN'; c.textAlign = 'center'; c.fillText('80 € VB', 150, 68); }); plane(2.0, 0.66, tag, 0, 0, 0.85, 0, spool); plane(2.0, 0.66, tag, 0, 0, -0.85, Math.PI, spool); }

// ================= GOLF + SLIDER =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#2a3a4a', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g); box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g); for (const z of [-0.8, 0.8]) box(0.08, 0.35, 0.08, bodyM, -2.0, 0.95, z, g);
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.6 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -2.11, 0.6, z, g); }
  box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0, g);
  for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.4, 10), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: 0.9 })); flame.rotation.z = Math.PI / 2; flame.position.set(-2.8, 0.35, 0.5); g.add(flame);
  // the slider (Schieber) welded to the bumper
  const sl = new THREE.Group(); sl.position.set(2.9, 0, 0); g.add(sl); const sm = mat('#c9ced4', { r: 0.2, m: 0.95 });
  box(1.4, 0.9, 1.5, sm, 0, 0.5, 0, sl); const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.75, 1.2, 4), sm); wedge.rotation.z = -Math.PI / 2; wedge.rotation.x = Math.PI / 4; wedge.position.set(1.2, 0.5, 0); sl.add(wedge);
  const tab = new THREE.Group(); tab.position.set(-0.3, 0.95, 0); sl.add(tab); box(0.25, 1.5, 0.55, sm, 0, 0.75, 0, tab); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 8, 20), sm); ring.position.y = 1.55; ring.rotation.y = Math.PI / 2; tab.add(ring);
  const weld = []; for (let i = 0; i < 3; i++) weld.push(box(0.12, 0.5, 0.12, mat('#ff9a3a', { e: '#ff6a00', ei: 1.5 }), -0.75, 0.5, -0.5 + i * 0.5, sl));
  return { g, sl, tab, flame, weld, glow: (k) => weld.forEach(w => w.material.emissiveIntensity = k * 2) };
}
const golf = makeGolf();
const sparks = makePuffs(18, '#ffcf3a'), sparks2 = makePuffs(14, '#ffcf3a'), dust = makePuffs(14, '#8a8078'), smoke = makePuffs(10, '#555555');
const B1 = makeBoom(), B2 = makeBoom(), B3 = makeBoom(), B4 = makeBoom();

// ================= JIMMY + ASSI-REQUISITEN =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#2a7a3a', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
const phone = new THREE.Group(); jimmy.arms[1].add(phone); phone.position.set(0, -0.8, 0.14);
{ const pt = canvasTex(180, 340, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 180, 340); c.fillStyle = '#fff'; c.fillRect(8, 20, 164, 300); c.fillStyle = '#2f8a3a'; c.fillRect(8, 20, 164, 40); c.fillStyle = '#fff'; c.font = '900 18px IN'; c.fillText('INSERAT', 20, 47);
  c.fillStyle = '#d8b24a'; for (let i = 0; i < 7; i++) { c.fillRect(60, 80 + i * 14, 26, 9); c.fillRect(94, 87 + i * 14, 26, 9); }
  c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 22px IN'; c.fillText('Reißverschluss', 90, 205); c.font = '800 16px IN'; c.fillText('400 km, kaum benutzt', 90, 232); c.fillStyle = '#e3262f'; c.font = '900 34px IN'; c.fillText('80 € VB', 90, 280); });
  box(0.13, 0.25, 0.015, mat('#111'), 0, 0, 0, phone); plane(0.12, 0.23, pt, 0, 0, 0.009, 0, phone, true); phone.rotation.x = 0.9; }
const torch = new THREE.Group(); jimmy.arms[1].add(torch); torch.position.set(0, -0.8, 0.12); { const c = cyl(0.04, 0.04, 0.35, mat('#333'), 0, 0, 0.1, torch, 8); c.rotation.x = Math.PI / 2; }
const props0 = () => { can.visible = true; phone.visible = false; torch.visible = false; glassesOn(false); };
const swig = (t) => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
// Jimmy surfing on the Golf roof (hero pose)
const onRoof = (t) => { golf.g.add(jimmy.g); stand(jimmy, -0.4, 0, Math.PI / 2 - 0.6); jimmy.g.position.y = 1.32; jimmy.arms[0].rotation.set(0, 0, 1.3); jimmy.arms[1].rotation.set(-2.6, 0, 0.2); glassesOn(true); can.visible = true; phone.visible = false; torch.visible = false; jimmy.legs.children.forEach((c, i) => c.position.z = i % 2 ? 0.12 : -0.12); };
const offRoof = () => { toScene(jimmy); jimmy.legs.children.forEach(c => c.position.z = 0); };

// ================= HEINZ-DIETER, KALTENBACH =================
const heinz = makeHeinz();
const kalt = makeCop(true);
const ruler = new THREE.Group(); kalt.arms[1].add(ruler); ruler.position.set(0, -0.8, 0.1);
for (let i = 0; i < 6; i++) box(0.05, 0.02, 0.2, mat(i % 2 ? '#f2d21a' : '#e8c010'), 0, 0, 0.1 + i * 0.2, ruler);

// ================= SPACE: Erde mit Reißverschluss am Äquator =================
const SY = SP.y; const EC = earth.position; // local to space group
const ring = []; const RN = 280;
for (let i = 0; i < RN; i++) { const a = i / RN * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(5, 4, 3.2), toothM); b.position.set(EC.x + Math.cos(a) * 221, EC.y + (i % 2 ? 1.6 : -1.6), EC.z + Math.sin(a) * 221); b.rotation.y = -a; space.add(b); ring.push({ b, a }); }
const eSlider = new THREE.Mesh(new THREE.BoxGeometry(14, 12, 14), mat('#c9ced4', { r: 0.2, m: 0.95 })); space.add(eSlider);
const spaceGolf = new THREE.Group(); space.add(spaceGolf);
const setRing = (a) => { ring.forEach(r => r.b.visible = r.a < a); eSlider.position.set(EC.x + Math.cos(a) * 224, EC.y, EC.z + Math.sin(a) * 224); eSlider.rotation.y = -a; };

// ================= FRAME =================
const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
const DAY = () => { setSky('#4a8ad8', '#9cc6ee', '#dcecf8'); hemi.intensity = 1.4; sun.intensity = 2.4; groundM.color.set('#6aa84f'); };
const PK = [[VOLL, -103], [SPUR, -96], [EINS, -56], [KUSS, -28], [DORF, -18], [HEINZ - 0.6, 30], [TEMPO, 52], [AEQ, 235]];
function zipX(t) { if (t < VOLL) return -103; for (let i = 0; i < PK.length - 1; i++) if (t < PK[i + 1][0]) return lerp(PK[i][1], PK[i + 1][1], (t - PK[i][0]) / (PK[i + 1][0] - PK[i][0])); return 1000; }
const golfAt = (sx) => { golf.g.visible = true; golf.g.position.set(sx - 4.0, 0, 0); golf.g.rotation.set(0, 0, 0); };
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true;
  DAY(); scene.fog.near = 50; scene.fog.far = 170;
  offRoof(); stand(jimmy, -101, 3.0, -0.4); props0();
  heinz.g.visible = false; kalt.g.visible = false; spool.visible = false; golf.flame.visible = false; golf.glow(0); golf.tab.rotation.z = 0;
  [B1, B2, B3, B4].forEach(b => boom(b, t, -99, V(0, 0, 0))); [sparks, sparks2, dust, smoke].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  heinz.g.scale.set(1, 1, 1); cars[15].position.x = -40; cars[15].rotation.y = 0;
  let sx = zipX(t); let shakeT = -99, shakeA = 0.3; let focus = V(sx, 0, 0);
  const drive = (sx) => { golfAt(sx); onRoof(t); golf.flame.visible = true; golf.flame.scale.set(1 + Math.sin(t * 60) * 0.2, 1, 1); golf.tab.rotation.z = 0.5 + Math.sin(t * 9) * 0.2;
    // sparks at the slider every 0.5 s
    puff(sparks, t, Math.floor(t / 0.5) * 0.5, V(sx, 0.2, 0), 1.2); puff(sparks2, t, Math.floor(t / 0.5) * 0.5 + 0.25, V(sx - 0.5, 0.2, 0), 1.0); };

  if (t < HOOK) { // flash-forward: Golf zips the Autobahn, then the Earth
    if (t < ERDE - 0.3) {
      sx = -96 + t * 9; drive(sx); setZip(sx); squeeze(sx); focus = V(sx, 0, 0);
      boom(B1, t, 1.6, V(-81.6, 1, 0), 3); shakeT = 1.6;
      if (t < JIM0) shot(t, [[0, [sx - 9, 1.6, 6.5], [sx - 2, 1.4, 0], 46], [JIM0, [sx - 9, 1.6, 6.5], [sx - 2, 1.6, 0], 42]]);
      else { camera.up.set(0, 1, 0); camera.position.set(sx - 1.8, 3.4, 4.2); camera.lookAt(sx - 4.4, 2.5, 0); camera.fov = 42; camera.updateProjectionMatrix(); }
    } else { // Earth with a zipper around the equator
      spaceSet(); setRing(clamp((t - ERDE + 0.3) / 1.4) * Math.PI * 2); placeStars(camera.position, 1000, 1);
      shotS(t, [[ERDE - 0.3, [0, 120, 520], [0, -230, -40], 50], [HOOK, [0, 90, 480], [0, -240, -40], 48]]); placeStars(camera.position, 1000, 1);
    }
  } else if (t < P7) { // Stau vor der Baustelle
    setZip(0, false); squeeze(-999); golfAt(-99); stand(jimmy, -100.5, 3.0, 0.3); swig(t);
    if (t < BAU) shot(t, [[HOOK, [-120, 9, 14], [-75, 0.5, 0], 44], [BAU, [-118, 8, 13], [-75, 0.5, 0], 42]]);
    else if (t < LINKS) shot(t, [[BAU, [-112, 4, 9], [-80, 1, 0], 44], [LINKS, [-108, 3.5, 8], [-80, 1, 0], 40]]);
    else if (t < KENN - 0.2) shot(t, [[LINKS, [-61, 2.2, 10.5], [-66, 2.2, 4.6], 38], [KENN - 0.2, [-61.5, 2.3, 9.8], [-66, 2.3, 4.6], 34]]);
    else { glassesOn(t > KENN + 0.4); jimmy.head.rotation.y = 0.3; jimmy.arms[0].rotation.set(-1.0, 0, 0.4); swig(t);
      shot(t, [[KENN - 0.2, [-98.5, 1.8, 5.8], [-100.5, 1.6, 3.0], 36], [P7, [-98.8, 1.8, 5.4], [-100.5, 1.65, 3.0], 32]]); }
  } else if (t < KLEIN) { // § 7 – one car merges at the cones (abwechselnd)
    setZip(0, false); squeeze(-999); golfAt(-99);
    const m = cars[15]; const k = clamp((t - ABW) / 2.5); m.position.set(-52 + k * 8, 0, lerp(1.6, -0.2, ease(k)) ); m.rotation.y = -Math.sin(k * Math.PI) * 0.25;
    if (t < WER) shot(t, [[P7, [-46, 9, 13], [-50, 0.5, 0], 44], [WER, [-44, 8, 12], [-50, 0.5, 0], 42]]);
    else shot(t, [[WER, [-44, 2.5, 7.5], [-49, 0.9, 0], 40], [KLEIN, [-44.5, 2.3, 7], [-49, 0.9, 0], 36]]);
    if (t > KLEIN - 0.01) m.position.set(-40, 0, 1.6);
  } else if (t < SCHIEB) { // Kleinanzeigen: 400 km Reißverschluss crashes down from the sky
    cars[15].position.set(-40, 0, 1.6); cars[15].rotation.y = 0;
    golfAt(-99); squeeze(-999); setZip(-999, t > DROP);
    stand(jimmy, -100.5, 3.0, 0.6); jimmy.head.rotation.x = 0.35; phone.visible = t < DROP - 0.3 || t > EUR80; can.visible = !phone.visible; jimmy.arms[1].rotation.set(-1.35, 0, -0.25);
    spool.visible = true; const kd = clamp((t - (DROP - 0.9)) / 0.9); spool.position.set(-96, lerp(40, 2.2, kd * kd), 4.5); spool.rotation.z = t * 3;
    if (t > DROP) { spool.position.y = 2.2; spool.rotation.z = DROP * 3; } boom(B1, t, DROP, V(-96, 0.5, 4.5), 4); puff(dust, t, DROP, V(-96, 0.5, 4.5), 4); shakeT = DROP; shakeA = 0.5;
    if (t > DROP) { jimmy.arms[0].rotation.set(0, 0, 0.5); jimmy.head.rotation.x = 0; }
    if (t < RV - 0.3) shot(t, [[KLEIN, [-99.0, 2.2, 4.6], [-100.5, 1.4, 3.0], 38], [RV - 0.3, [-99.2, 2.1, 4.4], [-100.5, 1.4, 3.0], 34]]);
    else if (t < EUR80) shot(t, [[RV - 0.3, [-86, 3.5, 11], [-98, 2, 3.5], 46], [EUR80, [-87, 3.2, 10.5], [-98, 2, 3.5], 42]]);
    else shot(t, [[EUR80, [-93, 2.6, 8.5], [-97.5, 1.8, 4], 38], [SCHIEB, [-93.5, 2.4, 8], [-97.5, 1.8, 4], 34]]);
  } else if (t < SPUR) { // weld the slider to the Golf; full throttle
    squeeze(-999); setZip(-103); golfAt(-103); spool.visible = false; spool.position.set(-96, 2.2, 4.5); spool.rotation.z = DROP * 3;
    if (t < VOLL) { stand(jimmy, -105.3 + 4.0, 1.4, Math.PI * 0.9); torch.visible = true; can.visible = false; glassesOn(true); jimmy.arms[1].rotation.set(-1.3, 0, 0); jimmy.torso.rotation.x = 0.3;
      golf.glow(1); puff(sparks, t, Math.floor(t / 0.4) * 0.4, V(-100.8, 0.6, 0.3), 0.8); puff(sparks2, t, Math.floor(t / 0.4) * 0.4 + 0.2, V(-100.8, 0.4, -0.3), 0.8);
      shot(t, [[SCHIEB, [-97, 1.8, 5], [-103.5, 0.6, 0], 42], [VOLL, [-98, 1.6, 4.4], [-103.5, 0.7, 0], 38]]); }
    else { const k = clamp((t - VOLL) / 1.4); drive(-103 + k * k * 7); setZip(-103 + k * k * 7); boom(B2, t, VOLL + 0.1, V(-109, 0.6, 0), 3); puff(smoke, t, VOLL, V(-109, 0.6, 0), 3); shakeT = VOLL + 0.1; shakeA = 0.4;
      shot(t, [[VOLL, [-112, 1.4, 3.5], [-104, 1.4, 0], 44], [SPUR, [-113, 1.2, 4.5], [-100, 1.5, 0], 50]]); }
  } else if (t < DORF) { // lanes click in, two cars become one, guard rails kiss
    drive(sx); setZip(sx); squeeze(sx);
    if (t < ZWEI - 0.3) { camera.up.set(0, 1, 0); camera.position.set(sx + 2.5, 2.8, 0.0); camera.lookAt(sx - 4, 0.6, 0); camera.fov = 56; camera.updateProjectionMatrix(); }
    else if (t < LEIT - 0.3) { const px = PAIR.position.x; shot(t, [[ZWEI - 0.3, [px + 7, 5.5, 8], [px, 0.8, 0], 40], [LEIT - 0.3, [px + 6, 5, 7], [px, 0.8, 0], 38]]); boom(B3, t, EINS - 0.2, V(px, 1.6, 0), 1.3); shakeT = EINS - 0.2; }
    else { const LX = -26; shot(t, [[LEIT - 0.3, [LX - 1, 3.2, 8], [LX - 6, 0.6, 0], 44], [DORF, [LX - 1.5, 3.0, 7], [LX - 6, 0.6, 0], 40]]); boom(B4, t, KUSS, V(LX - 6, 0.7, 0), 1.0); puff(sparks, t, KUSS, V(LX - 6, 0.7, 0), 2); shakeT = KUSS; }
  } else if (t < TEMPO) { // village zipped: 30 cm street, Heinz-Dieter walks sideways
    drive(sx); setZip(sx); squeeze(sx); boom(B1, t, 47.4, V(8, 2, 0), 4); shakeT = 47.4; shakeA = 0.5; puff(dust, t, 47.4, V(8, 1, 0), 5);
    if (t < CM30 + 0.6) shot(t, [[DORF, [-18, 6, 16], [10, 1.5, 0], 50], [CM30 + 0.6, [-16, 7, 14], [12, 1.5, 0], 50]]);
    else if (t < HEINZ - 0.3) shot(t, [[CM30 + 0.6, [5, 14, 0.3], [5, 0, 0], 40], [HEINZ - 0.3, [5, 12, 0.4], [5, 0, 0], 36]]); // top-down slit
    else { heinz.g.visible = true; const hx = 18 + (t - HEINZ) * 0.6; stand(heinz, hx, 0, 0); heinz.g.scale.set(1, 1, 0.35); heinz.legs.children.forEach((c, i) => c.position.x = (i % 2 ? 1 : -1) * 0.13 + Math.sin(t * 7) * 0.05 * (i % 2 ? 1 : -1));
      heinz.head.rotation.y = 0.2; camera.up.set(0, 1, 0); shot(t, [[HEINZ - 0.3, [hx + 3.2, 2.3, 0.05], [hx, 1.3, 0], 50], [TEMPO, [hx + 2.8, 2.2, 0.05], [hx, 1.3, 0], 46]]); }
  } else if (t < AEQ) { // 300 km/h: the Alps slam together
    drive(sx); setZip(sx); squeeze(sx); scene.fog.far = 700; scene.fog.near = 150; heinz.g.scale.set(1, 1, 1);
    boom(B2, t, ALPEN, V(150, 10, 0), 14); boom(B3, t, ALPEN + 0.5, V(185, 12, 0), 12); shakeT = ALPEN; shakeA = 0.8;
    if (t < ALPEN - 0.8) { camera.up.set(0, 1, 0); camera.position.set(sx - 9, 2.2, 4.5); camera.lookAt(sx + 10, 3, 0); camera.fov = 56; camera.updateProjectionMatrix(); }
    else shot(t, [[ALPEN - 0.8, [60, 30, 85], [150, 12, 0], 50], [AEQ, [70, 34, 90], [160, 14, 0], 50]]);
  } else if (t < KALT) { // Earth zipped shut; the Golf flies into space
    spaceSet(); setRing(Math.min(Math.PI * 2, clamp((t - AEQ + 0.2) / (ERDEZU - AEQ + 0.2)) * Math.PI * 2)); eSlider.visible = t < ERDEZU + 0.2;
    boom(B4, t, ERDEZU, V(EC.x + 224, EC.y + SY, EC.z), 30); shakeT = ERDEZU;
    if (t < GOLF2 - 0.2) shotS(t, [[AEQ, [0, 140, 560], [0, -240, -40], 50], [GOLF2 - 0.2, [0, 110, 500], [0, -245, -40], 48]]);
    else { // Golf (with Jimmy) tumbles past the camera into the stars
      golf.g.visible = true; const k = clamp((t - GOLF2 + 0.2) / (KALT - GOLF2 + 0.2)); golf.g.position.set(lerp(-6, 30, k), SY + lerp(-4, 12, k), lerp(0, -40, k)); golf.g.rotation.set(t * 0.8, t * 0.5, t * 0.3); onRoof(t); golf.flame.visible = true;
      camera.up.set(0, 1, 0); camera.position.set(golf.g.position.x - 5, golf.g.position.y + 2, golf.g.position.z + 9); camera.lookAt(golf.g.position); camera.fov = 44; camera.updateProjectionMatrix(); }
    placeStars(camera.position, 1000, 1);
  } else if (t < BAUST) { // landing in the village road; Kaltenbach measures: perfect merge
    setZip(1000); squeeze(1000); const LX = -30;
    golf.g.visible = true; golf.g.position.set(LX - 2, 0.3, 7.5); golf.g.rotation.set(0, 0.5, -0.55); boom(B1, t, KALT + 0.1, V(LX - 2, 0.5, 7.5), 4); puff(dust, t, KALT + 0.1, V(LX - 2, 0.5, 7.5), 4); shakeT = KALT + 0.1; shakeA = 0.5;
    puff(smoke, t, Math.floor((t - KALT) / 1.6) * 1.6 + KALT + 0.6, V(LX - 2, 1, 7.5), 2);
    kalt.g.visible = true; stand(kalt, LX + 1.6, 0.9, -Math.PI / 2); kalt.torso.rotation.x = 0.6; kalt.arms[1].rotation.set(-1.0, 0, 0); kalt.head.rotation.x = 0.3;
    stand(jimmy, LX - 1.0, 5.5, 0.4); glassesOn(true); swig(t);
    if (t < PERF - 0.3) shot(t, [[KALT, [LX + 6, 3.0, 9], [LX, 0.8, 3], 46], [PERF - 0.3, [LX + 5, 2.6, 8], [LX, 0.8, 3], 42]]);
    else if (t < KEIN) shot(t, [[PERF - 0.3, [LX + 2.2, 0.9, 2.2], [LX + 0.6, 0.2, 0], 38], [KEIN, [LX + 2.0, 0.8, 1.9], [LX + 0.6, 0.15, 0], 34]]);
    else shot(t, [[KEIN, [LX + 4.5, 1.9, 4.5], [LX + 1.6, 1.2, 0.9], 38], [BAUST, [LX + 4.2, 1.85, 4.2], [LX + 1.6, 1.25, 0.9], 34]]);
  } else if (t < S.quiz) { // Baustelle board: bis 2031
    setZip(1000); squeeze(1000); golf.g.visible = true; golf.g.position.set(-32, 0.3, 7.5); golf.g.rotation.set(0, 0.5, -0.55);
    stand(jimmy, BX + 2.6, BZ - 0.8, -0.5); glassesOn(true); swig(t);
    if (t < Y2031 + 0.4) shot(t, [[BAUST, [BX + 1, 2.0, BZ + 12], [BX, 2.6, BZ], 40], [Y2031 + 0.4, [BX + 0.8, 2.1, BZ + 10], [BX, 2.6, BZ], 38]]);
    else shot(t, [[Y2031 + 0.4, [BX + 0.5, 2.4, BZ + 6], [BX, 2.0, BZ], 34], [S.quiz, [BX + 0.4, 2.4, BZ + 5.5], [BX, 2.0, BZ], 32]]);
  } else { // quiz: wide zipped Autobahn
    setZip(1000); squeeze(1000); golf.g.visible = true; golf.g.position.set(-32, 0.3, 7.5); golf.g.rotation.set(0, 0.5, -0.55);
    stand(jimmy, -29, 5.0, 0.3); glassesOn(true); swig(t);
    shot(t, [[S.quiz, [-10, 9, 20], [-35, 0.5, 2], 50], [TIM.total, [-8, 10, 22], [-35, 0.5, 2], 50]]);
  }
  if (!space.visible) { sun.target.position.set(camera.position.x, 0, camera.position.z - 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18); }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}
function spaceSet() { grass.visible = false; road.visible = false; village.visible = false; space.visible = true; golf.g.visible = false;
  setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.8; sun.intensity = 3.0; earth.position.set(0, -260, -40); eSlider.visible = true; }

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'DER', 'REISSVERSCHLUSS', 'PRÜFUNGSFRAGE 085', { top: 280, bSize: 50 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 1.6, JIM0, 'EINFÄDELN', '🤐 GANZ AM ENDE', { cls: 'red', top: 470, size: 30 });
  o.chip(t, ERDE, HOOK, 'ERDE', '🌍 ZUGEZOGEN', { cls: 'yel', top: 470, size: 32 });
  o.chip(t, BAU, LINKS, 'A 7 · UNTERWAMBERG', '🚧 BAUSTELLE', { top: 240 });
  o.chip(t, LINKS + 0.3, KENN, 'FAHRSTREIFEN', '⛔ ENDET', { cls: 'red', top: 240 });
  o.stamp(t, KENN + 0.3, P7, 'KENN ISCH', { left: 150, size: 60 });
  o.para(t, P7 + 0.3, WER, '§ 7 Abs. 4 StVO (sinngemäß)', 'REISSVERSCHLUSS', 'Endet ein Fahrstreifen, wird abwechselnd eingefädelt – unmittelbar vor Beginn der Engstelle.', { top: 210 });
  o.chip(t, WER, EUR20, 'NICHT REINLASSEN = BEHINDERN', '§ 1 Abs. 2 StVO', { top: 240, size: 30 });
  o.stamp(t, EUR20, KLEIN, '20 €', { left: 220, size: 80 });
  o.chip(t, KLEIN, RV, 'KLEINANZEIGEN', '📱 REISSVERSCHLUSS', { top: 240, size: 30 });
  o.chip(t, KM, EUR80, 'LÄNGE', '📏 400 KM', { cls: 'yel', top: 240 });
  o.chip(t, EUR80, SCHIEB, 'PREIS', '💶 80 € VB', { cls: 'yel', top: 240 });
  o.chip(t, SCHIEB + 0.2, VOLL, 'SCHIEBER', '🔥 AN DEN GOLF GESCHWEISST', { top: 240, size: 28 });
  o.stamp(t, VOLL, SPUR, 'VOLLGAS', { left: 150, size: 64 });
  o.chip(t, RAST, ZWEI - 0.3, 'SPUREN', '🤐 EINGERASTET', { top: 240 });
  o.chip(t, ZWEI, LEIT - 0.3, '2 AUTOS', '🚗 = 1 AUTO', { cls: 'red', top: 240 });
  o.chip(t, LEIT, DORF, 'LEITPLANKEN', '💋 KÜSSEN SICH', { top: 240 });
  o.stamp(t, CM30, HEINZ - 0.3, 'DORFSTRASSE: 30 CM', { left: 70, size: 48 });
  o.chip(t, HEINZ, TEMPO, 'HEINZ-DIETER', '🦀 GEHT SEITWÄRTS', { top: 240 });
  o.chip(t, TEMPO, ALPEN, 'TEMPO', '🏎️ 300', { cls: 'red', top: 240 });
  o.stamp(t, ALPEN, AEQ, 'ALPEN: ZU', { left: 150, size: 60 });
  o.chip(t, AEQ + 0.2, GOLF2, 'ÄQUATOR', '🌍 ERDE ZU', { cls: 'yel', top: 240 });
  o.chip(t, GOLF2, KALT, 'DER GOLF', '🚀 INS ALL', { top: 240 });
  o.chip(t, KALT + 0.3, PERF, 'KONTROLLE', '👮 HERR KALTENBACH', { top: 240 });
  o.stamp(t, PERF, KEIN, 'PERFEKT EINGEFÄDELT', { left: 60, size: 44, green: true });
  o.chip(t, KEIN, BAUST, 'BUSSGELD', '✅ 0 €', { cls: 'yel', top: 240 });
  o.stamp(t, Y2031, S.quiz, 'BIS 2031', { left: 160, size: 64, top: 820 });
  o.quiz(t, S.quiz, 'Ein Fahrstreifen endet. Wann fädeln Sie ein?', ['So früh wie möglich.', 'Abwechselnd, direkt vor der Engstelle.', 'Mit Reißverschluss.', 'Gar nicht.'], QA, L[13]);
  finishOverlay(t, o, [JIM0, ERDE - 0.3, HOOK, BAU, LINKS, KENN - 0.2, P7, WER, KLEIN, RV - 0.3, EUR80, SCHIEB, VOLL, SPUR, ZWEI - 0.3, LEIT - 0.3, DORF, CM30 + 0.6, HEINZ - 0.3, TEMPO, ALPEN - 0.8, AEQ, GOLF2 - 0.2, KALT, PERF - 0.3, KEIN, BAUST, Y2031 + 0.4, S.quiz], [1.6, DROP, VOLL + 0.1, KUSS, ALPEN, ERDEZU, KALT + 0.1]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
