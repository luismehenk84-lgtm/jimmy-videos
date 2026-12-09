// ================= EPISODE 078: Jimmy will der Oma nur frohe Weihnachten hupen (§ 16 StVO Schallzeichen) =================
RED = new Set(['oma', 'weihnachten', 'hupen', 'eiswagen', 'leer', 'gefahr', '5', 'kirchenorgel', '48', 'einmal', 'christbaumkugeln', 'nachbarlandkreis', 'mars', 'ufo', 'verkehrskontrolle', 'melodie', '10', '4', 'millionen', 'hörgerät', 'aus', 'buchstaben']);
const HOOK = L[1], JNIMMT = 7.02, SAISON = 10.08, GRUESS = 16.2, FUENF = 17.86, LEISE = 20.9, SCHRAUBT = 22.48, PF48 = 25.76,
  DRUECKT = 28.46, EINMAL = 28.76, KUGELN = 31.44, NACHBAR = 35.94, ELF = 41.14, MARS = 43.04, HUPT = 43.8,
  VK = 48.2, MELODIE = 50.62, ZEHN = 52.56, PORTO = 54.76, MIO = 56.56, NICHTS = 61.12, HOER = 63.26;
const TX = 20, TZ = -1.5; // parked truck in front of Oma's house

// ================= SET: Unterwamberg im Dezember =================
house(24, -11, '#f3e6d6', '#8a3a2e', Math.PI); // Oma
house(10, -11, '#e9e4d8', '#45505e', Math.PI); house(38, -11, '#ece4d4', '#a33b2b', Math.PI); house(-6, -11, '#e4ecef', '#6a4033', Math.PI); house(-20, -11, '#efe3c9', '#a33b2b', Math.PI);
house(-14, 10.5, '#efe6e0', '#a33b2b'); house(2, 10.5, '#f3efe6', '#45505e'); house(18, 10.5, '#e8e0d0', '#8a3a2e'); house(34, 10.5, '#e4ecef', '#a33b2b'); house(50, 10.5, '#efe3c9', '#45505e');
[[-30, -16], [56, -15], [62, 15], [-26, 16], [8, 16]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.4));
// Oma's door: wreath + open doorway
const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.07, 6, 16), mat('#2e6a2e', { flat: true })); wreath.position.set(24, 1.55, -7.93); village.add(wreath);
box(0.1, 0.1, 0.05, mat('#d22'), 24, 1.33, -7.9, village);
const doorway = box(1.0, 2.0, 0.05, mat('#1a120c'), 24, 1.0, -7.95, village); doorway.visible = false;
// fir trees with baubles
const balls = []; const BCOL = ['#e3262f', '#f2c21a', '#2a64c9', '#e8e8e8', '#c03ad0'];
function xmasFir(x, z, h) {
  const g = makeFir(h, village); g.position.set(x, 0, z);
  for (let i = 0; i < 12; i++) { const lv = rnd(i + x) * 0.75, y = h * (0.18 + lv * 0.72), r = h * 0.27 * (1 - lv * 0.85) + 0.02, a = rnd(i * 3 + z) * 6.28;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat(BCOL[i % 5], { r: 0.2, m: 0.6 })); village.add(b);
    const p = V(x + Math.cos(a) * r, y, z + Math.sin(a) * r); b.position.copy(p); balls.push({ b, p, d: rnd(i + x * 7) * 1.4 }); }
  const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), mat('#ffd21a', { e: '#ffb000', ei: 0.6 })); st.position.set(x, h + 0.05, z); village.add(st);
}
[[17, -6.4], [31, -6.4], [3, -6.4], [11, 6.7], [25, 6.7], [39, 6.7]].forEach(([x, z]) => xmasFir(x, z, 3.0));
function dropBalls(t) { balls.forEach(o => { const k = t - KUGELN - o.d; if (k <= 0) { o.b.position.copy(o.p); o.b.scale.setScalar(1); return; }
  const y = o.p.y - 4.9 * k * k; o.b.position.set(o.p.x, Math.max(0.06, y), o.p.z); o.b.scale.set(1, y < 0.06 ? 0.35 : 1, 1); }); }

