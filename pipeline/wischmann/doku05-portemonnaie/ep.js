// ================= DIE WISCHMANN-DOKU 05 – DER KASSEN-PORTEMONNAIE-SUCHER =================
RED = new Set(['kassen-portemonnaie-sucher', 'kassenportemonnaiesucher', '12,40', 'überrascht', 'socke', 'landesgrenze', 'käse', 'handy']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 21.5, GC = 23.85;
const CUT = { b: w(1, 0) - 0.1, face: w(1, 5) - 0.2, c: w(2, 0) - 0.1, air: w(2, 5) - 0.15, milk: w(3, 0) - 0.1, back: w(4, 0) - 0.1, wm: 20.9, crowd: GC - 0.25, after: 26.4 };
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#6b4a2e', '#e8e8e8', '#3fa0a8'];
// ---------- store interior ----------
const store = new THREE.Group(); scene.add(store);
box(26, 0.04, 16, mat('#d9d4c8', { r: 0.7 }), -2, 0.02, 0, store).castShadow = false;
for (let x = -14; x <= 10; x += 1.2) box(0.04, 0.045, 16, mat('#c9c3b6'), x, 0.025, 0, store).castShadow = false;
box(26, 4, 0.2, mat('#f1efe8', { r: 0.9 }), -2, 2, -8, store); // back wall
box(0.2, 4, 16, mat('#f1efe8', { r: 0.9 }), 11, 2, 0, store);
box(0.2, 4, 6.5, mat('#f1efe8', { r: 0.9 }), -15, 2, -4.75, store); box(0.2, 4, 6.5, mat('#f1efe8', { r: 0.9 }), -15, 2, 4.75, store); box(0.2, 1, 3, mat('#f1efe8'), -15, 3.5, 0, store);
box(26, 4, 0.2, mat('#9fc3dc', { r: 0.1, m: 0.3, t: 0.5 }), -2, 2, 8, store);
const roof = box(26.4, 0.4, 16.4, mat('#8a8e96'), -2, 4.2, 0, store);
const rTex = canvasTex(1024, 160, (g) => { g.fillStyle = '#e3262f'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#fff'; g.font = '900 110px IN'; g.textAlign = 'center'; g.fillText('SUPERMARKT', 512, 120); });
const rSign = plane(14, 2.2, rTex, -2, 4.45, 0, 0, store); rSign.rotation.x = -Math.PI / 2;
// shelves in the back
for (let i = 0; i < 4; i++) { const sx = -11 + i * 5.5; box(4.5, 2.2, 0.8, mat('#c9ccd2', { m: 0.3 }), sx, 1.1, -6.5, store);
  for (let k = 0; k < 18; k++) box(0.22, 0.3, 0.3, mat(QC[(k + i * 3) % QC.length]), sx - 2 + (k % 9) * 0.5, 0.55 + Math.floor(k / 9) * 0.7, -6.05, store); }
// checkout 1 (belt along x at z=0)
const BELT = mat('#222', { r: 0.6 });
box(5, 0.85, 0.7, mat('#3a3f4a'), -0.5, 0.425, 0, store); box(4.6, 0.03, 0.6, BELT, -0.7, 0.865, 0, store);
box(1.4, 0.95, 0.9, mat('#3a3f4a'), 2.6, 0.475, -0.1, store);
const reg = new THREE.Group(); store.add(reg); reg.position.set(2.2, 0.95, -0.3);
box(0.5, 0.18, 0.4, mat('#2a2a2a'), 0, 0.09, 0, reg); cyl(0.04, 0.04, 0.35, mat('#555'), 0, 0.35, 0, reg, 6);
const dTex = canvasTex(320, 120, (g, W, H) => { g.fillStyle = '#05140a'; g.fillRect(0, 0, W, H); g.fillStyle = '#41ff7a'; g.font = '900 78px IN'; g.textAlign = 'center'; g.fillText('12,40 €', W / 2, 88); });
const disp = plane(0.62, 0.24, dTex, 0, 0.58, 0.05, 0, reg, true); box(0.66, 0.28, 0.04, mat('#222'), 0, 0.58, 0.02, reg);
// card terminal
const term = new THREE.Group(); store.add(term); term.position.set(1.95, 0.95, 0.32);
box(0.16, 0.06, 0.26, mat('#222'), 0, 0.03, 0, term);
const tScr = box(0.13, 0.01, 0.08, mat('#334', { e: '#223', ei: 0.5 }), 0, 0.065, -0.06, term);
const tOk = box(0.13, 0.012, 0.08, mat('#2f9a4a', { e: '#41ff7a', ei: 1.2 }), 0, 0.068, -0.06, term);
// belt items + milk/cheese
const items = [[-2.4, '#ffd21a', 0.5, 0.15, 0.2], [-1.6, '#c98a3a', 0.45, 0.2, 0.25], [-0.9, '#e3262f', 0.2, 0.3, 0.2], [0.8, '#1d6fd0', 0.3, 0.12, 0.3]];
items.forEach(([x, c, a, b, d]) => box(a, b, d, mat(c), x, 0.88 + b / 2, 0, store));
const milk = new THREE.Group(); store.add(milk); milk.position.set(0, 0.88, 0);
box(0.22, 0.42, 0.22, mat('#f6f6f6'), 0, 0.21, 0, milk); box(0.225, 0.14, 0.225, mat('#1d6fd0'), 0, 0.26, 0, milk);
const mtop = box(0.16, 0.1, 0.22, mat('#f6f6f6'), 0, 0.47, 0, milk); mtop.rotation.z = Math.PI / 4;
const cheese = new THREE.Group(); store.add(cheese); cheese.position.set(0, 0.88, 0);
const cw = cyl(0.42, 0.42, 0.26, mat('#f2c230', { r: 0.6 }), 0, 0.13, 0, cheese, 24);
for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.035 + rnd(i) * 0.03, 8, 6), mat('#d9a51a')); const a = i * 0.7; h.position.set(Math.cos(a) * 0.43, 0.06 + rnd(i + 3) * 0.14, Math.sin(a) * 0.43); cheese.add(h); }
box(0.5, 0.012, 0.16, mat('#fff'), 0, 0.27, 0.0, cheese);
const cpuff = makePuffs(10, '#fff6c8');
// checkout 2 (closed) where Wischmann stands
box(5, 0.85, 0.7, mat('#3a3f4a'), 0, 0.425, 3.6, store); box(4.6, 0.03, 0.6, BELT, -0.2, 0.865, 3.6, store);
const k2Tex = canvasTex(512, 128, (g) => { g.fillStyle = '#e3262f'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 52px IN'; g.textAlign = 'center'; g.fillText('KASSE 2 GESCHLOSSEN', 256, 84); });
cyl(0.04, 0.04, 2.4, mat('#888', { m: 0.6 }), 2.3, 1.2, 3.6, store, 6); plane(1.4, 0.35, k2Tex, 2.3, 2.5, 3.6, Math.PI, store);
const k1Tex = canvasTex(256, 128, (g) => { g.fillStyle = '#2f9a4a'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#fff'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText('KASSE 1', 128, 90); });
cyl(0.04, 0.04, 2.4, mat('#888', { m: 0.6 }), 3.2, 1.2, -0.3, store, 6); plane(1.0, 0.5, k1Tex, 3.2, 2.5, -0.3, Math.PI / 2, store);

// ---------- outside: road to the border ----------
const ROADEND = -330;
const outside = new THREE.Group(); scene.add(outside);
box(Math.abs(ROADEND) + 20, 0.03, 4, mat('#55585e', { r: 0.95 }), (ROADEND - 15) / 2, 0.015, 0, outside).castShadow = false;
for (let x = -20; x > ROADEND; x -= 6) box(2.4, 0.04, 0.15, mat('#f2f2f2'), x, 0.03, -1.6, outside).castShadow = false;
const TREES = []; for (let i = 0; i < 80; i++) { const g = new THREE.Group(); outside.add(g); cyl(0.3, 0.4, 2.2, mat('#6b4a2e'), 0, 1.1, 0, g, 6); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + rnd(i) * 1.2, 0), mat(['#3f8a3a', '#4f9a3f', '#2f7a3a'][i % 3], { flat: true })); c.position.y = 3.6; g.add(c);
  g.position.set(-25 - rnd(i * 1.7) * 300, 0, (i % 2 ? 1 : -1) * (9 + rnd(i + 5) * 40)); }
// border
const border = new THREE.Group(); outside.add(border); border.position.set(ROADEND, 0, 0);
box(1.2, 3.5, 1.2, mat('#f4f4f4'), 0, 1.75, 4, border); box(1.2, 3.5, 1.2, mat('#f4f4f4'), 0, 1.75, -4, border);
for (let i = 0; i < 8; i++) box(0.3, 0.3, 1.0, mat(i % 2 ? '#e3262f' : '#fff'), 0, 2.2, -3.5 + i * 1.0, border);
const bTex = canvasTex(1024, 256, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(14, 14, 996, 228); g.fillStyle = '#fff'; g.font = '900 150px IN'; g.textAlign = 'center'; g.fillText('LANDESGRENZE', 512, 185); });
const bSign = plane(16, 4, bTex, 0, 6.5, 0, Math.PI / 2, border, true); box(0.3, 6, 0.3, mat('#888'), 0, 3, 7, border); box(0.3, 6, 0.3, mat('#888'), 0, 3, -7, border);
// queue: real people inside, instanced people outside
const QIN = []; for (let i = 0; i < 9; i++) { const x = 0.7 - i * 0.95 - (i > 4 ? 0.4 : 0); const p = person({ shirt: QC[(i + 2) % QC.length], pants: ['#333', '#2a3a5a', '#5a4a3a'][i % 3], comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 3 === 1, cap: i % 4 === 2 ? QC[i % QC.length] : null }); p.g.rotation.order = 'YXZ'; QIN.push({ p, x, z: 0.95 + (rnd(i) - 0.5) * 0.15, ph: rnd(i + 20) }); }
const NQ = 520;
const qBody = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 1.3, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.8 }), NQ);
const qHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 8, 6), mat('#eab995'), NQ);
[qBody, qHead].forEach(m => { m.castShadow = true; scene.add(m); m.frustumCulled = false; });
const QPOS = []; for (let i = 0; i < NQ; i++) { const s = i * 0.62; let x, z; if (s < 7) { x = -8.5 + 0 - s; z = 0.95; } else { x = -15.5 - (s - 7); z = 0.95 + Math.sin(i * 0.9) * 0.18; } QPOS.push([x, z]); qBody.setColorAt(i, new THREE.Color(QC[i % QC.length])); }
qBody.instanceColor.needsUpdate = true;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
function updQueue(t, vis) {
  qBody.visible = qHead.visible = vis; if (!vis) return;
  const grow = clamp((t - w(2, 6)) / (w(2, 10) + 0.6 - w(2, 6))); const n = Math.floor(lerp(18, NQ, ease(grow)));
  for (let i = 0; i < NQ; i++) { const [x, z] = QPOS[i]; const sc = i < n ? 1 : 0.001; _s.setScalar(sc); _q.identity(); const bob = Math.sin(t * 2 + i) * 0.02;
    _p.set(x, 0.65 + bob, z); _m.compose(_p, _q, _s); qBody.setMatrixAt(i, _m); _p.set(x, 1.5 + bob, z); _m.compose(_p, _q, _s); qHead.setMatrixAt(i, _m); }
  qBody.instanceMatrix.needsUpdate = qHead.instanceMatrix.needsUpdate = true;
}
// ---------- the Sucher + cashier ----------
const guy = person({ shirt: '#7a3ab0', pants: '#3a4a6a', comb: '#5a3a1c', shoes: '#fafafa', belly: 0.1 }); guy.g.rotation.order = 'YXZ';
const jacket = box(0.62, 0.7, 0.38, mat('#6b4a2e', { r: 0.9 }), 0, 0.32, 0, guy.torso);
const phone = box(0.09, 0.16, 0.02, mat('#111', { r: 0.3, m: 0.4 }), 0, -0.8, 0.08, guy.arms[1]);
const pScr = box(0.075, 0.13, 0.005, mat('#3a78d8', { e: '#3a78d8', ei: 0.8 }), 0, -0.8, 0.093, guy.arms[1]);
const GP = V(1.55, 0, 0.9);
const cash = person({ shirt: '#1d6fd0', pants: '#2a2a2a', comb: '#c9a06a', shoes: '#111', glasses: true }); cash.g.rotation.order = 'YXZ';
box(0.5, 0.5, 0.5, mat('#333'), 2.7, 0.25, -1.0, store); // cashier stool
// flying search finds
const FINDS = [
  { t: () => w(2, 2), mk: () => box(0.18, 0.12, 0.1, mat('#ffffff'), 0, 0, 0), arm: 0 },        // tissue
  { t: () => w(2, 3), mk: () => box(0.12, 0.22, 0.01, mat('#f4f0e0'), 0, 0, 0), arm: 1 },       // receipts
  { t: () => w(2, 3) + 0.15, mk: () => box(0.12, 0.25, 0.01, mat('#f4f0e0'), 0, 0, 0), arm: 0 },
  { t: () => w(2, 4) + 0.1, mk: () => box(0.2, 0.1, 0.01, mat('#e98aa8'), 0, 0, 0), arm: 1 },   // old ticket
];
FINDS.forEach((f, i) => { f.o = f.mk(); f.dir = V((rnd(i + 2) - 0.5) * 2.4, 0, 1.4 + rnd(i) * 0.8); });
const fpuff = makePuffs(8, '#d9d4c8');

