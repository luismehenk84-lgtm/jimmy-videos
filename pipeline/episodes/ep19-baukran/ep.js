// ================= EPISODE 088: Baukran (§ 23 Abs. 1a StVO: Handy am Steuer nicht in die Hand nehmen, 100 € + 1 Punkt; in Halterung erlaubt; BGH 4 StR 526/19: auch Taschenrechner) =================
RED = new Set(['döner', 'mama', 'baukran', 'hand', 'steuer', '100', 'euro', '1', 'punkt', 'halterung', 'erlaubt', 'kurve', 'kirchturm', 'weg', 'heinz-dieter', 'heinzdieter', 'haken', 'funkloch', 'kran', '120', 'meter', 'satellit', 'dorfteich', 'korrekt', 'taschenrechner', 'verboten', 'durchgefallen', '88']);
const MAMA = 1.52, BAUK = 5.84, HAND = 7.0, EUR = 8.92, ERL = 13.41, KURVE = 14.53, TURM = 16.4, WEG = 17.28, HEINZ = 17.95, HAKEN = 19.24,
  FUNK = 20.08, AUS = 22.08, M120 = 24.45, SAT = 26.36, FAELLT = 26.88, TEICH = 27.43, KALT = 28.25, KORR = 32.0, RECH = 35.27, VERB = 37.1, EUR2 = 38.04,
  DURCH = 40.45, DF = 40.94, ZUM = 43.36;
const QA = [49.41, 51.25, 53.45, 55.75];

// ================= SET: Unterwamberg im Winter =================
iss.visible = false; lane.visible = false; scene.add(sun.target);
const WINTER = () => { setSky('#7fa2cc', '#c3d3e6', '#eaf0f6'); hemi.intensity = 1.5; sun.intensity = 1.9; groundM.color.set('#eef3f8'); scene.fog.near = 60; scene.fog.far = 200; };
house(-17, -16, '#e8d8b8', '#8a3b2a', Math.PI); house(0, -16, '#cfe0d0', '#3b4a6a', Math.PI); house(40, -16, '#e6c9c9', '#5a3a2a', Math.PI); house(58, -16, '#d8d0e8', '#7a2a2a', Math.PI);
house(-28, 13, '#d8d0e8', '#7a2a2a', 0); house(-8, 13, '#f0e2c0', '#4a4a4a', 0); house(12, 15, '#d0e0e8', '#7a3b2a', 0); house(50, 13, '#e8e0d0', '#3b4a6a', 0);
tree(-24, -8, 1.1); tree(8, -9, 1.0); tree(34, 9, 1.0); tree(62, -9, 1.2);
// church (nave + tower; top flies off)
const CH = V(22, 0, -11);
const church = new THREE.Group(); scene.add(church); church.position.copy(CH);
box(5, 5, 9, mat('#efe8da'), 0, 2.5, -3.5, church); { const sh = new THREE.Shape([new THREE.Vector2(-2.9, 0), new THREE.Vector2(2.9, 0), new THREE.Vector2(0, 2.6)]); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 9.4, bevelEnabled: false }), mat('#7a2a22', { flat: true })); r.position.set(0, 5, -8.2); church.add(r); }
box(2.6, 7, 2.6, mat('#e8e0d0'), 0, 3.5, 1.5, church); box(1.0, 1.8, 0.06, mat('#5a3520'), 0, 0.9, 2.82, church);
const tTop = new THREE.Group(); church.add(tTop); tTop.position.set(0, 7, 1.5);
{ box(2.7, 3, 2.7, mat('#e8e0d0'), 0, 1.5, 0, tTop); for (const r of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const w = box(0.7, 1.2, 0.05, mat('#2a2a30'), 0, 1.8, 0, tTop); w.position.set(Math.sin(r) * 1.36, 1.8, Math.cos(r) * 1.36); w.rotation.y = r; }
  const cl = canvasTex(128, 128, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 8; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 18); g.moveTo(64, 64); g.lineTo(96, 64); g.stroke(); }); plane(1.0, 1.0, cl, 0, 2.6, 1.37, 0, tTop);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(1.9, 4.5, 4), mat('#3f5a4a', { flat: true })); sp.position.y = 5.25; sp.rotation.y = Math.PI / 4; sp.castShadow = true; tTop.add(sp);
  box(0.08, 0.9, 0.08, mat('#d8b24a', { m: 0.8 }), 0, 7.9, 0, tTop); box(0.5, 0.08, 0.08, mat('#d8b24a', { m: 0.8 }), 0, 8.0, 0, tTop); }
