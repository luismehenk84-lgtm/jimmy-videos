// ================= DIE WISCHMANN-DOKU 12 – DER FAHRSTUHL-KNOPF-DAUERDRÜCKER =================
RED = new Set(['fahrstuhl-knopf-dauerdrücker', '400', 'mal', 'beleidigt', 'dach', '9000', 'außerirdischer', '1', 'stock']);
lane.visible = false; iss.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 22.0, GC = 24.35;
const CUT = { b: w(1, 0) - 0.1, close: w(1, 2) - 0.15, mad: w(1, 5) - 0.2, lift: w(2, 0) - 0.12, ext: w(2, 4) - 0.1, spc: w(2, 8) - 0.15, alien: w(2, 10) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 27.12, stairs: w(4, 2) - 0.12 };
const TB = CUT.ext + 0.42; // burst through the roof
// ---------- lobby ----------
const lob = new THREE.Group(); scene.add(lob);
const wallM = mat('#d9c9a4', { r: 0.95 }), wall2 = mat('#6f8f86', { r: 0.95 }), steel = mat('#aeb6bd', { m: 0.55, r: 0.35 }), dark = mat('#23272e');
{ const f = canvasTex(512, 512, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#e6dfd0' : '#a8503c'; g.fillRect(i * 64, j * 64, 64, 64); } }); f.wrapS = f.wrapT = THREE.RepeatWrapping; f.repeat.set(5, 5);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: f, roughness: 0.5 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.04, 8.9); m.receiveShadow = true; lob.add(m); }
const WZ = -3.15;
box(9, 13, 0.3, wallM, -5.95, 6.5, WZ, lob); box(9, 13, 0.3, wallM, 5.95, 6.5, WZ, lob); box(2.9, 9.9, 0.3, wallM, 0, 8.05, WZ, lob);
box(9, 1.2, 0.02, wall2, -5.95, 0.6, WZ + 0.16, lob); box(9, 1.2, 0.02, wall2, 5.95, 0.6, WZ + 0.16, lob);
for (const x of [-1.5, 1.5]) box(0.14, 3.1, 0.12, steel, x, 1.55, WZ + 0.18, lob); box(3.14, 0.14, 0.12, steel, 0, 3.1, WZ + 0.18, lob);
const shaftBack = box(4, 13, 0.1, mat('#15171b'), 0, 6.5, -6.2, lob); for (const x of [-1.95, 1.95]) box(0.1, 13, 3, mat('#1b1e23'), x, 6.5, -4.7, lob);
const doors = [-1, 1].map(s => { const d = box(1.45, 2.95, 0.06, steel, s * 0.725, 1.52, WZ + 0.02, lob); box(0.03, 2.7, 0.07, mat('#7b838b', { m: 0.5 }), -s * 0.6, 0, 0, d); return d; });
// column with the button
box(0.5, 3.6, 0.7, mat('#c4b38c'), 2.4, 1.8, -1.95, lob); box(0.56, 0.2, 0.76, wall2, 2.4, 3.6, -1.95, lob);
box(0.05, 0.72, 0.44, steel, 2.13, 1.5, -1.82, lob);
const btnM = mat('#e3262f', { e: '#ff2010', ei: 0.3 }); const btn = cyl(0.13, 0.13, 0.08, btnM, 2.09, 1.5, -1.82, lob, 24); btn.rotation.z = Math.PI / 2;
const btnRing = cyl(0.17, 0.17, 0.03, mat('#333'), 2.1, 1.5, -1.82, lob, 24); btnRing.rotation.z = Math.PI / 2;
// staircase right next to it (12 steps!)
const NST = 12, SH = 0.22, SW = 0.26, SX = -2.05; const stepY = (x) => clamp(Math.floor((SX - x) / SW) + 1, 0, NST) * SH;
for (let i = 0; i < NST; i++) { const h = (i + 1) * SH; box(SW, h, 1.3, mat(i % 2 ? '#b98a58' : '#c99a66'), SX - (i + 0.5) * SW, h / 2, -2.3, lob); }
box(3.4, NST * SH, 1.3, mat('#b8a47c'), SX - NST * SW - 1.7, NST * SH / 2, -2.3, lob);
for (let i = 0; i <= NST; i += 3) { const x = SX - i * SW, y = i * SH; cyl(0.03, 0.03, 0.95, dark, x, y + 0.48, -1.72, lob, 8); }
{ const L2 = Math.hypot(NST * SW, NST * SH); const r = box(L2, 0.06, 0.07, mat('#7a3b22'), SX - NST * SW / 2, NST * SH / 2 + 0.95, -1.72, lob); r.rotation.z = -Math.atan2(SH, SW); }
box(1.0, 2.1, 0.06, mat('#7a3b22'), -5.9, NST * SH + 1.05, WZ + 0.18, lob);
const sgn = (txt, sub, bg, fg) => canvasTex(640, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 640, 256); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(14, 14, 612, 228); g.fillStyle = fg; g.textAlign = 'center'; g.font = '900 96px IN'; g.fillText(txt, 320, 125, 590); g.font = '800 54px IN'; g.fillText(sub, 320, 205, 590); });
plane(1.9, 0.76, sgn('↖ 1. STOCK', 'Treppe · 12 Stufen', '#1f8a4c', '#fff'), -2.75, 3.55, WZ + 0.17, 0, lob);
plane(1.0, 0.4, sgn('1. STOCK', 'willkommen', '#fff', '#111'), -5.9, NST * SH + 2.4, WZ + 0.17, 0, lob);
plane(1.2, 0.48, sgn('AUFZUG', '1x drücken reicht!', '#ffd21a', '#111'), 3.4, 2.3, WZ + 0.17, 0, lob);
// plant + letter boxes
cyl(0.25, 0.2, 0.45, mat('#a8503c'), 3.3, 0.25, -2.5, lob); for (let i = 0; i < 7; i++) { const l = box(0.1, 0.9, 0.03, mat('#3f8a3a'), 3.3 + Math.sin(i) * 0.15, 0.85, -2.5 + Math.cos(i) * 0.12, lob); l.rotation.set(Math.cos(i) * 0.4, i, -Math.sin(i) * 0.4); }
const rubble = new THREE.Group(); lob.add(rubble); for (let i = 0; i < 26; i++) { const s = 0.12 + rnd(i) * 0.28; const b = box(s, s * 0.7, s, mat(i % 3 ? '#b7a88a' : '#8d8577', { flat: true }), (rnd(i + 2) - 0.5) * 3, s * 0.35 + 0.04, -4.6 + rnd(i + 5) * 2.6, rubble); b.rotation.y = i; }
const beamL = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 12, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3c0', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })); beamL.position.set(0, 6, -4.5); rubble.add(beamL);
// ---------- the offended lift (cabin with a face) ----------
const cab = new THREE.Group(); scene.add(cab); const CW = 3.2, CH = 2.75, CD = 2.4;
{ const inn = mat('#c98a4a', { r: 0.6 }); box(CW, 0.12, CD, mat('#4a4f58'), 0, 0.0, 0, cab); box(CW, 0.14, CD, steel, 0, CH, 0, cab); box(CW, CH, 0.08, inn, 0, CH / 2, -CD / 2, cab); for (const x of [-1, 1]) { box(0.08, CH, CD, inn, x * CW / 2, CH / 2, 0, cab); box(0.12, CH, 0.1, steel, x * CW / 2, CH / 2, CD / 2, cab); }
  const mir = box(2.4, 1.0, 0.02, mat('#dfeaf2', { r: 0.15, m: 0.6 }), 0, 1.75, -CD / 2 + 0.05, cab); mir.castShadow = false; box(2.9, 0.06, 0.06, steel, 0, 1.0, -CD / 2 + 0.12, cab);
  const li = box(1.6, 0.03, 0.8, mat('#fff', { e: '#fff6dd', ei: 1.2 }), 0, CH - 0.09, 0.1, cab); li.castShadow = false;
  const pn = box(0.03, 0.8, 0.4, steel, CW / 2 - 0.06, 1.45, 0.72, cab); for (let i = 0; i < 6; i++) { const b = cyl(0.045, 0.045, 0.03, mat('#e3262f', { e: '#ff2010', ei: 0.7 }), CW / 2 - 0.09, 1.2 + Math.floor(i / 2) * 0.24, 0.63 + (i % 2) * 0.18, cab, 12); b.rotation.z = Math.PI / 2; } }
