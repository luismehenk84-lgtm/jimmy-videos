// ================= DIE WISCHMANN-DOKU 07 – DER DOPPELPARKER =================
RED = new Set(['doppelparker', '2', '4', 'hubschrauberlandeplatz', 'fußballfeld', 'enge']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false; village.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 16.30, GC = 18.65;
const CUT = { b: w(1, 0) - 0.1, c: w(2, 0) - 0.1, air: w(2, 2) - 0.1, field: w(2, 5) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 21.35 };
const TA = w(4, 2), TB = w(4, 4);
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#6b4a2e', '#e8e8e8', '#3fa0a8'];
// ---------- parking lot ----------
const lot = new THREE.Group(); scene.add(lot);
box(70, 0.04, 44, mat('#55585e', { r: 0.95 }), -4, 0.02, -2, lot).castShadow = false;
const LINE = mat('#f2f2f2');
for (const zr of [0, -9]) for (let x = -27; x <= 18; x += 3) box(0.12, 0.05, 5, LINE, x, 0.045, zr, lot).castShadow = false;
// red highlight over occupied spots
const SPOT = []; for (let i = 0; i < 5; i++) { const s = box(2.8, 0.02, 4.8, new THREE.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: 0.45 }), -1.5 + i * 3, 0.06, 0, lot); s.castShadow = false; SPOT.push(s); }
// supermarket behind
const store = new THREE.Group(); lot.add(store);
box(40, 7, 10, mat('#f1efe8', { r: 0.9 }), -6, 3.5, -22, store); box(40.4, 0.8, 10.4, mat('#1d6fd0'), -6, 7.2, -22, store);
for (let x = -22; x <= 10; x += 6) box(4, 2.2, 0.1, mat('#9fc3dc', { r: 0.1, m: 0.3 }), x, 2.0, -16.95, store);
const smTex = canvasTex(1024, 160, (g) => { g.fillStyle = '#1d6fd0'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#fff'; g.font = '900 110px IN'; g.textAlign = 'center'; g.fillText('SUPERMARKT', 512, 120); });
plane(16, 2.5, smTex, -6, 5.3, -16.9, 0, store);
// normal cars, parked normally (length along z)
function makeCar(c) {
  const g = new THREE.Group(); scene.add(g); const bm = mat(c, { r: 0.4, m: 0.4 });
  box(4.0, 0.7, 1.75, bm, 0, 0.6, 0, g); box(2.2, 0.6, 1.6, mat('#1c2a3a', { r: 0.1, m: 0.4 }), -0.3, 1.2, 0, g); box(2.3, 0.08, 1.64, bm, -0.3, 1.52, 0, g);
  for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const wl = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 10); wl.rotation.x = Math.PI / 2; }
  return g;
}
[[-4.5, 0], [-7.5, 0], [-13.5, 0], [-19.5, 0], [-1.5, -9], [4.5, -9], [-10.5, -9], [-16.5, -9]].forEach(([x, z], i) => { const c = makeCar(QC[(i * 3 + 1) % QC.length]); c.position.set(x, 0, z); c.rotation.y = Math.PI / 2 + (i % 2) * Math.PI; });
// ---------- the stretch car of the Doppelparker (length along x, rear fixed) ----------
const XR = -2.4;
const DC = mat('#ffd21a', { r: 0.35, m: 0.45 }), GL = mat('#1c2a3a', { r: 0.1, m: 0.4 }), CHR = mat('#c4c8ce', { m: 0.8, r: 0.3 });
const dp = new THREE.Group(); scene.add(dp);
const unit = new THREE.BoxGeometry(1, 1, 1);
const dBody = new THREE.Mesh(unit, DC), dGlass = new THREE.Mesh(unit, GL), dRoof = new THREE.Mesh(unit, DC), dStripe = new THREE.Mesh(unit, mat('#111'));
[dBody, dGlass, dRoof, dStripe].forEach(m => { m.castShadow = true; m.receiveShadow = true; dp.add(m); });
const dNose = new THREE.Group(); dp.add(dNose);
for (const z of [-0.55, 0.55]) box(0.06, 0.16, 0.38, mat('#fff6c8', { e: '#fff6c8', ei: 0.6 }), 0.03, 0.72, z, dNose);
box(0.08, 0.25, 1.2, CHR, 0.02, 0.5, 0, dNose);
const dTail = new THREE.Group(); dp.add(dTail); dTail.position.x = XR;
for (const z of [-0.6, 0.6]) box(0.06, 0.14, 0.34, mat('#e3262f', { e: '#e3262f', ei: 0.5 }), -0.03, 0.75, z, dTail);
const plTex = canvasTex(256, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 64); g.strokeStyle = '#111'; g.lineWidth = 4; g.strokeRect(2, 2, 252, 60); g.fillStyle = '#1d3f9a'; g.fillRect(2, 2, 26, 60); g.fillStyle = '#111'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText('PA-RK 2222', 142, 46); });
plane(0.9, 0.22, plTex, -0.04, 0.45, 0, -Math.PI / 2, dTail);
const WHEELS = []; for (let k = 0; k < 70; k++) for (const z of [-0.85, 0.85]) { const wl = cyl(0.32, 0.32, 0.22, mat('#111'), 0, 0.32, z, dp, 10); wl.rotation.x = Math.PI / 2; WHEELS.push({ wl, k }); }
// doors (side lines) every 3 m on the +z side
const DOORS = []; for (let k = 0; k < 60; k++) { const d = box(0.05, 0.6, 0.02, mat('#7a6400'), 0, 0.65, 0.885, dp); d.castShadow = false; DOORS.push({ d, k }); }
function setCar(xF) {
  const L = xF - XR, cx = (xF + XR) / 2;
  dBody.scale.set(L, 0.7, 1.75); dBody.position.set(cx, 0.6, 0);
  const gL = Math.max(1, L - 1.8); dGlass.scale.set(gL, 0.6, 1.6); dGlass.position.set(XR + 0.4 + gL / 2, 1.2, 0);
  dRoof.scale.set(gL + 0.1, 0.08, 1.64); dRoof.position.set(XR + 0.4 + gL / 2, 1.52, 0);
  dStripe.scale.set(L - 0.2, 0.08, 1.77); dStripe.position.set(cx, 0.72, 0);
  dNose.position.x = xF;
  WHEELS.forEach(({ wl, k }) => { let x; if (k === 0) x = XR + 1.1; else if (k === 1) x = xF - 1.1; else { x = XR + 1.1 + (k - 1) * 2.6; } wl.visible = k < 2 || x < xF - 2.1; wl.position.x = x; });
  DOORS.forEach(({ d, k }) => { const x = XR + 1.4 + k * 3.0; d.visible = x < xF - 1.6; d.position.x = x; });
}
// ---------- helipad ----------
const HX = 30;
const heli = new THREE.Group(); scene.add(heli);
const hpTex = canvasTex(512, 512, (g) => { g.fillStyle = '#3a3d42'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#ffd21a'; g.lineWidth = 22; g.beginPath(); g.arc(256, 256, 220, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#fff'; g.font = '900 300px IN'; g.textAlign = 'center'; g.fillText('H', 256, 362); });
const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshStandardMaterial({ map: hpTex, roughness: 0.9 })); pad.rotation.x = -Math.PI / 2; pad.rotation.z = Math.PI / 2; pad.position.set(HX, 0.07, 0); scene.add(pad); pad.receiveShadow = true;
const hel = new THREE.Group(); scene.add(hel);
{ const bd = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12), mat('#e3262f', { r: 0.4, m: 0.3 })); bd.scale.set(1.5, 1, 1); hel.add(bd);
  const cp = new THREE.Mesh(new THREE.SphereGeometry(1.1, 14, 10), mat('#bfe0f0', { r: 0.05, m: 0.2 })); cp.position.set(1.3, 0.25, 0); hel.add(cp);
  box(5, 0.35, 0.35, mat('#e3262f'), -3.6, 0.3, 0, hel); box(0.2, 1.4, 0.2, mat('#e3262f'), -6, 0.8, 0, hel);
  for (const z of [-1, 1]) box(3.4, 0.12, 0.12, mat('#222'), 0, -1.75, z, hel);
  cyl(0.15, 0.15, 0.6, mat('#222'), 0, 1.8, 0, hel, 8); }
