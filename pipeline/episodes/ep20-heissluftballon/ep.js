// ================= EPISODE 089: Heißluftballon (Räum- und Streupflicht auf dem Gehweg: Ortssatzung, werktags meist ab 7 Uhr; Hamburg: Bußgeld bis 50.000 €) =================
RED = new Set(['6:59', '40', 'zentimeter', 'schnee', 'heißluftballon', 'gehweg', 'werktags', '7', 'uhr', 'hamburg', '50.000', 'euro', 'bußgeld', 'brenner', 'frei', 'asphalt', 'schneemann', 'geschmolzen', 'badehose', 'ballon', 'landkreis', 'zugspitze', 'schneefrei', '400', 'skifahrer', 'gras', 'korrekt', 'gefriert', 'eisbahn', 'streupflicht', 'verletzt', 'durchgefallen', '89']);
const HEISS = 7.28, GEH = 8.95, EUR = 14.84, SIEB = 16.76, BRENN = 18.6, ZUND = 19.12, FREI = 21.0, ASPH = 22.24, HEINZ = 23.94, GESCHM = 25.28, BADE = 27.85,
  HEBT = 30.3, LAND = 33.02, ZUG = 34.26, SCHNF = 35.26, SKI = 37.22, GRAS = 38.96, KALT = 40.04, KORR = 42.48, ABER = 44.62, GEFR = 45.48, DORF = 47.3, EISB = 48.76,
  STREU = 50.02, DURCH = 52.38, DF = 53.42;
const QA = [61.32, 63.24, 65.52, 67.88];

// ================= SET: Unterwamberg im Tiefschnee =================
iss.visible = false; lane.visible = false; scene.add(sun.target);
const WINTER = () => { setSky('#7fa2cc', '#c3d3e6', '#eaf0f6'); hemi.intensity = 1.5; sun.intensity = 1.9; groundM.color.set('#eef3f8'); groundM.roughness = 1; groundM.metalness = 0; scene.fog.near = 60; scene.fog.far = 200; };
house(0, -10, '#f0e2c0', '#4a4a4a', Math.PI); house(15, -10, '#cfe0d0', '#3b4a6a', Math.PI); house(-16, -10, '#e8d8b8', '#8a3b2a', Math.PI); house(32, -10, '#e6c9c9', '#5a3a2a', Math.PI); house(48, -10, '#d8d0e8', '#7a2a2a', Math.PI);
house(-12, 10, '#d8d0e8', '#7a2a2a', 0); house(6, 10, '#e8e0d0', '#3b4a6a', 0); house(24, 10, '#d0e0e8', '#7a3b2a', 0);
// snow caps on roofs
for (const x of [0, 15, -16, 32, 48]) box(7.8, 0.25, 6.4, mat('#f7fbff', { r: 1 }), x, 4.75, -10, village);
for (const x of [-12, 6, 24]) box(7.8, 0.25, 6.4, mat('#f7fbff', { r: 1 }), x, 4.75, 10, village);
for (let i = 0; i < 46; i++) { const x = 62 + rnd(i * 3) * 200, z = (rnd(i * 5 + 1) - 0.5) * 120; if (Math.abs(z + 3.8) < 6) continue; tree(x, z, 1 + rnd(i) * 0.8); }
// snow on the sidewalk (40 cm), in 1 m segments so it can melt as a wave
const SEGS = []; const snowM = mat('#f9fbff', { r: 1 });
for (let x = -40; x < 40; x++) { const s = box(1.02, 0.4, 1.7, snowM, x + 0.5, 0.2, -3.8); s.userData.x = x + 0.5; SEGS.push(s); }
const snowRoad = box(260, 0.06, 6, mat('#e9eef5', { r: 1 }), 0, 0.05, 0); // thin snow on the road
const stripM = new THREE.MeshStandardMaterial({ color: '#ff6a1a', emissive: '#ff4a00', emissiveIntensity: 1, roughness: 0.6 });
const strip = new THREE.Mesh(new THREE.BoxGeometry(80, 0.07, 1.62), stripM); strip.position.set(0, 0.04, -3.8); scene.add(strip);
const iceM = new THREE.MeshStandardMaterial({ color: '#cfeaff', roughness: 0.05, metalness: 0.35, transparent: true, opacity: 0.85 });
const iceSheet = new THREE.Mesh(new THREE.PlaneGeometry(140, 60), iceM); iceSheet.rotation.x = -Math.PI / 2; iceSheet.position.set(0, 0.09, 0); scene.add(iceSheet);
// green melted path through the Landkreis
const path = new THREE.Mesh(new THREE.PlaneGeometry(1, 9), mat('#5f9a45', { r: 1 })); path.rotation.x = -Math.PI / 2; scene.add(path);