// Dorfteich
const POND = V(30, 0, 9);
const pond = new THREE.Mesh(new THREE.CircleGeometry(3.8, 40), mat('#3d78b8', { r: 0.15, m: 0.2 })); pond.rotation.x = -Math.PI / 2; pond.position.set(POND.x, 0.06, POND.z); scene.add(pond);
const pondRim = new THREE.Mesh(new THREE.RingGeometry(3.8, 4.2, 40), mat('#a9a9a4')); pondRim.rotation.x = -Math.PI / 2; pondRim.position.set(POND.x, 0.065, POND.z); scene.add(pondRim);

// ================= GOLF CABRIO + BAUKRAN (new spectacle prop) =================
function makeCraneGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 }), yel = mat('#f2b705', { r: 0.45, m: 0.3 });
  box(5.0, 0.6, 2.1, bodyM, 0, 0.55, 0, g); box(1.5, 0.18, 2.08, bodyM, 1.75, 0.92, 0, g); box(1.2, 0.18, 2.08, bodyM, -1.9, 0.92, 0, g);
  for (const z of [-1.0, 1.0]) box(2.3, 0.22, 0.1, bodyM, -0.1, 0.94, z, g);
  const ws = box(0.06, 0.55, 1.9, mat('#bfe0ff', { r: 0.05, t: 0.35 }), 0.95, 1.2, 0, g); ws.rotation.z = 0.45; ws.castShadow = false;
  box(4.6, 0.08, 0.3, mat('#f2f2f2'), 0.2, 0.86, 0.6, g); box(4.6, 0.08, 0.3, mat('#f2f2f2'), 0.2, 0.86, -0.6, g);
  box(0.45, 0.06, 2.3, mat('#c41f2c', { r: 0.4 }), -2.45, 1.3, 0, g); for (const z of [-0.8, 0.8]) box(0.08, 0.38, 0.08, bodyM, -2.45, 1.1, z, g);
  for (const z of [-0.7, 0.7]) { box(0.05, 0.14, 0.4, mat('#ffffee', { e: '#ffffcc', ei: 0.6 }), 2.51, 0.66, z, g); box(0.05, 0.14, 0.4, mat('#d41a1a', { e: '#a00', ei: 0.6 }), -2.51, 0.66, z, g); }
  const wheels = []; for (const x of [-1.6, 1.6]) for (const z of [-1.0, 1.0]) { const wg = new THREE.Group(); wg.position.set(x, 0.38, z); g.add(wg); const w = cyl(0.38, 0.38, 0.28, mat('#111'), 0, 0, 0, wg, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.24, 0.24, 0.3, gold, 0, 0, 0, wg, 6); r.rotation.x = Math.PI / 2; wheels.push(wg); }
  // seats + wheel
  box(0.15, 0.7, 0.7, mat('#333'), -0.85, 1.1, -0.45, g); box(0.15, 0.7, 0.7, mat('#333'), -0.85, 1.1, 0.45, g);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 20), mat('#111')); sw.position.set(0.3, 1.25, -0.45); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.5; g.add(sw);
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.strokeStyle = '#111'; c.lineWidth = 4; c.strokeRect(2, 2, 256, 56); c.fillStyle = '#1d3f9a'; c.fillRect(2, 2, 28, 56); c.fillStyle = '#111'; c.font = '900 38px IN'; c.textAlign = 'center'; c.fillText('UW-JM 88', 145, 44); });
  plane(0.7, 0.16, plate, 2.52, 0.45, 0, Math.PI / 2, g);
  // ---- crane on the trunk ----
  const base = new THREE.Group(); base.position.set(-1.7, 0.85, 0); g.add(base);
  box(0.9, 0.25, 0.9, mat('#555'), 0, 0, 0, base);
  const latT = canvasTex(64, 64, (c) => { c.fillStyle = '#f2b705'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#6a5000'; c.lineWidth = 5; c.strokeRect(0, 0, 64, 64); c.beginPath(); c.moveTo(0, 0); c.lineTo(64, 64); c.moveTo(64, 0); c.lineTo(0, 64); c.stroke(); });
  latT.wrapS = latT.wrapT = THREE.RepeatWrapping;
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.5).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ map: latT, roughness: 0.5 })); mast.castShadow = true; base.add(mast);
  const slew = new THREE.Group(); base.add(slew);
  const jibT = latT.clone(); jibT.repeat.set(16, 1); jibT.needsUpdate = true;
  const jib = new THREE.Mesh(new THREE.BoxGeometry(9, 0.45, 0.45).translate(4.5, 0, 0), new THREE.MeshStandardMaterial({ map: jibT, roughness: 0.5 })); jib.castShadow = true; jib.position.y = 0.3; slew.add(jib);
  box(3, 0.35, 0.4, yel, -1.5, 0.3, 0, slew); box(0.9, 0.9, 0.9, mat('#7a7a80'), -2.6, -0.1, 0, slew); // counter-jib + weight
  box(0.7, 0.6, 0.6, yel, 0.3, -0.25, 0.5, slew); box(0.04, 0.35, 0.5, mat('#9fc3e0', { t: 0.7 }), 0.66, -0.2, 0.5, slew); // cab
  const peak = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.6, 4), yel); peak.position.y = 1.2; slew.add(peak);
  const signT = canvasTex(400, 90, (c) => { c.fillStyle = '#c41f2c'; c.fillRect(0, 0, 400, 90); c.fillStyle = '#fff'; c.font = 'italic 900 56px IN'; c.textAlign = 'center'; c.fillText('KRAN-JIMMY', 200, 66); });
  plane(3.2, 0.72, signT, 4.6, 0.9, 0.24, 0, slew); plane(3.2, 0.72, signT, 4.6, 0.9, -0.24, Math.PI, slew);
  const trolley = new THREE.Group(); slew.add(trolley); box(0.5, 0.2, 0.55, mat('#333'), 0, 0, 0, trolley);
  const cable = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1, 0.035).translate(0, -0.5, 0), mat('#222')); trolley.add(cable);
  const hook = new THREE.Group(); trolley.add(hook); box(0.22, 0.25, 0.12, mat('#f2b705'), 0, 0, 0, hook); { const h = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 14, Math.PI * 1.4), mat('#888', { m: 0.8 })); h.position.y = -0.22; hook.add(h); }
  const phoneG = new THREE.Group(); hook.add(phoneG); phoneG.position.y = -0.6;
  const scr = canvasTex(180, 340, () => { }); scr.userData.mode = null;
  scr.userData.set = (m) => { if (scr.userData.mode === m) return; scr.userData.mode = m; const c = scr.userData.g; c.fillStyle = '#111'; c.fillRect(0, 0, 180, 340);
    c.fillStyle = m === 'mama' ? '#1d2a44' : '#2a1d1d'; c.fillRect(8, 14, 164, 312); c.textAlign = 'center'; c.fillStyle = '#fff';
    if (m === 'mama') { c.font = '800 20px IN'; c.fillText('Anruf', 90, 60); c.font = '900 46px IN'; c.fillText('MAMA', 90, 120); c.fillStyle = '#e8609e'; c.beginPath(); c.arc(90, 185, 30, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '900 34px IN'; c.fillText('♥', 90, 197); c.fillStyle = '#2fd36a'; c.beginPath(); c.arc(130, 280, 22, 0, 7); c.fill(); c.fillStyle = '#e3262f'; c.beginPath(); c.arc(50, 280, 22, 0, 7); c.fill(); }
    else if (m === 'nonet') { c.font = '900 40px IN'; c.fillStyle = '#ff5050'; c.fillText('KEIN', 90, 140); c.fillText('NETZ', 90, 190); c.font = '800 22px IN'; c.fillStyle = '#fff'; c.fillText('Unterwamberg', 90, 240); }
    else { c.fillStyle = '#2fd36a'; for (let i = 0; i < 5; i++) c.fillRect(40 + i * 22, 170 - i * 22, 16, 30 + i * 22); c.font = '900 44px IN'; c.fillText('5G', 90, 260); }
    scr.needsUpdate = true; };
  box(0.36, 0.68, 0.05, mat('#111', { r: 0.3 }), 0, 0, 0, phoneG); plane(0.33, 0.62, scr, 0, 0, 0.03, 0, phoneG, true); plane(0.33, 0.62, scr, 0, 0, -0.03, Math.PI, phoneG, true);
  scr.userData.set('mama');
  const st = { H: 7, slew: 0.18, d: 2.49, cl: 5.65, swing: 0 };
  const apply = () => { mast.scale.y = st.H; latT.repeat.set(1, st.H / 0.6); slew.position.y = st.H; slew.rotation.y = st.slew; trolley.position.set(st.d, 0.1, 0); cable.scale.y = st.cl; hook.position.y = -st.cl; trolley.rotation.z = st.swing; phoneG.rotation.y = -Math.PI / 2 - st.slew; };
  return { g, wheels, st, apply, hook, phoneG, scr, slew, set(o) { Object.assign(st, { H: 7, slew: 0.18, d: 2.49, cl: 5.65, swing: 0 }, o); apply(); } };
}
const car = makeCraneGolf();
function carAt(x, z = 0, ry = 0, o = {}) { car.g.visible = true; car.g.position.set(x, 0, z); car.g.rotation.set(0, ry, 0); car.wheels.forEach(w => w.rotation.z = -x / 0.38); car.set(o); car.g.updateMatrixWorld(true); }
const CW = (x, y, z) => car.g.localToWorld(V(x, y, z));
const hookW = () => { car.g.updateMatrixWorld(true); return car.hook.getWorldPosition(V(0, 0, 0)); };

