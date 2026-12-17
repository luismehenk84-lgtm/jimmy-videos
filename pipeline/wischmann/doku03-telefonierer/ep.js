// ================= DIE WISCHMANN-DOKU 03 – DER LAUT-TELEFONIERER =================
RED = new Set(['laut-telefonierer', 'ruheabteil', '90', 'dezibel', 'kontonummer', 'hamburg', 'münchen', 'warteschleife', 'orchester', 'sprachnachricht']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 25.55, GC = 27.9;
const CUT = { ext: w(0, 4) - 0.05, station: 23.7, wm: 25.1, crowd: GC - 0.25, dir: GC + 1.2, after: 30.7 };
const oin = w(3, 3) - 0.1;
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#6b4a2e', '#e8e8e8', '#3fa0a8'];
grass.position.y = -1.2;
// ---------- train (carriage along x, floor y=0, width z ±1.8) ----------
const train = new THREE.Group(); scene.add(train);
const WALL = mat('#eef0f2', { r: 0.5 }), RED_M = mat('#d7262e', { r: 0.5 }), IN_M = mat('#d9d4c8', { r: 0.8 });
const WIN = []; for (let x = -12.6; x <= 12.6; x += 2.2) WIN.push(x); // window centres (one at x=0.6 → Wischmann shot)
function carriage(x0, len, nose) {
  const g = new THREE.Group(); train.add(g); g.position.x = x0;
  box(len, 0.12, 3.6, mat('#7a7f88', { r: 0.9 }), 0, -0.06, 0, g); // floor
  box(len, 1.0, 3.5, mat('#3a3d44'), 0, -0.6, 0, g); // underframe
  box(len, 0.2, 3.7, WALL, 0, 2.75, 0, g); // roof
  for (const z of [-1.8, 1.8]) {
    box(len, 0.9, 0.12, WALL, 0, 0.45, z, g); box(len, 0.16, 0.13, RED_M, 0, 0.25, z * 1.003, g); box(len, 0.55, 0.12, WALL, 0, 2.38, z, g);
    for (const wx of WIN) if (Math.abs(wx - x0) < len / 2) box(0.6, 1.25, 0.12, WALL, wx - x0 + 1.1, 1.525, z, g);
  }
  for (const s of [-1, 1]) box(0.12, 2.8, 3.6, WALL, s * len / 2, 1.4, 0, g); // end walls
  if (nose) { const n = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 12, 0, Math.PI), WALL); n.rotation.y = Math.PI / 2; n.scale.set(1, 0.75, 2.4); n.position.set(len / 2, 1.0, 0); g.add(n);
    box(0.1, 0.5, 2.0, mat('#1c2a3a', { r: 0.1, m: 0.4 }), len / 2 + 3.1, 1.5, 0, g).rotation.z = 0.9; }
  return g;
}
const car = carriage(0, 26, false); carriage(26.6, 26, true); carriage(-26.6, 26, false);
// interior
for (const z of [-1.7, 1.7]) box(26, 0.06, 0.45, mat('#9aa0a8', { m: 0.5, r: 0.4 }), 0, 2.15, z * 0.92, car); // luggage racks
box(26, 0.02, 0.6, mat('#4a5a8a'), 0, 0.01, 0, car); // aisle carpet
const ruheTex = canvasTex(512, 128, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('🤫 RUHEABTEIL', 256, 88); });
for (let k = 0; k < 3; k++) plane(1.3, 0.32, ruheTex, -3 + k * 4.4, 2.42, -1.72, 0, car);
plane(1.3, 0.32, ruheTex, 12.9, 2.2, 0, -Math.PI / 2, car);
const SEATS = []; for (let r = 0; r < 10; r++) for (const z of [-1.4, -0.82, 0.82, 1.4]) { const x = -r * 1.15; SEATS.push([x, z]);
  box(0.55, 0.12, 0.55, mat('#2a4a8a', { r: 0.9 }), x, 0.45, z, car); box(0.12, 0.85, 0.55, mat('#2a4a8a', { r: 0.9 }), x - 0.3, 0.9, z, car); box(0.12, 0.15, 0.3, mat('#ddd'), x - 0.3, 1.38, z, car); }