const rotor = new THREE.Group(); hel.add(rotor); rotor.position.y = 2.1; box(11, 0.06, 0.4, mat('#222'), 0, 0, 0, rotor); box(0.4, 0.06, 11, mat('#222'), 0, 0, 0, rotor);
const pilot = person({ shirt: '#2a3a5a', pants: '#2a3a5a', cap: '#ffffff', comb: '#111' }); pilot.g.rotation.order = 'YXZ'; hel.add(pilot.g); pilot.g.scale.setScalar(0.9); pilot.g.position.set(1.0, -1.25, 0); pilot.g.rotation.y = Math.PI / 2;
// ---------- football field ----------
const FX0 = 52, FX1 = 120, FC = (FX0 + FX1) / 2;
const fTex = canvasTex(1024, 640, (g, W, H) => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#3f9a3f' : '#4aa84a'; g.fillRect(i * W / 12, 0, W / 12, H); }
  g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(20, 20, W - 40, H - 40); g.beginPath(); g.moveTo(W / 2, 20); g.lineTo(W / 2, H - 20); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, 80, 0, Math.PI * 2); g.stroke();
  g.strokeRect(20, H / 2 - 150, 150, 300); g.strokeRect(W - 170, H / 2 - 150, 150, 300); });
const field = new THREE.Mesh(new THREE.PlaneGeometry(FX1 - FX0, 44), new THREE.MeshStandardMaterial({ map: fTex, roughness: 1 })); field.rotation.x = -Math.PI / 2; field.position.set(FC, 0.05, 0); field.receiveShadow = true; scene.add(field);
for (const x of [FX0 + 1, FX1 - 1]) { const gl = new THREE.Group(); scene.add(gl); gl.position.set(x, 0, 0); for (const z of [-3.6, 3.6]) cyl(0.1, 0.1, 2.4, mat('#fff'), 0, 1.2, z, gl, 8); const cb = box(0.2, 0.2, 7.4, mat('#fff'), 0, 2.4, 0, gl); cb.castShadow = true; }
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), mat('#fafafa')); scene.add(ball); ball.castShadow = true;
const PLAY = []; for (let i = 0; i < 11; i++) { const ref = i === 10; const p = person({ shirt: ref ? '#111' : (i % 2 ? '#e3262f' : '#1d6fd0'), pants: ref ? '#111' : '#f4f4f4', comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], shoes: '#111', stache: ref ? '#3a2a1c' : null }); p.g.rotation.order = 'YXZ'; PLAY.push({ p, x: 70 + i * 1.35 + (i % 2) * 0.2, z: 2.2 + (i % 3) * 0.55, ph: rnd(i + 50) }); }
// town / trees around
const TREES = []; for (let i = 0; i < 40; i++) { const g = new THREE.Group(); scene.add(g); cyl(0.2, 0.25, 1.6, mat('#6b4a2e'), 0, 0.8, 0, g, 6); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + rnd(i) * 0.7, 0), mat(['#3f8a3a', '#4f9a3f', '#2f7a3a'][i % 3], { flat: true })); c.position.y = 2.6; g.add(c);
  g.position.set(-30 + i * 4.2, 0, i % 2 ? -27 : 26); TREES.push(g); }