// ================= PROPS =================
// ice-cream van, front +x, length 5
function makeTruck() {
  const g = new THREE.Group(); scene.add(g); const wh = mat('#f6f3ec', { r: 0.5 }), pk = mat('#f29bc4', { r: 0.5 }), dk = mat('#222', { r: 0.8 }), gl = mat('#9fc6e0', { r: 0.1, m: 0.3, t: 0.22 });
  box(5.0, 0.35, 2.2, dk, 0, 0.55, 0, g);
  box(3.9, 2.4, 2.2, wh, -0.55, 1.8, 0, g); box(3.92, 0.35, 2.22, pk, -0.55, 0.9, 0, g);
  box(1.1, 1.3, 2.1, wh, 1.95, 1.3, 0, g); box(1.0, 0.9, 2.12, gl, 1.95, 2.1, 0, g); box(0.06, 0.8, 1.9, gl, 2.48, 2.0, 0, g);
  box(0.06, 0.12, 1.6, mat('#ffffee', { e: '#ffffcc', ei: 0.5 }), 2.52, 0.95, 0, g);
  const wheels = []; for (const x of [-1.6, 1.7]) for (const z of [-1.0, 1.0]) { const w = cyl(0.42, 0.42, 0.3, mat('#151515'), x, 0.42, z, g, 14); w.rotation.x = Math.PI / 2; wheels.push(w); }
  // hatch with empty shelves (+z side)
  const hatch = canvasTex(360, 200, (c) => { c.fillStyle = '#3a3036'; c.fillRect(0, 0, 360, 200); c.fillStyle = '#9aa2ab'; for (const y of [70, 140]) c.fillRect(10, y, 340, 8);
    c.fillStyle = '#fff'; c.fillRect(70, 22, 220, 118); c.strokeStyle = '#e3262f'; c.lineWidth = 6; c.strokeRect(73, 25, 214, 112); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 30px IN'; c.fillText('SAISON-', 180, 66); c.fillText('BEDINGT', 180, 98); c.fillStyle = '#e3262f'; c.fillText('LEER', 180, 130); });
  plane(1.8, 1.0, hatch, -0.6, 1.85, 1.111, 0, g);
  const eis = canvasTex(512, 96, (c) => { c.fillStyle = '#f29bc4'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#fff'; c.font = '900 64px IN'; c.textAlign = 'center'; c.fillText('🍦 SOFTEIS 🍦', 256, 72); });
  plane(3.4, 0.55, eis, -0.55, 2.7, 1.111, 0, g); plane(3.4, 0.55, eis, -0.55, 2.7, -1.111, Math.PI, g);
  // cone on cab roof
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 10), mat('#c98a3e', { flat: true })); cone.rotation.z = Math.PI; cone.position.set(1.95, 2.45 + 0.45 + 0.05, 0); g.add(cone);
  const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), mat('#f29bc4')); s1.position.set(1.95, 3.45, 0); g.add(s1);
  const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), mat('#fff8e8')); s2.position.set(1.95, 3.85, 0); g.add(s2);
  // the church organ on the roof
  const organ = new THREE.Group(); g.add(organ); organ.position.set(-0.6, 3.0, 0);
  const wood = mat('#6b4628', { r: 0.7 }), gold = mat('#d8b24a', { r: 0.35, m: 0.7 }), pipeM = mat('#c9ced6', { r: 0.25, m: 0.85 });
  const base = box(3.7, 0.5, 1.4, wood, 0, 0.25, 0, organ); box(3.8, 0.08, 1.5, gold, 0, 0.52, 0, organ);
  const pipes = [];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 16; i++) { const x = -1.65 + i * 0.22, h = (0.7 + 1.7 * (1 - Math.abs(x) / 1.9)) * (1 - row * 0.18), z = 0.42 - row * 0.4;
    const p = new THREE.Group(); organ.add(p); p.position.set(x, 0.55, z); cyl(0.075, 0.075, h, pipeM, 0, h / 2, 0, p, 10); box(0.09, 0.07, 0.02, mat('#222'), 0, 0.22, 0.075, p);
    cyl(0.04, 0.075, 0.15, pipeM, 0, -0.0, 0, p, 10); pipes.push(p); }
  pipes.sort((a, b) => a.position.x - b.position.x || b.position.z - a.position.z);
  return { g, wheels, organ, pipes };
}
const tr = makeTruck();

