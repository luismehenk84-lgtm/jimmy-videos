// ================= DIE WISCHMANN-DOKU 06 – DER ROLLTREPPEN-LINKSSTEHEN-BLEIBER =================
RED = new Set(['rolltreppen-linksstehen-bleiber', 'rolltreppenlinksstehenbleiber', 'links.', 'links', '2', '300', '4', 'kilometer', 'campen', 'einfach']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false; village.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 18.95, GC = 21.3;
const CUT = { b: w(1, 0) - 0.1, guy: w(1, 4) - 0.12, c: w(2, 0) - 0.1, air: w(2, 4) - 0.12, camp: w(2, 10) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 24.1 };
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#6b4a2e', '#e8e8e8', '#3fa0a8'];
const SL = Math.tan(Math.PI / 6), XT = 10, YT = XT * SL, SPD = 0.353;
const hy = (x) => clamp(x, 0, XT) * SL;
// ---------- mall hall ----------
const store = new THREE.Group(); scene.add(store);
box(47, 0.04, 22, mat('#d9d4c8', { r: 0.7 }), 1.5, 0.02, -1, store).castShadow = false;
for (let x = -22; x <= 10; x += 1.5) box(0.04, 0.045, 22, mat('#c9c3b6'), x, 0.025, -1, store).castShadow = false;
const WALL = mat('#efe9df', { r: 0.9 });
box(47, 10, 0.3, WALL, 1.5, 5, -12, store); box(0.3, 10, 22, WALL, -22, 5, -1, store); box(0.3, 10, 22, WALL, 25, 5, -1, store);
box(47, 10, 0.3, mat('#9fc3dc', { r: 0.1, m: 0.3 }), 1.5, 5, 10, store);
const roof = box(47.6, 0.5, 22.6, mat('#8a8e96'), 1.5, 10.2, -1, store);
const rTex = canvasTex(1024, 160, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#fff'; g.font = '900 110px IN'; g.textAlign = 'center'; g.fillText('EINKAUFSZENTRUM', 512, 120); });
const rSign = plane(26, 4, rTex, -6, 10.5, 2, 0, store); rSign.rotation.x = -Math.PI / 2;
// upper floor block with shop fronts
box(15, YT, 22, mat('#e4ddd0'), 17.5, YT / 2, -1, store);
box(15.2, 0.12, 22.2, mat('#cfc8bb'), 17.5, YT + 0.06, -1, store).castShadow = false;
const shopNames = ['SCHUHE', 'BÄCKER', 'HANDY', 'DROGERIE', 'MODE', 'KAFFEE'];
shopNames.forEach((n, i) => { const sz = -10 + i * 3.6; if (Math.abs(sz) < 1.6) return;
  box(0.1, 2.4, 2.8, mat('#9fc3dc', { r: 0.1, m: 0.3 }), 9.95, 1.3, sz, store);
  const st = canvasTex(256, 64, (g) => { g.fillStyle = QC[i % QC.length]; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText(n, 128, 48); });
  plane(2.8, 0.7, st, 9.93, 2.9, sz, -Math.PI / 2, store); });
for (let i = 0; i < 5; i++) { const sx = -19 + i * 7; box(5, 3, 0.2, mat('#9fc3dc', { r: 0.1, m: 0.3 }), sx, 1.6, -11.8, store);
  const st = canvasTex(256, 64, (g) => { g.fillStyle = QC[(i + 3) % QC.length]; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText(['SPIELWAREN', 'APOTHEKE', 'BUCHLADEN', 'OPTIKER', 'ELEKTRO'][i], 128, 48); });
  plane(5, 0.9, st, sx, 3.6, -11.75, 0, store); }
// glass railing at the upper floor edge
for (const [z0, z1] of [[-12, -0.85], [0.85, 10]]) box(0.06, 1.0, z1 - z0, mat('#bfe0f0', { r: 0.05, m: 0.2, t: 0.3 }), 10.05, YT + 0.5, (z0 + z1) / 2, store);
// ---------- the escalator ----------
const esc = new THREE.Group(); store.add(esc);
const LEN = Math.hypot(XT, YT);
const truss = box(LEN + 0.6, 0.7, 1.6, mat('#9aa0a8', { m: 0.5, r: 0.4 }), XT / 2, YT / 2 - 0.42, 0, esc); truss.rotation.z = Math.PI / 6;
for (const z of [-0.74, 0.74]) {
  const gl = box(LEN + 0.6, 0.9, 0.04, mat('#cfe9f5', { r: 0.05, m: 0.1, t: 0.28 }), XT / 2, YT / 2 + 0.5, z, esc); gl.rotation.z = Math.PI / 6; gl.castShadow = false;
  const hr = box(LEN + 1.4, 0.08, 0.1, mat('#111', { r: 0.4 }), XT / 2, YT / 2 + 0.98, z, esc); hr.rotation.z = Math.PI / 6;
  box(1.2, 0.08, 0.1, mat('#111'), -0.9, 0.98, z, esc); box(1.2, 0.08, 0.1, mat('#111'), XT + 0.9, YT + 0.98, z, esc);
}
box(1.4, 0.05, 1.4, mat('#b9bec6', { m: 0.6 }), -0.7, 0.03, 0, esc); box(1.4, 0.05, 1.4, mat('#b9bec6', { m: 0.6 }), XT + 0.7, YT + 0.14, 0, esc);
const TREADS = []; const TM = mat('#3c4048', { m: 0.5, r: 0.5 }), TE = mat('#ffd21a');
for (let i = 0; i < 26; i++) { const g = new THREE.Group(); esc.add(g); box(0.38, 0.06, 1.38, TM, 0, 0, 0, g); box(0.04, 0.065, 1.38, TE, 0.17, 0.003, 0, g); box(0.02, 0.24, 1.38, TM, -0.19, -0.12, 0, g); TREADS.push(g); }
function updTreads(t) { const o = (t * SPD) % 0.4; TREADS.forEach((g, i) => { const x = i * 0.4 + o; g.visible = x < XT; g.position.set(x, hy(x) + 0.02, 0); }); }
// sign "RECHTS STEHEN – LINKS GEHEN"
const sTex = canvasTex(512, 300, (g, W, H) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.fillStyle = '#fff'; g.font = '900 62px IN'; g.textAlign = 'center'; g.fillText('RECHTS STEHEN', W / 2, 118); g.fillStyle = '#ffd21a'; g.fillText('LINKS GEHEN', W / 2, 218); g.font = '900 40px IN'; g.fillStyle = '#fff'; g.fillText('🚶‍♂️ →', W / 2, 272); });
const sign = new THREE.Group(); store.add(sign); sign.position.set(-1.4, 0, 1.5);
cyl(0.05, 0.05, 2.0, mat('#888', { m: 0.6 }), 0, 1.0, 0, sign, 8); box(0.06, 0.92, 1.52, mat('#111'), 0.02, 2.3, 0, sign);
plane(1.45, 0.85, sTex, -0.02, 2.3, 0, -Math.PI / 2, sign, true);
// ---------- people ----------
const guy = person({ shirt: '#2f9a4a', pants: '#c9b58a', comb: '#8a5a2c', shoes: '#fafafa', belly: 0.12, cap: '#e3262f' }); guy.g.rotation.order = 'YXZ';
const SUIT = [box(0.42, 0.6, 0.26, mat('#e3262f', { r: 0.5 }), 0, 0, 0), box(0.46, 0.66, 0.28, mat('#1d6fd0', { r: 0.5 }), 0, 0, 0)];
SUIT.forEach(s => { scene.add(s); box(0.16, 0.05, 0.04, mat('#111'), 0, 0.36, 0, s); });
const TA = 26.6, GX0 = 1.2;
const gxRaw = (t) => GX0 + t * SPD;
const gxAt = (t) => Math.min(gxRaw(t), XT + 0.6);
const atEsc = (p, x, z, ry = Math.PI / 2) => { stand(p, x, z, ry); p.g.position.y = 0.05 + (x > XT ? YT + 0.07 : hy(x)); };
const QL = []; for (let i = 0; i < 8; i++) { const p = person({ shirt: QC[(i + 1) % QC.length], pants: ['#333', '#2a3a5a', '#5a4a3a'][i % 3], comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 3 === 1, cap: i % 4 === 2 ? QC[(i + 4) % QC.length] : null, bag: i % 3 === 0 }); p.g.rotation.order = 'YXZ'; QL.push({ p, ph: rnd(i + 7) }); }
const QR = []; for (let i = 0; i < 4; i++) { const p = person({ shirt: QC[(i + 5) % QC.length], pants: ['#2a3a5a', '#333'][i % 2], comb: ['#111', '#c9a06a', '#5a3a1c'][i % 3], glasses: i % 2 === 0 }); p.g.rotation.order = 'YXZ'; QR.push({ p, ph: rnd(i + 31) }); }
// floor queue (instanced)
const NQ = 300;
const qBody = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 1.3, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.8 }), NQ);
const qHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 8, 6), mat('#eab995'), NQ);
[qBody, qHead].forEach(m => { m.castShadow = true; scene.add(m); m.frustumCulled = false; });
const QPOS = []; for (let i = 0; i < NQ; i++) { const r = Math.floor(i / 30), k = i % 30; const x = r % 2 ? -18.6 + k * 0.6 : -1.2 - k * 0.6; QPOS.push([x + (rnd(i) - 0.5) * 0.12, -0.32 - r * 0.95 + (rnd(i + 9) - 0.5) * 0.1]); qBody.setColorAt(i, new THREE.Color(QC[i % QC.length])); }
qBody.instanceColor.needsUpdate = true;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
function updQueue(t, vis) {
  qBody.visible = qHead.visible = vis; if (!vis) return;
  const n = Math.floor(lerp(0, NQ, ease(clamp((t - w(2, 2)) / (w(2, 3) + 0.4 - w(2, 2))))));
  for (let i = 0; i < NQ; i++) { const [x, z] = QPOS[i]; _s.setScalar(i < n ? 1 : 0.001); _q.identity(); const bob = Math.sin(t * 2 + i) * 0.02;
    _p.set(x, 0.65 + bob, z); _m.compose(_p, _q, _s); qBody.setMatrixAt(i, _m); _p.set(x, 1.5 + bob, z); _m.compose(_p, _q, _s); qHead.setMatrixAt(i, _m); }
  qBody.instanceMatrix.needsUpdate = qHead.instanceMatrix.needsUpdate = true;
}
// ---------- the 4-km escalator (outside, into the clouds) ----------
const mega = new THREE.Group(); scene.add(mega); mega.position.set(15.6, 9.0, 0); mega.rotation.z = Math.PI / 6;
const MLEN = 900;
box(MLEN, 2.2, 1.7, mat('#4a4f58', { m: 0.5, r: 0.4 }), MLEN / 2, -1.15, 0, mega);
const mTex = canvasTex(64, 512, (g) => { for (let i = 0; i < 32; i++) { g.fillStyle = i % 2 ? '#3c4048' : '#2a2d33'; g.fillRect(0, i * 16, 64, 16); g.fillStyle = '#ffd21a'; g.fillRect(0, i * 16, 64, 2); } });
mTex.wrapS = mTex.wrapT = THREE.RepeatWrapping; mTex.repeat.set(1, MLEN / 6); mTex.rotation = Math.PI / 2;
const mStep = new THREE.Mesh(new THREE.PlaneGeometry(MLEN, 1.4), new THREE.MeshStandardMaterial({ map: mTex, roughness: 0.6 })); mStep.rotation.x = -Math.PI / 2; mStep.position.set(MLEN / 2, 0.01, 0); mega.add(mStep);
for (const z of [-0.74, 0.74]) { box(MLEN, 0.9, 0.04, mat('#cfe9f5', { r: 0.05 }), MLEN / 2, 0.5, z, mega).castShadow = false; box(MLEN, 0.08, 0.1, mat('#111'), MLEN / 2, 0.98, z, mega); }
const mPeople = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 1.3, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.8 }), 420);
const mHeads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 8, 6), mat('#eab995'), 420);
for (let i = 0; i < 420; i++) { const s = 2 + i * 2.1, z = (i % 3 === 0 ? 0.32 : -0.32);
  _q.setFromEuler(new THREE.Euler(0, 0, -Math.PI / 6)); _s.setScalar(1);
  _p.set(s, 0.65, z); _m.compose(_p, _q, _s); mPeople.setMatrixAt(i, _m); _p.set(s + 0.45, 1.45, z); _m.compose(_p, _q, _s); mHeads.setMatrixAt(i, _m); mPeople.setColorAt(i, new THREE.Color(QC[i % QC.length])); }