// ---------- the Doppelparker himself ----------
const guy = person({ shirt: '#f4f4f4', pants: '#2a2a2a', comb: '#3a2a1c', shoes: '#fafafa', belly: 0.1 }); guy.g.rotation.order = 'YXZ';
const shades = box(0.36, 0.08, 0.05, mat('#050505'), 0, 0.04, 0.26, guy.head);
const chain = box(0.3, 0.04, 0.02, mat('#e0b33a', { m: 0.9, r: 0.2 }), 0, 0.6, 0.18, guy.torso);
// ---------- Wischmann on the ticket-machine kiosk ----------
const kiosk = new THREE.Group(); scene.add(kiosk); kiosk.position.set(-10, 0, 7);
box(3, 2.6, 2.6, mat('#e8e2d4'), 0, 1.3, 0, kiosk); box(3.3, 0.15, 2.9, mat('#1d3f8f'), 0, 2.67, 0, kiosk);
const kTex = canvasTex(512, 128, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText('🅿️ PARKSCHEIN', 256, 92); });
plane(2.8, 0.7, kTex, 0, 2.0, 1.31, 0, kiosk);
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(-10, 2.75, 7);
const CAMW = V(-12.6, 4.45, 11.2);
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
// front of the car over time
function xFront(t) {
  if (t < 1.6) return lerp(-14, 1.6, ease(t / 1.6));
  let x = 1.6;
  x = lerp(x, 9.6, ease(clamp((t - w(2, 1) + 0.15) / 0.7)));
  x = lerp(x, HX + 10, ease(clamp((t - w(2, 4) + 0.1) / 1.2)));
  x = lerp(x, FX1 + 4, ease(clamp((t - w(2, 7) + 0.35) / 1.4)));
  return x;
}
// ================= FRAME =================
function frame(t) {
  const aerial = t >= CUT.air && t < CUT.wm;
  setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.6; sun.intensity = 2.0; grass.visible = true; stars.visible = false;
  scene.fog.near = aerial || (t >= CUT.crowd && t < CUT.after) ? 200 : 60; scene.fog.far = aerial ? 700 : 260;
  const fx = t >= CUT.after ? FX1 + 4 : xFront(t);
  const drive = t < 1.6;
  if (drive) { dp.position.x = fx - 1.6; setCar(1.6); } else { dp.position.x = 0; setCar(fx); }
  dp.position.y = drive ? 0 : 0.03 * Math.max(0, 1 - (t - 1.6) / 0.4) * Math.sin((t - 1.6) * 30);
  sun.target.position.set(aerial ? 50 : (t >= CUT.crowd && t < CUT.after ? 75 : -2), 0, 0); sun.position.copy(sun.target.position).add(V(10, 40, 22));
  // spots highlight
  const nSpots = t < w(1, 7) - 0.05 ? 0 : (t < w(2, 1) ? 2 : 5);
  SPOT.forEach((s, i) => { s.visible = i < nSpots && t < CUT.wm && i < (t < w(2, 1) ? 2 : 4) ; s.material.opacity = 0.35 + 0.15 * Math.sin(t * 8); });
  // helicopter circling, can't land
  const ha = t * 0.9; hel.position.set(HX + Math.cos(ha) * 6, 14 + Math.sin(t * 1.7) * 0.6, Math.sin(ha) * 6); hel.rotation.y = -ha - Math.PI / 2; rotor.rotation.y = t * 25;
  hel.rotation.z = 0.08 * Math.sin(t * 1.3);
  if (!(t >= CUT.air && t < CUT.wm)) hel.position.y = 14;
  // pilot gesture during the crowd shot is out of frame; keep him seated
  pilot.arms[0].rotation.set(-1.2, 0, 0); pilot.arms[1].rotation.set(-1.2, 0, 0);
  // ball bouncing off the roof when the car arrives on the field
  const tb = w(2, 7) + 0.2; const kb = t - tb;
  if (kb > 0 && kb < 2.5) { const bx = 86 + kb * 1.5; const by = 1.6 + Math.abs(Math.sin(kb * 3.2)) * 4.0 * Math.exp(-kb * 0.6); ball.position.set(bx, by + 0.24, -0.1 + kb * 0.3); } else ball.position.set(84, 0.3, 6);
  // players
  PLAY.forEach((s, i) => { stand(s.p, s.x, s.z, 0); const surprised = t >= w(2, 7) && t < CUT.crowd;
    if (surprised) { s.p.arms[0].rotation.set(0, 0, -0.6); s.p.arms[1].rotation.set(0, 0, 0.6); s.p.head.rotation.y = -0.6; }
    if (t >= CUT.crowd && t < CUT.after) { s.p.head.rotation.y = 0; gestureOn(s.p, t, GC + s.ph * 0.08, false); } });
  // ---- the Doppelparker ----
  if (t < TA) { stand(guy, 0, 0, 0, false); }
  else { const k = clamp((t - TA) / 0.6); stand(guy, lerp(0.2, 0.6, ease(k)), lerp(0.6, 1.45, ease(k)), 0.25, true); guy.g.scale.set(lerp(0.55, 1, eob(k)), 1, lerp(0.4, 1, eob(k)));
    guy.head.rotation.y = 0; guy.arms[0].rotation.set(0, 0, -0.2); guy.arms[1].rotation.set(0, 0, 0.2);
    if (t >= TB - 0.1) { const sh = Math.sin((t - TB) * 7); guy.arms[0].rotation.set(-1.4 + 0.4 * sh, 0, -0.7); guy.arms[1].rotation.set(-1.4 - 0.4 * sh, 0, 0.7); guy.head.rotation.y = 0.3 * Math.sin((t - TB) * 2.5); guy.mouth.scale.y = 1 + 2 * Math.abs(sh); }
  }
  shades.visible = chain.visible = guy.g.visible;
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm || t < CUT.air; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  if (t < CUT.wm) { wm.arms[0].rotation.set(0, 0, 0); }
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  if (t < CUT.b) shot(t, [[0, [-9, 4.2, 11], [-1.5, 0.8, 0], 44], [CUT.b, [-7, 3.6, 9.5], [0, 0.8, 0], 40]]);
  else if (t < CUT.c) shot(t, [[CUT.b, [0.5, 10, 9.5], [0.2, 0, 0], 44], [w(1, 7), [0.4, 9.2, 8.8], [0.2, 0, 0], 42], [CUT.c, [0.3, 9.0, 8.6], [0.2, 0, 0], 41]]);
  else if (t < CUT.air) shot(t, [[CUT.c, [2.5, 11, 11], [3.5, 0, 0], 46], [CUT.air, [4.0, 14, 15], [4.5, 0, 0], 52]]);
  else if (t < CUT.field) shot(t, [[CUT.air, [6, 22, 30], [16, 0, 0], 50], [w(2, 4) + 0.6, [12, 30, 40], [24, 4, 0], 52], [CUT.field, [16, 36, 46], [30, 6, 0], 52]]);
  else if (t < CUT.wm) shot(t, [[CUT.field, [60, 30, 48], [84, 0, 0], 50], [w(2, 7) + 1.0, [52, 40, 66], [78, 0, 0], 52], [CUT.wm, [40, 60, 92], [66, 0, 0], 54]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.4, CAMW.y + 0.1, CAMW.z + 0.6], [WP.x, WP.y + 1.3, WP.z], 42], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.42, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z - 0.2], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [76.8, 2.9, 17.5], [76.8, 1.4, 1.5], 46], [CUT.after, [76.8, 2.8, 16.2], [76.8, 1.4, 1.5], 43]]);
  else shot(t, [[CUT.after, [-5.5, 3.4, 8.5], [1.0, 1.1, 0.5], 44], [TA, [-4.6, 3.0, 7.6], [0.8, 1.2, 0.8], 40], [TOT, [-3.8, 2.7, 6.6], [0.6, 1.4, 1.2], 36]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Doppelparker</div><div class="l">Parcus duplicatus</div><div class="h">LEBENSRAUM: SUPERMARKT · 2 PARKPLÄTZE</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:40px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  if (t >= w(1, 7) - 0.05 && t < w(2, 1) - 0.05) pTag('🅿️ Parkplätze belegt: 2', w(1, 7) - 0.05);
  if (t >= w(2, 1) - 0.05 && t < w(2, 4)) pTag('🅿️ Parkplätze belegt: 4', w(2, 1) - 0.05);
  if (t >= w(2, 4) && t < CUT.field) pTag('🚁 Landeplatz: belegt', w(2, 4), '#e3262f', '#fff');
  if (t >= CUT.field && t < CUT.wm) { pTag('🚁 Landeplatz: belegt', CUT.field - 1, '#e3262f', '#fff'); pTag('⚽ Fußballfeld: belegt', w(2, 7), '#2f9a4a', '#fff', 1010); }
  if (t >= w(2, 4) && t < CUT.wm) { const m = Math.round(xFront(t) - XR); o.h.push(`<div class="tag" style="right:60px;left:auto;top:1090px;font-size:34px;background:#fff">📏 Auto: ${m} m</div>`); }
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= TB && t < TOT) pTag('🗯️ „Viel zu eng hier!“', TB, '#e3262f', '#fff');
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.c, CUT.air, CUT.field, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
