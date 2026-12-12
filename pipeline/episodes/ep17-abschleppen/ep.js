// ================= EPISODE 086: Abschleppen (§ 15a StVO: Autobahn bei der nächsten Ausfahrt verlassen, 20 €; Krafträder dürfen nicht abgeschleppt werden; Warnblinklicht beim Abschleppen, 5 €) =================
RED = new Set(['a7', 'fest', 'monstertruck', '150', 'euro', 'kleinanzeigen', '15a', 'nächsten', 'ausfahrt', '20', 'motorräder', 'ganz', 'verboten', 'mofa', 'ladefläche', 'seil', 'warnblinker', 'egal', 'vollgas', 'drachen', 'verpasst', '280', 'kassel', 'hamburg', 'dänemark', 'keine', 'norwegen', 'endet', 'fjord', 'erde', '40075', '40.075', 'kilometer', 'zeitung', 'unterwamberg', 'genommen', 'formal', 'korrekt', 'kein', '5', 'nie', 'kaputt', 'handbremse', 'buchstaben']);
const JIM = 3.82, LAND = 4.45, MONST = 5.24, P150 = 6.48, KLEIN = 7.58, P15 = 9.93, AUSF = 13.5, EXH = 14.4, EUR20 = 15.88,
  MOTO = 17.34, VERB = 19.7, MOFA = 21.7, SEIL = 24.04, WARN = 25.16, EGAL = 26.34, KENN = 27.0, VOLL = 29.2, BENZ = 31.28, DRACH = 32.72,
  AUSF2 = 33.96, VERP = 35.36, TEMPO = 36.78, KAS = 38.92, HH = 39.8, DK = 40.64, KEINE = 41.88, NORW = 43.68, ENDET = 44.4, FJORD = 46.6, JUMP = 47.3,
  EINMAL = 48.64, KM = 50.3, HZ = 53.06, BACK = 55.46, CRASH = 55.9, AUSF3 = 57.36, GENOM = 59.68, KALT = 61.02, FORMAL = 62.46, KEINW = 64.6, EUR5 = 66.38,
  ENDE = 67.7, HANDB = 69.96;
const QA = [74.65, 76.72, 78.82, 80.9];

// ================= SET: Autobahn =================
iss.visible = false; lane.visible = false; village.visible = false;
scene.add(sun.target);
const railM = mat('#c9ced4', { r: 0.3, m: 0.8 });
const rails = [];
for (let x = -128; x < 128; x += 4) for (const s of [-1, 1]) { const g = new THREE.Group(); road.add(g); g.position.set(x, 0, s * 4.75); box(4.05, 0.32, 0.08, railM, 0, 0.62, 0, g); cyl(0.05, 0.05, 0.7, railM, 0, 0.35, 0, g, 6); rails.push(g); }
// roadside firs that scroll past when driving
const firs = []; for (let i = 0; i < 18; i++) { const f = makeFir(7 + rnd(i) * 5); firs.push({ f, x0: -130 + i * 14.5 + rnd(i + 3) * 6, z: (i % 2 ? 1 : -1) * (9 + rnd(i + 7) * 10) }); }
const placeFirs = (off) => firs.forEach(q => { q.f.visible = true; q.f.position.set(((q.x0 - off) % 260 + 390) % 260 - 130, 0, q.z); });
// blue Autobahn signs
function signTex(l1, l2, l3) { return canvasTex(640, 400, (c) => { c.fillStyle = '#1d4fa8'; c.fillRect(0, 0, 640, 400); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(14, 14, 612, 372); c.fillStyle = '#fff'; c.textAlign = 'center';
  c.font = '900 70px IN'; c.fillText(l1, 320, 130); c.font = '800 60px IN'; c.fillText(l2, 320, 230); if (l3) { c.font = '900 64px IN'; c.fillText(l3, 320, 330); } }); }