const rope = cyl(0.035, 0.035, 3.2, dark, 0.2, CH + 1.5, 0, cab, 8); rope.rotation.z = 0.25;
function makeFace(parent, y, z, s = 1) { const g = new THREE.Group(); parent.add(g); g.position.set(0, y, z); g.scale.setScalar(s); box(1.9, 0.72, 0.14, mat('#2b3038'), 0, 0, 0, g);
  const eyes = [-0.42, 0.42].map(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 14), mat('#fff', { r: 0.4 })); e.scale.z = 0.5; e.position.set(x, -0.02, 0.09); g.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), mat('#111')); p.scale.z = 0.5; p.position.set(x, -0.03, 0.2); g.add(p); const b = box(0.56, 0.13, 0.12, mat('#e3262f'), x, 0.25, 0.2, g); return { e, p, b, x }; });
  return { g, set(a, lx = 0, ly = 0) { eyes.forEach(q => { q.b.rotation.z = -Math.sign(q.x) * -0.5 * a; q.b.position.y = lerp(0.36, 0.2, a); q.p.position.x = q.x + lx * 0.1; q.p.position.y = -0.03 + ly * 0.1; }); } }; }
const faceW = makeFace(lob, 3.62, WZ + 0.24), faceC = makeFace(cab, CH + 0.42, CD / 2 - 0.05);
const flames = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.7, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd23a' : '#ff7a1e', transparent: true, opacity: 0.9, toneMapped: false })); m.rotation.x = Math.PI; cab.add(m); flames.push(m); }
// ---------- people ----------
const pr = person({ shirt: '#2f6fc0', pants: '#5a4a38', buzz: '#6a4020', brows: true, tie: '#e0a020' });
const lady = person({ shirt: '#c04a80', pants: '#3a3a4a', buzz: '#c9903a', shoes: '#c04a80' }); { const h = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mat('#c9903a')); h.position.set(0, 0.32, -0.1); lady.head.add(h); }
const plantG = person({ shirt: '#5a8a3a', pants: '#8a7a5a', buzz: '#2a1a10', glasses: true });
const pizz = person({ shirt: '#d7262e', pants: '#2a2f3a', cap: '#d7262e' });
const alien = person({ shirt: '#8a94a4', pants: '#555f70', shoes: '#333', skinMat: mat('#6fd04a', { r: 0.5 }), tie: '#8a4ac0' });
{ alien.head.scale.setScalar(1.28); alien.head.position.y = 1.07; for (const x of [-0.11, 0.11]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), mat('#0a0a14', { r: 0.1 })); e.scale.set(0.85, 1.25, 0.5); e.position.set(x, 0.06, 0.22); alien.head.add(e); const a = cyl(0.014, 0.014, 0.3, mat('#4aa02a'), x, 0.38, 0, alien.head, 6); a.rotation.z = -x * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), mat('#ffd21a', { e: '#ffd21a', ei: 0.8 })); b.position.set(x * 1.6, 0.54, 0); alien.head.add(b); } }
const caseB = box(0.14, 0.34, 0.48, mat('#6a3a1c'), 0, -0.92, 0, alien.arms[1]);
const bags = [box(0.3, 0.36, 0.2, mat('#f4e8c8')), box(0.3, 0.36, 0.2, mat('#7ac0d8'))]; box(0.05, 0.3, 0.05, mat('#e0a840'), 0.05, 0.25, 0, bags[0]);
const pbox = box(0.62, 0.07, 0.62, mat('#f4efe2')); plane(0.5, 0.2, canvasTex(256, 100, (g) => { g.fillStyle = '#d7262e'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText('PIZZA', 128, 75); }), 0, 0.04, 0, 0, pbox).rotation.x = -Math.PI / 2;
const soot = new THREE.Group(); pr.head.add(soot); for (let i = 0; i < 9; i++) { const s = box(0.05, 0.34, 0.05, mat('#2a2320'), (i % 3 - 1) * 0.13, 0.35, (Math.floor(i / 3) - 1) * 0.12, soot); s.rotation.set((Math.floor(i / 3) - 1) * 0.35, 0, -(i % 3 - 1) * 0.4); } box(0.14, 0.09, 0.02, mat('#2a2320'), 0.15, -0.05, 0.235, soot);
const ALL = [pr, lady, plantG, pizz, alien];
ALL.forEach(p => p.head.children.forEach(c => { if (c.geometry?.parameters?.radius === 0.268) c.scale.multiplyScalar(1.05); }));
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
// ---------- exterior: apartment house ----------
const EXH = 15; const ext = new THREE.Group(); scene.add(ext); const bld = new THREE.Group(); ext.add(bld); bld.position.set(0, 0, -12);
box(10, EXH, 8, mat('#e2b98a'), 0, EXH / 2, 0, bld); box(10.6, 0.5, 8.6, mat('#7a4a3a'), 0, EXH, 0, bld);
for (let f = 0; f < 5; f++) for (let i = 0; i < 4; i++) { const x = -3.6 + i * 2.4, y = 1.9 + f * 2.8; if (f === 0 && (i === 1 || i === 2)) continue; box(1.4, 1.4, 0.1, mat('#fff'), x, y, 4.02, bld); box(1.2, 1.2, 0.12, mat('#2a4058', { r: 0.2 }), x, y, 4.04, bld); if (f % 2 === i % 2) { box(1.7, 0.6, 0.6, mat(['#d7262e', '#3f8a3a', '#2a6fd0'][(f + i) % 3]), x, y - 1.0, 4.3, bld); } }
box(2.2, 2.6, 0.12, mat('#5a3322'), 0, 1.3, 4.04, bld);
for (const x of [-3.8, 3.6]) { box(0.9, 1.5, 0.9, mat('#8a4a3a'), x, EXH + 1.0, -1.5, bld); }
const HCO = [['#e8d9b5', '#8a3a2a'], ['#cfe0e8', '#4a4a52'], ['#f0c9a8', '#7a2a22'], ['#dfe8c8', '#5a3a2a']];
[-32, -21, 14, 25, 36].forEach((x, i) => house(x, -13, HCO[i % 4][0], HCO[i % 4][1], Math.PI)); [-27, -16, -5, 6, 17, 28].forEach((x, i) => house(x, -28, HCO[(i + 1) % 4][0], HCO[(i + 1) % 4][1], Math.PI)); [-9, 8, 19].forEach(x => tree(x, -7, 1));
const bits = []; for (let i = 0; i < 46; i++) bits.push(box(0.3 + rnd(i) * 0.8, 0.2 + rnd(i + 1) * 0.3, 0.3 + rnd(i + 2) * 0.7, mat(i % 3 ? '#8a4a3a' : '#e2b98a', { flat: true })));
const bm = makeBoom(26), smoke = makePuffs(12, '#d8d4cc'), bsm = makePuffs(8, '#6a6460'), dst = makePuffs(10, '#cbbf9f');
// ---------- space: stop no. 9000 ----------
const SY = 2000; const plat = new THREE.Group(); space.add(plat);
var stockS; { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(3.4, 1), mat('#8c8494', { flat: true, r: 1 })); r.scale.set(1, 0.42, 0.8); r.position.set(0, -1.45, 4.15); r.receiveShadow = true; plat.add(r); box(3.4, 0.1, 4.2, mat('#6b6f7a'), 0, -0.02, 3.4, plat); box(1.3, 0.03, 4.0, mat('#c4202a'), 0, 0.045, 3.4, plat);
  cyl(0.05, 0.05, 2.6, steel, -1.5, 1.3, 2.3, plat); const stockSign = plane(1.7, 0.68, sgn('9.000. STOCK', 'All · Zutritt für alle', '#1d3f8f', '#ffd21a'), -1.5, 2.7, 2.36, 0.35, plat); stockS = stockSign;
  const u = new THREE.Group(); plat.add(u); u.position.set(-4.6, 1.6, -1.5); u.rotation.z = 0.12; cyl(0.8, 2.1, 0.45, mat('#9aa4b4', { m: 0.6, r: 0.3 }), 0, 0.2, 0, u, 28); cyl(2.1, 1.0, 0.4, mat('#7b8494', { m: 0.6, r: 0.3 }), 0, -0.22, 0, u, 28); const d = new THREE.Mesh(new THREE.SphereGeometry(0.75, 20, 12, 0, 6.3, 0, 1.6), mat('#7fe0ff', { r: 0.1, t: 0.7 })); d.position.y = 0.4; u.add(d); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; const l = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mat('#ffd21a', { e: '#ffd21a', ei: 1.2 })); l.position.set(Math.sin(a) * 1.95, 0, Math.cos(a) * 1.95); u.add(l); } }
