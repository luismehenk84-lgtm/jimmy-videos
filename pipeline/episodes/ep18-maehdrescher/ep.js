// ================= EPISODE 087: Mähdrescher (§ 7 32. BImSchV: Rasenmäher in Wohngebieten an Sonn- und Feiertagen ganztägig verboten; Bußgeld bis 50.000 € nach § 62 BImSchG) =================
RED = new Set(['advent', '7', 'mähdrescher', 'sonntag', 'verboten', 'ganztägig', '50000', '50.000', 'euro', '112', 'dezibel', 'schnauzer', 'stroh', 'hecke', 'sportplatz', 'weihnachtsmarkt', '400', 'strohballen', 'weg', 'montag', 'erlaubt', '30', 'zentimeter', 'schnee', 'durchgefallen', '87']);
const JIM = 2.9, MAEH = 6.12, RAS = 7.64, VERB = 9.24, GANZ = 11.02, EUR = 12.44, HZ = 15.22, DB = 16.38, SCHN = 19.06, STROH = 20.32,
  HECKE = 22.62, SPORT = 23.88, WM = 26.0, BAL = 26.72, BALL = 27.74, SONN = 30.52, SOT = 31.98, WEG = 32.46, MON = 34.66, ERL = 37.2,
  SCHNEE = 38.58, CM = 40.22, SCHNEE2 = 41.3, DURCH = 42.6, DF = 43.6, ZUM = 45.3;
const QA = [51.82, 53.86, 56.82, 59.54];

// ================= SET: verschneites Unterwamberg =================
iss.visible = false; lane.visible = false;
scene.add(sun.target);
const WINTER = () => { setSky('#7fa2cc', '#c3d3e6', '#eaf0f6'); hemi.intensity = 1.5; sun.intensity = 1.9; groundM.color.set('#eef3f8'); scene.fog.near = 60; scene.fog.far = 200; };
house(0, -16, '#e8d8b8', '#8a3b2a', Math.PI, 8, 6, 3.6); // Jimmy
house(17, -16, '#cfe0d0', '#3b4a6a', Math.PI, 7, 6, 3.6); // Heinz-Dieter
house(-17, -16, '#e6c9c9', '#5a3a2a', Math.PI);
house(-8, 13, '#d8d0e8', '#7a2a2a', 0); house(9, 13, '#f0e2c0', '#4a4a4a', 0); house(30, 13, '#d0e0e8', '#7a3b2a', 0); house(-28, 13, '#e8e0d0', '#3b4a6a', 0);
tree(-24, -8, 1.1); tree(24, 9, 1.0); tree(40, -12, 1.2); tree(-12, 8, 0.9);
// snow caps on village roofs/trees are implied by winter palette; fence of Jimmy's garden
const fenceM = mat('#8a6a48');
for (let x = -8; x <= 8; x += 1) { box(0.08, 0.9, 0.08, fenceM, x, 0.45, -4.8); }
box(16, 0.07, 0.05, fenceM, 0, 0.75, -4.8); box(16, 0.07, 0.05, fenceM, 0, 0.35, -4.8);
// Hecke between the gardens
const hedge = []; for (let i = 0; i < 8; i++) { const h = box(0.9, 1.6, 0.95, mat('#2f5f2a', { flat: true }), 11, 0.8, -12 + i * 1.0); hedge.push({ m: h, z: -12 + i * 1.0 }); }
// Sportplatz goal
const goal = new THREE.Group(); scene.add(goal); { const w = mat('#f4f4f4'); box(0.15, 2.4, 0.15, w, 0, 1.2, -3.6, goal); box(0.15, 2.4, 0.15, w, 0, 1.2, 3.6, goal); box(0.15, 0.15, 7.35, w, 0, 2.4, 0, goal); }
const GOALP = V(23, 0, -8.5);
// Weihnachtsmarkt huts
const huts = []; const hutCols = ['#8a4a2a', '#a0522d', '#7a3b22', '#94603a'];
for (let i = 0; i < 4; i++) { const g = new THREE.Group(); scene.add(g); box(2.2, 2.0, 2.0, mat(hutCols[i]), 0, 1.0, 0, g); const r = box(2.6, 0.25, 2.5, mat('#f4f6fa'), 0, 2.15, 0, g); r.rotation.x = 0.15;
  for (let k = 0; k < 6; k++) box(0.08, 0.08, 0.08, mat(['#ff3030', '#ffd21a', '#30c0ff'][k % 3], { e: ['#ff3030', '#ffd21a', '#30c0ff'][k % 3], ei: 1.2 }), -1.0 + k * 0.4, 1.95, 1.05, g);
  const sTex = canvasTex(256, 64, (c) => { c.fillStyle = '#fff4d8'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#7a1a1a'; c.font = '900 34px IN'; c.textAlign = 'center'; c.fillText(['GLÜHWEIN', 'BRATWURST', 'LEBKUCHEN', 'MANDELN'][i], 128, 45); });
  plane(2.0, 0.5, sTex, 0, 1.6, 1.01, 0, g); huts.push({ g, x0: 32 + i * 2.8, z0: -7.5 - (i % 2) * 2.4 }); }
// Calendar sheets (Sonntag / Montag)
function calTex(day, num) { return canvasTex(512, 660, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 512, 660); c.fillStyle = day === 'SONNTAG' ? '#d7262e' : '#1d3f8f'; c.fillRect(0, 0, 512, 150);
  c.fillStyle = '#fff'; c.font = '900 80px IN'; c.textAlign = 'center'; c.fillText('DEZEMBER', 256, 105); c.fillStyle = day === 'SONNTAG' ? '#d7262e' : '#111'; c.font = '900 330px IN'; c.fillText(num, 256, 470); c.font = '900 78px IN'; c.fillText(day, 256, 590);
  c.fillStyle = '#555'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(40 + i * 54, 20, 9, 0, 7); c.fill(); } }); }