function makeSign(tex) { const g = new THREE.Group(); scene.add(g); for (const x of [-1.5, 1.5]) cyl(0.08, 0.08, 4.2, mat('#9aa2ab'), x, 2.1, 0, g, 8); plane(4.4, 2.75, tex, 0, 4.4, 0.1, 0, g); return g; }
const sAus = makeSign(signTex('AUSFAHRT', 'Unterwamberg', '↗ 500 m'));
const sAus2 = makeSign(signTex('AUSFAHRT', 'Unterwamberg', '↗'));
const sKas = makeSign(signTex('KASSEL', '0 km', '')), sHH = makeSign(signTex('HAMBURG', '0 km', '')), sDK = makeSign(signTex('DANMARK', '0 km', '🇩🇰'));
const sEnd = makeSign(canvasTex(640, 400, (c) => { c.fillStyle = '#ffd100'; c.fillRect(0, 0, 640, 400); c.strokeStyle = '#111'; c.lineWidth = 12; c.strokeRect(14, 14, 612, 372); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 86px IN'; c.fillText('VEGEN SLUTT', 320, 160); c.font = '800 54px IN'; c.fillText('Autobahn Ende', 320, 250); c.fillText('→ Fjord', 320, 330); }));
const SIGNS = [sAus, sAus2, sKas, sHH, sDK, sEnd];
// Norway: fjord water, rock walls, snowy peaks
const fjord = new THREE.Group(); scene.add(fjord);
{ const w = box(300, 0.1, 220, mat('#2a5f8f', { r: 0.15, m: 0.3 }), 162, 0.09, 0, fjord); w.castShadow = false;
  const rockM = mat('#6e7078', { r: 1, flat: true }), capM = mat('#f6f9ff', { r: 0.9, flat: true });
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) { const h = 28 + rnd(i * 5 + s) * 30, x = 20 + i * 18, z = s * (30 + rnd(i + s) * 18);
    const m = new THREE.Mesh(new THREE.ConeGeometry(h * 0.55, h, 7), rockM); m.position.set(x, h / 2, z); fjord.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(h * 0.17, h * 0.3, 7), capM); c.position.set(x, h * 0.86, z); fjord.add(c); }
  box(0.4, 1.2, 9, mat('#e8e8e8'), 12, 0.6, 0, fjord); for (let i = 0; i < 5; i++) box(0.42, 0.25, 1, mat('#d42020'), 12, 0.6, -4 + i * 2, fjord); }

// ================= MONSTERTRUCK (new spectacle prop) =================
function makeMonster() {
  const g = new THREE.Group(); scene.add(g);
  const paint = mat('#6a2bc4', { r: 0.25, m: 0.6 }), chrome = mat('#dfe3e8', { r: 0.15, m: 0.95 }), dark = mat('#1a1a1e', { r: 0.8 });
  box(4.8, 0.35, 1.4, dark, 0, 1.45, 0, g); // frame
  const flameT = canvasTex(512, 160, (c) => { c.fillStyle = '#6a2bc4'; c.fillRect(0, 0, 512, 160); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ffb31a' : '#ff5a1a'; c.beginPath(); c.moveTo(0, 30 + i * 18); c.quadraticCurveTo(180 + i * 30, 10 + i * 20, 300 + i * 25, 80); c.quadraticCurveTo(160, 120, 0, 140); c.fill(); }
    c.fillStyle = '#fff'; c.font = 'italic 900 58px IN'; c.textAlign = 'right'; c.fillText('JIMMY', 500, 110); });
  box(4.6, 0.75, 2.2, paint, 0, 2.0, 0, g); plane(4.5, 0.72, flameT, 0, 2.0, 1.111, 0, g); plane(4.5, 0.72, flameT, 0, 2.0, -1.111, Math.PI, g);
  box(1.9, 1.0, 2.1, paint, 0.9, 2.85, 0, g); box(1.92, 0.55, 2.12, mat('#2a3a4a', { r: 0.05, m: 0.4 }), 0.9, 2.95, 0, g);
  box(0.12, 0.6, 2.2, paint, -2.25, 2.65, 0, g); for (const z of [-1.05, 1.05]) box(2.3, 0.6, 0.1, paint, -1.15, 2.65, z, g); // bed walls
  const bar = box(0.25, 0.25, 2.3, dark, 1.5, 3.45, 0, g); for (let i = 0; i < 5; i++) box(0.12, 0.2, 0.3, mat('#ffffee', { e: '#ffffcc', ei: 1.0 }), 1.64, 3.45, -0.9 + i * 0.45, g);
  const stacks = []; for (const z of [-0.85, 0.85]) { const s = cyl(0.13, 0.13, 1.6, chrome, -0.2, 3.3, z, g, 10); stacks.push(s); }
  for (const z of [-0.5, 0.5]) box(0.05, 0.15, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.8 }), 2.31, 2.1, z, g);
  box(0.3, 0.12, 0.12, chrome, -2.45, 1.35, 0, g); // hitch
  const wheels = []; for (const x of [-1.6, 1.6]) for (const z of [-1.35, 1.35]) { const wg = new THREE.Group(); wg.position.set(x, 1.15, z); g.add(wg);
    const w = cyl(1.15, 1.15, 0.85, dark, 0, 0, 0, wg, 18); w.rotation.x = Math.PI / 2; const h = cyl(0.45, 0.45, 0.88, chrome, 0, 0, 0, wg, 8); h.rotation.x = Math.PI / 2;
    for (let k = 0; k < 6; k++) { const tr = box(0.25, 0.2, 0.9, mat('#111'), Math.cos(k) * 1.12, Math.sin(k) * 1.12, 0, wg); tr.rotation.z = k; } wheels.push(wg); }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.6, 10), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: 0.9 })); flame.position.set(-0.2, 4.8, 0.85); g.add(flame);
  const flame2 = flame.clone(); flame2.position.z = -0.85; g.add(flame2);
  return { g, wheels, flames: [flame, flame2], spin: (a) => wheels.forEach(w => w.rotation.z = -a), fire: (t, on) => [flame, flame2].forEach((f, i) => { f.visible = on; f.scale.set(1, 1 + Math.sin(t * 50 + i) * 0.3, 1); }) };
}
const mt = makeMonster();
const ROOF = 3.36; // cab roof height

