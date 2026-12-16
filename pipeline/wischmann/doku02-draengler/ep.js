// ================= DIE WISCHMANN-DOKU 02 – DER DRÄNGLER =================
RED = new Set(['drängler', '20', 'lichthupe', 'bäcker', 'schnecke', 'ampel']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 16.85, GC = 19.2;
const CUT = { bridge: 15.4, crowd: GC - 0.25, after: 21.5 };
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#222', '#e8e8e8'];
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

// ---------- cast ----------
const you = makeCar('#f4f4f4', true); const youP = person({ shirt: '#6fa0d8', pants: '#333', comb: '#3a2a1c' }); you.add(youP.g); youP.g.rotation.order = 'YXZ';
const dr = makeCar('#1a1a1a', true); const drP = person({ shirt: '#e8e8e8', pants: '#222', comb: '#111', glasses: true, stache: null }); dr.add(drP.g); drP.g.rotation.order = 'YXZ';
const shades = box(0.36, 0.08, 0.05, mat('#050505'), 0, -0.02, 0.25, drP.head);
// giant snail
const snail = new THREE.Group(); scene.add(snail);
{ const body = box(5.2, 0.9, 1.6, mat('#c9b08a', { r: 0.9 }), 0, 0.45, 0, snail); const head2 = box(1.0, 1.4, 1.3, mat('#c9b08a', { r: 0.9 }), 2.6, 0.9, 0, snail);
  const shell = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.75, 12, 24), mat('#b5652b', { r: 0.6 })); shell.position.set(-0.6, 2.2, 0); snail.add(shell);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 12), mat('#8a4a1e')); core.position.set(-0.6, 2.2, 0); snail.add(core); }