// satellite
const sat = new THREE.Group(); scene.add(sat);
{ box(1.2, 1.2, 1.6, mat('#d8b24a', { m: 0.9, r: 0.3 }), 0, 0, 0, sat); for (const z of [-1, 1]) { box(0.06, 0.06, 1.2, mat('#999'), 0, 0, z * 1.4, sat); box(1.2, 0.05, 2.6, mat('#1d3f8f', { m: 0.4, r: 0.3 }), 0, 0, z * 3.3, sat); }
  const d = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.5, 16, 1, true), mat('#eee', { ds: true })); d.position.set(0, 0.85, 0); sat.add(d); }

// ================= CAST =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#1a8fe0', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
box(0.012, 0.012, 0.09, mat('#fafafa'), 0.25, 0.08, 0.02, jimmy.head); // Kippe hinterm Ohr
const calc = new THREE.Group(); jimmy.arms[0].add(calc); calc.position.set(0, -0.78, 0.12);
{ box(0.26, 0.04, 0.38, mat('#2a2a30'), 0, 0, 0, calc); const ct = canvasTex(260, 380, (c) => { c.fillStyle = '#2a2a30'; c.fillRect(0, 0, 260, 380); c.fillStyle = '#b8d8a0'; c.fillRect(16, 16, 228, 90); c.fillStyle = '#111'; c.font = '900 46px IN'; c.textAlign = 'right'; c.fillText('14.400 €', 236, 80);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { c.fillStyle = k === 3 ? '#e8902a' : '#5a5a62'; c.fillRect(20 + k * 58, 128 + r * 62, 48, 50); c.fillStyle = '#fff'; c.font = '800 28px IN'; c.textAlign = 'center'; c.fillText('789÷456×123−0=+'[r * 4 + k] || '', 44 + k * 58, 163 + r * 62); } });
  const p = plane(0.25, 0.37, ct, 0, 0.025, 0, 0, calc, true); p.rotation.x = -Math.PI / 2; calc.rotation.x = 1.25; }