// Heinz-Dieter's snowman + puddle
const SM = V(12.6, 0, -6.0);
const snowman = makeSnowman(0.9); snowman.g.position.copy(SM);
{ const hat = cyl(0.25, 0.25, 0.35, mat('#222'), 0, 2.45, 0, snowman.g, 14); cyl(0.38, 0.38, 0.04, mat('#222'), 0, 2.28, 0, snowman.g, 14); }
const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 30), mat('#9fc8ea', { r: 0.05, m: 0.3 })); puddle.rotation.x = -Math.PI / 2; puddle.position.set(SM.x, 0.08, SM.z); scene.add(puddle);

// ================= HEISSLUFTBALLON (new spectacle prop) =================
function makeBalloon() {
  const g = new THREE.Group(); scene.add(g);
  const wick = canvasTex(128, 128, (c) => { c.fillStyle = '#9a6a32'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#6a4418'; c.lineWidth = 4; for (let y = 0; y < 128; y += 12) { c.beginPath(); c.moveTo(0, y); c.lineTo(128, y); c.stroke(); } for (let x = 0; x < 128; x += 16) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 128); c.stroke(); } });
  const bm = new THREE.MeshStandardMaterial({ map: wick, roughness: 0.9 });
  const basket = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.05, 1.6).translate(0, 0.525, 0), bm); basket.castShadow = true; g.add(basket);
  box(1.7, 0.1, 1.7, mat('#5a3a1a'), 0, 1.06, 0, g);
  // ropes
  for (const [x, z] of [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1, 0.03), mat('#333')); const a = V(x, 1.1, z), b = V(x * 1.6, 3.5, z * 1.6); r.position.copy(a.clone().add(b).multiplyScalar(0.5)); r.scale.y = a.distanceTo(b); r.lookAt(b); r.rotateX(Math.PI / 2); g.add(r); }
  // burner
  const burner = new THREE.Group(); burner.position.set(0, 2.6, 0); g.add(burner);
  cyl(0.28, 0.22, 0.35, mat('#9aa2ab', { m: 0.9, r: 0.3 }), 0, 0, 0, burner, 12); box(1.4, 0.06, 0.06, mat('#555', { m: 0.8 }), 0, -0.2, 0, burner); box(0.06, 0.06, 1.4, mat('#555', { m: 0.8 }), 0, -0.2, 0, burner);
  // gas bottles + Musikbox in the basket
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5]]) cyl(0.17, 0.17, 0.9, mat('#c41f2c', { r: 0.4 }), x, 0.6, z, g, 12);
  // envelope
  const envT = canvasTex(1024, 512, (c) => { const cols = ['#e3262f', '#ffd21a', '#e3262f', '#1d3f9a']; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % 4]; c.fillRect(i * 64, 0, 64, 512); } c.fillStyle = '#fff'; c.fillRect(0, 205, 1024, 110); c.fillStyle = '#111'; c.font = '900 92px IN'; c.textAlign = 'center'; c.fillText('JIMMY  •  80 € VB', 256, 292); c.fillText('JIMMY  •  80 € VB', 768, 292); });
  const env = new THREE.Mesh(new THREE.SphereGeometry(3.6, 32, 20), new THREE.MeshStandardMaterial({ map: envT, roughness: 0.7 })); env.scale.set(1, 1.15, 1); env.position.y = 7.4; env.castShadow = true; g.add(env);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 0.8, 1.8, 24, 1, true), new THREE.MeshStandardMaterial({ map: envT, roughness: 0.7, side: THREE.DoubleSide })); skirt.position.y = 4.1; g.add(skirt);
  // flames: up (into envelope) + down (the snow-clearing mode)
  const fm1 = new THREE.MeshBasicMaterial({ color: '#ff8a1e', transparent: true, opacity: 0.9 }), fm2 = new THREE.MeshBasicMaterial({ color: '#fff2a0', transparent: true, opacity: 0.95 });
  const up = new THREE.Group(); burner.add(up); { const a = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.6, 12).translate(0, 0.8, 0), fm1); up.add(a); }
  const down = new THREE.Group(); g.add(down);
  { const a = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1, 16).translate(0, 0.5, 0), fm1); a.rotation.x = Math.PI; down.add(a); const b = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 12).translate(0, 0.4, 0), fm2); b.rotation.x = Math.PI; down.add(b); }
  return { g, burner, up, down, env, skirt, set(o = {}) { up.visible = !!o.up; down.visible = !!o.down; if (o.down) { const L = o.len || 1.5; down.scale.set(1 + 0.15 * Math.sin(o.t * 37), L, 1 + 0.15 * Math.cos(o.t * 29)); } if (o.up) up.scale.set(1, 0.8 + 0.3 * Math.sin(o.t * 31), 1); env.visible = skirt.visible = o.env !== false; } };
}
const bal = makeBalloon();
function balAt(x, y, t, o = {}) { bal.g.visible = true; bal.g.position.set(x, y, -3.8); bal.g.rotation.set(0, o.ry || 0, Math.sin(t * 1.3) * 0.03); bal.set(Object.assign({ t }, o)); bal.g.updateMatrixWorld(true); }

