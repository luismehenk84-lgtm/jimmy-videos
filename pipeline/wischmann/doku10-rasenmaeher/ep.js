// ================= DIE WISCHMANN-DOKU 10 – DER SONNTAGMORGEN-RASENMÄHER =================
RED = new Set(['sonntagmorgen-rasenmäher', 'sonntag', '6', '3', 'millimeter', 'straße', 'stadtpark', 'kühe', 'applaudieren', '12']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 17.85, GC = 20.20;
const CUT = { b: w(1, 0) - 0.1, go: w(1, 9) - 0.1, street: w(2, 0) - 0.1, park: w(2, 4) - 0.1, cows: w(2, 6) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 23.2, mon: w(4, 2) - 0.1 };
// ---------- street ----------
const HC = [['#e8d9b5', '#8a3a2a'], ['#cfe0e8', '#4a4a52'], ['#f0c9a8', '#7a2a22'], ['#dfe8c8', '#5a3a2a'], ['#f2e6d0', '#3a4a5a']];
[-28, -14, 14, 28].forEach((x, i) => house(x, -12, HC[i % 5][0], HC[i % 5][1], Math.PI));
house(0, -12, '#f4efe4', '#9a2a22', Math.PI);           // the mower's house
[-28, -14, 20, 34].forEach((x, i) => house(x, 12, HC[(i + 2) % 5][0], HC[(i + 2) % 5][1], 0));
house(6, 12, '#d8c8e8', '#3a3a5a', 0);                  // Wischmann's house
box(4.4, 0.2, 1.8, mat('#e8e8e8'), 6, 3.4, 8.1); box(4.4, 0.8, 0.08, mat('#555', { m: 0.5 }), 6, 3.9, 7.25); for (const x of [3.9, 8.1]) box(0.08, 0.8, 1.8, mat('#555', { m: 0.5 }), x, 3.9, 8.1);
const lawn = box(9, 0.07, 4.2, mat('#5aa040', { r: 1 }), 0, 0.035, -6.8); lawn.castShadow = false;
const fence = []; for (let x = -4.5; x <= 4.5; x += 0.5) fence.push(box(0.08, 0.6, 0.08, mat('#fafafa'), x, 0.3, -4.75));
box(9.2, 0.08, 0.06, mat('#fafafa'), 0, 0.45, -4.75);
[-20, -7, 9, 24].forEach((x, i) => tree(x, -7.5 + (i % 2) * 0.5, 0.9)); [-21, -6, 15, 27].forEach((x) => tree(x, 7.5, 0.9));
const ruler = new THREE.Group(); scene.add(ruler); ruler.position.set(1.4, 0, -6.2);
const rTex = canvasTex(64, 512, (g) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, 64, 512); g.fillStyle = '#111'; for (let i = 0; i < 50; i++) g.fillRect(0, 512 - i * 10, i % 5 ? 18 : 34, 2); g.font = '900 20px IN'; for (let i = 1; i < 10; i++) g.fillText(String(i), 36, 512 - i * 50 + 8); });
box(0.12, 0.6, 0.02, mat('#ffd21a'), 0, 0.3, 0, ruler); plane(0.12, 0.6, rTex, 0, 0.3, 0.012, 0, ruler);
const trail = box(1, 0.05, 1.3, mat('#6b4a2e', { r: 1 }), 0, 0.045, 0.8); trail.castShadow = false;
// ---------- park ----------
const PX = 170; const park = new THREE.Group(); scene.add(park);
box(70, 0.04, 86, mat('#3f7a30', { r: 1 }), PX, 0.02, -2, park).castShadow = false;
const STR = []; for (let k = 0; k < 8; k++) { const s = box(60, 0.05, 9.6, mat(k % 2 ? '#9ad870' : '#86c860', { r: 1 }), PX, 0.045, -35 + k * 10, park); s.castShadow = false; STR.push(s); }
for (let i = 0; i < 26; i++) { const g = new THREE.Group(); park.add(g); g.position.set(PX - 34 + rnd(i) * 68, 0, i % 2 ? 46 + rnd(i + 5) * 6 : -56 - rnd(i + 9) * 8); g.scale.setScalar(1.2 + rnd(i + 3)); cyl(0.2, 0.26, 1.8, mat('#6b4628'), 0, 0.9, 0, g, 7); const f = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), mat('#2f6d2a', { flat: true })); f.position.y = 2.9; f.castShadow = true; g.add(f); }
const pTex = canvasTex(512, 128, (g) => { g.fillStyle = '#2f6d2a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('STADTPARK', 256, 88); });
{ const g = new THREE.Group(); park.add(g); g.position.set(PX - 50, 0, -44); cyl(0.06, 0.06, 2.4, mat('#555'), -1, 1.2, 0, g); cyl(0.06, 0.06, 2.4, mat('#555'), 1, 1.2, 0, g); plane(2.6, 0.65, pTex, 0, 2.2, 0.05, 0, g); }
// cows (local: faces +z, pivot at hind feet)
const WH = mat('#f6f4ef'), BK = mat('#1c1c1c'), PK = mat('#f0a8a8');
function makeCow(i) {
  const g = new THREE.Group(); park.add(g); const b = new THREE.Group(); g.add(b);
  box(0.95, 0.8, 1.7, WH, 0, 1.05, 0.75, b);
  box(0.5, 0.42, 0.02, BK, 0.2, 1.15, 1.61, b); box(0.02, 0.4, 0.6, BK, 0.48, 1.0, 0.5, b); box(0.02, 0.35, 0.5, BK, -0.48, 1.15, 1.0, b); box(0.4, 0.02, 0.5, BK, -0.1, 1.46, 0.4, b);
  for (const x of [-0.3, 0.3]) box(0.2, 0.7, 0.2, WH, x, 0.35, 0, b);
  const head = new THREE.Group(); head.position.set(0, 1.4, 1.7); b.add(head);
  box(0.55, 0.55, 0.6, WH, 0, 0, 0.2, head); box(0.45, 0.25, 0.12, PK, 0, -0.14, 0.53, head); box(0.6, 0.18, 0.04, BK, 0, 0.1, 0.06, head);
  for (const x of [-0.13, 0.13]) box(0.07, 0.08, 0.03, BK, x, 0.08, 0.51, head);
  for (const x of [-0.3, 0.3]) { box(0.08, 0.2, 0.08, mat('#e8dcc0'), x, 0.34, 0.05, head); box(0.2, 0.08, 0.14, WH, x * 1.4, 0.12, 0.0, head); }
  const arms = []; for (const x of [-0.3, 0.3]) { const a = new THREE.Group(); a.position.set(x, 0.9, 1.45); b.add(a); box(0.2, 0.85, 0.2, WH, 0, -0.42, 0, a); box(0.22, 0.12, 0.22, BK, 0, -0.85, 0, a); arms.push(a); }
  const bell = cyl(0.1, 0.13, 0.18, mat('#d4a020', { m: 0.7, r: 0.3 }), 0, 0.72, 1.55, b);
  return { g, b, head, arms, ph: rnd(i + 70) };
}
const COWS = [-4.6, -1.5, 1.5, 4.6].map((x, i) => { const c = makeCow(i); c.x = PX + x; c.z = -46.5; return c; });
const NB = [['#f7b6c8', '#f7b6c8'], ['#8fd0a8', '#8fd0a8'], ['#f0d070', '#f0d070']].map(([s, p], i) => { const n = person({ shirt: s, pants: p, comb: ['#c9a06a', null, '#888'][i], shoes: '#5a3a2a', glasses: i === 2 }); park.add(n.g); return n; });
const NBX = [-3.0, 0, 3.0];
// ---------- the mower guy ----------
const guy = person({ shirt: '#9cc3e6', sleeve: '#9cc3e6', pants: '#9cc3e6', comb: '#3a2a1c', shoes: '#c08050', brows: true });
const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 14), mat('#3a5a9a')); cap.position.set(0, 0.42, -0.05); cap.rotation.x = -0.35; guy.head.add(cap);
const pom = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat('#fff')); pom.position.set(0, 0.66, -0.15); guy.head.add(pom);
for (let i = 0; i < 6; i++) box(0.62, 0.025, 0.33, mat('#ffffff'), 0, 0.08 + i * 0.11, 0, guy.torso).scale.set(1.01, 1, 1.01);
// mower (local front +z)
const mw = new THREE.Group(); scene.add(mw);
box(0.85, 0.28, 0.75, mat('#d7262e', { r: 0.4 }), 0, 0.3, 0, mw); cyl(0.17, 0.2, 0.32, mat('#333', { m: 0.4 }), 0, 0.6, 0.05, mw);
box(0.6, 0.35, 0.35, mat('#2a7a3a'), 0, 0.45, -0.45, mw);
for (const [x, z] of [[-0.42, 0.28], [0.42, 0.28], [-0.42, -0.3], [0.42, -0.3]]) { const wh = cyl(0.14, 0.14, 0.08, mat('#111'), x, 0.14, z, mw); wh.rotation.z = Math.PI / 2; }
for (const x of [-0.3, 0.3]) { const h = cyl(0.025, 0.025, 1.2, mat('#888', { m: 0.6 }), x, 0.75, -0.65, mw); h.rotation.x = -0.75; } box(0.66, 0.05, 0.05, mat('#222'), 0, 1.18, -1.1, mw);
const puffs = makePuffs(14, '#c8c0b0'); const chunkP = makePuffs(12, '#4a4d52'); chunkP.forEach(s => s.scale.setScalar(0.35));
// ---------- Wischmann on the balcony ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(6, 3.45, 8.2);
const CAMW = V(7.4, 5.0, 4.0);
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
// cow gesture: same timing, hoof in front of the face (cow is reared up)
function cowGesture(c, t, g0) {
  const k = t - g0; const a = c.arms[0]; c.arms[1].rotation.set(-0.3, 0, 0);
  if (k < 0) { a.rotation.set(-0.3, 0, 0); return; }
  if (k < 0.85) { const e = ease(k / 0.2); a.rotation.set(-0.3, 0, -1.1 * e); c.head.rotation.y = -0.35 * e; return; }
  if (k < 2.15) { const e = ease((k - 0.85) / 0.25); c.head.rotation.y = -0.35 * (1 - e); const sw = k > 1.1 ? Math.sin((k - 1.1) * 2 * Math.PI * 1.9) * 0.45 * clamp((2.1 - k) / 0.12) : 0;
    a.rotation.set(lerp(-0.3, -1.6, e), 0, lerp(-1.1, 0.35, e) + sw); return; }
  const e = ease((k - 2.15) / 0.35); a.rotation.set(lerp(-1.6, -0.3, e), 0, lerp(0.35, 0, e));
}
// ---------- mower path ----------
function mowerAt(t) {
  if (t < CUT.street || (t >= CUT.after)) return { x: 0, z: -5.6, ry: 0, where: 'lawn' };
  if (t < CUT.park) { const k = (t - CUT.street) / (CUT.park - CUT.street); return { x: lerp(-14, 30, k), z: 0.8, ry: Math.PI / 2, where: 'street', k }; }
  const p = Math.min(7.999, (t - CUT.park) / 0.46), k = Math.floor(p), f = p - k; const dir = k % 2 ? -1 : 1;
  if (t >= CUT.wm) return { x: PX - 3, z: -36.5, ry: Math.PI, where: 'parkstop' };
  return { x: dir > 0 ? PX - 30 + 60 * f : PX + 30 - 60 * f, z: -35 + k * 10, ry: dir * Math.PI / 2, where: 'park', k, f };
}
// ================= FRAME =================
function frame(t) {
  const mo = mowerAt(t); const inPark = (t >= CUT.park && t < CUT.wm) || (t >= CUT.crowd && t < CUT.after); const monday = t >= CUT.mon;
  if (monday) setSky('#3f86e0', '#8fc0f2', '#d8ecff'); else setSky('#2c3f7a', '#e0906a', '#f7cf98');
  hemi.intensity = monday ? 1.6 : 1.3; sun.intensity = monday ? 2.3 : 1.7; snow.visible = false;
  park.visible = inPark; village.visible = !inPark; road.visible = !inPark;
  scene.fog.near = inPark ? 60 : 45; scene.fog.far = inPark ? 260 : 140;
  const tgt = inPark ? V(PX, 0, -30) : V(2, 0, 0); sun.target.position.copy(tgt); sun.position.copy(tgt).add(monday ? V(10, 40, 22) : V(-30, 16, 20));
  // stripes in the park
  STR.forEach((s, k) => { let f = 0; if (t >= CUT.park) { const p = (t - CUT.park) / 0.46; f = clamp(p - k); } s.visible = f > 0.001; s.scale.x = Math.max(0.001, f); s.position.x = k % 2 ? PX + 30 - 30 * f : PX - 30 + 30 * f; });
  // trail on the street (asphalt mowed off)
  const tk = t < CUT.street ? 0 : (t < CUT.park ? mo.k : 1); trail.visible = tk > 0; const tx0 = -14, tx1 = lerp(-14, 30, tk) - 0.6; trail.scale.x = Math.max(0.01, tx1 - tx0); trail.position.x = (tx0 + tx1) / 2;
  // mower + guy
  mw.position.set(mo.x, 0, mo.z); mw.rotation.set(0, mo.ry, 0); const run = t >= CUT.go && t < CUT.wm || (t >= CUT.crowd && t < CUT.after);
  if (run && mo.where !== 'parkstop') { mw.position.y = 0.02 * Math.sin(t * 90); }
  const back = V(-Math.sin(mo.ry) * 1.15, 0, -Math.cos(mo.ry) * 1.15);
  stand(guy, mo.x + back.x, mo.z + back.z, mo.ry); guy.arms[0].rotation.set(-0.95, 0, 0); guy.arms[1].rotation.set(-0.95, 0, 0); guy.head.rotation.set(0, 0, 0);
  if (mo.where === 'park' || mo.where === 'street') { walk(guy, t * 2.4); guy.arms[0].rotation.set(-0.95, 0, 0); guy.arms[1].rotation.set(-0.95, 0, 0); guy.torso.rotation.x = 0.25; }
  if (t < CUT.go) { // proud, then measuring
    if (t >= CUT.b) { guy.arms[1].rotation.set(-0.5, 0, 0.2); guy.head.rotation.x = 0.35; guy.head.rotation.y = -0.4; }
  }
  if (mo.where === 'parkstop') { stand(guy, PX - 1.5, -37.2, Math.PI); guy.arms[1].rotation.set(-0.95, 0, 0); }
  // after: proud on his lawn, monday asleep
  if (t >= CUT.after && !monday) { stand(guy, -1.4, -6.3, 0.2); guy.arms[0].rotation.set(0, 0, -0.5); guy.arms[1].rotation.set(0, 0, 0.5); guy.torso.rotation.x = -0.08; guy.head.rotation.x = -0.15; }
  if (monday) { stand(guy, -1.5, -6.0, 0); guy.g.rotation.x = -Math.PI / 2; guy.g.position.y = 0.2; guy.g.position.z = -5.8; guy.arms[0].rotation.set(0, 0, -0.3); guy.arms[1].rotation.set(-2.6, 0, 0.3); guy.torso.rotation.z = 0.03 * Math.sin(t * 2.2); }
  if (monday) mw.position.set(1.6, 0, -7.6);
  ruler.visible = t >= CUT.b && t < CUT.street;
  // puffs / chunks
  const mp = V(mo.x, 0.4, mo.z);
  puff(puffs, t, Math.floor((t - CUT.go) / 0.35) * 0.35 + CUT.go, mp, 1.0); if (!(run && t >= CUT.go) || mo.where === 'street') puffs.forEach(s => s.visible = false);
  if (mo.where === 'street') puff(chunkP, t, Math.floor((t - CUT.street) / 0.3) * 0.3 + CUT.street, mp, 0.7); else chunkP.forEach(s => s.visible = false);
  // cows
  const clap = t >= CUT.cows && t < CUT.wm, rear = clap || (t >= CUT.crowd && t < CUT.after);
  COWS.forEach((c, i) => { c.g.position.set(c.x, 0, c.z); c.g.rotation.set(0, 0, 0); c.head.rotation.set(0, 0, 0); c.arms.forEach(a => a.rotation.set(0, 0, 0));
    if (!rear) { c.head.rotation.x = 0.4 + 0.1 * Math.sin(t * 2 + i); return; }
    const rk = clap ? ease((t - CUT.cows - c.ph * 0.2) / 0.35) : 1; c.g.rotation.x = -1.15 * rk; c.head.rotation.x = 1.0 * rk;
    if (clap) { const s = Math.abs(Math.sin((t + c.ph) * Math.PI * 4.5)); c.arms[0].rotation.set(-0.6 * rk, 0, -0.55 * s * rk); c.arms[1].rotation.set(-0.6 * rk, 0, 0.55 * s * rk); }
    else cowGesture(c, t, GC + c.ph * 0.1);
  });
  NB.forEach((n, i) => { stand(n, PX + NBX[i], -43.5, 0, rear); n.head.rotation.set(0, 0, 0); n.arms[0].rotation.set(0, 0, 0); n.arms[1].rotation.set(0, 0, 0);
    if (clap) { const s = Math.abs(Math.sin((t + i) * Math.PI * 5)); n.arms[0].rotation.set(-1.2, 0, 0.5 * s); n.arms[1].rotation.set(-1.2, 0, -0.5 * s); }
    else if (rear) gestureOn(n, t, GC + 0.04 * i, false); });
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y; wm.arms[0].rotation.set(0, 0, 0);
  const gs = gestureOn(wm, t, GW, true);
  if (t < GW) { wm.head.rotation.y = 0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4)); }
  // ---------- camera ----------
  if (t < CUT.b) shot(t, [[0, [5.5, 2.4, 5.5], [0, 1.0, -6], 40], [CUT.b, [4.0, 2.0, 3.2], [0, 1.0, -6], 36]]);
  else if (t < CUT.go) shot(t, [[CUT.b, [3.4, 1.1, -3.2], [1.0, 0.5, -6.3], 36], [CUT.go, [3.0, 1.0, -3.6], [1.0, 0.5, -6.3], 32]]);
  else if (t < CUT.street) { shot(t, [[CUT.go, [3.6, 1.6, -1.0], [0, 0.8, -5.8], 42], [CUT.street, [3.2, 1.5, -1.6], [0, 0.8, -5.8], 40]]); camShake(t, CUT.go + 0.1, 0.08, 1.2); }
  else if (t < CUT.park) { camera.up.set(0, 1, 0); camera.position.set(mo.x + 1.2, 1.8, 7.2); camera.lookAt(mo.x, 0.8, 0.8); camera.fov = 42; camera.updateProjectionMatrix(); }
  else if (t < CUT.cows) shot(t, [[CUT.park, [PX + 4, 80, 92], [PX, 0, -8], 44], [CUT.cows, [PX + 3, 72, 84], [PX, 0, -8], 44]]);
  else if (t < CUT.wm) shot(t, [[CUT.cows, [PX + 1.5, 3.0, -22], [PX, 1.7, -45], 46], [CUT.wm, [PX + 1.2, 2.8, -24], [PX, 1.8, -45], 44]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [12, 6.5, -2], [WP.x, WP.y + 1.0, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.42, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z + 0.2], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [PX + 1.5, 3.0, -23], [PX, 1.7, -45], 46], [CUT.after, [PX + 1.2, 2.8, -25], [PX, 1.8, -45], 44]]);
  else if (t < CUT.mon) shot(t, [[CUT.after, [7, 3.2, 6], [-1, 1, -6], 40], [CUT.mon, [5, 2.6, 3.5], [-1.2, 1.0, -6.2], 38]]);
  else shot(t, [[CUT.mon, [3.0, 3.4, -0.8], [-1.5, 0.4, -6.2], 40], [TOT, [2.4, 3.0, -1.6], [-1.5, 0.4, -6.2], 38]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n" style="font-size:27px">Sonntagmorgen-Rasenmäher</div><div class="l">Homo mahensis dominicus</div><div class="h">LEBENSRAUM: VORGARTEN · SONNTAG 6 UHR</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  if (t < CUT.wm) { const mins = t < CUT.park ? 0 : Math.floor((t - CUT.park) * 1.3); o.h.push(`<div class="tag" style="right:40px;left:auto;top:330px;font-size:30px;background:#111;color:#fff">🕕 SONNTAG 06:${String(mins).padStart(2, '0')}</div>`); }
  if (t >= w(1, 6) && t < CUT.go) pTag('📏 Rasenhöhe: 3 mm', w(1, 6));
  if (t >= CUT.go && t < CUT.street) pTag('🔊 98 Dezibel', CUT.go + 0.1, '#e3262f', '#fff');
  if (t >= CUT.street && t < CUT.park) pTag('🛣️ Asphalt: gemäht', CUT.street + 0.2);
  if (t >= CUT.park && t < CUT.cows) pTag('🌳 Stadtpark: 40 Hektar', CUT.park + 0.15, '#2f6d2a', '#fff');
  if (t >= CUT.park + 0.6 && t < CUT.cows) pTag('⚡ 900 km/h', CUT.park + 0.6, '#e3262f', '#fff', 1010);
  if (t >= CUT.cows && t < CUT.wm) pTag('🐄 Standing Ovations', CUT.cows + 0.1);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= CUT.mon) { o.h.push(`<div class="tag" style="right:40px;left:auto;top:330px;font-size:30px;background:#111;color:#ffd21a">🕛 MONTAG 12:00</div>`); pTag('💤 Zzz…', CUT.mon + 0.2, '#fff', '#1d3f8f'); }
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.go, CUT.street, CUT.park, CUT.cows, CUT.wm, CUT.crowd, CUT.after, CUT.mon], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