snail.stalks = [-0.35, 0.35].map(z => { const s = new THREE.Group(); s.position.set(2.8, 1.5, z); snail.add(s); cyl(0.06, 0.08, 1.1, mat('#c9b08a'), 0, 0.55, 0, s, 8); const e = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), mat('#111')); e.position.y = 1.15; s.add(e); return s; });
// neighbours in the other lanes (they do the gesture at the Drängler)
const Q = []; for (let i = 0; i < 6; i++) { const z = 4; const x = -12 + i * 5.2; const c = makeCar(QC[i % QC.length], true); c.position.set(x, 0, z); const p = person({ shirt: QC[(i + 3) % QC.length], pants: '#333', comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 3 === 0 }); c.add(p.g); p.g.rotation.order = 'YXZ'; Q.push({ c, p, x, z, ph: rnd(i) }); }
// traffic light on the motorway (the end)
const amp = new THREE.Group(); scene.add(amp); cyl(0.12, 0.12, 6, mat('#666'), 0, 3, -7.2, amp, 8); box(0.4, 0.12, 4.0, mat('#666'), 0, 6, -5.2, amp); box(0.6, 1.6, 0.6, mat('#222'), 0, 5.2, -3.6, amp);
const lampR = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), mat('#ff2a2a', { e: '#ff0000', ei: 2.5 })); lampR.position.set(0.32, 5.65, -3.6); amp.add(lampR);
[5.2, 4.75].forEach(y => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), mat('#333')); l.position.set(0.32, y, -3.6); amp.add(l); });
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
function seat(p, s = 0.86) { stand(p, -0.25, -0.35, Math.PI / 2); p.g.position.y = 0.0; p.g.scale.setScalar(s); p.arms[1].rotation.set(-1.3, 0, 0); p.arms[0].rotation.set(-1.3, 0, 0); }
function frame(t) {
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.2; sun.intensity = 2.2; grass.visible = true;
  sun.target.position.set(0, 0, 0); sun.position.set(12, 22, 14);
  const sc = t * SPEED;
  dashes.forEach(([d, x0]) => { d.position.x = ((x0 - sc) % 360 + 360) % 360 - 180; });
  side.forEach(([g, x0, z]) => { g.position.set(((x0 - sc) % 330 + 330) % 330 - 165, 0, z); });
  bridge.position.x = t >= CUT.bridge && t < CUT.after ? 34 : 999;
  // you + the Drängler (left lane z=-4)
  you.position.set(0, 0, -4); seat(youP); if (t > w(1, 7) && t < CUT.bridge) youP.head.rotation.y = Math.PI * 0.8; // looks back, scared
  const push = clamp((t - w(1, 6)) / 0.5); // at "Stoßstange" he pushes INTO your trunk
  dr.position.set(lerp(-6.5, -4.15, clamp(t / 4)) + push * 1.0, 0, -4); seat(drP);
  if (t < CUT.crowd) { drP.arms[1].rotation.set(-1.3 + Math.sin(t * 16) * 0.25, 0, 0); drP.head.rotation.x = -0.15; }
  const flash = t > w(1, 7) - 0.1 && t < CUT.bridge && Math.floor(t * 7) % 2 === 0;
  dr.lights.forEach(l => { l.material.emissiveIntensity = flash ? 6 : 0.4; l.scale.setScalar(flash ? 1.8 : 1); });
  [you, dr].forEach(c => c.wheels.forEach(wl => wl.rotation.y = t * 20));
  // the snail in front of you
  snail.position.set(6.2, 0, -4); snail.stalks.forEach((s, i) => s.rotation.z = Math.sin(t * 2 + i) * 0.15);
  if (t >= CUT.crowd) { const k = t - GC; if (k > 0.85 && k < 2.15) snail.stalks.forEach(s => s.rotation.x = Math.sin((k - 0.85) * 2 * Math.PI * 1.9) * 0.6); } // the snail "wipes" too
  // neighbours
  Q.forEach((q, i) => { q.c.position.set(q.x, 0, q.z); q.c.wheels.forEach(wl => wl.rotation.y = t * 20); seat(q.p);
    if (t >= CUT.crowd) { q.p.g.scale.setScalar(1.05); q.p.arms[1].rotation.set(-1.3, 0, 0); q.p.arms[0].rotation.set(0, 0, 0); q.p.g.rotation.y = Math.PI / 2 + 1.0; gestureOn(q.p, t, GC + q.ph * 0.06, false); } });
  amp.position.set(t > CUT.after ? 4.5 : 999, 0, 0); lampR.visible = true;
  // Wischmann
  wm.g.visible = t >= CUT.bridge && t < CUT.after; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y;
  const gs = gestureOn(wm, t, GW, true);
  if (t > CUT.after) { drP.arms[0].rotation.set(-1.5 + Math.abs(Math.sin(t * 10)) * 0.5, 0, 0); drP.arms[1].rotation.set(-1.5 + Math.abs(Math.sin(t * 10 + 1)) * 0.5, 0, 0); }
  // ---------- camera ----------
  if (t < w(1, 0) - 0.05) shot(t, [[0, [-24, 12, 20], [-2, 0.6, -4], 26], [w(1, 0), [-16, 8, 16], [-2, 0.8, -4], 26]]);
  else if (t < w(2, 0) - 0.05) shot(t, [[w(1, 0), [-2.0, 4.2, 5.6], [-2.2, 0.8, -4], 44], [w(1, 6), [-1.8, 3.6, 4.4], [-2.0, 0.8, -4], 38], [w(2, 0), [-2.0, 3.8, 5.0], [-2.2, 0.9, -4], 40]]);
  else if (t < w(3, 0) - 0.05) shot(t, [[w(2, 0), [-1.2, 2.5, -7.0], [-3.4, 1.3, -4], 36], [w(3, 0), [-1.4, 2.4, -6.8], [-3.4, 1.35, -4], 32]]);
  else if (t < CUT.bridge) shot(t, [[w(3, 0), [-6, 5, 8], [0, 1, -4], 46], [w(3, 3), [14, 6, 10], [3, 1.2, -4], 46], [CUT.bridge, [15, 6, 9.5], [3, 1.3, -4], 44]]);
  else if (t < CUT.crowd) shot(t, [[CUT.bridge, [CAMB.x - 4, CAMB.y + 0.6, CAMB.z + 1.5], [WP.x, WP.y + 1.0, WP.z], 30], [GW - 0.3, [CAMB.x, CAMB.y, CAMB.z], [WP.x, WP.y + 1.0, WP.z], 24], [CUT.crowd, [CAMB.x + 1.5, CAMB.y, CAMB.z - 0.5], [WP.x, WP.y + 1.1, WP.z], 20]]);
  else if (t < GC + 1.2) shot(t, [[CUT.crowd, [-1, 6.5, -11.5], [-1, 1.4, 4], 62], [GC + 1.2, [-1, 6.6, -11.8], [-1, 1.4, 4], 62]]);
  else if (t < CUT.after) shot(t, [[GC + 1.2, [14, 2.9, 0.5], [9, 2.4, -4], 44], [CUT.after, [14, 2.9, 0.3], [9, 2.4, -4], 42]]);
  else shot(t, [[CUT.after, [-9, 3, 0.5], [2, 2.6, -4], 46], [TOT - 2, [-8.5, 3, 0.3], [2, 2.6, -4], 44], [TOT, [-16, 14, 16], [2, 1, -4], 40]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < w(1, 0) - 0.1) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Drängler</div><div class="l">Stossstangus nervosus</div><div class="h">LEBENSRAUM: LINKE SPUR · ABSTAND: KEINER</div></div>`);
  if (t >= w(1, 2) && t < w(2, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px">📏 20 cm</div>`);
  if (t >= w(1, 8) && t < w(2, 0)) o.h.push(`<div class="tag" style="left:330px;top:930px;font-size:40px;background:#ffd21a">💡💡 LICHTHUPE</div>`);
  if (t >= w(2, 7) && t < w(3, 0)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px">🥐 Ziel: Bäcker</div>`);
  if (t >= w(3, 3) && t < CUT.bridge) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#2f9a4a;color:#fff">🐌 Tempo: 0,03 km/h</div>`);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= GC + 1.2 && t < CUT.after) o.h.push(`<div class="tag" style="left:200px;top:420px;font-size:32px">🐌 sogar die Schnecke</div>`);
  if (t >= w(5, 8) && t < TOT) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#e3262f;color:#fff">🚦 ROT</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [w(1, 0), w(2, 0), w(3, 0), CUT.bridge, CUT.crowd, GC + 1.2, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