// satellite for Wischmann
const SATP = V(9, SY + 1.2, 3); const sat = new THREE.Group(); scene.add(sat); sat.position.copy(SATP);
box(1.5, 0.9, 1.3, mat('#d8a93a', { m: 0.5, r: 0.35 }), 0, -0.45, 0, sat); for (const s of [-1, 1]) { box(0.5, 0.08, 0.08, steel, s * 1.0, -0.45, 0, sat); for (let i = 0; i < 3; i++) box(0.95, 0.05, 1.5, mat('#1d3f8f', { m: 0.3, r: 0.25 }), s * (1.75 + i * 1.02), -0.45, 0, sat); }
plane(1.2, 0.48, sgn('SATELLIT', 'Bitte nicht betreten', '#fff', '#d7262e'), 0, -0.45, 0.66, 0, sat);
{ const d = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 10, 0, 6.3, 0, 1.1), mat('#eee', { ds: true })); d.rotation.x = 2.4; d.position.set(0, -1.15, 0.5); sat.add(d); }
const WP = V(SATP.x, SATP.y, SATP.z), CAMW = V(WP.x + 1.5, WP.y + 1.6, WP.z + 4.4), wmFace = Math.atan2(1.5, 4.4);
function gestureOn(p, t, g0, withProps) {
  const k = t - g0; if (withProps) { lips.visible = false; thumb.visible = false; }
  if (k < 0) return 'pre';
  if (k < 0.85) { if (withProps) thumb.visible = true; const e = ease((k - 0.02) / 0.2); p.arms[0].rotation.set(0, 0, -1.25 * e); p.head.rotation.y = -0.35 * e; return 'he'; }
  if (k < 2.15) { // flat hand up in front of the face, swinging right-left-right-left while whistling
    const e = ease((k - 0.85) / 0.25); p.head.rotation.y = -0.35 * (1 - e); if (withProps) lips.visible = k > 1.05;
    const sw = k > 1.1 ? Math.sin((k - 1.1) * 2 * Math.PI * 1.9) * 0.38 * clamp((2.1 - k) / 0.12) : 0;
    p.arms[0].rotation.set(lerp(0, -1.95, e), lerp(0, -0.4, e), lerp(-1.25, 0.32, e) + sw); return 'wisch'; }
  const e = ease((k - 2.15) / 0.35); p.arms[0].rotation.set(lerp(-1.95, 0, e), lerp(-0.4, 0, e), lerp(0.32, 0, e)); return 'poker';
}
// ---------- pressing ----------
const HITS = [w(1, 1), w(1, 2), w(1, 4)];
function pressK(t) { // 0..1 = finger on the button
  if (t >= CUT.b && t < CUT.mad) { let m = 0; HITS.forEach((h, i) => { const n = i + 1; for (let j = 0; j < n; j++) { const q = t - h - 0.12 - j * 0.24; if (q > -0.12 && q < 0.14) m = Math.max(m, 1 - Math.abs(q) / 0.14); } }); return m; }
  const f = t >= CUT.mad && t < CUT.lift ? 9 : t < CUT.b ? 2.6 : 5; return 0.5 + 0.5 * Math.sin(t * f * 6.283); }