// ================= BENZ (Cabrio) + Heinz-Dieter =================
function makeBenz() { const g = new THREE.Group(); scene.add(g); const m = mat('#c9ccd2', { r: 0.25, m: 0.75 });
  box(3.9, 0.6, 1.75, m, 0, 0.55, 0, g); box(1.2, 0.18, 1.7, m, 1.3, 0.92, 0, g); box(0.9, 0.18, 1.7, m, -1.45, 0.92, 0, g);
  const ws = box(0.06, 0.4, 1.5, mat('#9fc3e0', { r: 0.05, m: 0.3 }), 0.65, 1.15, 0, g); ws.rotation.z = 0.4;
  box(0.08, 0.3, 1.2, mat('#dfe3e8', { m: 0.9, r: 0.2 }), 1.96, 0.6, 0, g); // grill
  for (const x of [-1.25, 1.25]) for (const z of [-0.8, 0.8]) { const w = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 12); w.rotation.x = Math.PI / 2; }
  const blink = []; for (const [x, z] of [[1.96, 0.72], [1.96, -0.72], [-1.96, 0.72], [-1.96, -0.72]]) blink.push(box(0.06, 0.12, 0.18, mat('#e08a1a', { e: '#ff9a00', ei: 0 }), x, 0.7, z, g));
  const lever = new THREE.Group(); lever.position.set(-0.1, 0.85, 0.25); g.add(lever); box(0.08, 0.5, 0.08, mat('#222'), 0, 0.25, 0, lever); box(0.12, 0.14, 0.12, mat('#d42020'), 0, 0.5, 0, lever);
  return { g, blink, lever }; }
const benz = makeBenz();
const heinz = makeHeinz();
const paper = new THREE.Group(); heinz.g.add(paper); paper.position.set(0, 1.25, 0.42); paper.rotation.y = Math.PI;
{ const pt = canvasTex(320, 220, (c) => { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, 320, 220); c.fillStyle = '#111'; c.font = '900 34px IN'; c.textAlign = 'center'; c.fillText('HINTERLAND', 160, 42); c.fillText('KURIER', 160, 78); c.fillRect(20, 92, 280, 4);
  c.font = '800 20px IN'; c.fillText('Baustelle A7:', 160, 130); c.fillText('dauert länger', 160, 156); c.fillStyle = '#999'; for (let i = 0; i < 3; i++) c.fillRect(30, 172 + i * 14, 260, 6); });
  plane(0.62, 0.44, pt, 0, 0, 0, 0, paper, true); }
const inBenz = () => { benz.g.add(heinz.g); sit(heinz, -0.35, 0.42, 0, Math.PI / 2); heinz.arms[0].rotation.set(-1.2, 0, 0); heinz.arms[1].rotation.set(-1.2, 0, 0); paper.visible = true; };
const outBenz = () => { toScene(heinz); paper.visible = false; };
// Warndreieck
const tri = new THREE.Group(); scene.add(tri); { const s = new THREE.Shape(); s.moveTo(-0.35, 0); s.lineTo(0.35, 0); s.lineTo(0, 0.6); s.lineTo(-0.35, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: '#e3262f', side: THREE.DoubleSide, emissive: '#600', roughness: 0.6 })); tri.add(m); m.rotation.y = Math.PI / 2; }
// Mofa
const mofa = new THREE.Group(); scene.add(mofa);
{ const m = mat('#6fc4b0', { r: 0.35, m: 0.4 }), dk = mat('#222');
  for (const x of [-0.6, 0.6]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 8, 18), dk); w.position.set(x, 0.33, 0); mofa.add(w); }
  box(1.1, 0.16, 0.16, m, 0, 0.55, 0, mofa); box(0.5, 0.1, 0.25, mat('#3a2a1c'), -0.2, 0.8, 0, mofa); box(0.1, 0.7, 0.1, m, 0.55, 0.75, 0, mofa); box(0.08, 0.08, 0.7, dk, 0.55, 1.1, 0, mofa);
  box(0.32, 0.3, 0.3, m, 0.1, 0.65, 0, mofa); }
// rope
const rope = cyl(0.05, 0.05, 1, mat('#e8c010', { r: 0.7 }), 0, 0, 0, scene, 6);
const _u = V(0, 1, 0);
function setRope(a, b) { rope.visible = true; const d = b.clone().sub(a); rope.position.copy(a).add(b).multiplyScalar(0.5); rope.scale.set(1, d.length(), 1); rope.quaternion.setFromUnitVectors(_u, d.normalize()); }

// ================= JIMMY + ASSI-REQUISITEN =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#f2d21a', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#d8d8d8', { r: 0.3, m: 0.8 }), 0, 0.07, 0, can, 12);
const swig = (t) => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
const onRoof = (ry = 0.4) => { mt.g.add(jimmy.g); stand(jimmy, 0.9, 0, ry); jimmy.g.position.y = ROOF; glassesOn(true); };

// ================= KALTENBACH =================
const kalt = makeCop(true);
const clip = new THREE.Group(); kalt.arms[1].add(clip); clip.position.set(0, -0.8, 0.15); box(0.3, 0.4, 0.03, mat('#8a6a3a'), 0, 0, 0, clip); box(0.26, 0.32, 0.01, mat('#fff'), 0, -0.02, 0.02, clip);