train.traverse(o => { if (o.isMesh) o.castShadow = false; });
// track + landscape
const rails = new THREE.Group(); scene.add(rails); for (const z of [-0.75, 0.75]) box(400, 0.12, 0.1, mat('#888', { m: 0.6 }), 0, -1.12, z, rails); box(400, 0.06, 3.4, mat('#8a7f70'), 0, -1.18, 0, rails);
const side = []; for (let i = 0; i < 36; i++) { const g = new THREE.Group(); scene.add(g); cyl(0.2, 0.25, 1.6, mat('#6b4a2e'), 0, 0.8, 0, g, 6); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + rnd(i) * 0.6, 0), mat(['#3f8a3a', '#4f9a3f', '#2f7a3a'][i % 3], { flat: true })); c.position.y = 2.6; g.add(c); side.push([g, i * 9 + rnd(i) * 5, i % 2 ? 14 + rnd(i + 3) * 8 : -9 - rnd(i + 5) * 8]); }
const poles = []; for (let i = 0; i < 12; i++) { const p = new THREE.Group(); scene.add(p); cyl(0.08, 0.08, 6, mat('#777'), 0, 1.8, -2.6, p, 6); box(0.08, 0.08, 2.6, mat('#777'), 0, 4.7, -1.4, p); poles.push([p, i * 30]); }
const catenary = box(400, 0.03, 0.03, mat('#333'), 0, 4.5, 0, scene);
function signTex(txt) { return canvasTex(512, 128, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#1d3f8f'; g.fillRect(8, 8, 496, 112); g.fillStyle = '#fff'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText(txt, 256, 90); }); }
const signM = new THREE.Group(); scene.add(signM); cyl(0.07, 0.07, 3, mat('#777'), -1.2, 0.3, 0, signM, 6); cyl(0.07, 0.07, 3, mat('#777'), 1.2, 0.3, 0, signM, 6); plane(3.4, 0.85, signTex('MÜNCHEN HBF'), 0, 2.0, 0.05, 0, signM);
// station platform (only at the end)
const plat = new THREE.Group(); scene.add(plat);
box(80, 1.15, 5, mat('#b9b6ae', { r: 0.95 }), 0, -0.6, 4.6, plat); box(80, 0.02, 0.25, mat('#f2f2f2'), 0, 0.0, 2.4, plat).castShadow = false;
box(80, 0.2, 6, mat('#8a9096'), 0, 4.2, 4.6, plat); for (let x = -36; x <= 36; x += 8) cyl(0.12, 0.12, 4.2, mat('#7a7e86'), x, 2.1, 6.6, plat, 8);
plane(3.4, 0.85, signTex('MÜNCHEN HBF'), 6, 3.3, 6.4, 0, plat);
const bench = new THREE.Group(); plat.add(bench); bench.position.set(0.6, 0, 4.2); box(1.8, 0.08, 0.5, mat('#8a5a2e'), 0, 0.45, 0, bench); for (const x of [-0.75, 0.75]) box(0.08, 0.45, 0.45, mat('#444'), x, 0.22, 0, bench);

// ---------- cast ----------
function seated(p, x, z, ry = Math.PI / 2) { sit(p, x, 0.52, z, ry); p.g.position.y = 0.52 - 0.88 + 0.05; p.arms[0].rotation.set(-0.5, 0, 0); p.arms[1].rotation.set(-0.5, 0, 0); }
const tel = person({ shirt: '#f08a2a', pants: '#3a4a6a', comb: '#c9a06a', belly: 0.12 }); car.add(tel.g); tel.g.rotation.order = 'YXZ';
const phone = box(0.09, 0.03, 0.17, mat('#111', { r: 0.3 }), 0, -0.72, 0.05, tel.arms[1]);
const screen = box(0.075, 0.005, 0.14, mat('#6fc3ff', { e: '#6fc3ff', ei: 1 }), 0, -0.70, 0.05, tel.arms[1]);
const recDot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), mat('#ff2a2a', { e: '#ff0000', ei: 3 })); recDot.position.set(0, -0.66, 0.05); tel.arms[1].add(recDot);
const TELP = [0, -1.4];
// passengers
const PAX = []; SEATS.forEach(([x, z], i) => { if ((x === 0 && z !== -0.82) || rnd(i * 3.1) < 0.38) return;
  const p = person({ shirt: QC[i % QC.length], pants: ['#333', '#2a3a5a', '#5a4a3a'][i % 3], comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 4 === 1 }); car.add(p.g); p.g.rotation.order = 'YXZ';
  const pad = box(0.2, 0.01, 0.26, mat('#fafafa'), 0, -0.72, 0.08, p.arms[1]); PAX.push({ p, x, z, ph: rnd(i), pad }); });
