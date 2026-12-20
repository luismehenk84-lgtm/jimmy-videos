// ================= DIE WISCHMANN-DOKU 09 – DER BEI-DER-LANDUNG-AUFSTEHER =================
RED = new Set(['bei-der-landung-aufsteher', 'start', 'rucksack', 'wolken', 'flügel', 'erster', '40', 'koffer']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false; village.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 15.35, GC = 17.70;
const CUT = { b: w(1, 0) - 0.1, tilt: w(1, 5) - 0.1, cruise: w(2, 0) - 0.1, wide: w(2, 8) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 20.50 };
const TFIRST = w(4, 2), TWAIT = w(4, 6);
// ---------- airport (ground) ----------
const apt = new THREE.Group(); scene.add(apt);
box(700, 0.04, 34, mat('#55585e', { r: 0.95 }), 0, 0.02, 0, apt).castShadow = false;
for (let x = -340; x < 340; x += 14) box(7, 0.05, 0.5, mat('#f2f2f2'), x, 0.04, 0, apt).castShadow = false;
for (const z of [-16, 16]) box(700, 0.05, 0.4, mat('#f2f2f2'), 0, 0.04, z, apt).castShadow = false;
box(90, 0.04, 30, mat('#8d9096', { r: 0.95 }), 0, 0.03, -32, apt).castShadow = false;
const term = new THREE.Group(); apt.add(term); term.position.set(0, 0, -26);
box(70, 7, 12, mat('#d9dde3'), 0, 3.5, 0, term);
const glass = canvasTex(1024, 128, (g) => { g.fillStyle = '#5d86a8'; g.fillRect(0, 0, 1024, 128); g.strokeStyle = '#2a3440'; g.lineWidth = 6; for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.25)'; for (let x = 0; x < 1024; x += 128) g.fillRect(x + 10, 10, 30, 108); });
plane(70, 4.6, glass, 0, 3.4, 6.02, 0, term);
const tTex = canvasTex(1024, 128, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 1024, 128); g.fillStyle = '#fff'; g.font = '900 78px IN'; g.textAlign = 'center'; g.fillText('TERMINAL 1 · BESUCHERTERRASSE', 512, 95); });
plane(26, 3.2, tTex, -16, 9.2, 5.6, 0, term); box(26.4, 3.4, 0.3, mat('#1d3f8f'), -16, 9.2, 5.4, term);
box(70, 1.0, 0.1, mat('#9aa3ad', { m: 0.6, r: 0.3 }), 0, 7.5, 5.9, term); for (let x = -34; x <= 34; x += 2) box(0.08, 1.0, 0.08, mat('#777'), x, 7.5, 5.9, term);
const tower = new THREE.Group(); apt.add(tower); tower.position.set(40, 0, -40);
cyl(2, 2.4, 26, mat('#d9dde3'), 0, 13, 0, tower); cyl(4.4, 3.2, 3.4, mat('#3b5a74', { r: 0.2, m: 0.3 }), 0, 27.6, 0, tower); cyl(4.6, 4.6, 0.5, mat('#eee'), 0, 29.5, 0, tower);
// ---------- clouds (cruise) ----------
const sky2 = new THREE.Group(); scene.add(sky2);
const CL = []; const cm = mat('#ffffff', { r: 1 });
for (let i = 0; i < 70; i++) { const c = new THREE.Group(); sky2.add(c); for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), cm); s.scale.set(6 + rnd(i * 7 + k) * 7, 2.2 + rnd(i * 3 + k) * 2, 5 + rnd(i * 5 + k) * 5); s.position.set((k - 2) * 6, rnd(i + k) * 2, (rnd(i * 11 + k) - 0.5) * 6); c.add(s); }
  c.position.set(-300 + rnd(i) * 600, 370 + rnd(i + 50) * 14, -220 + rnd(i + 90) * 380); CL.push({ c, x0: c.position.x }); }