// ================= ZUGSPITZE =================
const alps = new THREE.Group(); scene.add(alps); const AX = 180, AZ = -130;
const mtM = mat('#f7fbff', { r: 0.9, flat: true }), mt2M = mat('#f2f6fb', { r: 0.9, flat: true });
{ const m = new THREE.Mesh(new THREE.ConeGeometry(70, 62, 9), mtM); m.position.set(AX, 31, AZ); alps.add(m);
  const m2 = new THREE.Mesh(new THREE.ConeGeometry(50, 40, 8), mt2M); m2.position.set(AX - 70, 20, AZ + 10); alps.add(m2);
  const m3 = new THREE.Mesh(new THREE.ConeGeometry(48, 44, 8), mt2M); m3.position.set(AX + 72, 22, AZ + 5); alps.add(m3);
  const gold = mat('#d8b24a', { m: 0.9, r: 0.3 }); box(0.8, 6, 0.8, gold, AX, 64, AZ, alps); box(4, 0.8, 0.8, gold, AX, 65.5, AZ, alps); }
const alpGreen = new THREE.Mesh(new THREE.CircleGeometry(90, 40), mat('#6f9a4a', { r: 1 })); alpGreen.rotation.x = -Math.PI / 2; alpGreen.position.set(AX, 0.1, AZ + 60); alps.add(alpGreen);
// 400 skiers (instanced, tiny on the slope)
const NSK = 140; const skiI = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 2.4, 1.1), new THREE.MeshStandardMaterial({ roughness: 0.6 }), NSK); alps.add(skiI);
{ const m4 = new THREE.Matrix4(), cols = ['#ff3fa0', '#1ad0ff', '#ffd21a', '#ff5a1a', '#7a3aff', '#2fd36a'];
  for (let i = 0; i < NSK; i++) { const a = (rnd(i * 7) - 0.5) * 1.9, f = 0.25 + rnd(i * 11) * 0.7; const r = 70 * f, y = 62 * (1 - f); m4.makeTranslation(AX + Math.sin(a) * r, y + 1.2, AZ + Math.cos(a) * r); skiI.setMatrixAt(i, m4); skiI.setColorAt(i, new THREE.Color(cols[i % 6])); } }
// three close-up skiers on grass
function skier(col, capc) { const p = person({ shirt: col, pants: '#222a44', cap: capc, shoes: '#111' }); for (const x of [-0.13, 0.13]) box(0.12, 0.04, 1.9, mat('#ffd21a'), x, -0.92, 0.2, p.legs); for (const a of p.arms) cyl(0.02, 0.02, 1.2, mat('#ccc'), 0, -0.9, 0, a, 6); for (const x of [-0.09, 0.09]) box(0.13, 0.07, 0.03, mat('#ff8a1e', { m: 0.6 }), x, 0.05, 0.26, p.head); return p; }
const SK = [skier('#ff3fa0', '#1ad0ff'), skier('#1ad0ff', '#ffd21a'), skier('#ffd21a', '#ff3fa0')];

// ================= CAST =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#1a8fe0', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
box(0.012, 0.012, 0.09, mat('#fafafa'), 0.25, 0.08, 0.02, jimmy.head); // Kippe hinterm Ohr
const jMats = []; jimmy.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); jMats.push([o.material, o.material.color.clone()]); } });
const soot = (k) => jMats.forEach(([m, c]) => m.color.copy(c).lerp(new THREE.Color('#2a2622'), k));
const inBasket = (t) => { bal.g.add(jimmy.g); jimmy.g.position.set(0.15, 0.12, 0.25); jimmy.g.rotation.set(0, 0, 0); jimmy.legs.rotation.x = 0; jimmy.arms[0].rotation.set(-0.2, 0, 0.1); jimmy.arms[1].rotation.set(-1.3, 0, -0.2); jimmy.head.rotation.set(0, Math.sin(t * 1.5) * 0.15, 0); glassesOn(true); };
const heinz = makeHeinz();
const heinzB = makeHeinz({ shirt: '#eab995', vest: undefined, pants: '#eab995', shoes: '#eab995' });
box(0.5, 0.28, 0.28, mat('#1d8fe0'), 0, -0.1, 0, heinzB.legs); { const s = new THREE.Group(); heinzB.head.add(s); for (const x of [-0.09, 0.09]) box(0.13, 0.07, 0.02, mat('#ff3fa0'), x, 0.05, 0.27, s); }
const kalt = makeCop(true);
const zoll = new THREE.Group(); kalt.arms[1].add(zoll); zoll.position.set(0, -0.72, 0.1);
{ const zt = canvasTex(256, 16, (c) => { c.fillStyle = '#f2d21a'; c.fillRect(0, 0, 256, 16); c.fillStyle = '#111'; for (let i = 0; i < 256; i += 8) c.fillRect(i, 0, 1, i % 32 ? 5 : 10); }); const z = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 1.6), new THREE.MeshStandardMaterial({ map: zt })); z.position.z = 0.7; zoll.add(z); }