function pressPose(p, t, mad) { const k = pressK(t); p.arms[0].rotation.set(-1.66 + 0.42 * (1 - k), 0, 0); p.torso.rotation.x = 0.05 + 0.08 * k; p.head.rotation.x = 0.04;
  if (mad) { const k2 = 1 - k; p.arms[1].rotation.set(-1.66 + 0.42 * (1 - k2), 0, -0.45); p.torso.rotation.x = 0.12 + 0.05 * Math.sin(t * 57); p.head.rotation.x = 0.15 * Math.sin(t * 40); p.g.position.y = 0.05 + 0.05 * Math.abs(Math.sin(t * 28)); } }
const clicks = (t) => t < CUT.b ? Math.floor(1 + t * 2.6) : t < CUT.mad ? 15 + HITS.reduce((a, h, i) => a + clamp(Math.floor((t - h) / 0.24) + 1, 0, i + 1), 0) : Math.min(400, Math.round(lerp(21, 400, ease((t - CUT.mad) / 1.1))));
// passengers inside the cabin (cabin position c)
function board(t, withAlien, face = 0) { const c = cab.position; const put = (p, x, z, ry, up = 0) => { stand(p, c.x + x, c.z + z, ry); p.g.position.y = c.y + 0.06 + up; };
  const fl = t >= CUT.spc ? 1 : 0, bob = (i) => fl * (0.05 + 0.05 * Math.sin(t * 2 + i));
  put(pr, 0.86, 0.5, Math.PI / 2); pressPose(pr, t, false); pr.g.position.y += bob(0) * 0.5;
  put(lady, -0.12, 0.35, 0.12 + face, bob(1)); put(plantG, -0.62, -0.62, 0.15 + face, 0.12 + bob(2) + fl * 0.28); put(pizz, 0.42, -0.62, 0.1 + face, 0.12 + bob(3) + fl * 0.28);
  if (withAlien) put(alien, -1.0, 0.45, 0.2 + face, bob(4)); }