// ---------- the airplane (local: nose +x, cabin floor y=0) ----------
const ap = new THREE.Group(); scene.add(ap);
const WH = mat('#f2f4f7', { r: 0.5 }), BL = mat('#1d3f8f', { r: 0.5 });
const ns = (m) => { m.castShadow = false; return m; };
box(26, 0.7, 3.4, WH, 0, -0.35, 0, ap); box(26, 0.06, 3.3, mat('#4a5468', { r: 1 }), 0, 0.03, 0, ap).receiveShadow = true;
ns(box(26, 0.15, 3.4, WH, 0, 3.05, 0, ap));
ns(box(26, 3.1, 0.12, mat('#e6e8ec'), 0, 1.5, -1.7, ap));
const nearW = box(26, 3.1, 0.12, WH, 0, 1.5, 1.7, ap); nearW.castShadow = false;
const wTex = canvasTex(2048, 256, (g) => { g.fillStyle = '#f2f4f7'; g.fillRect(0, 0, 2048, 256); g.fillStyle = '#1d3f8f'; g.fillRect(0, 170, 2048, 40); g.fillStyle = '#e3262f'; g.fillRect(0, 214, 2048, 10);
  g.fillStyle = '#2a3440'; for (let x = 40; x < 2000; x += 70) { g.beginPath(); g.roundRect(x, 92, 34, 46, 14); g.fill(); } g.fillStyle = '#1d3f8f'; g.font = '900 64px IN'; g.fillText('DOKU AIR', 1500, 70); });
plane(26, 3.1, wTex, 0, 1.5, 0.07, 0, nearW);
for (let x = -11; x <= 11; x += 1.5) { const wnd = box(0.4, 0.55, 0.04, mat('#bfe0ff', { e: '#bfe0ff', ei: 0.7 }), x, 1.55, -1.63, ap); wnd.castShadow = false; }
ns(box(26, 0.5, 0.7, mat('#dfe2e8'), 0, 2.55, -1.3, ap));
const bin = box(0.05, 0.5, 0.7, mat('#cfd3da'), 4.8, 2.55, -0.95, ap); bin.rotation.x = 0.0;
box(0.15, 3.1, 3.4, mat('#cfd3da'), 12.2, 1.5, 0, ap);           // cockpit bulkhead
const nose = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 14), WH); nose.scale.set(3.2, 1.85, 1.72); nose.position.set(13, 1.2, 0); ap.add(nose);
const cpw = box(0.8, 0.35, 2.2, mat('#1f2833', { r: 0.2 }), 14.9, 2.1, 0, ap); cpw.rotation.z = -0.5;
const tail = cyl(0.35, 1.72, 7, WH, -16.4, 1.4, 0, ap, 20); tail.rotation.z = Math.PI / 2;
const fin = box(3.4, 4.6, 0.25, BL, -18, 4.2, 0, ap); fin.rotation.z = 0.35;
box(2.4, 0.15, 8, WH, -18.6, 1.9, 0, ap);
const wing = box(4.2, 0.25, 24, WH, 1, -0.3, 0, ap); const WTOP = -0.17;
for (const z of [-5.2, 5.2]) { const e = cyl(0.8, 0.7, 3.2, mat('#c9ced6', { m: 0.4, r: 0.4 }), 1.9, -1.15, z, ap); e.rotation.z = Math.PI / 2; const e2 = cyl(0.62, 0.62, 0.1, mat('#222'), 3.52, -1.15, z, ap); e2.rotation.z = Math.PI / 2; }
for (const z of [-11.9, 11.9]) box(1.2, 1.0, 0.12, BL, 0.3, 0.2, z, ap);
const gear = new THREE.Group(); ap.add(gear);
for (const [x, z] of [[10, 0], [0, -2.2], [0, 2.2]]) { box(0.2, 1.2, 0.2, mat('#666'), x, -1.2, z, gear); const wh = cyl(0.45, 0.45, 0.35, mat('#151515'), x, -1.75, z, gear); wh.rotation.x = Math.PI / 2; }
// seats + passengers (facing +x)
const SEATZ = [-1.3, -0.72, -0.14], PAX = [];
const PC = ['#e3262f', '#7a3ab0', '#f08a2a', '#2f9a4a', '#1d6fd0', '#6b4a2e', '#d9c27a', '#3aa0a8', '#c44d7a', '#555'];
for (let r = 0; r < 15; r++) { const x = -10 + r * 1.5; SEATZ.forEach((z, k) => {
  box(0.5, 0.12, 0.5, mat('#2a4a8a'), x, 0.5, z, ap); box(0.12, 0.85, 0.5, mat('#2a4a8a'), x - 0.27, 0.95, z, ap); box(0.12, 0.12, 0.5, mat('#e8e8e8'), x - 0.27, 1.43, z, ap);
  const i = r * 3 + k; if (rnd(i + 3) < 0.72 && !(r === 9 && k === 2)) { const p = person({ shirt: PC[i % 10], pants: ['#2a2a2a', '#3a4a6a', '#555'][i % 3], comb: ['#111', '#c9a06a', '#3a2a1c', '#888', null][i % 5], shoes: '#222', glasses: i % 7 === 0 }); ap.add(p.g); PAX.push({ p, x, z, ph: rnd(i + 30) }); } }); }