const B1 = makeBoom(), B2 = makeBoom();
const steam = makePuffs(18, '#ffffff'), steam2 = makePuffs(14, '#ffffff'), smoke = makePuffs(12, '#555555'), dust = makePuffs(12, '#ffffff');

// ================= HELPERS =================
const pw = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0])); return keys[keys.length - 1][1]; };
const camOpen = [[5.5, 2.0, 5.8], [0, 4.0, -3.8], 60];
const meltX = (t) => (t < FREI - 0.4 ? -1 : (t - FREI + 0.4) * 16);

// ================= FRAME =================
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true; snow.visible = false; alps.visible = false;
  WINTER(); toScene(jimmy); jimmy.g.scale.setScalar(1); jimmy.g.rotation.set(0, 0, 0); soot(0); can.visible = true;
  [heinz, heinzB, kalt, ...SK].forEach(p => { p.g.visible = false; p.g.rotation.set(0, 0, 0); });
  [B1, B2].forEach(b => boom(b, t, -99, V(0, 0, 0))); [steam, steam2, smoke, dust].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  path.visible = false; iceSheet.visible = false; snowRoad.visible = true; snowman.g.visible = true; snowman.g.scale.set(1, 1, 1); puddle.visible = false;
  const fresh = t < FREI - 0.4 || t >= S.quiz;
  const mx = fresh ? -1 : meltX(t); SEGS.forEach(s => { const k = clamp((mx - Math.abs(s.userData.x)) / 2); s.scale.y = Math.max(0.001, 1 - k); s.position.y = 0.2 * s.scale.y; s.visible = k < 1; });
  strip.visible = !fresh; strip.scale.x = 1; const sw = Math.min(40, Math.max(0, mx)); strip.scale.x = sw / 40 + 0.0001;
  if (t < ASPH) { stripM.color.set('#3a3d44'); stripM.emissiveIntensity = 0; } else if (t < HEBT) { stripM.color.set('#ff6a1a'); stripM.emissive.set('#ff4a00'); stripM.emissiveIntensity = 0.8 + 0.3 * Math.sin(t * 9); } else { stripM.color.set('#33363c'); stripM.emissiveIntensity = 0; }
  if (!fresh && t > FREI) snowRoad.visible = false;
  if (!fresh && t > GESCHM + 0.3) { snowman.g.visible = false; puddle.visible = true; puddle.scale.setScalar(1.6); }
  let shakeT = -99, shakeA = 0.3;

  if (t < GEH) { // HOOK: hot-air balloon on the snowed-in sidewalk, 06:59
    balAt(0, 0, t, { up: true }); inBasket(t); letItSnow(t, V(2, 0, -2), 22);
    stand(heinz, 15.5, -6.0, -0.5); heinz.g.visible = true;
    if (t < HEISS - 0.3) shot(t, [[0, ...camOpen], [HEISS - 0.3, [4.6, 2.2, 4.6], [0, 3.6, -3.8], 56]]);
    else { shot(t, [[HEISS - 0.3, [2.6, 0.6, 3.2], [0, 6.5, -3.8], 70], [GEH, [2.2, 0.5, 2.8], [0, 7.2, -3.8], 74]]); shakeT = HEISS - 0.3; shakeA = 0.08; }
  } else if (t < SIEB) { // legal: Heinz-Dieter on his snowy yard, looks at his watch
    balAt(0, 0, t, { up: true }); inBasket(t); letItSnow(t, V(10, 0, -4), 18);
    heinz.g.visible = true; stand(heinz, 15.5, -6.0, -0.5); heinz.arms[0].rotation.set(-1.6, 0, 0.6); heinz.head.rotation.set(0.3, 0.3, 0);
    shot(t, [[GEH, [14.4, 1.2, 3.2], [14.1, 1.7, -6.0], 50], [SIEB, [14.3, 1.2, 2.2], [14.1, 1.7, -6.0], 46]]);
  } else if (t < FREI) { // 07:00 – Jimmy turns the burner downwards, ignition
    const lift = clamp((t - BRENN) / 0.4) * 1.4; balAt(0, lift, t, { up: t < BRENN, down: t >= ZUND, len: 1.6 + lift }); inBasket(t);
    jimmy.arms[0].rotation.set(-2.8, 0, 0.2); heinz.g.visible = true; stand(heinz, 15.5, -6.0, -0.5);
    if (t >= ZUND) { boom(B1, t, ZUND, V(0, 0.2, -3.8), 2.2); puff(steam, t, ZUND + 0.2, V(0, 0.5, -3.8), 4); shakeT = ZUND; shakeA = 0.35; }
    if (t < ZUND - 0.15) shot(t, [[SIEB, [1.9, 3.3, -1.4], [0.1, 2.5, -3.8], 46], [ZUND - 0.15, [1.7, 3.0, -1.6], [0.1, 2.3, -3.8], 40]]);
    else shot(t, [[ZUND - 0.15, [6.5, 1.3, 4.5], [0, 1.6, -3.8], 56], [FREI, [7.5, 1.4, 5.0], [0, 1.8, -3.8], 60]]);
  } else if (t < HEINZ) { // sidewalk melts in a wave – asphalt too
    balAt(0, 1.4, t, { down: true, len: 3.2 }); inBasket(t); heinz.g.visible = true; stand(heinz, 15.5, -6.0, -0.5); heinz.arms[0].rotation.set(-0.4, 0, 0.3);
    puff(steam, t, FREI - 0.2, V(5, 0.4, -3.8), 5); puff(steam2, t, FREI + 0.8, V(-6, 0.4, -3.8), 5); puff(dust, t, ASPH, V(3, 0.3, -3.8), 3);
    if (t < ASPH - 0.2) shot(t, [[FREI, [-9, 1.4, -1.2], [4, 0.3, -3.8], 50], [ASPH - 0.2, [-8, 1.6, -1.0], [6, 0.3, -3.8], 50]]);
    else { shot(t, [[ASPH - 0.2, [4.5, 2.6, -0.6], [3.5, 0.0, -3.8], 52], [HEINZ, [5.0, 2.8, -0.2], [3.5, 0.0, -3.8], 48]]); shakeT = ASPH - 0.2; shakeA = 0.1; }
  } else if (t < HEBT) { // Heinz-Dieter's snowman melts, then: Heinz-Dieter in swimming trunks
    const bx = pw(t, [[HEINZ, 6], [HEINZ + 1.2, 10]]); balAt(bx, 1.4, t, { down: true, len: 3.2 }); inBasket(t);
    const m = clamp((t - HEINZ - 0.5) / (GESCHM + 0.3 - HEINZ - 0.5)); snowman.g.scale.set(1 + m * 0.5, Math.max(0.02, 1 - m), 1 + m * 0.5); snowman.g.visible = m < 1; puddle.visible = m > 0.2; puddle.scale.setScalar(0.6 + m);
    puff(steam, t, HEINZ + 0.5, V(SM.x, 1.2, SM.z), 2.5); puff(steam2, t, GESCHM - 0.6, V(SM.x, 0.6, SM.z), 2.5);
    if (t < BADE) { heinz.g.visible = true; stand(heinz, 15.5, -6.0, -0.5); heinz.arms[0].rotation.set(-0.2, 0, 0.5); heinz.arms[1].rotation.set(-0.2, 0, -0.5); heinz.head.rotation.set(0, 0.4, 0);
      shot(t, [[HEINZ, [13.5, 2.0, 3.5], [12.6, 1.5, -5.6], 52], [BADE, [13.4, 1.8, 2.4], [12.6, 1.0, -5.6], 46]]); }
    else { heinzB.g.visible = true; stand(heinzB, 15.5, -6.0, -0.4); heinzB.arms[0].rotation.set(-0.1, 0, 0.35); heinzB.arms[1].rotation.set(-0.1, 0, -0.35);
      shot(t, [[BADE, [17.2, 1.8, -1.6], [15.5, 1.4, -6.0], 40], [HEBT, [17.0, 1.75, -2.0], [15.5, 1.5, -6.0], 36]]); }
  } else if (t < ZUG) { // lift-off – clearing the whole Landkreis
    const k = clamp((t - HEBT) / 2.6), bx = 10 + (t - HEBT) * 22, by = 1.4 + ease(k) * 30; balAt(bx, by, t, { down: true, len: by + 0.2, up: true }); inBasket(t);
    path.visible = true; path.scale.x = Math.max(0.01, bx - 10); path.position.set(10 + (bx - 10) / 2, 0.08, -3.8);
    heinzB.g.visible = true; stand(heinzB, 15.5, -6.0, 0.6); heinzB.arms[0].rotation.set(-2.8, 0, 0.3);
    puff(steam, t, HEBT + 0.4, V(bx - 4, 0.5, -3.8), 5);
    if (t < LAND - 0.2) shot(t, [[HEBT, [bx - 1, 2.0, 9], [bx, 3.5, -3.8], 62], [LAND - 0.2, [bx - 18, by * 0.5, 24], [bx, by * 0.6, -3.8], 60]]);
    else { scene.fog.far = 500; scene.fog.near = 150; const B = V(bx, by, -3.8); shot(t, [[LAND - 0.2, [B.x + 10, B.y + 18, 30], [B.x - 25, 0, -3.8], 60], [ZUG, [B.x + 12, B.y + 22, 34], [B.x - 30, 0, -3.8], 62]]); }
  } else if (t < KALT) { // Zugspitze – snow-free, 400 skiers on grass
    village.visible = false; road.visible = false; snowRoad.visible = false; SEGS.forEach(s => s.visible = false); strip.visible = false; snowman.g.visible = false; puddle.visible = false;
    alps.visible = true; scene.fog.far = 700; scene.fog.near = 250; setSky('#4f86d0', '#a8c8ee', '#e4f0ff');
    const gk = clamp((t - SCHNF + 1.0) / 1.0); mtM.color.set('#f7fbff').lerp(new THREE.Color('#7a9a52'), gk); mt2M.color.set('#f2f6fb').lerp(new THREE.Color('#86a35a'), gk * 0.9); alpGreen.visible = gk > 0.5;
    if (t < SKI) { const bx = pw(t, [[ZUG, AX - 30], [SKI, AX + 5]]); bal.g.visible = true; balAt(bx, 70, t, { down: true, len: 6 + gk * 10, up: true }); bal.g.position.z = AZ + 8; inBasket(t);
      puff(steam, t, SCHNF - 0.9, V(AX, 50, AZ + 20), 14); puff(steam2, t, SCHNF - 0.3, V(AX - 20, 30, AZ + 40), 14);
      shot(t, [[ZUG, [AX + 10, 32, AZ + 150], [AX, 36, AZ], 50], [SKI, [AX + 6, 36, AZ + 135], [AX, 40, AZ], 46]]); if (t > SCHNF - 0.9) { shakeT = SCHNF - 0.9; shakeA = 0.2; } }
    else { bal.g.visible = false; alpGreen.visible = true;
      SK.forEach((p, i) => { p.g.visible = true; stand(p, AX - 1.6 + i * 1.6, AZ + 80 + (i % 2) * 0.6, 0.2 - i * 0.2); p.head.rotation.set(0.35, 0, 0); p.arms[0].rotation.set(-0.3, 0, 0.2); p.arms[1].rotation.set(-0.3, 0, -0.2); });
      shot(t, [[SKI, [AX + 1.5, 1.7, AZ + 86.5], [AX, 1.6, AZ + 80], 50], [KALT, [AX + 1.2, 1.9, AZ + 85.5], [AX, 1.7, AZ + 80], 44]]); }
  } else if (t < ABER) { // Kaltenbach measures the sidewalk – korrekt
    balAt(4, 0, t, { up: false }); inBasket(t); path.visible = true; path.scale.x = 300; path.position.set(160, 0.08, -3.8);
    heinzB.g.visible = true; stand(heinzB, 15.5, -6.0, -0.4);
    kalt.g.visible = true; stand(kalt, -2.2, -2.6, -Math.PI / 2 - 0.4); puff(steam, t, KALT - 0.5, V(-3, 0.3, -3.8), 3);
    if (t < KORR - 0.1) { kalt.torso.rotation.x = 0.45; kalt.arms[1].rotation.set(-0.9, 0, 0); kalt.head.rotation.x = 0.3;
      shot(t, [[KALT, [-6.2, 1.5, 0.4], [-2.6, 0.7, -3.4], 50], [KORR - 0.1, [-5.8, 1.5, 0.2], [-2.6, 0.7, -3.4], 44]]); }
    else { stand(kalt, -2.2, -2.6, 0.5); kalt.arms[0].rotation.set(-2.9, 0, 0.2); kalt.arms[1].rotation.set(-0.3, 0, 0);
      shot(t, [[KORR - 0.1, [-0.6, 1.8, 1.8], [-2.2, 1.5, -2.6], 44], [ABER, [-0.8, 1.8, 1.4], [-2.2, 1.6, -2.6], 40]]); }
  } else if (t < DURCH) { // meltwater freezes – the whole village is an ice rink
    balAt(4, 0, t, { up: false }); inBasket(t); jimmy.arms[1].rotation.set(-0.3, 0, -0.6); jimmy.arms[0].rotation.set(-0.3, 0, 0.6);
    path.visible = true; path.scale.x = 300; path.position.set(160, 0.08, -3.8);
    const ik = clamp((t - GEFR + 0.3) / 0.8); stripM.color.set('#33363c').lerp(new THREE.Color('#d8f0ff'), ik); stripM.emissive.set('#9fd8ff'); stripM.emissiveIntensity = ik * 0.25;
    if (t > DORF - 0.2) { iceSheet.visible = true; iceM.opacity = 0.85 * clamp((t - DORF + 0.2) / 0.5); groundM.color.set('#d4ecff'); }
    kalt.g.visible = true; heinzB.g.visible = true;
    if (t < DORF - 0.2) { stand(kalt, -2.2, -2.6, 0.5); stand(heinzB, 15.5, -6.0, -0.4);
      shot(t, [[ABER, [-7, 0.5, -5.0], [2, 0.1, -3.6], 50], [DORF - 0.2, [-6.5, 0.45, -5.0], [3, 0.1, -3.6], 46]]); puff(dust, t, GEFR - 0.2, V(-2, 0.2, -3.8), 3); }
    else {
      const hx = pw(t, [[DORF, 14], [STREU, -6]]); stand(heinzB, hx, -1.5, -Math.PI / 2); heinzB.arms[0].rotation.set(0, 0, -1.3); heinzB.arms[1].rotation.set(0, 0, 1.3); heinzB.legs.rotation.x = Math.sin(t * 5) * 0.35; heinzB.torso.rotation.x = 0.25;
      const fk = clamp((t - EISB) / 0.35); stand(kalt, -2.2, -2.6, 0.5); kalt.g.rotation.x = -fk * 1.5; kalt.g.position.y = fk * 0.3; kalt.arms[0].rotation.set(-2.5 * fk, 0, 0.5); kalt.arms[1].rotation.set(-2.5 * fk, 0, -0.5);
      if (t > EISB) { shakeT = EISB + 0.3; shakeA = 0.15; puff(dust, t, EISB + 0.3, V(-2.2, 0.3, -1.8), 2); }
      if (t < STREU) shot(t, [[DORF - 0.2, [-3, 7, 6.5], [3, 0, -3], 60], [STREU, [-2, 6.5, 6.0], [1, 0, -3], 56]]);
      else shot(t, [[STREU, [0.2, 2.2, 1.6], [-2.2, 0.3, -2.0], 48], [DURCH, [0.0, 2.0, 1.3], [-2.2, 0.3, -2.0], 44]]); }
  } else if (t < S.quiz) { // Durchgefallen: the balloon pops, Jimmy sooty on the ice
    const pop2 = t > DURCH + 0.05; balAt(4, 0, t, { up: false, env: !pop2 }); iceSheet.visible = true; groundM.color.set('#d4ecff'); stripM.color.set('#d8f0ff');
    path.visible = true; path.scale.x = 300; path.position.set(160, 0.08, -3.8);
    toScene(jimmy); stand(jimmy, 4.6, -1.6, 0.15); glassesOn(false); can.visible = true; jimmy.arms[1].rotation.set(-1.1, 0, -0.15); soot(clamp((t - DURCH) / 0.3) * 0.85);
    boom(B2, t, DURCH, V(4, 5.5, -4.5), 4); puff(smoke, t, DURCH + 0.2, V(4.4, 2.0, -2.5), 3); shakeT = DURCH; shakeA = 0.3;
    shot(t, [[DURCH, [5.0, 2.3, 6.4], [4.4, 2.2, -2.5], 46], [S.quiz, [5.0, 2.0, 5.6], [4.4, 1.8, -2.0], 40]]);
  } else { // QUIZ: back to the opening shot (loop)
    balAt(0, 0, t, { up: true }); inBasket(t); letItSnow(t, V(2, 0, -2), 22); heinz.g.visible = true; stand(heinz, 15.5, -6.0, -0.5);
    shot(t, [[S.quiz, [6.5, 2.4, 6.6], [0, 4.2, -3.8], 62], [TIM.total, ...camOpen]]);
  }
  sun.target.position.set(camera.position.x, 0, camera.position.z - 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18);
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= BUSSGELD-ZÄHLER =================
const FINES = [[0, '0 €', 'PUNKTE: 0'], [ASPH, '12.000 €', 'PUNKTE: 0'], [GESCHM, '12.080 €', 'PUNKTE: 0'], [LAND, '2,4 MIO €', 'PUNKTE: 0'], [SCHNF, '9 MIO €', 'PUNKTE: 0'], [GRAS, '9,4 MIO €', 'PUNKTE: 0'],
  [KORR, '0 €', 'PUNKTE: 0'], [STREU, '50.000 €', 'PUNKTE: 0'], [DF, '50.000 €', '+ 1 EISBAHN']];