const jMats = []; jimmy.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); jMats.push([o.material, o.material.color.clone()]); } });
const soot = (k) => jMats.forEach(([m, c]) => m.color.copy(c).lerp(new THREE.Color('#2a2622'), k));
const drive = (t) => { car.g.add(jimmy.g); sit(jimmy, -0.45, 0.62, -0.45, Math.PI / 2); jimmy.g.position.y = -0.13; jimmy.legs.rotation.x = -1.45; jimmy.arms[0].rotation.set(-1.25, 0, 0.15); jimmy.arms[1].rotation.set(-1.25, 0, -0.15); can.visible = false; calc.visible = false; glassesOn(true); jimmy.head.rotation.set(0, Math.sin(t * 2) * 0.08, 0); };
const heinz = makeHeinz();
const kalt = makeCop(true);
const kelle = new THREE.Group(); kalt.arms[1].add(kelle); kelle.position.set(0, -0.75, 0.05);
{ cyl(0.02, 0.02, 0.35, mat('#ddd'), 0, -0.15, 0, kelle, 6); const kt = canvasTex(128, 128, (c) => { c.fillStyle = '#d42020'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 40, 0, 7); c.fill(); });
  const d = plane(0.36, 0.36, kt, 0, -0.45, 0.02, 0, kelle); d.material.side = THREE.DoubleSide; }

const B1 = makeBoom(), B2 = makeBoom(), B3 = makeBoom();
const dust = makePuffs(14, '#8a8078'), smoke = makePuffs(12, '#555555'), splash = makePuffs(18, '#cfe6ff'), stones = makePuffs(12, '#d8cfc0');

// ================= HELPERS =================
const pw = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0])); return keys[keys.length - 1][1]; };
const camOpen = (x) => [[x + 7.5, 3.2, 8.5], [x - 0.5, 3.6, 0], 50];
const xOpen = (t) => -14 + t * 2.2;