// flight attendant at the front
const fa = person({ shirt: '#1d3f8f', pants: '#1d3f8f', tie: '#e3262f', comb: '#6b3a1c', shoes: '#111' }); ap.add(fa.g);
// ---------- the Aufsteher ----------
const guy = person({ shirt: '#2b8f5c', sleeve: '#2b8f5c', pants: '#c9a06a', comb: '#3a2a1c', shoes: '#fafafa', brows: true }); ap.add(guy.g); guy.g.rotation.order = 'ZYX';
box(0.5, 0.6, 0.28, mat('#e3262f'), 0, 0.38, -0.3, guy.torso);                       // backpack
for (const x of [-0.18, 0.18]) box(0.06, 0.6, 0.36, mat('#a01a20'), x, 0.4, -0.02, guy.torso); // straps
const pil = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 8, 18, Math.PI * 1.6), mat('#f0a020')); pil.rotation.set(Math.PI / 2, 0, -0.3 * Math.PI + Math.PI / 2 - 0.65); pil.position.set(0, 0.74, 0); guy.torso.add(pil);
const coat = new THREE.Group(); guy.torso.add(coat); coat.position.set(0, 0.62, -0.18); box(0.62, 0.95, 0.06, mat('#1f6b45'), 0, -0.5, 0, coat);
// ---------- Wischmann on the visitor terrace ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(4, 7.0, -20.6);
const CAMW = V(6.6, 8.7, -16.6);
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
// ---------- baggage hall (far away at x=300) ----------
const HX = 300; const hall = new THREE.Group(); scene.add(hall);
box(40, 0.1, 30, mat('#b8b2a6', { r: 0.9 }), HX, 0.05, 2, hall).castShadow = false;
box(40, 9, 0.3, mat('#e4e0d8'), HX, 4.5, 14, hall); box(0.3, 9, 30, mat('#d8d4cc'), HX - 14, 4.5, 2, hall); box(0.3, 9, 30, mat('#d8d4cc'), HX + 14, 4.5, 2, hall);
const exTex = canvasTex(512, 128, (g) => { g.fillStyle = '#2f9a4a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText('🚪 AUSGANG', 256, 92); });
plane(5, 1.25, exTex, HX + 5, 4.6, 13.8, Math.PI, hall);
const gbTex = canvasTex(512, 128, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#ffd21a'; g.font = '900 56px IN'; g.textAlign = 'center'; g.fillText('GEPÄCKBAND 3', 256, 82); });
plane(4.4, 1.1, gbTex, HX - 3, 4.0, 13.8, Math.PI, hall);
box(17, 0.5, 1.5, mat('#2f3238', { r: 0.6 }), HX, 0.3, -1.1, hall); box(17, 0.1, 1.6, mat('#9aa3ad', { m: 0.6, r: 0.3 }), HX, 0.58, -1.1, hall);
const SL = []; for (let i = 0; i < 24; i++) { const s = box(0.06, 0.02, 1.3, mat('#555'), HX - 8 + i * 0.7, 0.64, -1.1, hall); s.castShadow = false; SL.push(s); }
for (const x of [HX - 8.6, HX + 8.6]) { box(1.0, 2.0, 2.2, mat('#3a3d44'), x, 1.0, -1.1, hall); box(0.05, 1.0, 1.5, mat('#111'), x + (x < HX ? 0.53 : -0.53), 1.0, -1.1, hall); }
const CASEC = ['#1d6fd0', '#555', '#7a3ab0', '#e3262f'];
function mkCase(col, h = 0.55) { const g = new THREE.Group(); hall.add(g); box(0.75, h, 0.32, mat(col, { r: 0.5 }), 0, h / 2, 0, g); box(0.25, 0.06, 0.06, mat('#222'), 0, h + 0.04, 0, g); return g; }
const CASES = CASEC.map((c) => mkCase(c));
const myCase = mkCase('#ff5fb0', 0.6);
const prTex = canvasTex(256, 64, (g) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#111'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText('PRIORITY', 128, 47); });
plane(0.6, 0.15, prTex, 0, 0.32, 0.17, 0, myCase);
const OTH = CASEC.map((c, j) => ({ p: person({ shirt: PC[j + 2], pants: '#2a2a2a', comb: ['#111', '#c9a06a', '#888', '#3a2a1c'][j], shoes: '#222' }), slot: [HX - 1.15, HX + 1.15, HX - 2.2, HX + 2.2][j], ta: TWAIT - 0.4 + j * 0.45 }));
OTH.forEach(o => { o.tp = o.ta + 0.55; o.ts = o.tp - (o.slot - (HX - 8)) / 3; hall.add(o.p.g); });
const BELT_V = 3, MY_TS = TOT - 8 / BELT_V - 0.4;
// ---------- plane state ----------
function planeAt(t) {
  if (t < CUT.b || t >= CUT.wm) { ap.position.set(0, 2.05, 0); ap.rotation.set(0, 0, 0); gear.visible = true; return 'ground'; }
  if (t < CUT.tilt) { const s = t - CUT.b; ap.position.set(-40 + 18 * s + 20 * s * s, 2.05 + Math.pow(Math.max(0, s - 1.0), 2) * 7, 0); ap.rotation.set(0, 0, Math.min(0.2, Math.max(0, s - 0.75) * 0.35)); gear.visible = true; return 'roll'; }
  if (t < CUT.cruise) { ap.position.set(0, 400, 0); ap.rotation.set(0, 0, 0.24); gear.visible = false; return 'climb'; }
  ap.position.set(0, 400 + Math.sin(t * 1.3) * 0.15, 0); ap.rotation.set(0.01 * Math.sin(t * 0.9), 0, 0.01 * Math.sin(t * 1.1)); gear.visible = false; return 'cruise';
}
function camKey(t, keys) { let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const k = b === a ? 0 : ease((t - a[0]) / (b[0] - a[0])); return { p: a[1].map((v, j) => lerp(v, b[1][j], k)), q: a[2].map((v, j) => lerp(v, b[2][j], k)), f: lerp(a[3] || 40, b[3] || 40, k) }; }
function shotL(t, keys, worldUp) { ap.updateMatrixWorld(true); const r = camKey(t, keys); camera.position.copy(ap.localToWorld(V(...r.p))); camera.up.set(0, 1, 0); if (!worldUp) camera.up.applyQuaternion(ap.quaternion); camera.lookAt(ap.localToWorld(V(...r.q))); camera.fov = r.f; camera.updateProjectionMatrix(); }
const GX = 4.5, GZ = 1.05;
// ================= FRAME =================
function frame(t) {
  const st = planeAt(t); const air = st === 'climb' || st === 'cruise'; const inHall = t >= CUT.after;
  const wantP = inHall ? hall : ap; if (guy.g.parent !== wantP) wantP.add(guy.g);
  setSky(air ? '#2f6fd0' : '#6fa3dc', air ? '#7fb4ee' : '#b8d4ef', air ? '#dcecff' : '#e6eef6');
  hemi.intensity = 1.6; sun.intensity = 2.2; grass.visible = !air && !inHall; apt.visible = !air && !inHall; sky2.visible = air; hall.visible = inHall; ap.visible = !inHall;
  scene.fog.near = air ? 150 : (inHall ? 40 : 80); scene.fog.far = air ? 700 : (inHall ? 120 : 400);
  const tgt = inHall ? V(HX, 0, 0) : (st === 'roll' ? ap.position.clone() : (t >= CUT.wm && t < CUT.crowd ? V(4, 0, -14) : ap.position.clone()));
  sun.target.position.copy(tgt); sun.position.copy(tgt).add(V(10, 40, 22)); snow.visible = false;
  CL.forEach((c, i) => { let x = c.x0 - t * 60; x = ((x + 300) % 600 + 600) % 600 - 300; c.c.position.x = x; });
  // cabin cutaway?
  const cabinShot = t < CUT.b || (t >= CUT.tilt && t < CUT.cruise) || (t >= CUT.crowd && t < CUT.after);
  nearW.visible = !cabinShot;
  // passengers
  PAX.forEach((s, i) => { sit(s.p, s.x, 0.56, s.z, Math.PI / 2); s.p.head.rotation.y = 0;
    if (st === 'climb') s.p.head.rotation.x = -0.25;
    if (t < CUT.b) s.p.head.rotation.y = (s.z > -0.5 ? 0.4 : 0.2) * Math.sin(i);
    if (t >= CUT.crowd && t < CUT.after) { s.p.head.rotation.y = 0.5; gestureOn(s.p, t, GC + s.ph * 0.1, false); } });
  stand(fa, 11.4, 0.4, -Math.PI / 2 + 0.6); fa.arms[1].rotation.set(-0.3, 0, 0.3);
  if (t >= CUT.crowd && t < CUT.after) { fa.g.rotation.y = 0.9; gestureOn(fa, t, GC + 0.05, false); }
  // the Aufsteher
  coat.rotation.x = 0.1; guy.arms[0].rotation.set(0, 0, 0); guy.arms[1].rotation.set(0, 0, 0);
  if (st === 'cruise') {
    stand(guy, 1.2, 5.9, -0.45); guy.g.position.y = WTOP; guy.g.rotation.z = 0;
    guy.arms[0].rotation.set(0, 0, -1.2 + 0.25 * Math.sin(t * 7)); guy.arms[1].rotation.set(0, 0, 1.2 + 0.25 * Math.sin(t * 6 + 1));
    guy.torso.rotation.z = 0.06 * Math.sin(t * 5); coat.rotation.x = 0.9 + 0.35 * Math.sin(t * 23); guy.head.rotation.y = 0.2;
    if (t >= CUT.wide) { guy.arms[1].rotation.set(-1.4, 0, 0.2); guy.head.rotation.y = 0.6; }
  } else {
    const front = t >= CUT.crowd; stand(guy, front ? 10.6 : GX, front ? 1.15 : GZ, Math.PI / 2 + (front ? 0.5 : 0.25));
    guy.g.rotation.z = st === 'climb' ? -0.24 : (st === 'roll' ? -ap.rotation.z : 0);
    guy.arms[1].rotation.set(-2.6, 0, 0.1);                        // hand on the overhead bin
    if (st === 'climb') { guy.arms[1].rotation.set(-2.9, 0, -0.1); guy.head.rotation.y = 0.5; }
    if (front) { guy.arms[1].rotation.set(-0.4, 0, 0.2); guy.arms[0].rotation.set(-0.4, 0, -0.2); }
  }
  bin.rotation.x = 0; bin.position.set(GX + 0.3, 2.55, -0.95);
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y; wm.arms[0].rotation.set(0, 0, 0);
  const gs = gestureOn(wm, t, GW, true);
  if (t < GW) { wm.head.rotation.y = 0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4)); }
  // ---- baggage hall ----
  SL.forEach((s, i) => { s.position.x = HX - 8 + (((i * 0.7 + t * BELT_V) % 16.8) + 16.8) % 16.8; });
  // our guy runs in first
  if (inHall) {
    const ra = clamp((t - CUT.after) / 0.9); stand(guy, lerp(HX - 7, HX, ra), lerp(4, 1.1, ra), Math.PI + (ra < 1 ? -0.9 : 0)); guy.g.rotation.z = 0;
    if (ra < 1) walk(guy, t * 1.6); else { guy.arms[0].rotation.set(0, 0, -0.15); guy.arms[1].rotation.set(0, 0, 0.15); }
    guy.head.rotation.x = 0.15; guy.g.position.y = 0;
  }
  OTH.forEach((o, j) => {
    const vis = inHall && t >= o.ta - 1.1; o.p.g.visible = vis; if (!vis) { CASES[j].visible = false; return; }
    if (t < o.ta) { const k = (t - (o.ta - 1.1)) / 1.1; stand(o.p, o.slot, lerp(5.5, 1.2, k), Math.PI); walk(o.p, t); }
    else if (t < o.tp) { stand(o.p, o.slot, 1.2, Math.PI); o.p.arms[1].rotation.set(-0.8, 0, 0); }
    else { const k = t - o.tp; stand(o.p, o.slot + (o.slot > HX ? 1 : -1) * k * 0.4, 1.2 + k * 1.6, 0); walk(o.p, t); }
    const c = CASES[j]; c.visible = t >= o.ts;
    if (t < o.tp) c.position.set(HX - 8 + (t - o.ts) * BELT_V, 0.64, -1.1); else c.position.set(o.p.g.position.x + 0.45, 0.05, o.p.g.position.z);
  });
  myCase.visible = inHall && t >= MY_TS; myCase.position.set(HX - 8 + (t - MY_TS) * BELT_V, 0.64, -1.1);
  if (inHall && t >= TOT - 0.9) { guy.arms[1].rotation.set(-0.9, 0, 0); guy.arms[0].rotation.set(-0.9, 0, 0); }
  // ---------- camera ----------
  if (t < CUT.b) shotL(t, [[0, [10.4, 2.45, 3.9], [3.4, 1.35, 0.1], 42], [CUT.b, [8.6, 2.2, 3.2], [3.8, 1.45, 0.4], 36]]);
  else if (t < CUT.tilt) { camera.up.set(0, 1, 0); camera.position.set(28, 1.6, 34); camera.lookAt(ap.position.x + 6, ap.position.y + 2, 0); camera.fov = 34; camera.updateProjectionMatrix(); }
  else if (t < CUT.cruise) shotL(t, [[CUT.tilt, [9.6, 2.4, 3.7], [3.6, 1.3, 0.1], 44], [CUT.cruise, [8.8, 2.3, 3.4], [3.8, 1.4, 0.3], 38]], true);
  else if (t < CUT.wide) shotL(t, [[CUT.cruise, [-4.2, 1.9, 10.6], [1.2, 0.9, 5.9], 44], [CUT.wide, [-3.6, 1.7, 9.6], [1.2, 1.0, 5.9], 38]]);
  else if (t < CUT.wm) shotL(t, [[CUT.wide, [-26, 9, 34], [0, 0.5, 2], 40], [CUT.wm, [-34, 12, 44], [0, 0.5, 2], 40]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [13, 11.5, 11], [WP.x, WP.y + 1.0, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.42, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z + 0.2], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shotL(t, [[CUT.crowd, [9.2, 2.35, 3.5], [4.2, 1.15, -0.6], 44], [CUT.after, [8.8, 2.3, 3.3], [4.2, 1.2, -0.5], 40]]);
  else shot(t, [[CUT.after, [HX + 2.6, 2.7, -6.6], [HX - 0.4, 1.2, 1.0], 48], [TWAIT, [HX + 1.6, 2.4, -5.6], [HX, 1.25, 1.1], 42], [TOT, [HX + 1.2, 2.2, -4.8], [HX - 0.6, 1.2, 0.6], 40]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n" style="font-size:28px">Bei-der-Landung-Aufsteher</div><div class="l">Homo surrectus praematurus</div><div class="h">LEBENSRAUM: FLUGZEUGGANG · GEPÄCKFACH</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  if ((t >= 0.3 && t < CUT.b) || (t >= CUT.tilt && t < CUT.cruise)) o.h.push(`<div class="tag" style="right:40px;left:auto;top:330px;font-size:28px;background:#111;color:#fff">🔔 Anschnallzeichen: AN</div>`);
  if (t >= CUT.b && t < CUT.tilt) pTag('🛫 Start · 280 km/h', CUT.b, '#1d3f8f', '#fff');
  if (t >= CUT.tilt && t < CUT.cruise) pTag('🎒 Abflugbereit seit dem Gate', CUT.tilt);
  if (t >= CUT.cruise && t < CUT.wm) pTag('☁️ 10.000 m · −50 °C', CUT.cruise + 0.3, '#fff', '#1d3f8f');
  if (t >= CUT.wide && t < CUT.wm) pTag('⏱️ Restflugzeit: 3 Std. 40 Min.', CUT.wide + 0.2, '#e3262f', '#fff', 1010);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= TFIRST && t < TWAIT) pTag('🥇 Erster am Gepäckband', TFIRST);
  if (t >= TWAIT) { const m = Math.min(40, (t - TWAIT) / (TOT - 0.9 - TWAIT) * 40); o.h.push(`<div class="tag" style="right:40px;left:auto;top:330px;font-size:40px;background:#111;color:#ffd21a">⏱️ ${Math.floor(m)}:${String(Math.floor((m % 1) * 60)).padStart(2, '0')} Min.</div>`); }
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.tilt, CUT.cruise, CUT.wide, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