function fineBox(t) {
  let i = 0; while (i < FINES.length - 1 && t >= FINES[i + 1][0]) i++; const f = FINES[i]; const k = clamp((t - f[0]) / 0.3); const sc = i > 0 && k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1;
  const green = t >= KORR && t < STREU;
  return `<div style="position:absolute;right:24px;top:318px;background:rgba(15,15,18,.9);border:3px solid ${green ? '#2fd36a' : '#ffd21a'};border-radius:12px;padding:6px 14px 8px;text-align:right;transform-origin:right top;transform:scale(${sc});box-shadow:0 4px 14px rgba(0,0,0,.5)">
  <div style="font:800 12px IN;letter-spacing:1.5px;color:#bbb">BUSSGELD</div><div style="font:36px/1.1 AB;color:${green ? '#2fd36a' : '#ffd21a'}">${f[1]}</div><div style="font:800 13px IN;color:#fff;margin-top:2px">${f[2]}</div></div>`;
}

function ov(t) {
  const o = makeOverlay();
  o.h.push(fineBox(t));
  o.chip(t, 0.0, HEISS, 'UNTERWAMBERG', '⏰ 06:59 · ❄️ 40 CM', { top: 330 });
  o.chip(t, HEISS, GEH, 'RÄUMGERÄT', '🎈 HEISSLUFTBALLON', { cls: 'yel', top: 330 });
  o.para(t, GEH + 0.1, SIEB - 0.1, 'Ortssatzung / Landesrecht (sinngemäß)', 'RÄUMPFLICHT', 'Gehweg vorm Haus räumen und streuen – werktags meist ab 7 Uhr. Bußgeld z. B. in Hamburg: bis 50.000 €.', { top: 330 });
  o.chip(t, SIEB, ZUND, 'UHRZEIT', '⏰ 07:00', { cls: 'red', top: 330, size: 34 });
  o.chip(t, FREI + 0.2, ASPH, 'GEHWEG', '✅ FREI', { top: 330 });
  o.chip(t, ASPH, HEINZ, 'ASPHALT', '🔥 AUCH', { cls: 'red', top: 330 });
  o.chip(t, GESCHM, BADE, 'SCHNEEMANN', '💧 GESCHMOLZEN', { top: 330 });
  o.chip(t, BADE, HEBT, 'HEINZ-DIETER', '🩳 BADEHOSE', { cls: 'yel', top: 330 });
  o.chip(t, LAND, ZUG, 'GERÄUMT', '🗺️ GANZER LANDKREIS', { top: 330, size: 24 });
  o.chip(t, SCHNF, SKI, 'ZUGSPITZE · 2.962 M', '⛰️ SCHNEEFREI', { cls: 'red', top: 330 });
  o.chip(t, SKI + 0.3, KALT, '400 SKIFAHRER', '⛷️ AUF GRAS', { cls: 'yel', top: 330 });
  o.stamp(t, KORR, ABER, 'GERÄUMT: KORREKT', { left: 70, top: 560, size: 50, green: true });
  o.chip(t, GEFR, DORF, 'SCHMELZWASSER', '🧊 GEFRIERT', { top: 330 });
  o.chip(t, EISB, STREU, 'GANZES DORF', '⛸️ EISBAHN', { cls: 'red', top: 330 });
  o.stamp(t, STREU, DURCH, 'STREUPFLICHT VERLETZT', { left: 40, top: 560, size: 40 });
  o.stamp(t, DF, S.quiz, 'DURCHGEFALLEN #89', { left: 70, top: 540, size: 46 });
  o.quiz(t, S.quiz, 'Ab wann muss man werktags meist räumen?', ['Ab Mitternacht.', 'Ab 7 Uhr.', 'Ab Mittag.', 'Nur mit Ballon.'], QA, QA[3] + 1.6);
  finishOverlay(t, o, [HEISS - 0.3, GEH, SIEB, ZUND - 0.15, FREI, ASPH - 0.2, HEINZ, BADE, HEBT, LAND - 0.2, ZUG, SKI, KALT, KORR - 0.1, ABER, DORF - 0.2, STREU, DURCH, S.quiz], [ZUND, ASPH, SCHNF - 0.9, EISB + 0.3, DURCH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