const B1 = makeBoom(), B2 = makeBoom(), B3 = makeBoom(), B4 = makeBoom();
const dust = makePuffs(14, '#8a8078'), smoke = makePuffs(10, '#444444'), splash = makePuffs(18, '#dcefff');

// ================= FRAME =================
const SY = SP.y; const EC = () => V(earth.position.x, earth.position.y + SY, earth.position.z);
const DAY = () => { setSky('#4a8ad8', '#9cc6ee', '#dcecf8'); hemi.intensity = 1.4; sun.intensity = 2.4; groundM.color.set('#6aa84f'); };
const TX = 0, TZ = 1.6, BX = -8; // truck + Benz stand
function truckAt(x, y = 0, z = TZ, ry = 0) { mt.g.visible = true; mt.g.position.set(x, y, z); mt.g.rotation.set(0, ry, 0); mt.g.scale.setScalar(1); }
function benzAt(x, y = 0, z = TZ, rx = 0, rz = 0) { benz.g.visible = true; benz.g.position.set(x, y, z); benz.g.rotation.set(rx, 0, rz); benz.g.scale.setScalar(1); }
const hitch = () => { mt.g.updateMatrixWorld(true); return mt.g.localToWorld(V(-2.45, 1.35, 0)); };
const bfront = () => { benz.g.updateMatrixWorld(true); return benz.g.localToWorld(V(1.98, 0.5, 0)); };
const signAt = (s, x, z = 6.2, ry = -0.7) => { s.visible = true; s.position.set(x, 0, z); s.rotation.set(0, ry, 0); };
function frame(t) {
  grass.visible = true; road.visible = true; space.visible = false; stars.visible = false; earth.visible = true; fjord.visible = false;
  DAY(); scene.fog.near = 50; scene.fog.far = 170; road.position.x = 0; rails.forEach(r => r.visible = true);
  SIGNS.forEach(s => s.visible = false); firs.forEach(q => q.f.visible = false); placeFirs(0);
  toScene(jimmy); stand(jimmy, TX, TZ + 3, 0); glassesOn(false); can.visible = true;
  outBenz(); stand(heinz, BX - 1, 3.6, 0.3); heinz.g.scale.setScalar(1);
  kalt.g.visible = false; rope.visible = false; mofa.visible = true; mofa.position.set(BX - 4, 0, 3.4); mofa.rotation.set(0, 0, 0);
  tri.visible = true; tri.position.set(BX - 12, 0, TZ); tri.rotation.set(0, 0, 0);
  truckAt(TX); benzAt(BX); mt.spin(0); mt.fire(t, false); benz.blink.forEach(b => b.material.emissiveIntensity = 0); benz.lever.rotation.z = 0;
  [B1, B2, B3, B4].forEach(b => boom(b, t, -99, V(0, 0, 0))); [dust, smoke, splash].forEach(p => puff(p, t, -99, V(0, 0, 0)));
  let shakeT = -99, shakeA = 0.35;

  if (t < P15) { // Heinz-Dieter stuck; monster truck crashes down from the sky
    const k = clamp((t - JIM) / (LAND - JIM)); truckAt(TX, t < JIM ? 60 : lerp(40, 0, k * k)); mt.g.visible = t > JIM - 0.05; onRoof(0.5); swig(t);
    boom(B1, t, LAND, V(TX, 0.5, TZ), 4); puff(dust, t, LAND, V(TX, 0.5, TZ), 5); shakeT = LAND; shakeA = 0.6;
    heinz.head.rotation.y = t > LAND ? 0.6 : 0; if (t > LAND) { heinz.arms[0].rotation.set(-0.4, 0, 0.5); heinz.arms[1].rotation.set(-0.4, 0, -0.5); }
    if (t < JIM) shot(t, [[0, [BX - 6, 2.4, 11], [BX, 1.0, TZ], 40], [JIM, [BX - 5, 2.4, 10], [BX, 1.1, TZ], 38]]);
    else if (t < P150) shot(t, [[JIM, [BX - 6, 2.0, 12], [TX - 2, 2.5, TZ], 50], [P150, [BX - 5, 2.2, 11.5], [TX - 2, 2.5, TZ], 46]]);
    else shot(t, [[P150, [TX + 3.6, 5.0, TZ + 4.2], [TX + 0.9, 4.6, TZ], 38], [P15, [TX + 3.3, 4.9, TZ + 3.8], [TX + 0.9, 4.6, TZ], 34]]);
  } else if (t < MOTO) { // § 15a – exit sign ahead; the truck's exhaust launches the Warndreieck
    onRoof(0.5); swig(t); signAt(sAus, 30); stand(heinz, BX - 1, 3.6, 0.6);
    mt.fire(t, t > EXH && t < EXH + 0.6); boom(B2, t, EXH, V(TX - 0.2, 5, TZ), 1.5); shakeT = EXH; shakeA = 0.25;
    if (t > EXH) { const k = (t - EXH); tri.position.set(BX - 12 - k * 2, 0.3 + k * 9 - k * k * 1.2, TZ); tri.rotation.set(t * 6, t * 4, 0); }
    if (t < AUSF - 0.3) shot(t, [[P15, [-20, 9, 18], [0, 1, 2], 46], [AUSF - 0.3, [-18, 8, 17], [0, 1, 2], 44]]);
    else if (t < EXH - 0.2) shot(t, [[AUSF - 0.3, [16, 3, 8], [30, 4.2, 6], 42], [EXH - 0.2, [17, 3.2, 8.5], [30, 4.3, 6], 38]]);
    else { const tp = tri.position; shot(t, [[EXH - 0.2, [BX - 8, 2.5, 13], [BX - 11, 1.5, TZ], 50], [EXH + 0.6, [BX - 8, 3, 13], [BX - 13, 4, TZ], 50], [MOTO, [BX - 10, 5, 14], [tp.x, tp.y, tp.z], 52]]); }
  } else if (t < SEIL) { // Motorräder abschleppen verboten -> Mofa flies onto the bed
    onRoof(0.5); swig(t); tri.visible = false; heinz.head.rotation.y = -0.4;
    if (t > MOFA) { const k = clamp((t - MOFA) / 0.8); mofa.position.set(lerp(BX - 4, TX - 1.2, k), lerp(0, 2.2, k) + Math.sin(k * Math.PI) * 4, lerp(3.4, TZ, k)); mofa.rotation.set(0, 0, k < 1 ? t * 9 : 0);
      if (k >= 1) mofa.rotation.set(0, 0.3, 0); heinz.arms[0].rotation.set(-2.6, 0, 0.3); heinz.arms[1].rotation.set(-2.6, 0, -0.3); }
    boom(B3, t, MOFA + 0.8, V(TX - 1.2, 2.4, TZ), 1.0); shakeT = MOFA + 0.8; shakeA = 0.2;
    if (t < MOFA - 0.3) shot(t, [[MOTO, [BX - 2, 1.3, 7.5], [BX - 4, 0.6, 3.4], 36], [MOFA - 0.3, [BX - 2.4, 1.2, 7], [BX - 4, 0.6, 3.4], 32]]);
    else shot(t, [[MOFA - 0.3, [BX - 1, 4, 12], [TX - 4, 2, TZ], 50], [SEIL, [BX, 4.5, 12], [TX - 3, 2, TZ], 48]]);
  } else if (t < VOLL) { // rope on, hazard lights? egal. Kenn isch.
    mofa.position.set(TX - 1.2, 2.2, TZ); mofa.rotation.set(0, 0.3, 0); tri.visible = false; inBenz(); paper.visible = false; setRope(hitch(), bfront());
    if (t < KENN) { onRoof(0.5); glassesOn(false); swig(t);
      if (t < WARN) shot(t, [[SEIL, [TX - 4.2, 2.6, TZ + 4.5], [TX - 4.2, 1.0, TZ], 38], [WARN, [TX - 4.4, 2.4, TZ + 4.2], [TX - 4.2, 0.9, TZ], 34]]);
      else shot(t, [[WARN, [BX + 5.5, 1.9, TZ + 4.6], [BX + 1.2, 0.8, TZ], 38], [KENN, [BX + 5.2, 1.8, TZ + 4.2], [BX + 1.2, 0.8, TZ], 34]]); }
    else { onRoof(1.2); glassesOn(t > KENN + 0.5); jimmy.head.rotation.x = t > KENN + 0.5 ? 0.15 : 0; jimmy.arms[0].rotation.set(t > KENN + 0.3 && t < KENN + 0.7 ? -2.6 : 0, 0, 0.2); swig(t);
      shot(t, [[KENN, [TX + 4.0, 5.1, TZ + 3.0], [TX + 0.9, 4.7, TZ], 34], [VOLL, [TX + 3.7, 5.0, TZ + 2.7], [TX + 0.9, 4.7, TZ], 30]]); }
  } else if (t < NORW) { // Vollgas: treadmill Autobahn, Benz rises like a kite, signs whoosh past
    const v = 75, off = (t - VOLL) * (t - VOLL) * 10 + Math.max(0, t - VOLL - 3) * v;
    road.position.x = -(off % 4); placeFirs(off); onRoof(1.4); mt.spin(off / 1.15); mt.fire(t, true); mofa.position.set(TX - 1.2, 2.2, TZ); mofa.rotation.set(0, 0.3, 0); tri.visible = false; stand(heinz, 0, 0, 0, false);
    jimmy.arms[0].rotation.set(-2.6, 0, 0.3); jimmy.arms[1].rotation.set(-2.5, 0, -0.2);
    boom(B1, t, VOLL, V(TX - 3, 1, TZ), 3); puff(smoke, t, VOLL, V(TX - 3, 1.5, TZ), 3); shakeT = VOLL; shakeA = 0.6;
    const kb = clamp((t - BENZ + 1.2) / 2.0); inBenz(); paper.visible = t > DRACH;
    benzAt(TX - 8 - kb * 8, kb * 9 + Math.sin(t * 2.3) * 0.8 * kb, TZ + Math.sin(t * 1.7) * 2 * kb, 0, kb * 0.5 + Math.sin(t * 3) * 0.1 * kb);
    setRope(hitch(), bfront());
    const pass = (s, t0, z = 6.2) => { const x = 70 - (t - t0) * 70; if (x > -40 && x < 75) signAt(s, x, z, 0); };
    { const x = 70 - (t - AUSF2 + 0.3) * 30; if (x > -40 && x < 75) signAt(sAus2, x); } pass(sKas, KAS - 0.5, -7); pass(sHH, HH - 0.5, -7); pass(sDK, DK - 0.5, -7);
    if (t < BENZ - 0.4) shot(t, [[VOLL, [TX - 12, 1.6, TZ + 7], [TX, 2.4, TZ], 50], [BENZ - 0.4, [TX - 16, 2.4, TZ + 9], [TX - 2, 2.6, TZ], 52]]);
    else if (t < AUSF2) shot(t, [[BENZ - 0.4, [TX - 4, 4, TZ + 16], [TX - 10, 5, TZ], 54], [AUSF2, [TX - 2, 5, TZ + 18], [TX - 10, 7, TZ], 54]]);
    else if (t < TEMPO) shot(t, [[AUSF2, [TX - 9, 5.5, TZ + 4.5], [TX + 25, 3, 4], 50], [TEMPO, [TX - 8, 5.2, TZ + 4.5], [TX + 25, 3, 4], 50]]);
    else if (t < KAS - 0.2) { camera.up.set(0, 1, 0); camera.position.set(TX + 4.2, 5.0, TZ + 2.6); camera.lookAt(TX + 0.9, 4.6, TZ); camera.fov = 40; camera.updateProjectionMatrix(); shakeT = t - 0.1; shakeA = 0.04; }
    else shot(t, [[KAS - 0.2, [TX + 14, 3, 12], [TX, 3, 3], 50], [NORW, [TX + 14, 3.5, 13], [TX, 3, 3], 50]]);
    if (t > KEINE) { jimmy.arms[0].rotation.set(-0.3, 0, 1.0); jimmy.arms[1].rotation.set(-0.3, 0, -1.0); }
  } else if (t < EINMAL) { // Norway: road ends, Jimmy takes the fjord
    fjord.visible = true; firs.forEach(q => q.f.visible = false); rails.forEach(r => { r.visible = r.position.x < 12; }); setSky('#6a9ad8', '#b8d4ee', '#e8f0f8'); scene.fog.far = 400; scene.fog.near = 120;
    signAt(sEnd, 4, 6.2, -0.4); stand(heinz, 0, 0, 0, false); mofa.position.set(0, -50, 0);
    const k = clamp((t - NORW) / (JUMP - NORW)); const x = lerp(-60, 12, k);
    if (t < JUMP) { truckAt(x); mt.spin(x / 1.15); }
    else { const j = t - JUMP; truckAt(12 + j * 30, j * 16 - j * j * 3, TZ, 0); mt.g.rotation.z = 0.35 - j * 0.15; mt.spin(t * 20); }
    onRoof(1.4); mt.fire(t, true); jimmy.arms[0].rotation.set(-2.6, 0, 0.3); jimmy.arms[1].rotation.set(-2.5, 0, -0.2);
    inBenz(); paper.visible = true; benzAt(mt.g.position.x - 16, mt.g.position.y + 9 + Math.sin(t * 2.3) * 0.8, TZ + Math.sin(t * 1.7) * 2, 0, 0.5); setRope(hitch(), bfront());
    boom(B2, t, JUMP, V(12, 0.5, TZ), 4); puff(splash, t, JUMP + 0.2, V(16, 0.4, TZ), 6); shakeT = JUMP;
    if (t < FJORD) shot(t, [[NORW, [-30, 25, 40], [20, 5, 0], 54], [FJORD, [-20, 20, 34], [20, 5, 0], 54]]);
    else shot(t, [[FJORD, [0, 3, 14], [10, 4, TZ], 50], [EINMAL, [4, 2.5, 18], [24, 10, TZ], 54]]);
  } else if (t < BACK) { // once around the Earth
    spaceSet(); const c = EC(); const a = Math.PI * 0.5 - (t - EINMAL) / (BACK - EINMAL) * Math.PI * 2; const R = 238;
    stand(heinz, 0, 0, 0, false); mofa.position.set(0, -50, 0);
    mt.g.visible = true; mt.g.scale.setScalar(9); mt.g.position.set(c.x + Math.cos(a) * R, c.y + Math.sin(a) * R, c.z); mt.g.rotation.set(0, 0, a - Math.PI / 2); mt.spin(t * 15); mt.fire(t, true); onRoof(1.4);
    const a2 = a + 0.12; inBenz(); paper.visible = true; benz.g.visible = true; benz.g.scale.setScalar(9); benz.g.position.set(c.x + Math.cos(a2) * (R + 45), c.y + Math.sin(a2) * (R + 45), c.z); benz.g.rotation.set(0, 0, a2 - Math.PI / 2 + 0.4);
    setRope(hitch(), bfront()); rope.scale.x = rope.scale.z = 9;
    if (t < HZ) shot(t, [[EINMAL, [c.x, c.y + 60, c.z + 1150], [c.x, c.y, c.z], 50], [HZ, [c.x, c.y + 40, c.z + 1080], [c.x, c.y, c.z], 50]]);
    else { const hp = heinz.head.getWorldPosition(V(0, 0, 0)); const d = V(Math.cos(a2), Math.sin(a2), 0); const tg = V(-Math.sin(a2), Math.cos(a2), 0);
      camera.up.copy(d); camera.position.copy(hp).add(tg.clone().multiplyScalar(-26)).add(d.clone().multiplyScalar(12)).add(V(0, 0, 10)); camera.lookAt(hp); camera.fov = 40; camera.updateProjectionMatrix(); }
    placeStars(camera.position, 1000, 1);
  } else if (t < KALT) { // back on the A7: crash landing, takes the exit
    signAt(sAus2, 30, 6.2, -0.9); stand(heinz, 0, 0, 0, false); mofa.position.set(TX - 1.2, -50, TZ);
    const kf = clamp((t - BACK) / (CRASH - BACK)); let x = 0, z = TZ, ry = 0;
    if (t > CRASH) { const kd = clamp((t - CRASH) / (GENOM - CRASH)); x = lerp(0, 27, ease(kd)); z = lerp(TZ, TZ + 5.5, clamp((kd - 0.7) / 0.3)); ry = -0.5 * clamp((kd - 0.7) / 0.3) * (1 - clamp((kd - 0.95) / 0.05)); }
    rails.forEach(r => { r.visible = !(r.position.z > 0 && r.position.x > 22 && r.position.x < 40); });
    truckAt(x, lerp(60, 0, kf * kf), z, ry); mt.spin(x / 1.15); onRoof(0.5); swig(t);
    const kb = clamp((t - CRASH - 0.3) / 0.5); inBenz(); paper.visible = true; benzAt(x - 8, lerp(30, 0, kb * kb), z, 0, 0); if (t < CRASH + 0.3) benz.g.position.y = 40; setRope(hitch(), bfront());
    boom(B3, t, CRASH, V(0, 0.5, TZ), 4); puff(dust, t, CRASH, V(0, 0.5, TZ), 5); boom(B4, t, CRASH + 0.8, V(-8, 0.5, TZ), 2.5); shakeT = CRASH; shakeA = 0.6;
    if (t < AUSF3) shot(t, [[BACK, [-14, 3, 16], [0, 6, TZ], 54], [AUSF3, [-12, 3, 15], [0, 2, TZ], 50]]);
    else shot(t, [[AUSF3, [16, 3.5, 16], [26, 3, 4], 46], [KALT, [20, 3.5, 17], [28, 2.5, 6], 44]]);
  } else if (t < S.quiz) { // Kaltenbach; Handbremse
    signAt(sAus2, 30, 6.2, -0.9); rails.forEach(r => { r.visible = !(r.position.z > 0 && r.position.x > 22 && r.position.x < 40); }); stand(heinz, 0, 0, 0, false); mofa.position.set(0, -50, 0);
    truckAt(27, 0, TZ + 5.5, 0); onRoof(0.5); swig(t);
    inBenz(); paper.visible = t < HANDB; benzAt(19, 0, TZ + 5.5); setRope(hitch(), bfront());
    kalt.g.visible = true; stand(kalt, 23, 9.8, Math.PI); kalt.arms[1].rotation.set(-1.0, 0, 0); kalt.head.rotation.x = 0.2;
    if (t > HANDB) { const k = clamp((t - HANDB) / 0.3); benz.lever.rotation.z = -1.0 * k; heinz.arms[1].rotation.set(-0.8, 0, -0.4); paper.visible = false; }
    if (t < FORMAL - 0.2) shot(t, [[KALT, [25, 2.3, 15], [23, 1.4, 9.8], 40], [FORMAL - 0.2, [24.6, 2.2, 14], [23, 1.4, 9.8], 36]]);
    else if (t < KEINW - 0.2) shot(t, [[FORMAL - 0.2, [14, 4, 16], [23, 1.5, 7], 50], [KEINW - 0.2, [15, 4, 15], [23, 1.5, 7], 48]]);
    else if (t < ENDE) { benz.blink.forEach(b => b.material.emissiveIntensity = 0); shot(t, [[KEINW - 0.2, [22.5, 1.1, 9.5], [20.9, 0.7, 7.8], 36], [ENDE, [22.3, 1.1, 9.2], [20.9, 0.7, 7.8], 32]]); }
    else if (t < HANDB - 0.3) shot(t, [[ENDE, [21, 2.6, 11], [19, 1.0, 7.1], 40], [HANDB - 0.3, [20.6, 2.5, 10.5], [19, 1.0, 7.1], 36]]);
    else shot(t, [[HANDB - 0.3, [20.8, 2.5, 10.2], [18.9, 1.0, 7.3], 38], [S.quiz, [20.9, 2.5, 10.4], [18.9, 1.0, 7.3], 36]]);
  } else { // quiz: wide
    signAt(sAus2, 30, 6.2, -0.9); stand(heinz, 0, 0, 0, false); mofa.position.set(0, -50, 0);
    truckAt(27, 0, TZ + 5.5, 0); onRoof(0.5); swig(t); inBenz(); paper.visible = true; benzAt(19, 0, TZ + 5.5); setRope(hitch(), bfront());
    kalt.g.visible = true; stand(kalt, 23, 9.8, Math.PI);
    shot(t, [[S.quiz, [6, 10, 26], [24, 1, 5], 50], [TIM.total, [8, 11, 28], [24, 1, 5], 50]]);
  }
  if (!space.visible) { sun.target.position.set(camera.position.x, 0, camera.position.z - 4); sun.position.set(camera.position.x - 18, 26, camera.position.z - 18); }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}
