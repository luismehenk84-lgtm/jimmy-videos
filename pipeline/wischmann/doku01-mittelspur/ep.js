// ================= DIE WISCHMANN-DOKU 01 – DER MITTELSPUR-SCHLEICHER =================
RED = new Set(['mittelspurschleicher', '90', '2009', '40', 'ausgestorben', 'hoffentlich']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 19.8;            // Wischmann gesture sound start (Luis clip, 2.07 s)
const GC = 22.15;           // crowd gesture start
const CUT = { bridge: 18.2, crowd: GC - 0.25, after: 24.55 };

// ---------- motorway ----------
const hw = new THREE.Group(); scene.add(hw);
box(400, 0.04, 13, mat('#55585e', { r: 0.95 }), 0, 0.02, 0, hw).castShadow = false;
for (const z of [-6.6, 6.6]) box(400, 0.5, 0.25, mat('#c9ccd0'), 0, 0.3, z, hw);
for (const z of [-6.2, 6.2]) box(400, 0.05, 0.15, mat('#f2f2f2'), 0, 0.045, z, hw).castShadow = false;
const dashes = []; for (const z of [-2, 2]) for (let i = 0; i < 40; i++) { const d = box(3, 0.05, 0.15, mat('#f2f2f2'), 0, 0.045, z, hw); d.castShadow = false; dashes.push([d, i * 9]); }
const side = []; for (let i = 0; i < 30; i++) { const g = new THREE.Group(); scene.add(g); cyl(0.2, 0.25, 1.6, mat('#6b4a2e'), 0, 0.8, 0, g, 6); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + rnd(i) * 0.6, 0), mat(['#3f8a3a', '#4f9a3f', '#2f7a3a'][i % 3], { flat: true })); c.position.y = 2.6; g.add(c); side.push([g, i * 11 + rnd(i) * 5, i % 2 ? 11 + rnd(i + 3) * 6 : -11 - rnd(i + 5) * 6]); }
const SPEED = 7;
// bridge ahead
const bridge = new THREE.Group(); scene.add(bridge); bridge.position.x = 34;
box(3.2, 0.6, 30, mat('#a8acb2'), 0, 5.6, 0, bridge); for (const z of [-9.5, 9.5]) box(2.4, 5.4, 1.4, mat('#9a9ea6'), 0, 2.7, z, bridge); for (const x of [-1.5, 1.5]) box(0.12, 1.0, 30, mat('#7a7e86'), x, 6.4, 0, bridge);

// ---------- cars ----------
function makeCar(c, topless) {
  const g = new THREE.Group(); scene.add(g); const bm = mat(c, { r: 0.4, m: 0.4 });
  box(4.0, 0.7, 1.75, bm, 0, 0.6, 0, g); if (!topless) { box(2.2, 0.6, 1.6, mat('#1c2a3a', { r: 0.1, m: 0.4 }), -0.3, 1.2, 0, g); box(2.3, 0.08, 1.64, bm, -0.3, 1.52, 0, g); } else box(0.08, 0.45, 1.6, mat('#9fc3dc', { r: 0.1 }), 0.75, 1.15, 0, g);
  g.wheels = []; for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const wl = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 10); wl.rotation.x = Math.PI / 2; g.wheels.push(wl); }
  g.lights = [-0.55, 0.55].map(z => box(0.06, 0.16, 0.38, mat('#fff6c8', { e: '#fff6c8', ei: 0.4 }), 2.02, 0.72, z, g));
  return g;
}
const slow = makeCar('#9aa0a8', true);
const opa = person({ shirt: '#c8b38a', pants: '#555', cap: '#6a5a44', glasses: true, stache: '#ddd' }); slow.add(opa.g); opa.g.rotation.order = 'YXZ';
const Q = []; const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#222', '#e8e8e8'];
for (let i = 0; i < 26; i++) { const laneZ = i % 2 ? -4 : 0; const x = laneZ === 0 ? -7 - Math.floor(i / 2) * 6.2 : -10 - Math.floor(i / 2) * 6.2; const c = makeCar(QC[i % QC.length], true); c.position.set(x, 0, laneZ); const p = person({ shirt: QC[(i + 3) % QC.length], pants: '#333', comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 3 === 0, stache: i % 4 === 1 ? '#3a2a1c' : null }); c.add(p.g); p.g.rotation.order = 'YXZ'; Q.push({ c, p, x, z: laneZ, ph: rnd(i) }); }