// ================= FRAME =================
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true; snow.visible = false;
  WINTER(); toScene(jimmy); jimmy.g.scale.setScalar(1); soot(0); can.visible = true; calc.visible = false;
  stand(heinz, 26, -4.6, 0); heinz.g.visible = true; stand(kalt, 0, 0, 0, false); sat.visible = false;
  church.visible = true; tTop.position.set(0, 7, 1.5); tTop.rotation.set(0, 0, 0); tTop.visible = true;
  [B1, B2, B3].forEach(b => boom(b, t, -99, V(0, 0, 0))); [dust, smoke, splash, stones].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  car.scr.userData.set('mama'); let shakeT = -99, shakeA = 0.3;
  const towerGone = t > TURM;
  if (towerGone && t < S.quiz) { const k = t - TURM; if (k < 3) { tTop.position.set(-k * 3, 7 + k * 6 - k * k * 4.9, 1.5 - k * 9); tTop.rotation.set(-k * 2.5, k, k * 1.5); } else tTop.visible = false; }

  if (t < HAND) { // HOOK: Golf cabrio with a tower crane, the crane holds the phone
    const x = xOpen(t); carAt(x); drive(t);
    if (t < BAUK - 0.3) shot(t, [[0, ...camOpen(xOpen(0))], [MAMA, ...camOpen(xOpen(MAMA)).map((v, i) => i === 2 ? 46 : v)], [BAUK - 0.3, ...[CW(2.6, 1.9, 1.3).toArray(), CW(0.4, 1.75, -0.45).toArray(), 42]]]);
    else { const a = CW(4.5, 0.6, 4.5), b = CW(3.8, 0.8, 4.0); shot(t, [[BAUK - 0.3, a.toArray(), CW(-1.7, 4.5, 0).toArray(), 58], [HAND, b.toArray(), CW(-1.4, 8.2, 0).toArray(), 62]]); shakeT = BAUK; shakeA = 0.12; }
  } else if (t < KURVE) { // § 23 Abs. 1a – close on the phone in front of Jimmy
    const x = xOpen(t); carAt(x); drive(t); jimmy.head.rotation.set(0, 0, 0);
    if (t < ERL - 0.3) shot(t, [[HAND, CW(-1.5, 2.55, -1.35).toArray(), CW(0.8, 1.72, -0.4).toArray(), 40], [ERL - 0.3, CW(-1.3, 2.5, -1.25).toArray(), CW(0.8, 1.72, -0.4).toArray(), 34]]);
    else { jimmy.arms[0].rotation.set(-2.9, 0, 0.3); shot(t, [[ERL - 0.3, CW(2.1, 1.7, -0.2).toArray(), CW(0.0, 1.72, -0.45).toArray(), 44], [KURVE, CW(2.3, 1.75, -0.1).toArray(), CW(0.0, 1.72, -0.45).toArray(), 40]]); }
  } else if (t < HEINZ) { // first curve: the jib swings out and takes the church tower
    const x = pw(t, [[KURVE, 12], [TURM, 22], [HEINZ, 26]]); const ry = Math.sin(clamp((t - KURVE) / 1.2) * Math.PI) * 0.35 * (t < TURM ? 1 : 0.3);
    const sl = pw(t, [[KURVE, 0.18], [KURVE + 0.6, 0.18], [TURM - 0.05, 1.6], [HEINZ, 1.45]]); carAt(x, 0, ry, { slew: sl - ry }); drive(t);
    boom(B1, t, TURM, V(22, 9, -9.5), 3.2); puff(stones, t, TURM, V(22, 8.5, -9.5), 4); if (t > TURM) { shakeT = TURM; shakeA = 0.5; }
    if (t < TURM - 0.6) shot(t, [[KURVE, [x - 9, 2.4, 9], [x, 3, -2], 56], [TURM - 0.6, [17, 2.8, 12], [21, 6, -4], 60]]);
    else shot(t, [[TURM - 0.6, [17, 2.8, 12], [21, 6, -4], 60], [HEINZ, [16, 3.4, 13], [22, 8, -6], 62]]);
  } else if (t < FUNK) { // Heinz-Dieter hangs on the hook
    const x = pw(t, [[HEINZ, 26], [FUNK, 30]]); carAt(x, 0, 0, { slew: pw(t, [[HEINZ, 1.45], [FUNK, 0.9]]), d: 6.5, cl: 4.2, swing: Math.sin(t * 3.2) * 0.25 });
    drive(t); const hp = hookW(); stand(heinz, hp.x, hp.z, 0.3 + Math.sin(t * 2) * 0.4); heinz.g.position.y = hp.y - 3.2; flyPose(heinz); heinz.arms[0].rotation.set(-3.0, 0, 0.1); heinz.arms[1].rotation.set(-3.0, 0, -0.1); heinz.legs.rotation.x = 0.3 + Math.sin(t * 6) * 0.3;
    puff(dust, t, HEINZ - 0.1, V(26, 0.5, -4.6), 2);
    if (t < HAKEN) shot(t, [[HEINZ, [hp.x + 3.5, 3.0, hp.z + 6.5], [hp.x, 3.4, hp.z], 46], [HAKEN, [hp.x + 3.0, 3.1, hp.z + 5.5], [hp.x, 3.6, hp.z], 42]]);
    else shot(t, [[HAKEN, [hp.x + 2.4, 3.6, hp.z + 4.2], [hp.x, 4.0, hp.z], 40], [FUNK, [hp.x + 2.2, 3.8, hp.z + 3.8], [hp.x, 4.2, hp.z], 36]]);
  } else if (t < SAT) { // Funkloch – crane extends to 120 m (Heinz-Dieter included)
    const H = 7 + 113 * ease((t - AUS) / (M120 - AUS - 0.2)); carAt(30, 0, 0, { H, slew: 0.9, d: 6.5, cl: 4.2, swing: Math.sin(t * 2.4) * 0.12 }); drive(t);
    car.scr.userData.set(t < M120 - 0.5 ? 'nonet' : 'full');
    const hp = hookW(); stand(heinz, hp.x, hp.z, 0.3); heinz.g.position.y = hp.y - 3.2; flyPose(heinz); heinz.arms[0].rotation.set(-3.0, 0, 0.1); heinz.arms[1].rotation.set(-3.0, 0, -0.1); heinz.legs.rotation.x = 0.3 + Math.sin(t * 6) * 0.3;
    if (t > AUS) { scene.fog.far = 600; scene.fog.near = 200; shakeT = t - 0.05; shakeA = 0.05; }
    const pb = CW(2.4, 1.6, -0.45);
    if (t < AUS) shot(t, [[FUNK, [hp.x + 1.2, hp.y - 0.4, hp.z + 1.6], [hp.x, hp.y - 0.6, hp.z], 40], [AUS, [hp.x + 1.0, hp.y - 0.4, hp.z + 1.4], [hp.x, hp.y - 0.6, hp.z], 36]]);
    else if (t < M120 - 0.2) { camera.up.set(0, 1, 0); camera.position.set(42, 1.5, 16); camera.lookAt(hp.x, Math.max(4, hp.y * 0.75), hp.z); camera.fov = 64; camera.updateProjectionMatrix(); }
    else { setSky('#2f6fd0', '#8fc0f2', '#d8ecff'); shot(t, [[M120 - 0.2, [hp.x + 6, hp.y + 1, hp.z + 8], [hp.x, hp.y - 2, hp.z], 50], [SAT, [hp.x + 5, hp.y + 1.2, hp.z + 7], [hp.x, hp.y - 2, hp.z], 46]]); }
  } else if (t < KALT) { // satellite crashes into the jib, falls into the Dorfteich
    carAt(30, 0, 0, { H: 120, slew: 0.9, d: 6.5, cl: 4.2, swing: Math.sin(t * 2.4) * 0.12 + (t > SAT + 0.5 ? Math.sin((t - SAT) * 9) * 0.4 * Math.exp(-(t - SAT)) : 0) }); drive(t); car.scr.userData.set('full');
    const hp = hookW(); stand(heinz, hp.x, hp.z, 0.3); heinz.g.position.y = hp.y - 3.2; flyPose(heinz); heinz.arms[0].rotation.set(-3.0, 0, 0.1); heinz.arms[1].rotation.set(-3.0, 0, -0.1);
    scene.fog.far = 600; scene.fog.near = 200;
    const tip = CW(-1.7, 0.85 + 120.3, 0).add(V(Math.cos(0.9) * 7, 0, -Math.sin(0.9) * 7));
    if (t < TEICH - 0.35) { setSky('#2f6fd0', '#8fc0f2', '#d8ecff'); sat.visible = true; const hitT = SAT + 0.3;
      if (t < hitT) { const k = (hitT - t); sat.position.set(tip.x + k * 28, tip.y + k * 4, tip.z - k * 6); sat.rotation.set(t * 0.6, t * 0.4, 0); }
      else { const k = t - hitT; sat.position.set(tip.x - k * 3, tip.y - k * k * 9.8 * 2, tip.z + k * 2); sat.rotation.set(t * 4, t * 3, t * 2); }
      boom(B2, t, SAT + 0.3, tip, 3.5); if (t > SAT + 0.3) { shakeT = SAT + 0.3; shakeA = 0.5; }
      shot(t, [[SAT, [tip.x + 9, tip.y + 2, tip.z + 12], [tip.x + 3, tip.y - 1, tip.z], 52], [TEICH - 0.35, [tip.x + 7, tip.y + 2, tip.z + 11], [tip.x - 2, tip.y - 6, tip.z], 56]]); }
    else { // splash
      sat.visible = true; const k = clamp((t - TEICH) / 0.25); sat.position.set(POND.x, lerp(9, 0.4, k), POND.z); sat.rotation.set(0.5, 0.8, 0.3);
      puff(splash, t, TEICH, V(POND.x, 0.5, POND.z), 5); boom(B3, t, TEICH, V(POND.x, 0.3, POND.z), 1.4); shakeT = TEICH; shakeA = 0.35;
      shot(t, [[TEICH - 0.35, [POND.x - 9, 2.2, POND.z + 7], [POND.x, 1.5, POND.z], 52], [KALT, [POND.x - 8, 2.0, POND.z + 6.5], [POND.x, 1.0, POND.z], 48]]); }
  } else if (t < RECH - 1.6) { // Kaltenbach pulls him over: phone correct
    const x = pw(t, [[KALT, 38], [KALT + 1.4, 44]]); carAt(x, 0, 0, { H: 120, slew: 0.9, d: 6.5, cl: 4.2 }); drive(t); car.scr.userData.set('full'); stand(heinz, 0, 0, 0, false);
    sat.visible = true; sat.position.set(POND.x, 0.4, POND.z); sat.rotation.set(0.5, 0.8, 0.3);
    kalt.g.visible = true; stand(kalt, 48, 2.2, -Math.PI / 2 + 0.3); kalt.arms[1].rotation.set(-2.6 + Math.sin(t * 5) * 0.25 * (t < 30.2 ? 1 : 0), 0, 0); kalt.head.rotation.y = 0.2;
    if (t < KORR - 0.3) shot(t, [[KALT, [52, 1.8, 6.5], [45, 1.4, 0.5], 48], [KORR - 0.3, [51, 1.7, 5.5], [45.5, 1.5, 0.8], 44]]);
    else { kalt.arms[1].rotation.set(-0.3, 0, 0); kalt.arms[0].rotation.set(-1.6, 0, 0.3); shot(t, [[KORR - 0.3, [47.0, 2.4, -1.2], [44.4, 1.72, -0.45], 42], [RECH - 1.6, [46.6, 2.3, -1.4], [44.4, 1.72, -0.45], 38]]); }
  } else if (t < DURCH) { // Taschenrechner
    carAt(44, 0, 0, { H: 120, slew: 0.9, d: 6.5, cl: 4.2 }); drive(t); car.scr.userData.set('full'); stand(heinz, 0, 0, 0, false);
    calc.visible = true; jimmy.arms[0].rotation.set(-1.25, 0.5, 0.35); jimmy.head.rotation.set(0.45, -0.25, 0); glassesOn(false);
    kalt.g.visible = true; stand(kalt, 45.2, -1.9, -0.4); kalt.torso.rotation.x = 0.35; kalt.head.rotation.x = 0.2; kalt.arms[1].rotation.set(-0.5, 0, 0);
    if (t < VERB - 0.2) shot(t, [[RECH - 1.6, [45.6, 2.6, 1.4], [43.9, 1.45, -0.35], 44], [VERB - 0.2, [45.3, 2.5, 1.1], [43.9, 1.4, -0.35], 40]]);
    else { shot(t, [[VERB - 0.2, [47.5, 2.0, 3.5], [44.6, 1.7, -1.0], 46], [DURCH, [47.0, 2.0, 3.1], [44.6, 1.7, -1.0], 42]]); kalt.torso.rotation.x = 0; kalt.arms[1].rotation.set(-2.7, 0, 0); kalt.head.rotation.x = 0; shakeT = VERB; shakeA = 0.15; }
  } else if (t < S.quiz) { // Durchgefallen: Jimmy sooty in front of the chaos
    carAt(44, 0, 0, { H: 120, slew: 0.9, d: 6.5, cl: 4.2 }); car.scr.userData.set('full'); stand(heinz, 0, 0, 0, false);
    toScene(jimmy); stand(jimmy, 44, 2.6, 0.15); glassesOn(false); can.visible = true; jimmy.arms[1].rotation.set(-1.1, 0, -0.15); soot(clamp((t - DURCH) / 0.3) * 0.85);
    puff(smoke, t, DURCH, V(44, 2.5, 0), 3.5); puff(dust, t, DURCH + 1.2, V(43, 1.5, 0), 3); boom(B2, t, DURCH - 0.1, V(42, 1.5, -1.5), 2.5); shakeT = DURCH; shakeA = 0.3;
    shot(t, [[DURCH, [44.4, 1.9, 7.6], [44, 1.6, 1.5], 40], [S.quiz, [44.4, 1.8, 6.8], [44, 1.6, 1.5], 34]]);
  } else { // QUIZ: back to the opening shot (loop)
    const x = xOpen(0) - 2.2 * clamp(TIM.total - t, 0, 1); carAt(x); drive(t); church.visible = true; tTop.visible = true;
    shot(t, [[S.quiz, ...camOpen(x)], [TIM.total, ...camOpen(xOpen(0))]]);
  }
  sun.target.position.set(camera.position.x, 0, camera.position.z - 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18);
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= BUSSGELD-ZÄHLER =================
const FINES = [[0, '0 €', 0], [EUR, '100 €', 1], [ERL, '0 €', 0], [TURM, '2,4 MIO €', 0], [HAKEN, '3,1 MIO €', 0], [M120, '9 MIO €', 0], [SAT + 0.3, '140 MIO €', 0], [KORR, '0 €', 0], [EUR2, '100 €', 1]];
function fineBox(t) {
  let i = 0; while (i < FINES.length - 1 && t >= FINES[i + 1][0]) i++; const f = FINES[i]; const k = clamp((t - f[0]) / 0.3); const sc = i > 0 && k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1;
  const green = (t >= ERL && t < TURM) || (t >= KORR && t < EUR2);
  return `<div style="position:absolute;right:24px;top:318px;background:rgba(15,15,18,.9);border:3px solid ${green ? '#2fd36a' : '#ffd21a'};border-radius:12px;padding:6px 14px 8px;text-align:right;transform-origin:right top;transform:scale(${sc});box-shadow:0 4px 14px rgba(0,0,0,.5)">
  <div style="font:800 12px IN;letter-spacing:1.5px;color:#bbb">BUSSGELD</div><div style="font:36px/1.1 AB;color:${green ? '#2fd36a' : '#ffd21a'}">${f[1]}</div><div style="font:800 13px IN;color:#fff;margin-top:2px">PUNKTE: ${f[2]}</div></div>`;
}