function spaceSet() { grass.visible = false; road.visible = false; space.visible = true; fjord.visible = false; SIGNS.forEach(s => s.visible = false); firs.forEach(q => q.f.visible = false); tri.visible = false;
  setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.9; sun.intensity = 3.0; earth.position.set(0, -260, -40); }

function ov(t) {
  const o = makeOverlay();
  o.chip(t, 0.6, JIM, 'A7 · PANNE', '🚗 HEINZ-DIETER', { top: 330 });
  o.chip(t, MONST, P150, 'JIMMY', '🛻 MONSTERTRUCK', { cls: 'red', top: 330 });
  o.chip(t, P150, P15, 'KLEINANZEIGEN', '💶 150 €', { cls: 'yel', top: 330 });
  o.para(t, P15 + 0.2, MOTO, '§ 15a StVO (sinngemäß)', 'ABSCHLEPPEN', 'Wer auf der Autobahn abschleppt, muss sie bei der nächsten Ausfahrt verlassen. Sonst 20 €.', { top: 330 });
  o.para(t, MOTO, MOFA, '§ 15a Abs. 4 StVO (sinngemäß)', 'KRAFTRÄDER', 'Krafträder dürfen nicht abgeschleppt werden. Verstoß: 10 €.', { top: 330 });
  o.chip(t, MOFA + 0.8, SEIL, 'MOFA', '📦 AUFGELADEN', { top: 330 });
  o.chip(t, SEIL, WARN, 'ABSCHLEPPSEIL', '🪢 DRAN', { top: 330 });
  o.chip(t, WARN, KENN, 'WARNBLINKER', '⚠️ AUS', { cls: 'red', top: 330 });
  o.add(t, KENN + 0.1, VOLL, '<div class="bubble" style="left:70px;top:470px;STY">„Kenn isch. Hab isch gesehen.“</div>');
  o.stamp(t, VOLL, BENZ, 'VOLLGAS', { left: 150, size: 64 });
  o.chip(t, BENZ, AUSF2, 'DER BENZ', '🪁 ALS DRACHEN', { cls: 'yel', top: 330 });
  o.stamp(t, VERP, TEMPO, 'AUSFAHRT VERPASST', { left: 60, size: 48 });
  o.chip(t, TEMPO, KAS, 'TEMPO', '🏁 280 KM/H', { cls: 'red', top: 330 });
  o.chip(t, KAS, HH, 'AUSFAHRT', '❌ KASSEL', { top: 330 });
  o.chip(t, HH, DK, 'AUSFAHRT', '❌ HAMBURG', { top: 330 });
  o.chip(t, DK, KEINE, 'AUSFAHRT', '❌ DÄNEMARK', { top: 330 });
  o.chip(t, NORW, FJORD, 'NORWEGEN', '🏔️ AUTOBAHN ENDE', { top: 330 });
  o.stamp(t, JUMP, EINMAL, 'FJORD', { left: 200, size: 72, blue: true });
  o.chip(t, KM, HZ, 'EINMAL UM DIE ERDE', '🌍 40.075 KM', { cls: 'yel', top: 330 });
  o.chip(t, HZ + 0.3, BACK, 'HEINZ-DIETER', '📰 LIEST ZEITUNG', { top: 330 });
  o.chip(t, AUSF3, GENOM, 'A7', '↗ AUSFAHRT UNTERWAMBERG', { top: 330, size: 30 });
  o.stamp(t, GENOM, KALT, 'GENOMMEN', { left: 140, size: 64, green: true });
  o.chip(t, KALT + 0.2, FORMAL, 'KONTROLLE', '👮 HERR KALTENBACH', { top: 330 });
  o.stamp(t, FORMAL, KEINW, 'FORMAL KORREKT', { left: 80, size: 54, green: true });
  o.chip(t, KEINW, EUR5, 'WARNBLINKER', '⚠️ VERGESSEN', { cls: 'red', top: 330 });
  o.stamp(t, EUR5, ENDE, '5 €', { left: 240, size: 90 });
  o.chip(t, HANDB, S.quiz, 'DEFEKT', '🅿️ HANDBREMSE', { cls: 'yel', top: 330 });
  o.quiz(t, S.quiz, 'Sie schleppen auf der Autobahn ab. Bis wohin?', ['Einmal um die Erde.', 'Bis zur nächsten Ausfahrt.', 'Bis Dänemark.', 'Bis der Benz fliegt.'], QA, L[13]);
  finishOverlay(t, o, [JIM, P150, P15, AUSF - 0.3, EXH - 0.2, MOTO, MOFA - 0.3, SEIL, WARN, KENN, VOLL, BENZ - 0.4, AUSF2, TEMPO, KAS - 0.2, NORW, FJORD, EINMAL, HZ, BACK, AUSF3, KALT, FORMAL - 0.2, KEINW - 0.2, ENDE, HANDB - 0.3, S.quiz], [LAND, VOLL, JUMP, CRASH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