function makeUfo() {
  const g = new THREE.Group(); scene.add(g);
  const disc = new THREE.Mesh(new THREE.SphereGeometry(3.4, 28, 12), mat('#b8c0ca', { r: 0.25, m: 0.8 })); disc.scale.set(1, 0.22, 1); disc.castShadow = true; g.add(disc);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.4, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#8fe0c8', { r: 0.05, m: 0.2, t: 0.6 })); dome.position.y = 0.5; g.add(dome);
  const lights = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd21a' : '#ff4a4a', toneMapped: false })); l.position.set(Math.cos(a) * 3.2, 0.05, Math.sin(a) * 3.2); g.add(l); lights.push(l); }
  const blau = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshBasicMaterial({ color: '#3a7cff', toneMapped: false })); blau.position.y = 2.0; g.add(blau);
  const bglow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#3a7cff', transparent: true, depthWrite: false, toneMapped: false })); bglow.position.y = 2.0; bglow.scale.setScalar(2.5); g.add(bglow);
  for (const a of [0.8, 2.9, 5.0]) { const l = cyl(0.06, 0.06, 1.4, mat('#777', { m: 0.7 }), Math.cos(a) * 2.0, -0.6, Math.sin(a) * 2.0, g, 6); l.rotation.z = Math.cos(a) * 0.3; }
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 3.4, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3a0', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); scene.add(beam);
  return { g, lights, blau, bglow, beam };
}
const ufo = makeUfo();

function makeAlien() {
  const a = person({ skinMat: mat('#7ccf4a', { r: 0.6 }), shirt: '#22356b', pants: '#1a2440', cap: '#22356b', shoes: '#111' });
  for (const x of [-0.1, 0.1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), mat('#0a0a0a', { r: 0.1 })); e.scale.set(1, 1.4, 0.5); e.position.set(x, 0.05, 0.24); e.rotation.z = x < 0 ? 0.4 : -0.4; a.head.add(e); }
  for (const x of [-0.14, 0.14]) { cyl(0.012, 0.012, 0.35, mat('#5aa83a'), x, 0.48, 0, a.head, 6); const k = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat('#ffd21a', { e: '#ffb000', ei: 0.8 })); k.position.set(x, 0.66, 0); a.head.add(k); }
  const star = box(0.1, 0.1, 0.02, mat('#d8b24a', { m: 0.8, r: 0.3 }), -0.15, 0.5, 0.17, a.torso);
  return a;
}
const al1 = makeAlien(), al2 = makeAlien();
const ticket = box(0.3, 0.4, 0.02, mat('#fff'), 0, -0.78, 0.12); al1.arms[1].add(ticket);

function makeOma() {
  const m = person({ shirt: '#8a6a9a', pants: '#4a4a5a', shoes: '#3a2a1e', glasses: true, belly: 0.06 });
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat('#e8e8ec', { r: 1 })); hair.position.y = 0.02; hair.rotation.x = -0.25; m.head.add(hair);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), mat('#e8e8ec', { r: 1 })); bun.position.set(0, 0.22, -0.2); m.head.add(bun);
  for (const x of [-0.12, 0.12]) box(0.03, 0.6, 0.02, mat('#d8c8a8'), x, 0.34, 0.2, m.torso);
  const aid = new THREE.Group(); m.arms[1].add(aid); aid.position.set(0, -0.8, 0.1); const ab = box(0.07, 0.11, 0.05, mat('#e8c8a8', { r: 0.4 }), 0, 0, 0, aid); const ab2 = box(0.025, 0.08, 0.025, mat('#e8c8a8'), 0, 0.09, 0.02, aid);
  return Object.assign(m, { aid });
}
const oma = makeOma();
const wrench = box(0.05, 0.4, 0.05, mat('#9aa2ab', { m: 0.8, r: 0.3 }), 0, -0.85, 0.08); const jimmy = makeJimmy(); jimmy.arms[1].add(wrench);