// ================= FRAME =================
function frame(t) {
  const inLob = t < CUT.ext || t >= CUT.after, inExt = t >= CUT.ext && t < CUT.spc, inSp = t >= CUT.spc && t < CUT.after;
  if (inSp) setSky('#03040c', '#090c22', '#141a3c'); else if (inLob) setSky('#cbbd98', '#cbbd98', '#cbbd98'); else setSky('#3f86e0', '#8fc0f2', '#d8ecff');
  hemi.intensity = inSp ? 1.7 : 1.5; sun.intensity = inSp ? 2.6 : 2.2; snow.visible = false;
  scene.fog.near = inSp ? 900 : 60; scene.fog.far = inSp ? 3000 : 170;
  lob.visible = inLob; ext.visible = village.visible = road.visible = inExt; space.visible = inSp; sat.visible = inSp; plat.visible = t >= CUT.alien && inSp; grass.visible = inExt;
  ALL.forEach(p => p.g.visible = false); bags.forEach(b => b.visible = false); pbox.visible = false; soot.visible = t >= CUT.after; bits.forEach(b => b.visible = false); flames.forEach(f => f.visible = false); rope.visible = !inLob; rubble.visible = t >= CUT.after; caseB.visible = true;
  [smoke, bsm, dst].forEach(a => a.forEach(s => s.visible = false)); boom(bm, t, TB, V(0, EXH, -12), 3.2);
  let foc = V(0, 0, -1), hot = 0.3;
  cab.visible = t >= CUT.lift && t < CUT.after; cab.rotation.set(0, 0, 0); faceC.g.visible = !inLob; faceC.set(1, 0, 0.2);
  // ---- lobby before ----
  if (t < CUT.lift) {
    doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * 0.725); faceW.set(0, 0.5, -0.4); faceW.g.rotation.z = 0;
    const mad = t >= CUT.mad; stand(pr, 1.27, -2.2, Math.PI / 2); pressPose(pr, t, mad); if (t < CUT.b) pr.head.rotation.y = -0.12;
    const sh = (i) => 0.12 * Math.sin(t * 1.4 + i * 2);
    stand(lady, -0.05, -1.7, 1.05); lady.head.rotation.y = 0.2 + sh(0); lady.arms[0].rotation.x = lady.arms[1].rotation.x = -0.1; stand(plantG, -1.0, -2.1, 0.9); plantG.head.rotation.y = 0.3 + sh(1); plantG.head.rotation.z = 0.1 * Math.sin(t); stand(pizz, -0.85, -0.95, 1.1); pizz.head.rotation.y = 0.2 + sh(2); pizz.arms.forEach(a => a.rotation.x = -1.35);
    bags.forEach((b, i) => { b.visible = true; b.position.set(-0.05 + (i ? 0.2 : -0.24), 0.62, -1.7 + (i ? -0.36 : 0.38)); b.rotation.y = 1.05; }); pbox.visible = true; pbox.position.set(-0.28, 1.4, -0.66); pbox.rotation.set(0, 1.1, 0);
    btn.position.x = 2.075 + 0.035 * pressK(t); hot = mad ? lerp(0.4, 3.2, ease((t - CUT.mad) / 1.0)) : 0.25 + 0.6 * pressK(t); if (mad) puff(bsm, (t - CUT.mad) % 1.2, 0.2, V(2.05, 1.6, -1.8), 0.35), bsm.forEach(s => s.scale.multiplyScalar(0.22)); foc = V(1, 0, -2);
    if (mad) faceW.set(ease((t - CUT.mad) / 1), 0.6, -0.5);
  }
  // ---- offended lift ----
  if (t >= CUT.lift && t < CUT.ext) { cab.position.set(0, 0, -4.5); board(t, false, 0); const q = t - CUT.lift; const sk = ease((q - 0.4) / 0.6) * 0.03; const cl2 = ease((q - 1.25) / 0.35); doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * lerp(2.12, 0.725, cl2)); faceW.set(1, 0.9 * Math.sin(q * 9) * clamp(1 - q), -0.7); faceW.g.rotation.z = Math.sin(t * 50) * sk * 1.6; faceW.g.scale.setScalar(1 + 0.25 * eob(q / 0.4));
    pizz.head.rotation.x = lady.head.rotation.x = -0.25; puff(smoke, t, CUT.lift + 0.55, V(-1.5, 3.5, -2.7), 0.8); foc = V(0, 0, -3); } else faceW.g.scale.setScalar(1);
  // ---- through the roof ----
  if (inExt) { const q = t - TB; const y = q < 0 ? EXH - 6 : EXH - 1.5 + 15 * q + 16 * q * q; cab.position.set(0, y, -12); cab.visible = q >= -0.02; cab.rotation.z = 0.12 * Math.sin(t * 13); if (cab.visible) { board(t, false); ALL.slice(0, 4).forEach(p => { p.g.rotation.x = 0; if (p !== pr) p.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 2.6)); }); }
    bld.position.x = q < 0 ? Math.sin(t * 60) * 0.12 : 0; bld.scale.y = q < 0 ? 1 + 0.03 * Math.sin(t * 34) : 1; foc = V(0, EXH, -12);
    bits.forEach((b, i) => { b.visible = q > 0; const vx = (rnd(i + 3) - 0.5) * 16, vy = 7 + rnd(i + 5) * 15, vz = (rnd(i + 7) - 0.3) * 12; b.position.set(vx * q, EXH + vy * q - 7 * q * q, -12 + vz * q); b.rotation.set(q * 8 + i, q * 6, i); }); }
  // ---- space ----
  if (inSp) { cab.position.set(0, SY + 0.05, 0); if (t < CUT.alien) { const q = t - CUT.spc; cab.position.y += lerp(-4, 0, ease(q / 1.2)); cab.rotation.z = 0.05 * Math.sin(t * 5) * (1 - ease(q / 1.4)); }
    foc = V(0, SY, 1); board(t, t >= CUT.crowd, 0); placeStars(V(0, SY, 0), 600, 1); earth.rotation.y = t * 0.03;
    bags.forEach((b, i) => { b.visible = t < CUT.alien; b.position.set(-1.05 + i * 0.35, cab.position.y + 2.1 - i * 0.5 + 0.1 * Math.sin(t * 1.5 + i), 0.9 - i * 0.1); b.rotation.set(t * 0.6, t * 0.5 + i, 0.4); }); pbox.visible = t < CUT.crowd; pbox.position.set(0.55, cab.position.y + 2.25, 0.4); pbox.rotation.set(0.5, t * 0.7, 0.3 * Math.sin(t));
    if (t >= CUT.alien && t < CUT.wm) { const k = clamp((t - CUT.alien - 0.05) / 1.75); const z = lerp(3.6, 0.45, k), x = lerp(0, -1.0, ease((k - 0.45) / 0.55)); stand(alien, x, z, k < 1 ? Math.PI + 0.35 * (k > 0.45 ? 1 : 0) : 0.4); alien.g.position.y = SY + 0.12; if (k < 1) walk(alien, t * 1.2); alien.arms[1].rotation.x *= 0.3; if (k >= 1) alien.g.rotation.y = lerp(Math.PI + 0.35, 6.28 + 0.6, ease((t - CUT.alien - 1.8) / 0.4)); lady.g.rotation.y = 0; lady.head.rotation.x = -0.1; faceC.set(0.7, 0, -0.9); lady.g.position.x += 0.0; }
  } else placeStars(V(0, 0, 0), 10, 0);
  flames.forEach((f, i) => { f.visible = (inExt && t > TB) || (inSp && t < CUT.alien); const a = i % 6, s = (0.8 + 0.4 * Math.sin(t * 60 + i * 2)); f.position.set(-1.25 + a * 0.5, -0.8 * s, i < 6 ? 0.5 : -0.5); f.scale.set(1, s, 1); });
  stockS.visible = t < CUT.crowd;
  // ---- crowd gesture in the cabin ----
  if (t >= CUT.crowd && t < CUT.after) { [alien, lady, plantG, pizz].forEach((p, i) => gestureOn(p, t, GC + 0.04 * i, false)); if (t > GC + 0.3) pr.head.rotation.y = -0.75 * ease((t - GC - 0.3) / 0.3); if (t > GC + 0.9 && t < GC + 1.9) pr.arms[0].rotation.x = -1.4; }
  // ---- back in the lobby ----
  if (t >= CUT.after) { doors.forEach((d, i) => { d.position.x = (i ? 1 : -1) * 2.12; }); faceW.set(0.9, 0.8, -0.6); faceW.g.rotation.z = -0.13;
    stand(pr, 1.27, -2.2, Math.PI / 2); pressPose(pr, t, t > w(4, 7) - 0.2); btn.position.x = 2.075 + 0.035 * pressK(t); hot = 0.4 + 0.8 * pressK(t);
    stand(alien, 0.1, -1.55, 0.95); alien.head.rotation.y = t < CUT.stairs ? 0.25 : lerp(0.25, -0.9, ease((t - CUT.stairs - 0.3) / 0.4)); alien.head.rotation.z = 0.12 * Math.sin(t * 1.6);
    if (t >= CUT.stairs - 0.05) { [[lady, 0], [plantG, 0.75], [pizz, 1.5]].forEach(([p, d]) => { const x = -1.75 - (t - CUT.stairs + 1.0 - d) * 1.05; stand(p, x, -2.3, -Math.PI / 2); walk(p, t); p.g.position.y = 0.05 + lerp(stepY(x), clamp((SX - x) / SW + 0.5, 0, NST) * SH, 0.6); }); }
    puff(dst, t, CUT.after - 0.25, V(0, 0.4, -3.4), 1.6); foc = V(-1, 0, -2); }
  btnM.emissiveIntensity = hot;
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05; if (wm.g.visible) foc = WP.clone();
  gestureOn(wm, t, GW, true);
  if (t < GW) wm.head.rotation.y = -0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4));
  sun.target.position.copy(foc); sun.position.copy(foc).add(inSp ? V(7, 14, 22) : V(9, 22, 20));
  // ---------- camera ----------
  if (t < CUT.b) shot(t, [[0, [-2.4, 2.0, 5.2], [0.75, 1.25, -2.2], 40], [CUT.b, [-1.7, 1.85, 3.9], [0.85, 1.2, -2.2], 39]]);
  else if (t < CUT.close) shot(t, [[CUT.b, [-0.3, 1.9, 1.4], [1.55, 1.3, -2.0], 42], [CUT.close, [-0.1, 1.85, 1.0], [1.6, 1.3, -2.0], 42]]);
  else if (t < CUT.mad) shot(t, [[CUT.close, [0.95, 1.75, -0.35], [1.98, 1.42, -1.86], 40], [CUT.mad, [1.05, 1.7, -0.5], [2.0, 1.42, -1.86], 38]]);
  else if (t < CUT.lift) { shot(t, [[CUT.mad, [-0.9, 2.1, 1.5], [1.5, 1.35, -2.0], 45], [CUT.lift, [-0.4, 1.9, 1.0], [1.6, 1.3, -2.0], 43]]); camShake(t, CUT.mad + 0.1, 0.03, 2.5); }
  else if (t < CUT.ext) { shot(t, [[CUT.lift, [0, 2.0, 5.6], [0, 1.9, -3], 45], [CUT.ext, [0, 2.0, 4.0], [0, 2.1, -3], 45]]); camShake(t, CUT.lift + 0.4, 0.04, 1.6); }
  else if (t < CUT.spc) { const cy = Math.max(EXH - 3, cab.position.y * (t >= TB ? 1 : 0)); shot(t, [[0, [9, 13, 17], [0, Math.min(cy, EXH + 14) - 0.5, -12], 52]]); camShake(t, TB, 0.35, 0.7); }
  else if (t < CUT.alien) shot(t, [[CUT.spc, [3.6, SY + 5.4, 10.5], [0, SY + 0.6, 0], 46], [CUT.alien, [2.6, SY + 3.6, 9.0], [0, SY + 1.0, 0], 44]]);
  else if (t < CUT.wm) shot(t, [[CUT.alien, [4.6, SY + 2.7, 8.6], [-0.2, SY + 1.15, 1.4], 44], [CUT.wm, [2.4, SY + 2.2, 7.6], [-0.3, SY + 1.2, 0.4], 42]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [WP.x + 3.4, WP.y + 2.0, WP.z + 8.5], [WP.x, WP.y + 0.6, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x - 0.24, WP.y + 1.42, WP.z], 41], [CUT.crowd, [CAMW.x - 0.1, CAMW.y, CAMW.z - 0.2], [WP.x - 0.24, WP.y + 1.45, WP.z], 40]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [-0.3, SY + 1.9, 8.6], [-0.15, SY + 1.3, 0], 41], [CUT.after, [-0.3, SY + 1.85, 8.2], [-0.15, SY + 1.3, 0], 41]]);
  else if (t < CUT.stairs + 0.0) shot(t, [[CUT.after, [-1.5, 2.1, 4.6], [0.7, 1.35, -2.3], 44], [CUT.stairs, [-1.3, 2.0, 4.0], [0.75, 1.35, -2.3], 43]]);
  else shot(t, [[CUT.stairs, [-1.0, 2.2, 7.0], [0.0, 1.6, -2.4], 45], [CUT.stairs + 1.1, [-1.0, 2.6, 12.2], [-1.15, 1.75, -2.4], 47], [TOT, [-1.0, 2.6, 11.9], [-1.15, 1.75, -2.4], 47]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="right:40px;transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n" style="font-size:29px">Fahrstuhl-Knopf-Dauerdrücker</div><div class="l">Homo drückdrückdrückus</div><div class="h">LEBENSRAUM: ERDGESCHOSS · VOR DEM AUFZUG</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  const cnt = (s, bg = '#111') => o.h.push(`<div class="tag" style="right:30px;left:auto;top:240px;font-size:32px;background:${bg};color:#fff">${s}</div>`);
  if (t < CUT.lift) cnt(`👆 ${clicks(t)}× gedrückt`, t >= CUT.mad ? '#e3262f' : '#111');
  if (t >= CUT.close + 0.1 && t < CUT.mad) pTag('💡 Knopf leuchtet schon', CUT.close + 0.1);
  if (t >= CUT.mad + 0.5 && t < CUT.lift) pTag('🔥 Knopf: 340 °C', CUT.mad + 0.5, '#e3262f', '#fff');
  if (t >= CUT.lift + 0.2 && t < CUT.ext) pTag('😤 Fahrstuhl: beleidigt', w(2, 3) - 0.1 > t ? t : w(2, 3) - 0.1, '#e3262f', '#fff', t < w(2, 3) - 0.1 ? 2000 : 930);
  if (t >= TB && t < CUT.spc) cnt('⬆️ Stockwerk ' + Math.round(lerp(6, 480, ease((t - TB) / 0.8))));
  if (t >= CUT.spc && t < CUT.alien) cnt('⬆️ Stockwerk ' + Math.round(lerp(480, 9000, ease((t - CUT.spc) / 1.0))).toLocaleString('de-DE'));
  if (t >= CUT.alien && t < CUT.wm) { cnt('🔔 9.000. Stock'); if (t > CUT.alien + 0.9) pTag('👽 „Mahlzeit.“', CUT.alien + 0.9, '#1f8a4c', '#fff'); }
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= CUT.after && t < CUT.stairs) cnt(`👆 ${401 + Math.floor((t - CUT.after) * 5)}× gedrückt`);
  if (t >= CUT.stairs) cnt(`👆 ${411 + Math.floor((t - CUT.stairs) * 9)}× gedrückt`, '#e3262f');
  if (t >= w(4, 6) - 0.05) pTag('🚶 Treppe daneben: 12 Stufen', w(4, 6) - 0.05, '#1f8a4c', '#fff');
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;font-size:25px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.close, CUT.mad, CUT.lift, CUT.ext, CUT.spc, CUT.alien, CUT.wm, CUT.crowd, CUT.after], [TB]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