// orchestra (standing in the aisle behind him) + conductor
const ORCH = []; const INS = ['vio', 'vio', 'bass', 'vio', 'tuba', 'vio', 'vio', 'bass', 'drum', 'vio', 'tuba', 'vio', 'vio', 'harp'];
INS.forEach((k, i) => { const x = -0.9 - i * 0.82, z = (i % 2 ? 0.16 : -0.16) + (k === 'harp' ? 0 : 0);
  const p = person({ shirt: '#151515', pants: '#151515', tie: '#111', comb: ['#3a2a1c', '#111', '#888', '#c9a06a'][i % 4], glasses: i % 3 === 0, shoes: '#111' }); car.add(p.g); p.g.rotation.order = 'YXZ';
  const ins = new THREE.Group(); p.g.add(ins);
  if (k === 'vio') { box(0.12, 0.05, 0.4, mat('#8a4a1e', { r: 0.4 }), 0, 0, 0, ins); ins.position.set(-0.25, 1.65, 0.25); ins.rotation.set(0.2, 0.5, 0.3); }
  if (k === 'bass') { box(0.5, 1.4, 0.22, mat('#7a3a14', { r: 0.4 }), 0, 0, 0, ins); box(0.06, 0.6, 0.06, mat('#222'), 0, 1.0, 0, ins); ins.position.set(0.1, 0.8, 0.4); ins.rotation.z = 0.15; }
  if (k === 'tuba') { const tb = cyl(0.18, 0.4, 0.9, mat('#e0b33a', { m: 0.9, r: 0.25 }), 0, 0, 0, ins, 14); ins.position.set(0.15, 1.45, 0.3); ins.rotation.z = -0.3; }
  if (k === 'drum') { cyl(0.42, 0.35, 0.55, mat('#b87a2a', { m: 0.7, r: 0.3 }), 0, 0, 0, ins, 16); box(0.84, 0.02, 0.84, mat('#f2ead8'), 0, 0.28, 0, ins); ins.position.set(0, 0.8, 0.55); }
  if (k === 'harp') { box(0.08, 1.7, 0.08, mat('#c9a032', { m: 0.8 }), 0, 0, 0, ins); box(0.08, 0.08, 0.9, mat('#c9a032', { m: 0.8 }), 0, 0.82, 0.4, ins); for (let s = 0; s < 6; s++) box(0.01, 1.4 - s * 0.2, 0.01, mat('#fff'), 0, -0.05 - s * 0.1 + 0.15, 0.12 + s * 0.13, ins); ins.position.set(0, 1.0, 0.45); }
  ORCH.push({ p, x, z, ins, k, ph: rnd(i + 40), d: i * 0.12 }); });
const cond = person({ shirt: '#151515', pants: '#151515', tie: '#fff', comb: '#d8d8d8', glasses: true, shoes: '#111' }); car.add(cond.g); cond.g.rotation.order = 'YXZ';
const baton = box(0.02, 0.45, 0.02, mat('#fff'), 0, -0.85, 0.05, cond.arms[1]);
// hold-music / speaker rings from the phone
const RINGS = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 6, 40), new THREE.MeshBasicMaterial({ color: '#ffd21a', transparent: true })); scene.add(r); RINGS.push(r); }
// ---------- Wischmann on the platform bench ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(0.6, 0.5, 4.2);
const CAMW = V(0.6, 1.55, 0.2); // inside the train, telephoto through the window
const wmFace = Math.atan2(CAMW.x - WP.x, CAMW.z - WP.z);

// generic gesture on any person (timings from Luis' clip: Hey 0.10–0.70, pff 1.17, pfff 1.60–1.95)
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