// sound rings
const rings = []; for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 6, 64), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })); scene.add(r); rings.push(r); }
function wave(t, t0, c, rmax, per, flat = true, col = '#ffffff', thick = 1) {
  rings.forEach((r, k) => { const ph = (t - t0) / per - k * 0.22; r.visible = ph > 0 && ph < 1 && t >= t0; if (!r.visible) return;
    const rad = 0.5 + ph * rmax; r.position.copy(c); r.scale.set(rad, rad, rad * thick); r.rotation.set(flat ? Math.PI / 2 : 0, 0, 0); r.material.opacity = 0.85 * (1 - ph); r.material.color.set(col); });
}
// space: Mars with its own horn
const MP = P(SP, 1500, 150, -500); const mars = new THREE.Group(); scene.add(mars); mars.position.set(...MP);
{ const m = new THREE.Mesh(new THREE.IcosahedronGeometry(60, 2), mat('#c4512a', { flat: true, r: 1 })); mars.add(m);
  for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(6 + rnd(i) * 6, 0), mat('#8a3418', { flat: true })); const a = rnd(i + 1) * 6.28, b = (rnd(i + 2) - 0.5) * 2.4; c.position.set(Math.cos(a) * Math.cos(b) * 58, Math.sin(b) * 58, Math.sin(a) * Math.cos(b) * 58); mars.add(c); }
  const horn = new THREE.Mesh(new THREE.ConeGeometry(16, 44, 18, 1, true), mat('#d8b24a', { r: 0.3, m: 0.8, ds: true })); horn.rotation.z = -Math.PI / 2; horn.position.set(-62 - 14, 22, 30); mars.add(horn);
  cyl(2.2, 2.2, 20, mat('#d8b24a', { r: 0.3, m: 0.8 }), -50, 22, 30, mars, 10).rotation.z = Math.PI / 2; }
const marsBulb = new THREE.Mesh(new THREE.SphereGeometry(9, 14, 10), mat('#151515', { r: 0.5 })); marsBulb.position.set(-60, 36, 30); mars.add(marsBulb);