mPeople.instanceColor.needsUpdate = true; mega.add(mPeople); mega.add(mHeads);
const TENTS = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); mega.add(g); const s = 120 + i * 24; g.position.set(s, 0, 0.0); g.rotation.z = -Math.PI / 6;
  const tn = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.1, 4), mat(['#f08a2a', '#2f9a4a', '#e3262f', '#ffd21a'][i % 4], { flat: true })); tn.position.set(0, 0.55, 0); tn.rotation.y = Math.PI / 4; g.add(tn);
  box(0.3, 0.12, 0.3, mat('#6b4a2e'), 0.9, 0.06, 0.4, g); const f = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.35, 6), mat('#ff8a1a', { e: '#ff6a00', ei: 2 })); f.position.set(0.9, 0.3, 0.4); g.add(f);
  TENTS.push({ g, f }); }
const CLOUDS = []; for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(14 + rnd(i) * 18, 1), mat('#ffffff', { r: 1, flat: true })); c.position.set(150 + rnd(i * 2.3) * 650, 160 + rnd(i * 3.1) * 260, (rnd(i * 5.7) - 0.5) * 220); c.scale.y = 0.45; scene.add(c); CLOUDS.push(c); }
// town around the mall (outside)
const town = new THREE.Group(); scene.add(town);
box(70, 0.03, 50, mat('#55585e', { r: 0.95 }), 2, 0.015, 0, town).castShadow = false;
for (let i = 0; i < 40; i++) { const a = rnd(i) * Math.PI * 2, r = 45 + rnd(i + 4) * 140; const h = 4 + rnd(i + 8) * 10; box(8, h, 8, mat(['#e9d9c0', '#d9c7b8', '#c9d4dc', '#e2c9a8'][i % 4]), Math.cos(a) * r, h / 2, Math.sin(a) * r, town); }