// ---------- ESCALATION: 100.000 cars + a cruise ship in the jam ----------
const FAR = new THREE.InstancedMesh(new THREE.BoxGeometry(4, 1.3, 1.8), new THREE.MeshStandardMaterial({ roughness: 0.6 }), 1400); scene.add(FAR);
{ const m = new THREE.Matrix4(); let n = 0; for (const z of [0, -4]) for (let i = 0; i < 700; i++) { const x = (z === 0 ? -95 : -98) - i * 6.2; m.makeTranslation(x, 0.65, z); FAR.setMatrixAt(n, m); FAR.setColorAt(n, new THREE.Color(QC[(i * 7 + (z ? 3 : 0)) % QC.length])); n++; } FAR.instanceMatrix.needsUpdate = true; FAR.instanceColor.needsUpdate = true; }
const ship = new THREE.Group(); scene.add(ship); ship.position.set(-62, 0, -5.5);
box(44, 6, 9, mat('#f4f4f4'), 0, 3.4, 0, ship); box(44, 1.6, 9.1, mat('#1d3f8f'), 0, 1.0, 0, ship); box(26, 3, 7.4, mat('#ffffff'), -4, 7.9, 0, ship); box(14, 2.4, 6, mat('#eef2f6'), -6, 10.6, 0, ship);
cyl(1.2, 1.4, 4, mat('#e3262f'), -14, 13.2, 0, ship, 14); for (let i = 0; i < 10; i++) box(1.0, 0.7, 0.05, mat('#1c2a3a'), -16 + i * 2.6, 4.6, 4.55, ship);
const shipName = canvasTex(512, 96, (g, w2, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w2, h); g.fillStyle = '#1d3f8f'; g.font = '900 62px IN'; g.textAlign = 'center'; g.fillText('MS MITTELSPUR', w2 / 2, 72); }); plane(14, 2.6, shipName, 6, 2.6, 4.56, 0, ship);
for (const x of [-21, 21]) for (const z of [-3.2, 3.2]) { const wl = cyl(1.0, 1.0, 0.8, mat('#111'), x, 0.9, z, ship, 12); wl.rotation.x = Math.PI / 2; }
const pax = []; for (let i = 0; i < 8; i++) { const p = person({ shirt: QC[(i + 2) % QC.length], pants: '#333', comb: ['#3a2a1c', '#c9a06a', '#111'][i % 3], cap: i === 0 ? '#ffffff' : null, stache: i === 0 ? '#ddd' : null }); ship.add(p.g); p.g.rotation.order = 'YXZ'; pax.push({ p, x: 10 + (i % 4) * 2.6, z: i < 4 ? 1.6 : -1.6, ph: rnd(i + 40) }); }