function makeCal(tex) { const g = new THREE.Group(); scene.add(g); const inner = new THREE.Group(); g.add(inner); plane(7, 9, tex, 0, 4.5, 0, 0, inner, true); box(7.2, 0.3, 0.3, mat('#333'), 0, 9.05, 0, inner); g.rotation.y = -Math.PI / 2; return { g, inner }; }
const calSo = makeCal(calTex('SONNTAG', '13')), calMo = makeCal(calTex('MONTAG', '14'));
const CALX = 66, CALZ = -8;

// ================= MÄHDRESCHER (new spectacle prop) =================
function makeCombine() {
  const g = new THREE.Group(); scene.add(g);
  const green = mat('#2f8f3a', { r: 0.4, m: 0.3 }), yel = mat('#f2c014', { r: 0.4, m: 0.3 }), dark = mat('#1a1a1e'), glass = mat('#9fc3e0', { r: 0.05, m: 0.3, t: 0.75 });
  box(5.2, 2.6, 2.6, green, -0.6, 2.4, 0, g); // body
  box(2.4, 1.2, 2.4, green, -1.4, 4.2, 0, g); // grain tank
  box(1.8, 0.2, 2.0, dark, 1.3, 3.8, 0, g); box(1.7, 1.6, 1.9, glass, 1.3, 4.7, 0, g); box(1.9, 0.15, 2.1, green, 1.3, 5.55, 0, g); // cab
  const sideT = canvasTex(512, 128, (c) => { c.fillStyle = '#2f8f3a'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#f2c014'; c.fillRect(0, 96, 512, 14); c.fillStyle = '#fff'; c.font = 'italic 900 64px IN'; c.textAlign = 'center'; c.fillText('JIMMY 3000', 256, 75); });
  plane(4.8, 1.2, sideT, -0.6, 2.6, 1.31, 0, g); plane(4.8, 1.2, sideT, -0.6, 2.6, -1.31, Math.PI, g);
  // unloading auger
  const aug = cyl(0.18, 0.18, 4.5, yel, -1.4, 4.9, -2.2, g, 10); aug.rotation.x = Math.PI / 2; aug.position.z = -2.4;
  // feeder + header
  box(1.6, 1.0, 1.4, green, 2.6, 1.4, 0, g);
  const header = new THREE.Group(); header.position.set(3.8, 0.7, 0); g.add(header);
  box(1.2, 0.5, 6.2, yel, 0, 0, 0, header); box(0.1, 0.9, 6.2, yel, -0.6, 0.35, 0, header); for (const z of [-3.1, 3.1]) box(1.3, 1.0, 0.1, yel, 0, 0.3, z, header);
  for (let i = 0; i < 16; i++) { const tth = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.5, 4), mat('#ccc', { m: 0.8 })); tth.rotation.z = -Math.PI / 2; tth.position.set(0.8, -0.15, -2.9 + i * 0.39); header.add(tth); }
  const reel = new THREE.Group(); reel.position.set(0.5, 1.2, 0); header.add(reel);
  cyl(0.08, 0.08, 6.0, mat('#888', { m: 0.7 }), 0, 0, 0, reel, 8).rotation.x = Math.PI / 2;
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const bar = cyl(0.05, 0.05, 6.0, mat('#d42020'), Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0, reel, 6); bar.rotation.x = Math.PI / 2; for (const z of [-2.5, 0, 2.5]) { const s = box(0.05, 0.7, 0.05, mat('#888'), Math.cos(a) * 0.35, Math.sin(a) * 0.35, z, reel); s.rotation.z = a - Math.PI / 2; } }
  const wheels = []; for (const [x, r, z] of [[1.4, 1.2, 1.55], [1.4, 1.2, -1.55], [-2.4, 0.75, 1.4], [-2.4, 0.75, -1.4]]) { const wg = new THREE.Group(); wg.position.set(x, r, z); g.add(wg); const w = cyl(r, r, 0.7, dark, 0, 0, 0, wg, 16); w.rotation.x = Math.PI / 2; const h = cyl(r * 0.45, r * 0.45, 0.72, yel, 0, 0, 0, wg, 8); h.rotation.x = Math.PI / 2; wheels.push({ wg, r }); }
  box(0.5, 0.8, 1.4, dark, -3.3, 2.0, 0, g); // straw chute
  const beacon = box(0.2, 0.2, 0.2, mat('#ff8a00', { e: '#ff8a00', ei: 1 }), 1.3, 5.75, 0.7, g);
  return { g, reel, wheels, beacon, header, spin: (d) => wheels.forEach(w => w.wg.rotation.z = -d / w.r), run: (t) => { reel.rotation.z = -t * 5; beacon.material.emissiveIntensity = Math.sin(t * 12) > 0 ? 2 : 0.2; } };
}
const cb = makeCombine(); const ROOF = 5.63;
function cbAt(x, z = -8.5, ry = 0, y = 0) { cb.g.visible = true; cb.g.position.set(x, y, z); cb.g.rotation.set(0, ry, 0); cb.spin(x); }
const chuteW = () => { cb.g.updateMatrixWorld(true); return cb.g.localToWorld(V(-3.6, 2.2, 0)); };
const snowJet = makeStream(70), strawJet = makeStream(60); strawJet[0].material.color.set('#e8c45a');
// straw bales
const baleM = mat('#e2bb55', { r: 0.95 }), bales = [];
for (let i = 0; i < 60; i++) { const b = cyl(0.65, 0.65, 1.2, baleM, 0, 0, 0, scene, 14); b.rotation.x = Math.PI / 2; const gb = new THREE.Group(); scene.add(gb); gb.add(b); b.position.set(0, 0, 0); bales.push({ g: gb, b, x0: 14 + (i % 15) * 3.2 + rnd(i) * 2, z: -3.4 + rnd(i + 9) * 6.8 + (i % 2) * 0.3, row: Math.floor(i / 15) }); }
const bigBale = new THREE.Group(); scene.add(bigBale); { const b = cyl(0.9, 0.9, 1.6, baleM, 0, 0, 0, bigBale, 16); b.rotation.x = Math.PI / 2;
  const so = canvasTex(256, 256, (c) => { c.fillStyle = '#e2bb55'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#d7262e'; c.font = '900 120px IN'; c.textAlign = 'center'; c.fillText('SO', 128, 170); }); plane(1.5, 1.5, so, 0, 0, 0.81, 0, bigBale); }
// snow cut-away (30 cm) + Zollstock
const cut = new THREE.Group(); scene.add(cut);
{ box(3, 0.3, 1.6, mat('#f6f9ff', { r: 0.95 }), 0, 0.15, 0, cut); box(3, 0.05, 1.6, mat('#3f7d35'), 0, -0.02, 0, cut);
  for (let i = 0; i < 14; i++) { const bl = box(0.02, 0.06 + rnd(i) * 0.04, 0.02, mat('#4f9a3a'), -1.4 + i * 0.2, 0.03, 0.81, cut); }
  const zs = canvasTex(64, 512, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 64, 512); c.fillStyle = '#111'; for (let i = 0; i < 30; i++) c.fillRect(0, 512 - i * 17, i % 5 ? 18 : 34, 3); c.font = '900 22px IN'; c.save(); c.translate(52, 300); c.rotate(-Math.PI / 2); c.fillText('30 cm', 0, 0); c.restore(); });
  plane(0.08, 0.6, zs, 0.5, 0.3, 0.82, 0, cut); }

// ================= CAST =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#f2d21a', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
const kippe = box(0.012, 0.012, 0.09, mat('#fafafa'), 0.25, 0.08, 0.02, jimmy.head); // Kippe hinterm Ohr
const swig = (t) => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
const onRoof = (ry = 0.6) => { cb.g.add(jimmy.g); stand(jimmy, 1.3, 0, ry); jimmy.g.position.y = ROOF; };
// soot (Jimmy rußgeschwärzt)
const jMats = []; jimmy.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); jMats.push([o.material, o.material.color.clone()]); } });
const soot = (k) => jMats.forEach(([m, c]) => m.color.copy(c).lerp(new THREE.Color('#2a2622'), k));
const heinz = makeHeinz();
const meter = new THREE.Group(); heinz.arms[1].add(meter); meter.position.set(0, -0.8, 0.18);
{ box(0.22, 0.34, 0.08, mat('#333'), 0, 0, 0, meter); const mt = canvasTex(160, 100, (c) => { c.fillStyle = '#b8f0a0'; c.fillRect(0, 0, 160, 100); c.fillStyle = '#111'; c.font = '900 50px IN'; c.textAlign = 'center'; c.fillText('112', 80, 58); c.font = '800 24px IN'; c.fillText('dB', 80, 90); }); plane(0.18, 0.12, mt, 0, 0.06, 0.045, 0, meter, true); box(0.03, 0.2, 0.03, mat('#999', { m: 0.8 }), 0, 0.27, 0, meter); }
const strawStache = new THREE.Group(); heinz.head.add(strawStache); strawStache.position.set(0, -0.08, 0.27);
for (let i = 0; i < 9; i++) { const s = box(0.015, 0.2 + rnd(i) * 0.12, 0.015, mat('#e8c45a'), -0.12 + i * 0.03, -0.05, 0, strawStache); s.rotation.z = (i - 4) * 0.12; }