// ================= FRAME =================
const vAt = t => t < CUT.station ? 9 : 9 * (1 - ease((t - CUT.station) / 1.4));
const sAt = t => { if (t < CUT.station) return t * 9; const k = clamp((t - CUT.station) / 1.4); return CUT.station * 9 + 9 * 1.4 * (k - (k ** 3 - k ** 4 / 2)); };
function frame(t) {
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.5; sun.intensity = 2.0; grass.visible = true;
  sun.target.position.set(0, 0, 0); sun.position.set(10, 24, 16);
  const sc = sAt(t), moving = vAt(t) > 0.05;
  side.forEach(([g, x0, z]) => { g.position.set(((x0 - sc) % 324 + 324) % 324 - 162, -1.2, z); });
  poles.forEach(([p, x0]) => p.position.set(((x0 - sc) % 360 + 360) % 360 - 180, -1.2, 0));
  const shake = moving ? Math.sin(t * 23) * 0.004 : 0; train.position.y = shake;
  signM.position.set(t > 13 && t < CUT.station ? 6 - (t - w(2, 7)) * 14 : 999, -1.2, -4.2);
  // platform slides in during "Doch dann…" and stops
  const ks = clamp((t - CUT.station) / 1.4); plat.position.set(t >= CUT.station ? 22 * Math.pow(1 - ks, 2) : 999, 0, 0);
  // ---- the phone guy ----
  seated(tel, TELP[0], TELP[1]); tel.head.rotation.x = -0.05;
  const spk = t >= w(1, 0) - 0.2; // speaker on
  phone.visible = screen.visible = true; recDot.visible = false;
  if (!spk) { tel.arms[1].rotation.set(-2.75, 0, -0.45); tel.head.rotation.z = 0.12; tel.torso.rotation.x = Math.sin(t * 3) * 0.03; } // phone at the ear
  else if (t < CUT.after + 2.2) { tel.arms[1].rotation.set(-1.55 + Math.sin(t * 9) * 0.05, -0.35, 0); tel.torso.rotation.x = -0.12; tel.head.rotation.x = 0.12 + Math.abs(Math.sin(t * 7)) * 0.06; } // speaker-flat, shouting into it
  else if (t < w(5, 5) - 0.2) { const e = ease((t - CUT.after - 2.2) / 0.4); tel.arms[1].rotation.set(lerp(-1.55, -0.5, e), lerp(-0.35, 0, e), 0); tel.head.rotation.x = 0.25 * e; } // hung up… (looks at phone)
  else { const e = ease((t - w(5, 5) + 0.2) / 0.3); tel.arms[1].rotation.set(lerp(-0.5, -1.75, e), -0.3, 0); tel.torso.rotation.x = -0.15; tel.head.rotation.x = 0.1; recDot.visible = Math.floor(t * 3) % 2 === 0; } // voice message
  if (t >= CUT.crowd && t < CUT.after) tel.head.rotation.y = Math.sin(t * 5) * 0.4; // looks around, puzzled
  // speaker rings
  const ringsOn = spk && t < CUT.station + 0.2;
  RINGS.forEach((r, i) => { const k = ((t * 1.2 + i / RINGS.length) % 1); r.visible = ringsOn; if (!ringsOn) return; tel.arms[1].updateWorldMatrix(true, false); const pp = V(0, -0.72, 0.05).applyMatrix4(tel.arms[1].matrixWorld);
    r.position.copy(pp); r.rotation.set(0, Math.PI / 2, 0); r.scale.setScalar(0.2 + k * (t > w(3, 1) ? 2.4 : 1.6)); r.material.opacity = (1 - k) * 0.85; r.material.color.set(t > w(3, 1) ? '#7ad0ff' : '#ffd21a'); });
  // ---- passengers ----
  PAX.forEach((q, i) => { seated(q.p, q.x, q.z); q.pad.visible = false;
    const near = Math.abs(q.x) < 2.5;
    if (t >= CUT.crowd && t < CUT.after + 0.5) { q.p.arms[0].rotation.set(0, 0, 0); gestureOn(q.p, t, GC + q.ph * 0.08, false); return; }
    if (t > w(1, 2) && t < w(1, 4)) { q.p.arms[0].rotation.set(-2.9, 0, 0.5); q.p.arms[1].rotation.set(-2.9, 0, -0.5); q.p.torso.rotation.z = near ? 0.15 * (q.z > -1 ? 1 : -1) : 0; } // hands on ears
    else if (t >= w(1, 4) && t < w(2, 0)) { q.pad.visible = true; q.p.arms[1].rotation.set(-1.0, 0, 0); q.p.arms[0].rotation.set(-1.1 + Math.sin(t * 14 + i) * 0.12, 0.3, 0); q.p.head.rotation.x = 0.35; } // write down his account number
    else if (t >= w(3, 0) && t < CUT.crowd) { q.p.head.rotation.y = q.z < 0 ? 0.25 : -0.25; q.p.head.rotation.x = Math.sin(t * 6 + i) * 0.05; } // stare
    if (t > w(0, 6) && t < w(1, 2) && near && q.x !== 0) q.p.torso.rotation.z = 0.12; // lean away
  });
  // ---- orchestra ----
  ORCH.forEach((o, i) => { const k = clamp((t - oin - o.d) / 0.35); stand(o.p, o.x, o.z, Math.PI / 2, k > 0); o.p.g.scale.setScalar(Math.max(0.001, eob(k))); o.ins.visible = k > 0;
    if (t >= CUT.crowd && t < CUT.after + 0.5) { gestureOn(o.p, t, GC + o.ph * 0.08, false); return; }
    if (o.k === 'vio') { o.p.arms[0].rotation.set(-1.5, 0.3, 0.2); o.p.arms[1].rotation.set(-1.3 + Math.sin(t * 9 + i) * 0.35, -0.6, 0); o.p.head.rotation.z = 0.25; }
    else if (o.k === 'tuba') { o.p.arms[0].rotation.set(-1.2, 0, 0); o.p.arms[1].rotation.set(-1.2, 0, 0); o.p.torso.rotation.z = Math.sin(t * 4) * 0.05; }
    else if (o.k === 'drum') { o.p.arms[0].rotation.set(-1.0 - Math.abs(Math.sin(t * 8)) * 0.6, 0, 0); o.p.arms[1].rotation.set(-1.0 - Math.abs(Math.sin(t * 8 + 1.5)) * 0.6, 0, 0); }
    else { o.p.arms[0].rotation.set(-1.1, 0, 0); o.p.arms[1].rotation.set(-0.9 + Math.sin(t * 7 + i) * 0.3, 0, 0); }
  });
  stand(cond, 1.1, 0.0, -Math.PI / 2, (t > oin - 0.2 && t < CUT.station) || (t >= CUT.crowd && t < CUT.after + 0.5)); baton.visible = true;
  if (t >= CUT.crowd) { cond.g.rotation.y = Math.PI / 2; gestureOn(cond, t, GC + 0.05, false); cond.arms[1].rotation.set(-0.3, 0, 0); }
  else { cond.arms[1].rotation.set(-2.2 + Math.sin(t * 6) * 0.5, 0, Math.cos(t * 6) * 0.4); cond.arms[0].rotation.set(-1.8 + Math.sin(t * 6 + 1) * 0.3, 0, -0.3); }
  // Wischmann
  wm.g.visible = t >= CUT.station; stand(wm, WP.x + plat.position.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y;
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  if (t < CUT.ext) shot(t, [[0, [9, -0.2, 11], [-2, 0.8, 0], 40], [CUT.ext, [6, -0.1, 9.5], [-3, 0.9, 0], 38]]);
  else if (t < w(1, 0) - 0.25) shot(t, [[CUT.ext, [4.6, 1.8, -0.3], [0, 1.3, -1.2], 40], [w(1, 0), [3.8, 1.7, -0.6], [0, 1.3, -1.2], 38]]);
  else if (t < w(1, 4) - 0.05) shot(t, [[w(1, 0), [4.2, 1.9, 0.4], [0, 1.2, -1.1], 44], [w(1, 2), [3.4, 1.75, 0.1], [0, 1.3, -1.1], 40], [w(1, 4), [3.3, 1.75, 0.1], [0, 1.3, -1.1], 38]]);
  else if (t < w(2, 0) - 0.15) shot(t, [[w(1, 4), [3.2, 2.2, 0.0], [-5, 1.0, -0.3], 52], [w(2, 0), [2.6, 2.0, 0.0], [-5, 1.0, -0.3], 50]]);
  else if (t < w(3, 0) - 0.15) shot(t, [[w(2, 0), [-8, -0.6, -6.5], [4, 1.0, 0], 46], [w(2, 6), [-2, -0.6, -6.8], [6, 1.0, 0], 46], [w(3, 0), [0, -0.5, -6.8], [8, 1.0, 0], 44]]);
  else if (t < oin - 0.15) shot(t, [[w(3, 0), [4.0, 1.75, -0.5], [0, 1.3, -1.2], 40], [oin, [3.3, 1.7, -0.7], [0, 1.35, -1.2], 36]]);
  else if (t < CUT.station) shot(t, [[oin, [3.4, 2.4, -1.1], [-6, 0.9, 0.4], 54], [CUT.station, [2.9, 2.35, -1.0], [-6, 0.9, 0.4], 50]]);
  else if (t < CUT.wm) shot(t, [[CUT.station, [-6, 2.0, 8.0], [8, 1.0, 3.2], 50], [CUT.wm, [-5, 1.9, 7.6], [4, 1.2, 3.6], 46]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.4, CAMW.y, CAMW.z - 0.6], [WP.x, WP.y + 1.3, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z - 0.5], [WP.x, WP.y + 1.4, WP.z], 40], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z - 0.4], [WP.x, WP.y + 1.45, WP.z], 37]]);
  else if (t < CUT.dir) shot(t, [[CUT.crowd, [3.6, 2.3, 0.3], [-5, 1.1, -0.2], 56], [CUT.dir, [3.7, 2.35, 0.3], [-5, 1.1, -0.2], 56]]);
  else if (t < CUT.after) shot(t, [[CUT.dir, [4.4, 1.95, 0.6], [1.1, 1.4, 0.0], 40], [CUT.after, [4.2, 1.9, 0.6], [1.1, 1.4, 0.0], 37]]);
  else shot(t, [[CUT.after, [4.4, 1.85, -0.4], [0, 1.25, -1.2], 40], [TOT - 1.5, [3.5, 1.7, -0.7], [0, 1.3, -1.2], 36], [TOT, [3.5, 1.7, -0.7], [0, 1.3, -1.2], 36]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < w(1, 0) - 0.1) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Laut-Telefonierer</div><div class="l">Telephonus maximus</div><div class="h">LEBENSRAUM: RUHEABTEIL · LAUTSTÄRKE: JA</div></div>`);
  if (t >= w(1, 2) && t < w(1, 4)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a">🔊 90 dB</div>`);
  if (t >= w(1, 10) && t < w(2, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:34px">💳 DE00 1234 5678 9…</div>`);
  if (t >= w(2, 3) && t < w(2, 4)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px">📞 seit 08:02 Uhr</div>`);
  if (t >= w(2, 7) && t < w(3, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#e3262f;color:#fff">⏱ 6 Std. 14 Min.</div>`);
  if (t >= w(3, 1) && t < w(3, 3) - 0.1) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:36px;background:#7ad0ff">🎵 Ihr Anruf ist uns wichtig.</div>`);
  if (t >= w(3, 3) && t < CUT.station) { o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#111;color:#ffd21a">🎻 82 Musiker · live</div>`);
    for (let i = 0; i < 6; i++) { const k = ((t - w(3, 3)) * 0.6 + i / 6) % 1; o.h.push(`<div style="position:absolute;left:${80 + i * 105 + Math.sin(t * 3 + i) * 20}px;top:${820 - k * 380}px;font-size:52px;opacity:${Math.sin(k * Math.PI)}">${i % 2 ? '🎵' : '🎶'}</div>`); } }
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= CUT.dir && t < CUT.after) o.h.push(`<div class="tag" style="left:180px;top:420px;font-size:32px">🎼 sogar der Dirigent</div>`);
  if (t >= w(5, 7) && t < TOT) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:36px;background:#2f9a4a;color:#fff">🎤 Sprachnachricht · 47:12</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.ext, w(1, 0) - 0.25, w(1, 4) - 0.05, w(2, 0) - 0.15, w(3, 0) - 0.15, oin - 0.15, CUT.station, CUT.wm, CUT.crowd, CUT.dir, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