// ---------- Wischmann on the bridge ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(34, 5.9, 4.2);
const CAMB = V(24.5, 7.4, 8.5); // low telephoto from the hard shoulder
const wmFace = Math.atan2(CAMB.x - WP.x, CAMB.z - WP.z);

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
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.2; sun.intensity = 2.2; grass.visible = true;
  sun.target.position.set(0, 0, 0); sun.position.set(12, 22, 14);
  // scrolling world (everything drives at the same speed → we move the ground)
  const sc = t * SPEED;
  dashes.forEach(([d, x0]) => { d.position.x = ((x0 - sc) % 360 + 360) % 360 - 180; });
  side.forEach(([g, x0, z]) => { g.position.set(((x0 - sc) % 330 + 330) % 330 - 165, 0, z); });
  bridge.position.x = t < CUT.bridge ? 999 : 34;
  // slow car + Opa
  slow.position.set(0, Math.sin(t * 9) * 0.01, 0); slow.wheels.forEach(wl => wl.rotation.y = t * 20);
  stand(opa, -0.25, -0.35, Math.PI / 2); opa.g.position.y = 0.1; opa.g.scale.setScalar(0.72); opa.arms[0].rotation.set(-1.3, 0, 0); opa.arms[1].rotation.set(-1.3, 0, 0);
  if (t > w(6, 0) - 0.1 && t < CUT.bridge) { const k = t - w(6, 0); opa.arms[1].rotation.set(0, 0, 2.5 + Math.sin(k * 10) * 0.35); opa.head.rotation.y = 0.9; } // waves back happily
  if (t > CUT.after && t < 28) { opa.head.rotation.y = Math.sin((t - CUT.after) * 2.2) * 0.9; } // confused
  // queue
  Q.forEach((q, i) => {
    q.c.position.set(q.x, Math.sin(t * 9 + i) * 0.01, q.z); q.c.wheels.forEach(wl => wl.rotation.y = t * 20);
    stand(q.p, -0.25, -0.35, Math.PI / 2); q.p.g.position.y = 0.0; q.p.g.scale.setScalar(0.86); q.p.arms[1].rotation.set(-1.3, 0, 0); q.p.arms[0].rotation.set(-1.3, 0, 0);
    const angry = t > w(5, 0) && t < CUT.bridge; if (angry) { q.p.arms[1].rotation.set(0, 0, 2.6 + Math.sin(t * 13 + i) * 0.3); }
    q.c.lights.forEach(l => l.material.emissiveIntensity = angry && Math.floor(t * 5 + q.ph * 4) % 2 === 0 ? 3 : 0.4);
    if (t >= CUT.crowd) { q.p.arms[1].rotation.set(-1.3, 0, 0); q.p.arms[0].rotation.set(0, 0, 0); gestureOn(q.p, t, GC + q.ph * 0.06, false); }
  });
  // ship passengers (deck at y≈9.4) – they join the crowd gesture
  ship.position.y = Math.sin(t * 1.3) * 0.05;
  pax.forEach((q, i) => { stand(q.p, q.x, q.z, 0.55); q.p.g.position.y = 6.4; if (t >= CUT.crowd) gestureOn(q.p, t, GC + q.ph * 0.06, false); else if (t > w(5, 0) && t < CUT.bridge) q.p.arms[1].rotation.set(0, 0, 2.6 + Math.sin(t * 11 + i) * 0.3); });
  scene.fog.far = t > w(5, 0) && t < w(6, 0) ? 2600 : 200; scene.fog.near = t > w(5, 0) && t < w(6, 0) ? 300 : 60;
  // Wischmann
  wm.g.visible = t >= CUT.bridge; stand(wm, WP.x, WP.z, wmFace, t >= CUT.bridge); wm.g.position.y = WP.y;
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  if (t < w(2, 0) - 0.05) shot(t, [[0, [-26, 13, 30], [-1, 0.6, 0], 24], [w(2, 0), [-20, 11, 27], [0, 0.6, 0], 22]]);
  else if (t < w(5, 0) - 0.05) shot(t, [[w(2, 0), [6, 2.4, 11.5], [-0.3, 1.0, 1.2], 36], [w(5, 0), [4.5, 2.5, 11.5], [-1.0, 1.0, 1.2], 38]]);
  else if (t < w(6, 0) - 0.05) shot(t, [[w(5, 0), [9, 6, 13], [-12, 0.6, -1], 50], [w(5, 2), [12, 14, 22], [-40, 2, -3], 52], [w(6, 0), [60, 150, 190], [-420, 0, -3], 55]]);
  else if (t < CUT.bridge) shot(t, [[w(6, 0), [4.6, 3.3, 5.4], [-0.4, 1.2, 0], 32], [CUT.bridge, [4.3, 3.2, 5.1], [-0.4, 1.25, 0], 30]]);
  else if (t < CUT.crowd) shot(t, [[CUT.bridge, [CAMB.x - 4, CAMB.y + 0.6, CAMB.z + 1.5], [WP.x, WP.y + 1.0, WP.z], 30], [GW - 0.3, [CAMB.x, CAMB.y, CAMB.z], [WP.x, WP.y + 1.0, WP.z], 24], [CUT.crowd, [CAMB.x + 1.5, CAMB.y, CAMB.z - 0.5], [WP.x, WP.y + 1.1, WP.z], 20]]);
  else if (t < GC + 1.05) shot(t, [[CUT.crowd, [-4.2, 2.9, 2.6], [-14, 1.5, -1.6], 44], [GC + 1.05, [-4.4, 3.0, 2.8], [-14.5, 1.45, -1.6], 45]]);
  else if (t < CUT.after) shot(t, [[GC + 1.05, [-40, 9.2, 7.5], [-47.5, 7.6, -5.5], 46], [CUT.after, [-40.5, 9.0, 7.0], [-47.5, 7.7, -5.5], 44]]);
  else shot(t, [[CUT.after, [4.6, 3.3, 5.4], [-0.4, 1.2, 0], 32], [27.2, [4.4, 3.2, 5.2], [-0.4, 1.25, 0], 30], [TOT, [-22, 15, 28], [2, 0.6, 0], 26]]);
  ov(t, gs); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < w(2, 0) - 0.1) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left">` +
    `<div class="n">Mittelspur-Schleicher</div><div class="l">Lentus medianus</div><div class="h">LEBENSRAUM: MITTLERE SPUR · BESTAND: ZU HOCH</div></div>`);
  if (t >= w(2, 2) && t < w(3, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px">🐢 90 km/h</div>`);
  if (t >= w(3, 2) && t < w(4, 1) + 0.6) o.h.push(`<div class="tag" style="left:330px;top:1060px;font-size:40px;background:#2f9a4a;color:#fff">⬅ FREI</div>`);
  if (t >= w(4, 1) && t < w(5, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px">📅 seit 2009</div>`);
  if (t >= w(5, 2) && t < w(6, 0)) { const k = clamp((t - w(5, 2) - 0.5) / 1.4); const n = Math.round(40 + (100000 - 40) * k * k); o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:44px;background:#e3262f;color:#fff">🚗 ×${n.toLocaleString('de-DE')}</div>`); if (t > w(5, 2) + 1.2) o.h.push(`<div class="tag" style="left:60px;top:1010px;font-size:34px">+ 1 Kreuzfahrtschiff 🚢</div>`); }
  if (t >= w(6, 4) && t < CUT.bridge) o.h.push(`<div class="tag" style="left:380px;top:930px;font-size:34px">😊👋 „Hallo!“</div>`);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= GC + 1.05 && t < CUT.after) o.h.push(`<div class="tag" style="left:150px;top:420px;font-size:32px">🚢 an Deck der MS Mittelspur</div>`);
  if (t >= TOT - 2.6) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.6) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [w(2, 0), w(5, 0), w(6, 0), CUT.bridge, CUT.crowd, CUT.after], []);
}

window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