const B1 = makeBoom(), B2 = makeBoom(), B3 = makeBoom();
const strawP = makePuffs(16, '#e8c45a'), smoke = makePuffs(12, '#555555'), snowP = makePuffs(16, '#ffffff');

// ================= HELPERS =================
const pw = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0])); return keys[keys.length - 1][1]; };
const GZ = -8.5; // garden lane
const camOpen = [[-20, 7.5, 11], [-3, 3.4, GZ], 46];

// ================= FRAME =================
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true; snow.visible = false;
  WINTER(); toScene(jimmy); stand(jimmy, 0, 0, 0, false); glassesOn(false); can.visible = true; soot(0);
  stand(heinz, 9.2, -6.2, -Math.PI / 2); meter.visible = false; strawStache.visible = false; heinz.g.visible = true;
  hedge.forEach(h => { h.m.visible = true; h.m.position.set(11, 0.8, h.z); h.m.rotation.set(0, 0, 0); });
  goal.visible = true; goal.position.copy(GOALP); goal.rotation.set(0, 0, 0);
  huts.forEach(h => { h.g.visible = true; h.g.position.set(h.x0, 0, h.z0); h.g.rotation.set(0, 0, 0); });
  calSo.g.visible = false; calMo.g.visible = false; bigBale.visible = false; cut.visible = false;
  bales.forEach(b => b.g.visible = false);
  [B1, B2, B3].forEach(b => boom(b, t, -99, V(0, 0, 0))); [strawP, smoke, snowP].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  blowStream(snowJet, t, V(0, 0, 0), V(0, 0, 0), 1, 1, false); blowStream(strawJet, t, V(0, 0, 0), V(0, 0, 0), 1, 1, false);
  cb.run(t); let shakeT = -99, shakeA = 0.35; let flashK = 0;
  const jet = (arr, len = 9) => blowStream(arr, t, chuteW(), V(-0.8, 0.6, 0).normalize(), len, 1.8, true);

  if (t < RAS) { // HOOK: combine mows the snowed-in garden, snow fountain
    cbAt(-6 + t * 0.5); onRoof(0.5); swig(t); glassesOn(t > JIM + 0.4); jet(snowJet, 10);
    if (t > MAEH) { puff(snowP, t, MAEH, V(cb.g.position.x + 4, 0.6, GZ), 4); shakeT = MAEH; shakeA = 0.25; }
    if (t < JIM) shot(t, [[0, ...camOpen], [JIM, [-18.5, 7.0, 10], [-2.5, 3.6, GZ], 42]]);
    else if (t < MAEH) { const c = cb.g.position; shot(t, [[JIM, [c.x + 5.8, 7.9, GZ + 5.8], [c.x + 1.3, 6.9, GZ], 38], [MAEH, [c.x + 5.2, 7.8, GZ + 5.2], [c.x + 1.3, 6.9, GZ], 34]]); }
    else { const c = cb.g.position; shot(t, [[MAEH, [c.x + 11, 1.2, GZ + 5], [c.x + 2, 2.5, GZ], 50], [RAS, [c.x + 10, 1.0, GZ + 6], [c.x + 1, 3.2, GZ], 52]]); }
  } else if (t < HZ) { // § 7 32. BImSchV
    const x = -6 + RAS * 0.5 + (t - RAS) * 0.45; cbAt(x); onRoof(0.5); swig(t); glassesOn(true); jet(snowJet, 10); letItSnow(t, V(x, 0, GZ), 25);
    if (t > VERB) { boom(B1, t, VERB, V(x - 5, 1, GZ), 1.6); }
    if (t < VERB) shot(t, [[RAS, [x - 4, 14, GZ + 14], [x, 1.5, GZ], 46], [VERB, [x - 3, 13, GZ + 13], [x, 1.5, GZ], 44]]);
    else if (t < EUR) shot(t, [[VERB, [x + 9, 2.2, GZ + 8], [x, 3, GZ], 44], [EUR, [x + 8, 2.0, GZ + 7], [x, 3.2, GZ], 40]]);
    else shot(t, [[EUR, [x + 5.8, 7.9, GZ + 5.8], [x + 1.3, 6.9, GZ], 38], [HZ, [x + 5.2, 7.8, GZ + 5.2], [x + 1.3, 6.9, GZ], 34]]);
  } else if (t < HECKE - 0.48) { // Heinz-Dieter measures; header eats his moustache
    const x = pw(t, [[HZ, -6 + RAS * 0.5 + (HZ - RAS) * 0.45], [SCHN, 4.6], [HECKE - 0.48, 5.0]]); cbAt(x); onRoof(0.5); swig(t); glassesOn(true); jet(strawJet, 8);
    meter.visible = true; heinz.arms[1].rotation.set(-1.4, 0, 0.1); heinz.head.rotation.y = 0;
    strawStache.visible = t > SCHN + 0.15; puff(strawP, t, SCHN, V(8.8, 1.7, -6.2), 2.5);
    if (t > SCHN) { heinz.arms[0].rotation.set(-0.3, 0, 0.5); }
    if (t < SCHN - 0.6) shot(t, [[HZ, [5.8, 2.3, -1.6], [9.2, 1.7, -6.2], 38], [DB, [6.4, 2.2, -2.4], [9.2, 1.7, -6.2], 32], [SCHN - 0.6, [6.6, 2.1, -2.8], [9.2, 1.75, -6.2], 30]]);
    else shot(t, [[SCHN - 0.6, [3, 4.5, 1.5], [7.5, 1.6, -7], 50], [SCHN + 0.5, [6.0, 2.4, -2.0], [9.2, 1.7, -6.2], 34], [HECKE - 0.48, [6.6, 2.2, -2.8], [9.2, 1.75, -6.2], 28]]);
    if (t > SCHN) { shakeT = SCHN; shakeA = 0.12; }
  } else if (t < BAL) { // hedge, Sportplatz, Weihnachtsmarkt
    const x = pw(t, [[HECKE - 0.48, 5.0], [HECKE, 7.2], [SPORT, 18.2], [WM, 28.2], [BAL, 32]]); cbAt(x); onRoof(0.3); glassesOn(true); jimmy.arms[0].rotation.set(-2.6, 0, 0.3); swig(t); jet(strawJet, 9);
    stand(heinz, 0, 0, 0, false);
    hedge.forEach((h, i) => { const k = t - HECKE; if (k > 0) { h.m.position.set(11 + k * 6, 0.8 + k * 8 - k * k * 6, h.z + (i - 4) * k * 2); h.m.rotation.set(k * 5, k * 3, 0); } });
    puff(strawP, t, HECKE, V(11, 1, GZ), 4); boom(B1, t, HECKE, V(11, 0.8, GZ), 2);
    { const k = t - SPORT; if (k > 0) { goal.position.set(GOALP.x + k * 9, k * 14 - k * k * 5, GOALP.z); goal.rotation.set(k * 3, 0, k * 4); } } boom(B2, t, SPORT, V(23, 0.8, GZ), 2.5);
    huts.forEach((h, i) => { const k = t - WM - i * 0.06; if (k > 0) { h.g.position.set(h.x0 + k * 7, k * 16 - k * k * 6, h.z0 + (i - 1.5) * k * 4); h.g.rotation.set(k * 2, k * 3, k * 1.5); } });
    boom(B3, t, WM, V(33, 1, GZ), 4.5); if (t > HECKE) { shakeT = t > WM ? WM : t > SPORT ? SPORT : HECKE; shakeA = t > WM ? 0.6 : 0.3; }
    if (t < SPORT - 0.3) shot(t, [[HECKE - 0.48, [21, 5, 6], [9, 2.5, GZ], 52], [SPORT - 0.3, [22, 5.2, 6.5], [12, 2.5, GZ], 52]]);
    else if (t < WM - 0.3) shot(t, [[SPORT - 0.3, [33, 5, 6], [21, 2.5, GZ], 52], [WM - 0.3, [34, 5.2, 6.5], [24, 2.5, GZ], 52]]);
    else shot(t, [[WM - 0.3, [48, 6, 9], [32, 3, GZ], 56], [BAL, [50, 7, 11], [32, 5, GZ], 58]]);
  } else if (t < SONN) { // 400 Strohballen roll through the village
    const k = t - BAL; stand(heinz, 0, 0, 0, false);
    bales.forEach((b, i) => { b.g.visible = true; const x = b.x0 + b.row * 12 - k * 11 - (BALL - BAL > 0 && t < BALL ? 0 : 0); b.g.position.set(x, 0.65 + Math.abs(Math.sin(k * 6 + i)) * 0.25, b.z); b.b.rotation.set(Math.PI / 2, 0, 0); b.g.rotation.set(0, 0, k * 11 / 0.65); });
    // Heinz-Dieter balancing on one bale
    const hb = bales[7]; heinz.g.visible = true; stand(heinz, hb.g.position.x, hb.z, -Math.PI / 2); heinz.g.position.y = 1.32; walk(heinz, t * 1.5); heinz.arms[0].rotation.set(0, 0, -1.3); heinz.arms[1].rotation.set(0, 0, 1.3); strawStache.visible = true;
    cbAt(70 - k * 9, 0, Math.PI); onRoof(0.3); glassesOn(true); jimmy.arms[0].rotation.set(-2.6, 0, 0.3); swig(t); jet(strawJet, 10);
    shakeT = t - 0.05; shakeA = 0.06;
    if (t < BALL) shot(t, [[BAL, [-2, 0.9, 1.5], [20, 1.4, 0], 52], [BALL, [-2.5, 0.9, 1.6], [20, 1.6, 0], 52]]);
    else shot(t, [[BALL, [-6, 9, 9], [12, 0.8, 0], 50], [SONN, [-8, 11, 11], [12, 0.8, 0], 52]]);
  } else if (t < MON) { // mows the Sunday away
    village.visible = false; calSo.g.visible = true; calSo.g.position.set(CALX, 0, CALZ);
    const x = pw(t, [[SONN, 48], [SOT, 60.2], [MON, 64]]); cbAt(x, CALZ); onRoof(0.3); glassesOn(true); swig(t); jet(strawJet, 9);
    const ke = clamp((t - SOT) / 0.6); calSo.inner.scale.set(1, 1 - ke, 1); calSo.g.visible = ke < 1;
    puff(strawP, t, SOT, V(CALX, 2, CALZ), 5); boom(B1, t, WEG, V(CALX - 1, 1, CALZ), 4); if (t > SOT) { shakeT = WEG; shakeA = 0.5; }
    if (t > WEG) { bigBale.visible = true; const k = t - WEG; bigBale.position.set(x - 4 - k * 5, 1.2 + k * 6 - k * k * 3.2, CALZ + 2); bigBale.rotation.set(0, 0.4, k * 4); }
    if (t > WEG + 0.6) { const n = clamp((t - WEG - 0.6) / 1.0); const d = Math.sin(n * Math.PI); setSky(lc('#7fa2cc', '#05060f', d), lc('#c3d3e6', '#0b0c1c', d), lc('#eaf0f6', '#1a1220', d)); hemi.intensity = 1.5 - d * 1.2; sun.intensity = 1.9 - d * 1.7; if (d > 0.3) placeStars(camera.position, 400, d); flashK = 0; }
    if (t < SOT - 0.3) shot(t, [[SONN, [40, 3, CALZ + 10], [60, 4, CALZ], 50], [SOT - 0.3, [44, 3, CALZ + 9], [62, 4.5, CALZ], 50]]);
    else shot(t, [[SOT - 0.3, [54, 2.5, CALZ + 12], [64, 4, CALZ], 52], [MON, [52, 3, CALZ + 14], [64, 4, CALZ], 54]]);
  } else if (t < SCHNEE) { // Montag, 7 Uhr: erlaubt
    village.visible = false; calMo.g.visible = true; calMo.g.position.set(CALX + 4, 0, CALZ); const kp = eob(clamp((t - MON) / 0.4)); calMo.inner.scale.set(1, kp, 1);
    cbAt(64, CALZ); onRoof(-0.9); glassesOn(true); jimmy.arms[0].rotation.set(-2.9, 0, 0.2); jimmy.arms[1].rotation.set(-2.9, 0, -0.2);
    bigBale.visible = true; bigBale.position.set(58, 0.9, CALZ + 3); bigBale.rotation.set(0, 0.4, 0);
    setSky('#f0a878', '#f6d0b0', '#fbe8d8'); sun.intensity = 1.6;
    shot(t, [[MON, [55, 4, CALZ + 9], [66, 5.5, CALZ], 52], [ERL, [56, 5, CALZ + 8], [65, 6.2, CALZ], 46], [SCHNEE, [56.6, 5.6, CALZ + 7.2], [65, 6.4, CALZ], 42]]);
  } else if (t < DURCH) { // the lawn was under 30 cm of snow
    stand(heinz, 0, 0, 0, false); cut.visible = true; cut.position.set(-3, 0, -2.2); cbAt(-1, GZ); cb.run(0);
    toScene(jimmy); stand(jimmy, -4.6, -2.8, 0.5); glassesOn(false); jimmy.head.rotation.x = 0.5; swig(t);
    shot(t, [[SCHNEE, [-1.6, 1.1, 1.4], [-3, 0.4, -2.2], 42], [SCHNEE2, [-2.0, 0.75, 0.6], [-2.6, 0.25, -2.2], 34], [DURCH, [-2.1, 0.7, 0.3], [-2.6, 0.25, -2.2], 30]]);
  } else if (t < S.quiz) { // Durchgefallen: Jimmy sooty before the chaos
    stand(heinz, 0, 0, 0, false); cbAt(-1, GZ); cb.run(0); toScene(jimmy); stand(jimmy, -3.5, -4.0, 0.2); glassesOn(false); can.visible = true; soot(clamp((t - DURCH) / 0.3) * 0.85);
    jimmy.arms[1].rotation.set(-1.1, 0, -0.15); puff(smoke, t, DURCH, V(-1, 3.5, GZ), 4); puff(smoke, t, DURCH + 1.6, V(-1, 3.5, GZ), 4); puff(strawP, t, DURCH, V(-3.5, 1, -4), 2); boom(B2, t, DURCH - 0.1, V(-1, 1.5, GZ), 2.5); shakeT = DURCH; shakeA = 0.3;
    for (let i = 0; i < 8; i++) { const b = bales[i]; b.g.visible = true; b.g.position.set(-9 + i * 2.3, 0.65, -11 + rnd(i) * 3); b.g.rotation.set(0, rnd(i + 2) * 3, 0); }
    shot(t, [[DURCH, [-3.5, 1.9, 0.6], [-3.2, 1.6, -5], 40], [S.quiz, [-3.6, 1.8, -0.5], [-3.2, 1.6, -5], 34]]);
  } else { // QUIZ: back to the opening shot (loop)
    stand(heinz, 9.2, -6.2, -Math.PI / 2); cbAt(-6 + 0.5 * clamp(t - TIM.total + 0.01, -1, 0)); onRoof(0.5); swig(t); jet(snowJet, 10);
    shot(t, [[S.quiz, camOpen[0], camOpen[1], camOpen[2]], [TIM.total, ...camOpen]]);
  }
  sun.target.position.set(camera.position.x, 0, camera.position.z - 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18);
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= BUSSGELD-ZÄHLER =================
const FINES = [[0, '0 €', 0], [EUR, '50.000 €', 0], [DB, '112.000 €', 1], [STROH, '250.000 €', 2], [HECKE, '310.000 €', 3], [SPORT, '890.000 €', 5], [WM + 0.1, '2,4 MIO €', 8], [BALL, '12 MIO €', 12], [WEG, '1 SONNTAG', 'alle'], [ERL, '0 €', 0], [SCHNEE2, '50.000 € + 1 SONNTAG', '∞']];
function fineBox(t) {
  let i = 0; while (i < FINES.length - 1 && t >= FINES[i + 1][0]) i++; const f = FINES[i]; const k = clamp((t - f[0]) / 0.3); const sc = i > 0 && k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1;
  const green = t >= ERL && t < SCHNEE2; const long = f[1].length > 12;
  return `<div style="position:absolute;right:24px;top:318px;background:rgba(15,15,18,.9);border:3px solid ${green ? '#2fd36a' : '#ffd21a'};border-radius:12px;padding:6px 14px 8px;text-align:right;transform-origin:right top;transform:scale(${sc});box-shadow:0 4px 14px rgba(0,0,0,.5)">
  <div style="font:800 12px IN;letter-spacing:1.5px;color:#bbb">BUSSGELD</div><div style="font:${long ? 24 : 36}px/1.1 AB;color:${green ? '#2fd36a' : '#ffd21a'}">${f[1]}</div><div style="font:800 13px IN;color:#fff;margin-top:2px">PUNKTE: ${f[2]}</div></div>`;
}