function ov(t) {
  const o = makeOverlay();
  o.h.push(fineBox(t));
  o.chip(t, 0.0, MAMA, 'UNTERWAMBERG', '🥙 ZUM DÖNER', { top: 330 });
  o.chip(t, MAMA, BAUK, 'ANRUF', '📞 MAMA', { cls: 'red', top: 330 });
  o.chip(t, BAUK, HAND, 'HANDYHALTERUNG', '🏗️ BAUKRAN, 40 t', { cls: 'yel', top: 330, size: 26 });
  o.para(t, HAND + 0.1, ERL - 0.1, '§ 23 Abs. 1a StVO (sinngemäß)', 'HANDY AM STEUER', 'Nicht in die Hand nehmen. Sonst 100 € + 1 Punkt. In einer Halterung bedienen: erlaubt.', { top: 450 });
  o.stamp(t, ERL, KURVE, 'ERLAUBT', { left: 170, top: 560, size: 70, green: true });
  o.chip(t, TURM, HEINZ, 'KIRCHTURM', '⛪ WEG', { cls: 'red', top: 330 });
  o.chip(t, HAKEN, FUNK, 'AM HAKEN', '🪝 HEINZ-DIETER', { cls: 'yel', top: 330 });
  o.chip(t, FUNK, M120, 'EMPFANG', '📵 FUNKLOCH', { cls: 'red', top: 330 });
  o.chip(t, M120, SAT, 'KRANHÖHE', '📶 120 METER', { top: 330 });
  o.chip(t, FAELLT, KALT, 'SATELLIT', '🛰️ IM DORFTEICH', { cls: 'red', top: 330 });
  o.stamp(t, KORR, RECH - 1.6, 'HANDY: KORREKT', { left: 80, top: 560, size: 52, green: true });
  o.chip(t, RECH - 1.6, RECH, 'KRANMIETE', '🧮 14.400 €', { cls: 'yel', top: 330 });
  o.para(t, RECH, VERB - 0.1, 'BGH, 4 StR 526/19 (sinngemäß)', 'TASCHENRECHNER', 'Auch ein Taschenrechner ist ein elektronisches Gerät. In der Hand am Steuer: 100 € + 1 Punkt.', { top: 450 });
  o.stamp(t, VERB, DURCH, 'VERBOTEN', { left: 150, top: 560, size: 64 });
  o.stamp(t, DF, S.quiz, 'DURCHGEFALLEN #88', { left: 70, top: 540, size: 46 });
  o.quiz(t, S.quiz, 'Was ist am Steuer auch verboten?', ['Ein Baukran.', 'Ein Taschenrechner.', 'Ein Döner.', 'Ein Kirchturm.'], QA, QA[3] + 1.6);
  finishOverlay(t, o, [BAUK - 0.3, HAND, ERL - 0.3, KURVE, TURM - 0.6, HEINZ, HAKEN, FUNK, AUS, M120 - 0.2, SAT, TEICH - 0.35, KALT, KORR - 0.3, RECH - 1.6, VERB - 0.2, DURCH, S.quiz], [TURM, SAT + 0.3, TEICH, VERB, DURCH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