// ---------- Wischmann on closed checkout 2 ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(0.6, 0.87, 3.6);
const CAMW = V(3.9, 2.8, 0.6);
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
function frame(t) {
  const aerial = t >= CUT.air && t < CUT.milk;
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.6; sun.intensity = 2.0; grass.visible = true; stars.visible = false;
  scene.fog.near = aerial ? 300 : 45; scene.fog.far = aerial ? 900 : 160;
  sun.target.position.set(0, 0, 0); sun.position.set(aerial ? -120 : 6, aerial ? 160 : 24, aerial ? 60 : 14);
  roof.visible = rSign.visible = aerial;
  // ---- cashier ----
  sit(cash, 2.7, 0.5 + 0.0, -1.0, -0.35); cash.g.position.y = 0.5 - 0.88 + 0.5 * 0; cash.g.position.y = -0.33;
  cash.arms[1].rotation.set(-1.1, 0, 0); cash.arms[0].rotation.set(-0.9, 0, 0);
  if (t >= w(1, 0) && t < w(1, 4) + 0.4) { cash.head.rotation.y = 0.2; cash.arms[0].rotation.set(-1.4, 0, -0.3); }
  if (t >= CUT.c && t < CUT.back) { cash.head.rotation.set(0.25, -0.3, 0); cash.arms[1].rotation.set(-1.9, 0, 0.6); cash.arms[0].rotation.set(-1.9, 0, -0.6); } // head in hands
  if (t >= CUT.crowd && t < CUT.after) { cash.head.rotation.set(0, 0, 0); cash.arms[0].rotation.set(0, 0, 0); gestureOn(cash, t, GC + 0.04, false); cash.arms[1].rotation.set(-0.6, 0, 0); }
  // ---- guy ----
  toScene(guy); stand(guy, GP.x, GP.z, Math.PI);
  pScr.visible = true; phone.visible = true; guy.arms[1].rotation.set(-0.35, 0, 0.1);
  if (t < w(1, 5)) { guy.head.rotation.y = Math.sin(t * 0.8) * 0.15; guy.arms[0].rotation.set(-0.25, 0, -0.05); }
  if (t >= w(1, 8) - 0.1 && t < CUT.c) { const e = eob((t - w(1, 8) + 0.1) / 0.25); guy.arms[0].rotation.set(-2.7 * e, 0, -0.3 * e); guy.arms[1].rotation.set(-2.7 * e, 0, 0.3 * e); guy.head.rotation.x = -0.3 * e; guy.torso.rotation.x = -0.1 * e; }
  const tJ = w(2, 2), tH = w(2, 3), tS = w(2, 4);
  if (t >= CUT.c && t < CUT.back) {
    const pat = Math.sin(t * 16) * 0.15;
    if (t < tJ - 0.25) { guy.head.rotation.x = 0.4; guy.arms[0].rotation.set(-0.8 + pat, 0, 0.6); guy.arms[1].rotation.set(-0.8 - pat, 0, -0.6); }
    else if (t < tH - 0.2) { guy.head.rotation.x = 0.35; guy.arms[0].rotation.set(-1.0 + pat, 0, 0.9); guy.arms[1].rotation.set(-1.0 - pat, 0, -0.9); }
    else if (t < tS - 0.2) { guy.head.rotation.x = 0.5; guy.arms[0].rotation.set(-0.15 + pat, 0, -0.25); guy.arms[1].rotation.set(-0.15 - pat, 0, 0.25); }
    else { const e = ease((t - tS + 0.2) / 0.35); guy.torso.rotation.x = 0.9 * e; guy.head.rotation.x = 0.3; guy.arms[0].rotation.set(-0.6 * e + pat, 0, 0); guy.arms[1].rotation.set(-0.6 * e - pat, 0, 0); guy.legs.rotation.x = 0; }
    if (t > w(2, 5)) { guy.torso.rotation.x = 0.4; guy.head.rotation.x = 0.2; }
  }
  if (t >= CUT.back && t < CUT.after) { guy.torso.rotation.x = 0.2; guy.head.rotation.x = 0.4; guy.arms[0].rotation.set(-0.5 + Math.sin(t * 12) * 0.15, 0, -0.3); }
  if (t >= CUT.after) { const tP = w(5, 2) - 0.2; guy.head.rotation.x = 0.15;
    if (t > tP) { const e = ease((t - tP) / 0.5); guy.arms[1].rotation.set(lerp(-0.35, -1.0, e), lerp(0, 0.3, e), lerp(0.1, -0.3, e)); guy.g.rotation.y = Math.PI + 0.25 * e; } }
  tOk.visible = t >= w(5, 2) + 0.35; tScr.visible = !tOk.visible;
  // finds fly out
  FINDS.forEach((f, i) => { const k = t - f.t(); f.o.visible = k > 0 && t >= CUT.c && t < CUT.air; if (!f.o.visible) return;
    const hand = new THREE.Vector3(); guy.arms[f.arm].localToWorld(hand.set(0, -0.8, 0)); const kk = Math.min(k, 0.9);
    f.o.position.set(hand.x + f.dir.x * kk * 1.2, Math.max(0.05, hand.y + 3.2 * kk - 5 * kk * kk), hand.z + f.dir.z * kk * 1.2); f.o.rotation.set(k * 7, k * 5, k * 3); });
  puff(fpuff, t, t >= tS ? tS + 0.1 : 999, V(GP.x, 0.2, GP.z + 0.3), 0.8);
  // ---- milk -> cheese ----
  const tm = w(3, 4) - 0.15; const mk = clamp((t - tm) / 0.35);
  milk.visible = mk < 0.5; milk.scale.setScalar(1 - mk * 0.8); milk.rotation.y = t >= w(3, 1) ? (t - w(3, 1)) * 3 * (1 - mk) : 0;
  if (t >= w(3, 1) && t < tm) milk.position.y = 0.88 + Math.abs(Math.sin(t * 30)) * 0.03 * ((t - w(3, 1)) / (tm - w(3, 1)));
  cheese.visible = t >= tm; cheese.scale.setScalar(Math.max(0.001, eob(clamp((t - tm) / 0.35))));
  puff(cpuff, t, tm, V(0, 1.1, 0), 0.5);
  // ---- queue ----
  QIN.forEach((s, i) => { stand(s.p, s.x, s.z, Math.PI / 2 + (rnd(i) - 0.5) * 0.3);
    if (t >= CUT.c && t < CUT.crowd) { const imp = (i % 3) === 0; s.p.head.rotation.x = imp ? 0 : -0.05; if (imp) s.p.arms[1].rotation.set(-1.3, 0, 0); if (i % 3 === 1) { s.p.arms[0].rotation.set(0, 0, -0.5); s.p.arms[1].rotation.set(0, 0, 0.5); } }
    if (t >= CUT.crowd && t < CUT.after) { s.p.g.rotation.y = Math.atan2(CUT.crowd > 0 ? 2.6 - s.x : 0, -1.8 - s.z) * 0.6 + Math.PI / 2 * 0.4; gestureOn(s.p, t, GC + s.ph * 0.08, false); } });
  updQueue(t, true);
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.back && t < CUT.after; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  const G = GP;
  if (t < CUT.b) shot(t, [[0, [8.0, 2.6, 5.0], [0.2, 1.2, 0.4], 44], [CUT.b, [7.2, 2.4, 4.4], [0.6, 1.2, 0.4], 40]]);
  else if (t < CUT.face) shot(t, [[CUT.b, [3.6, 2.0, 1.8], [2.2, 1.5, -0.3], 34], [CUT.face, [3.3, 1.9, 1.5], [2.2, 1.5, -0.3], 28]]);
  else if (t < CUT.c) shot(t, [[CUT.face, [1.3, 2.1, -2.4], [G.x, 1.7, G.z], 38], [w(1, 8), [1.35, 2.05, -2.1], [G.x, 1.7, G.z], 34], [CUT.c, [1.35, 2.05, -2.0], [G.x, 1.75, G.z], 32]]);
  else if (t < CUT.air) shot(t, [[CUT.c, [7.0, 2.2, 4.8], [G.x, 1.2, G.z], 40], [w(2, 4), [6.4, 1.8, 4.4], [G.x, 1.0, G.z], 38], [CUT.air, [6.2, 1.7, 4.2], [G.x, 0.9, G.z], 36]]);
  else if (t < CUT.milk) shot(t, [[CUT.air, [6, 14, 16], [-6, 0, 1], 50], [w(2, 8), [-30, 45, 50], [-70, 0, 1], 50], [w(2, 10) + 0.3, [-170, 120, 110], [-290, 0, 1], 48], [CUT.milk, [-230, 60, 60], [ROADEND, 4, 0], 44]]);
  else if (t < CUT.back) shot(t, [[CUT.milk, [-0.9, 1.9, -2.2], [0, 1.05, 0], 34], [CUT.back, [-0.75, 1.8, -1.9], [0, 1.05, 0], 30]]);
  else if (t < CUT.wm) shot(t, [[CUT.back, [7.0, 2.2, 4.8], [G.x, 1.3, G.z], 38], [CUT.wm, [6.4, 2.1, 4.4], [G.x, 1.3, G.z], 34]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.3, CAMW.y, CAMW.z - 0.4], [WP.x, WP.y + 1.3, WP.z], 40], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.4, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z - 0.2], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [3.4, 2.4, -2.6], [-2.2, 1.2, 1.0], 50], [CUT.after, [3.2, 2.3, -2.4], [-2.0, 1.2, 1.0], 47]]);
  else shot(t, [[CUT.after, [5.4, 2.3, 3.4], [1.9, 1.2, 0.5], 38], [w(5, 2), [4.6, 2.1, 2.8], [1.9, 1.1, 0.4], 32], [TOT, [4.3, 2.0, 2.6], [1.9, 1.1, 0.4], 30]]);
  if (t >= w(1, 8) - 0.1 && t < w(1, 8) + 0.5) camShake(t, w(1, 8) - 0.1, 0.05, 0.5);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Kassen-Portemonnaie-Sucher</div><div class="l">Pecuniam quaerens</div><div class="h">LEBENSRAUM: KASSE 1 · VORBEREITET: NIE</div></div>`);
  if (t >= w(1, 8) && t < CUT.c) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#e3262f;color:#fff;transform:scale(${eob((t - w(1, 8)) / 0.25)})">😱 BEZAHLEN?!</div>`);
  if (t >= w(2, 2) && t < w(2, 3)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px">🧥 Jacke: 1 Taschentuch</div>`);
  if (t >= w(2, 3) && t < w(2, 4)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px">👖 Hose: 3 Kassenbons</div>`);
  if (t >= w(2, 4) && t < CUT.air) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#ffd21a">🧦 Socke: Fahrkarte von 1998</div>`);
  if (t >= CUT.air && t < CUT.milk) { const n = Math.round(lerp(4, 80000, Math.pow(ease(clamp((t - w(2, 6)) / (w(2, 10) + 0.6 - w(2, 6)))), 2))); o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a">🚶 Schlange: ${n.toLocaleString('de-DE')} Leute</div>`); }
  if (t >= w(3, 4) && t < CUT.back) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#f2c230;color:#111">🧀 gereift an Kasse 1: 3 Monate</div>`);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= w(5, 2) + 0.35 && t < TOT) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#2f9a4a;color:#fff">📱 war die ganze Zeit in der Hand</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.face, CUT.c, CUT.air, CUT.milk, CUT.back, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