function ov(t) {
  const o = makeOverlay();
  o.h.push(fineBox(t));
  o.chip(t, 0.0, JIM, '3. ADVENT', '🕖 07:00 UHR', { top: 330 });
  o.chip(t, JIM, RAS, 'TOMBOLA-HAUPTGEWINN', '🎟️ LOS: 2 €', { cls: 'yel', top: 330 });
  o.para(t, RAS + 0.2, HZ, '§ 7 32. BImSchV (sinngemäß)', 'RASENMÄHER', 'In Wohngebieten an Sonn- und Feiertagen ganztägig verboten. Bußgeld bis 50.000 €.', { top: 450 });
  o.stamp(t, VERB, GANZ, 'VERBOTEN', { left: 150, top: 560, size: 64 });
  o.chip(t, DB, SCHN, 'MESSUNG', '📢 112 dB', { cls: 'red', top: 330 });
  o.chip(t, STROH, HECKE - 0.48, 'SCHNAUZER', '🌾 JETZT STROH', { cls: 'yel', top: 330 });
  o.chip(t, HECKE, SPORT, 'GEMÄHT', '🌳 HECKE', { top: 330 });
  o.chip(t, SPORT, WM, 'GEMÄHT', '⚽ SPORTPLATZ', { top: 330 });
  o.chip(t, WM, BAL, 'GEMÄHT', '🎄 WEIHNACHTSMARKT', { cls: 'red', top: 330, size: 24 });
  o.chip(t, BALL, SONN, 'STROHBALLEN', '🌾 × 400', { cls: 'yel', top: 330 });
  o.stamp(t, WEG, MON, 'SONNTAG GEMÄHT', { left: 70, top: 560, size: 50 });
  o.chip(t, MON + 0.2, ERL, 'MONTAG', '🕖 07:00 UHR', { top: 330 });
  o.stamp(t, ERL, SCHNEE, 'ERLAUBT', { left: 170, top: 560, size: 70, green: true });
  o.chip(t, CM, DURCH, 'RASEN', '❄️ 30 CM UNTER SCHNEE', { top: 330, size: 24 });
  o.stamp(t, DF, S.quiz, 'DURCHGEFALLEN #87', { left: 70, top: 540, size: 46 });
  o.quiz(t, S.quiz, 'Wann ist Rasenmähen ganztägig verboten?', ['Bei Schnee.', 'An Sonn- und Feiertagen.', 'Nur im Advent.', 'Ab 112 Dezibel.'], QA, QA[3] + 1.6);
  finishOverlay(t, o, [JIM, MAEH, RAS, VERB, EUR, HZ, SCHN - 0.6, HECKE - 0.48, SPORT - 0.3, WM - 0.3, BAL, BALL, SONN, SOT - 0.3, MON, SCHNEE, DURCH, S.quiz], [MAEH, HECKE, WM, WEG, DURCH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