const snowC = V(0, 0, 0);
function frame(t) {
  earth.visible = false; stars.visible = false; mars.visible = false; grass.visible = true; village.visible = road.visible = true;
  groundM.color.set('#d9e1e3'); setSky('#7f9cc4', '#c1cfdd', '#e4eaef'); scene.fog.near = 40; scene.fog.far = 170; hemi.intensity = 1.45; sun.intensity = 1.8;
  toScene(jimmy); jimmy.g.visible = true; wrench.visible = false; tr.g.visible = true; tr.g.position.set(TX, 0, TZ); tr.g.rotation.set(0, 0, 0); tr.organ.visible = true; tr.pipes.forEach((p, i) => { p.visible = true; p.scale.y = 1; });
  ufo.g.visible = false; ufo.beam.visible = false; al1.g.visible = false; al2.g.visible = false; ticket.visible = false; oma.g.visible = false; oma.aid.visible = false; doorway.visible = false;
  rings.forEach(r => r.visible = false); dropBalls(t);
  const inCab = () => { tr.g.add(jimmy.g); sit(jimmy, 1.75, 1.05, 0.45, Math.PI / 2); jimmy.g.position.y = 0.2; jimmy.arms[0].rotation.set(-1.2, 0, 0.1); jimmy.arms[1].rotation.set(-1.2, 0, -0.1); };
  const spin = (sp) => tr.wheels.forEach(w => w.rotation.y = -t * sp);
  const ufoAt = (x, y, z) => { ufo.g.visible = true; ufo.g.position.set(x, y, z); ufo.g.rotation.y = t * 1.5; ufo.lights.forEach((l, i) => l.visible = (Math.floor(t * 8) + i) % 3 !== 0); const bl = Math.floor(t * 4) % 2 === 0; ufo.blau.material.color.set(bl ? '#3a7cff' : '#0a1a50'); ufo.bglow.visible = bl; };
  const beamOn = () => { const y = ufo.g.position.y; ufo.beam.visible = true; ufo.beam.position.set(ufo.g.position.x, y / 2, ufo.g.position.z); ufo.beam.scale.set(1, Math.max(0.1, y - 0.3), 1); };
  const organHum = () => tr.pipes.forEach((p, i) => p.scale.y = 1 + 0.06 * Math.sin(t * 55 + i));
  const organTop = V(TX - 0.6, 5.2, TZ);
  const village3 = () => letItSnow(t, snowC.set(camera.position.x, 0, camera.position.z), 22);
  let shake = 0;

  if (t < HOOK) { // flash-forward: UFO over the organ van
    inCab(); ufoAt(TX - 0.5, 10.5, TZ); beamOn(); organHum(); wave(t, 0, organTop, 14, 1.4);
    shot(t, [[0, [TX + 3, 0.9, 9.5], [TX - 0.5, 5.0, TZ], 54], [HOOK, [TX + 2.5, 0.8, 8.5], [TX - 0.5, 5.6, TZ], 54]]); shake = 0.03;
  } else if (t < S.truck) { // aerial village
    tr.g.position.set(-12, 0, TZ); tr.organ.visible = false; stand(jimmy, -14, 6.5, Math.PI);
    shot(t, [[HOOK, [-30, 22, 30], [8, 0, -2], 44], [S.truck, [-24, 16, 26], [8, 0, -2], 44]]);
  } else if (t < S.legal) {
    tr.g.position.set(-12, 0, TZ); tr.organ.visible = false;
    if (t < JNIMMT) { const k = clamp((t - S.truck) / (JNIMMT - S.truck)); stand(jimmy, lerp(-16, -13.5, k), lerp(6.5, 2.2, k), Math.PI - 0.5); walk(jimmy, t);
      shot(t, [[S.truck, [-9, 2.2, 12], [-14.5, 1.2, 4], 46], [JNIMMT, [-9, 2.3, 11], [-13.5, 1.2, 2], 46]]);
    } else if (t < SAISON) { stand(jimmy, -11.2, 0.4, 0); jimmy.arms[1].rotation.set(-2.6, 0, -0.3); jimmy.head.rotation.y = 0.5;
      shot(t, [[JNIMMT, [-6.5, 2.0, 7.5], [-12, 1.8, TZ], 46], [SAISON, [-7.5, 2.4, 8.5], [-12, 1.9, TZ], 46]]);
    } else { stand(jimmy, -10.2, 0.6, -0.4); jimmy.head.rotation.y = -0.6;
      shot(t, [[SAISON, [-12.6, 1.75, 2.9], [-12.6, 1.45, -0.4], 44], [S.legal, [-12.6, 1.75, 2.5], [-12.6, 1.45, -0.4], 42]]); }
  } else if (t < S.organ) { // driving, law card
    inCab(); tr.organ.visible = false; const k = clamp((t - S.legal) / (S.organ - 0.6 - S.legal)); const x = lerp(-12, TX, ease(k)); tr.g.position.x = x; spin(k < 1 ? 6 : 0);
    if (t >= GRUESS && t < FUENF + 1) { jimmy.arms[0].rotation.set(-0.3, 0, 2.6 + Math.sin(t * 10) * 0.3); }
    shot(t, [[S.legal, [x - 4, 5.5, 11], [x + 1, 0.8, TZ], 46], [S.organ, [x - 3, 5.8, 11.5], [x + 1, 0.9, TZ], 46]]);
  } else if (t < S.honk) {
    if (t < SCHRAUBT) { inCab(); tr.organ.visible = false; if (t > LEISE - 0.3 && t < LEISE + 0.4) { jimmy.arms[1].rotation.set(-1.5, 0, -0.3); wave(t, LEISE - 0.3, V(TX + 2.6, 1.0, TZ), 0.9, 0.7, false); }
      shot(t, [[S.organ, [TX + 6.5, 1.6, 4.5], [TX + 1.5, 1.6, TZ], 44], [SCHRAUBT, [TX + 6, 1.5, 4], [TX + 1.6, 1.6, TZ], 42]]);
    } else { tr.g.add(jimmy.g); stand(jimmy, 1.05, 0, -Math.PI / 2); jimmy.g.position.y = 3.05; wrench.visible = true; jimmy.arms[1].rotation.set(-1.4 + Math.sin(t * 14) * 0.35, 0, 0);
      const n = Math.floor(clamp((t - SCHRAUBT - 0.2) / (PF48 - 0.5 - SCHRAUBT)) * 48); tr.pipes.forEach((p, i) => p.visible = i < n); tr.organ.children[0].visible = true;
      if (t < PF48) shot(t, [[SCHRAUBT, [TX + 3, 6.5, 8.5], [TX - 0.4, 3.6, TZ], 44], [PF48, [TX + 2, 6.2, 8.0], [TX - 0.6, 3.8, TZ], 44]]);
      else { jimmy.arms[1].rotation.set(-2.8, 0, 0); shot(t, [[PF48, [TX + 4, 0.6, 6.5], [TX - 0.6, 4.2, TZ], 54], [S.honk, [TX + 3.5, 0.5, 6.0], [TX - 0.6, 4.4, TZ], 54]]); }
    }
  } else if (t < S.space) {
    inCab();
    if (t < EINMAL) { jimmy.arms[1].rotation.set(t > DRUECKT ? -1.55 : -1.2, 0, t > DRUECKT ? -0.25 : -0.1); jimmy.head.rotation.y = 0.3;
      shot(t, [[S.honk, [TX + 4.8, 2.1, 0.6], [TX + 1.8, 1.9, TZ + 0.45], 42], [EINMAL, [TX + 4.4, 2.05, 0.3], [TX + 1.8, 1.9, TZ + 0.45], 38]]);
    } else if (t < KUGELN) { organHum(); wave(t, EINMAL, organTop, 26, 1.3); shake = 0.12 * Math.max(0.3, 1 - (t - EINMAL) / 2.6);
      shot(t, [[EINMAL, [TX + 9, 3.5, 12], [TX - 0.5, 3.5, TZ], 50], [KUGELN, [TX + 11, 5, 15], [TX - 0.5, 3.5, TZ], 52]]);
    } else if (t < NACHBAR) { organHum(); wave(t, EINMAL, organTop, 40, 1.6);
      shot(t, [[KUGELN, [27.5, 1.2, 1.6], [31, 1.4, -6.4], 46], [KUGELN + 1.8, [28.5, 1.0, 0.6], [31, 1.1, -6.4], 46], [NACHBAR, [26, 3.0, 4.0], [27, 1.0, -6.4], 50]]);
    } else { wave(t, EINMAL, organTop, 140, 2.4); shot(t, [[NACHBAR, [TX - 40, 55, 70], [TX, 0, TZ], 50], [S.space, [TX - 50, 90, 95], [TX, 0, TZ], 52]]); }
  } else if (t < S.ufo) { // space: ring leaves Earth, Mars honks back
    village.visible = road.visible = grass.visible = false; tr.g.visible = false; jimmy.g.visible = false; scene.fog.near = 1e4; scene.fog.far = 2e4; setSky('#02030a', '#050815', '#0a1024'); hemi.intensity = 0.6; sun.intensity = 2.6;
    earth.visible = true; mars.visible = true; placeStars(camera.position, 1400, 1); const E = P(SP, 0, -260, -40);
    if (t < MARS) { const er = rings; rings.forEach((r, k) => { const ph = (t - S.space) / 2.2 - k * 0.22; r.visible = ph > 0 && ph < 1; if (!r.visible) return; const rad = 225 + ph * 260; r.position.set(...E); r.scale.set(rad, rad, rad * 3); r.rotation.set(0, 0, 0); r.material.opacity = 0.9 * (1 - ph); r.material.color.set('#ffffff'); });
      if (t < ELF) shot(t, [[S.space, P(SP, 0, -200, 640), E, 50], [ELF, P(SP, 60, -160, 600), E, 50]]);
      else shot(t, [[ELF, P(SP, 60, -160, 600), E, 50], [MARS, [MP[0] - 260, MP[1] + 40, MP[2] + 230], MP, 46]]);
    } else { const sq = t > HUPT && t < HUPT + 0.6 ? 0.55 : 1; marsBulb.scale.set(1, sq, 1);
      if (t > HUPT) rings.forEach((r, k) => { const ph = (t - HUPT) / 1.6 - k * 0.22; r.visible = ph > 0 && ph < 1; if (!r.visible) return; const rad = 10 + ph * 120; r.position.set(MP[0] - 98, MP[1] + 22, MP[2] + 30); r.scale.set(rad, rad, rad * 3); r.rotation.set(0, Math.PI / 2, 0); r.material.opacity = 0.9 * (1 - ph); r.material.color.set('#ffd21a'); });
      shot(t, [[MARS, [MP[0] - 260, MP[1] + 40, MP[2] + 230], [MP[0] - 30, MP[1], MP[2]], 46], [S.ufo, [MP[0] - 240, MP[1] + 30, MP[2] + 210], [MP[0] - 40, MP[1] + 10, MP[2]], 46]]); }
  } else if (t < S.home) { // UFO lands, intergalactic traffic control
    setSky('#5a6e96', '#a8b8cc', '#dde4ea');
    const ux = TX + 9;
    if (t < VK) { const k = ease((t - S.ufo) / (VK - 0.4 - S.ufo)); ufoAt(ux, lerp(28, 1.3, k), 0); beamOn(); stand(jimmy, TX + 3.2, 1.2, Math.PI / 2 + 0.4); jimmy.head.rotation.x = -0.4; jimmy.arms[0].rotation.set(0, 0, 0.5); jimmy.arms[1].rotation.set(0, 0, -0.5);
      shot(t, [[S.ufo, [TX - 2, 1.3, 6], [ux - 1, 6, 0], 54], [VK, [TX - 1.5, 1.6, 6], [ux - 2, 2.5, 0], 52]]);
    } else { ufoAt(ux, 1.3, 0); stand(jimmy, TX + 3.2, 1.2, Math.PI / 2); stand(al1, TX + 4.6, 1.3, -Math.PI / 2); stand(al2, TX + 5.4, 0.2, -Math.PI / 2 - 0.3);
      const k = clamp((t - VK) / 0.8); al1.g.position.x = lerp(ux - 1.5, TX + 4.6, k); al2.g.position.x = lerp(ux - 1.0, TX + 5.4, k); if (k < 1) { walk(al1, t); walk(al2, t); }
      if (t < MELODIE) shot(t, [[VK, [TX + 4, 2.2, 8.5], [TX + 5, 1.4, 0.5], 46], [MELODIE, [TX + 4, 2.0, 7.5], [TX + 4.5, 1.4, 0.8], 44]]);
      else if (t < PORTO) { al1.arms[1].rotation.set(-2.6, 0, 0.4); al1.head.rotation.y = -0.6; al2.arms[0].rotation.set(-1.4, 0, -0.2); jimmy.head.rotation.y = -0.5;
        shot(t, [[MELODIE, [TX + 7.5, 2.2, 6.5], [TX + 1.5, 2.6, TZ], 48], [PORTO, [TX + 7.8, 2.6, 7.0], [TX + 1.0, 3.0, TZ], 48]]);
      } else { ticket.visible = true; al1.arms[1].rotation.set(-1.4, 0, 0); jimmy.arms[1].rotation.set(-1.0, 0, 0); jimmy.head.rotation.x = 0.25;
        if (t < MIO) shot(t, [[PORTO, [TX + 2.2, 2.0, 4.5], [TX + 4.0, 1.3, 1.25], 44], [MIO, [TX + 2.4, 1.95, 4.2], [TX + 4.0, 1.3, 1.25], 42]]);
        else shot(t, [[MIO, [TX + 2.0, 1.7, 3.0], [TX + 4.6, 1.6, 1.3], 40], [S.home, [TX + 2.1, 1.7, 2.8], [TX + 4.6, 1.6, 1.3], 38]]); }
    }
  } else { // Oma opens the door
    setSky('#5a6e96', '#a8b8cc', '#dde4ea'); ufoAt(TX + 9, 1.3, 0); doorway.visible = true;
    stand(oma, 24, -7.35, 0); stand(jimmy, 23.4, -4.6, Math.PI + 0.15); stand(al1, 25.2, -4.8, Math.PI - 0.4); stand(al2, 26.2, -5.4, Math.PI - 0.6); ticket.visible = true; al1.arms[1].rotation.set(-0.3, 0, 0);
    if (t < S.quiz) {
      if (t < NICHTS) { jimmy.arms[0].rotation.set(-0.2, 0, 2.6 + Math.sin(t * 10) * 0.3);
        shot(t, [[S.home, [21.5, 2.2, -1.2], [24, 1.4, -7.4], 44], [NICHTS, [21.8, 2.0, -2.2], [24, 1.5, -7.4], 42]]);
      } else if (t < HOER) { oma.arms[0].rotation.set(-0.5, 0, 0.7); oma.arms[1].rotation.set(-0.5, 0, -0.7); oma.head.rotation.z = 0.15 * Math.sin(t * 2);
        shot(t, [[NICHTS, [24.6, 1.8, -3.0], [24, 1.6, -7.4], 40], [HOER, [24.5, 1.8, -3.4], [24, 1.6, -7.4], 38]]);
      } else { oma.aid.visible = true; oma.arms[1].rotation.set(-2.3, 0, -0.35); oma.head.rotation.y = -0.3;
        shot(t, [[HOER, [24.0, 1.95, -5.2], [24.05, 1.75, -7.4], 40], [S.quiz, [24.0, 1.95, -5.5], [24.05, 1.75, -7.4], 40]]); }
    } else shot(t, [[S.quiz, [TX - 18, 18, 24], [TX + 4, 0, -3], 46], [TIM.total, [TX - 22, 21, 28], [TX + 4, 0, -3], 46]]);
  }
  if (village.visible) village3(); else snow.visible = false;
  if (shake) { camera.position.x += Math.sin(t * 71) * shake; camera.position.y += Math.sin(t * 53 + 1) * shake; }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'JIMMY WILL DER OMA NUR', 'FROHE WEIHNACHTEN HUPEN.', 'PRÜFUNGSFRAGE 078', { top: 280, bSize: 42 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, S.truck + 0.2, JNIMMT, 'MONAT', '❄ DEZEMBER', { top: 240 });
  o.chip(t, JNIMMT + 0.6, SAISON, 'FAHRZEUG', '🍦 EISWAGEN', { top: 240 });
  o.chip(t, SAISON + 0.9, S.legal, 'INHALT', '❌ 0 KUGELN EIS', { cls: 'red', top: 240 });
  o.para(t, S.legal + 0.2, FUENF - 0.2, '§ 16 Abs. 1 StVO (sinngemäß)', 'SCHALLZEICHEN', 'Hupen darf nur, wer außerorts überholt oder sich oder andere gefährdet sieht.', { top: 210 });
  o.chip(t, FUENF - 0.1, S.organ, 'HUPEN ZUM GRÜSSEN', '💶 5 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, LEISE, SCHRAUBT, 'SERIENHUPE', '🔈 „MÖP“', { top: 240 });
  o.chip(t, SCHRAUBT + 0.9, PF48, 'UMBAU', '⛪ KIRCHENORGEL', { top: 240 });
  o.stamp(t, PF48 + 0.2, S.honk, '48 PFEIFEN', { left: 160 });
  o.chip(t, EINMAL + 0.1, KUGELN, 'HUPVORGÄNGE', '☝ 1', { top: 240 });
  o.chip(t, EINMAL + 0.9, KUGELN, 'LAUTSTÄRKE', '📢 247 DEZIBEL', { cls: 'red', top: 340, size: 30 });
  o.chip(t, KUGELN + 1.1, NACHBAR, 'CHRISTBAUMKUGELN', '💥 ALLE', { cls: 'red', top: 240 });
  o.stamp(t, NACHBAR + 0.3, S.space, 'NACHBARLANDKREIS: AUCH', { left: 40, size: 36 });
  o.chip(t, S.space + 0.6, ELF, 'REICHWEITE', '🌍 ERDE VERLASSEN', { top: 240 });
  o.chip(t, ELF + 0.4, MARS, 'LAUFZEIT', '⏱ 11 MIN', { cls: 'yel', top: 240 });
  o.stamp(t, HUPT + 0.3, S.ufo, 'MARS HUPT ZURÜCK', { blue: true, left: 90, size: 44 });
  o.chip(t, S.ufo + 0.6, VK, 'LANDUNG', '🛸 VOR OMAS HAUS', { top: 240 });
  o.chip(t, VK + 0.4, MELODIE, 'INTERGALAKTISCHE', '👽 VERKEHRSKONTROLLE', { top: 240 });
  o.chip(t, ZEHN - 0.1, PORTO, 'HUPEN MIT MELODIE', '🎵 + 10 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, MIO - 0.1, S.home, 'PORTO ZUM MARS', '📮 4.000.000 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, NICHTS + 0.4, HOER, 'OMA HAT GEHÖRT', '🔇 NICHTS', { top: 240 });
  o.chip(t, HOER + 0.7, S.quiz, 'HÖRGERÄT', '🦻 AUS', { cls: 'yel', top: 240, size: 34 });
  o.quiz(t, S.quiz, 'Wann darf man innerorts hupen?', ['Wenn man sich oder andere gefährdet sieht.', 'An Weihnachten.', 'Ab 48 Pfeifen.', 'Wenn der Mars zurückhupt.'], [68.42, 71.84, 73.84, 76.76], L[11]);
  finishOverlay(t, o, [HOOK, S.truck, JNIMMT, SAISON, S.legal, S.organ, SCHRAUBT, PF48, S.honk, KUGELN, NACHBAR, S.space, MARS, S.ufo, VK, MELODIE, PORTO, MIO, S.home, NICHTS, HOER, S.quiz], [EINMAL, HUPT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