// ---------- Wischmann on the upper floor ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(11.6, YT + 0.07, 2.6);
const CAMW = V(8.4, YT + 1.75, 4.6);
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
  const aerial = t >= CUT.air && t < CUT.wm;
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.6; sun.intensity = 2.0; grass.visible = true; stars.visible = false;
  scene.fog.near = aerial ? 250 : 60; scene.fog.far = aerial ? 1100 : 200;
  sun.target.position.set(aerial ? 60 : 4, 0, 0); sun.position.set(aerial ? -60 : 2, aerial ? 200 : 40, aerial ? 80 : 18);
  roof.visible = rSign.visible = aerial; mega.visible = town.visible = aerial; CLOUDS.forEach(c => c.visible = aerial);
  updTreads(t);
  // ---- the Linksstehen-Bleiber ----
  const gx = gxAt(t);
  atEsc(guy, gx, -0.32); guy.head.rotation.y = Math.sin(t * 0.6) * 0.2;
  guy.arms[1].rotation.set(-0.15, 0, 0.12); guy.arms[0].rotation.set(-0.2, 0, -0.08);
  if (t >= w(1, 5) - 0.1 && t < CUT.c) { guy.head.rotation.y = 0; guy.arms[1].rotation.set(-1.2, 0, 0.0); } // reads phone-less hand, totally calm
  if (t >= TA) { const e = ease((t - TA) / 0.5); guy.head.rotation.y = 0.5 * Math.sin((t - TA) * 1.2); guy.arms[0].rotation.set(-0.3 * e, 0, -0.5 * e); guy.arms[1].rotation.set(-0.3 * e, 0, 0.5 * e); }
  // suitcases: one in front of him (left lane), one next to him (right lane)
  const sa = Math.min(gxRaw(t) + 0.5, XT + 1.1), sb = gx;
  SUIT[0].position.set(sa, (sa > XT ? YT + 0.07 : hy(sa)) + 0.32, -0.32); SUIT[0].rotation.set(0, 0, 0);
  SUIT[1].position.set(sb, (sb > XT ? YT + 0.07 : hy(sb)) + 0.35, 0.32);
  const kp = clamp((t - w(1, 8) + 0.1) / 0.3); SUIT.forEach(s => s.scale.setScalar(t < CUT.guy ? 1 : 1 + 0.25 * Math.sin(kp * Math.PI)));
  // ---- queue behind him ----
  const comp = clamp((t - TA) / 1.6);
  let piled = 0;
  QL.forEach((s, i) => {
    let x = gxRaw(t) - 0.75 * (i + 1) * (1 - 0.7 * comp);
    let pile = 0; if (x > XT + 0.05) { pile = ++piled; x = XT + 0.05 - pile * 0.08; }
    atEsc(s.p, x, -0.32);
    s.p.head.rotation.x = -0.05; if (i % 3 === 0) { s.p.arms[1].rotation.set(-1.3, 0, 0); s.p.head.rotation.x = 0.35; }
    if (i % 3 === 1 && t >= CUT.c) { s.p.arms[0].rotation.set(0, 0, -0.5); s.p.arms[1].rotation.set(0, 0, 0.5); }
    if (pile) { s.p.g.position.y += pile * 0.42; s.p.g.rotation.z = (pile % 2 ? 1 : -1) * 0.35; s.p.g.rotation.x = 0.5; s.p.arms[0].rotation.set(-2.6, 0, -0.4); s.p.arms[1].rotation.set(-2.6, 0, 0.4); }
    if (t >= CUT.crowd && t < CUT.after) { s.p.head.rotation.x = 0; s.p.arms[1].rotation.set(0, 0, 0); s.p.arms[0].rotation.set(0, 0, 0); gestureOn(s.p, t, GC + s.ph * 0.08, false); }
  });
  QR.forEach((s, i) => {
    let x = gxRaw(t) - 1.0 * (i + 1) * (1 - 0.7 * comp);
    let pile = 0; if (x > XT + 0.05) { pile = ++piled; x = XT + 0.05 - pile * 0.08; }
    atEsc(s.p, x, 0.32); s.p.arms[1].rotation.set(-0.3, 0, 0.1);
    if (pile) { s.p.g.position.y += pile * 0.42; s.p.g.rotation.z = (pile % 2 ? -1 : 1) * 0.35; s.p.g.rotation.x = 0.5; s.p.arms[0].rotation.set(-2.6, 0, -0.4); }
    if (t >= CUT.crowd && t < CUT.after) { s.p.arms[1].rotation.set(0, 0, 0); gestureOn(s.p, t, GC + s.ph * 0.08, false); }
  });
  updQueue(t, t >= CUT.c && !aerial);
  // ---- tents only once they camp ----
  TENTS.forEach((T, i) => { const k = clamp((t - w(2, 10) + 0.4 - i * 0.02) / 0.3); T.g.visible = k > 0; T.g.scale.setScalar(Math.max(0.001, eob(k))); T.f.scale.setScalar(0.8 + 0.3 * Math.sin(t * 20 + i)); });
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm || t < CUT.air; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  if (t < CUT.wm) { wm.arms[0].rotation.set(0, 0, 0); }
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  const G = (tt) => [gxAt(tt), hy(gxAt(tt)), -0.32];
  if (t < CUT.b) { const g0 = G(0), g1 = G(CUT.b); shot(t, [[0, [-7.5, 3.0, 7.2], [g0[0] + 1.5, g0[1] + 1.2, -0.3], 44], [CUT.b, [-6.6, 2.9, 6.4], [g1[0] + 1.0, g1[1] + 1.2, -0.3], 40]]); }
  else if (t < CUT.guy) shot(t, [[CUT.b, [-6.2, 2.3, 2.6], [-1.4, 2.2, 1.2], 44], [CUT.guy, [-5.6, 2.3, 2.3], [-1.4, 2.2, 1.2], 40]]);
  else if (t < CUT.c) { const a = G(CUT.guy), b = G(CUT.c); shot(t, [[CUT.guy, [a[0] + 2.6, a[1] + 2.0, 0.9], [a[0], a[1] + 1.25, -0.1], 34], [w(1, 8), [a[0] + 2.9, a[1] + 2.1, 1.1], [a[0] + 0.2, a[1] + 1.15, 0], 38], [CUT.c, [b[0] + 3.2, b[1] + 2.2, 1.3], [b[0] + 0.2, b[1] + 1.1, 0], 40]]); }
  else if (t < CUT.air) { const a = G(CUT.c); shot(t, [[CUT.c, [a[0] + 2.0, a[1] + 3.2, 3.0], [a[0] - 4, 0.6, -1.5], 50], [w(2, 3), [a[0] + 1.0, a[1] + 6.5, 5.5], [-6, 0, -4.5], 56], [CUT.air, [a[0] + 0.5, a[1] + 8.0, 6.5], [-8, 0, -5.5], 58]]); }
  else if (t < CUT.camp) shot(t, [[CUT.air, [-16, 15, 32], [24, 24, 0], 50], [w(2, 8), [-20, 55, 110], [80, 55, 0], 52], [CUT.camp, [-60, 190, 300], [330, 200, 0], 50]]);
  else if (t < CUT.wm) { const s0 = 168, px = 15.6 + s0 * Math.cos(Math.PI / 6), py = 9.0 + s0 * Math.sin(Math.PI / 6); shot(t, [[CUT.camp, [px - 4.5, py + 2.6, 5.2], [px + 0.6, py + 0.5, 0], 44], [CUT.wm, [px - 3.8, py + 2.3, 4.5], [px + 0.6, py + 0.6, 0], 40]]); }
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.5, CAMW.y + 0.1, CAMW.z + 0.4], [WP.x, WP.y + 1.3, WP.z], 42], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.42, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z - 0.15], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) { const a = G(CUT.crowd); shot(t, [[CUT.crowd, [a[0] + 3.4, a[1] + 3.4, 0.9], [a[0] - 2.6, a[1] - 0.3, -0.2], 46], [CUT.after, [a[0] + 3.2, a[1] + 3.3, 0.8], [a[0] - 2.4, a[1] - 0.4, -0.2], 43]]); }
  else shot(t, [[CUT.after, [XT + 7.4, YT + 3.4, 5.6], [XT - 1.2, YT + 0.4, -0.2], 42], [TA, [XT + 6.8, YT + 3.1, 5.0], [XT - 0.2, YT + 0.8, -0.2], 40], [TOT, [XT + 6.4, YT + 3.0, 4.6], [XT, YT + 1.0, -0.2], 38]]);
  if (t >= TA + 0.9 && t < TA + 2.2) camShake(t, TA + 0.9, 0.04, 1.0);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Rolltreppen-Linksstehen-Bleiber</div><div class="l">Sinister immobilis</div><div class="h">LEBENSRAUM: ROLLTREPPE · LINKE SEITE</div></div>`);
  if (t >= w(1, 4) && t < w(1, 7)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#e3262f;color:#fff;transform:scale(${eob((t - w(1, 4)) / 0.25)})">⛔ STEHT LINKS</div>`);
  if (t >= w(1, 8) && t < CUT.c) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a;transform:scale(${eob((t - w(1, 8)) / 0.25)})">🧳🧳 + 2 Koffer quer</div>`);
  if (t >= w(2, 2) && t < CUT.air) { const n = Math.round(lerp(8, 300, ease(clamp((t - w(2, 2)) / (w(2, 3) + 0.4 - w(2, 2)))))); o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a">🚶 Hinter ihm: ${n} Leute</div>`); }
  if (t >= CUT.air && t < CUT.wm) { const km = lerp(0.012, 4, Math.pow(ease(clamp((t - w(2, 5)) / (w(2, 9) + 0.5 - w(2, 5)))), 2)); o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#fff">📏 Rolltreppe: ${km.toLocaleString('de-DE', { minimumFractionDigits: km < 1 ? 3 : 1, maximumFractionDigits: km < 1 ? 3 : 1 })} km</div>`); }
  if (t >= w(2, 10) && t < CUT.wm) o.h.push(`<div class="tag" style="left:60px;top:1010px;font-size:36px;background:#2f9a4a;color:#fff;transform:scale(${eob((t - w(2, 10)) / 0.25)})">⛺ Tag 3 auf Stufe 4.812</div>`);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= TA + 0.8 && t < TOT) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#e3262f;color:#fff;transform:scale(${eob((t - TA - 0.8) / 0.25)})">🛑 Oben. Stehen geblieben.</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.guy, CUT.c, CUT.air, CUT.camp, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
