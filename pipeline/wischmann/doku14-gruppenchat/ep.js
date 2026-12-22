// ================= DIE WISCHMANN-DOKU 14 – DER GRUPPENCHAT-SCHREIBER =================
RED = new Set(['gruppenchat-schreiber', '3', '4.000', 'mond', 'schmilzt', 'wach?']);
lane.visible = false; iss.visible = false; grass.visible = false; village.visible = false; road.visible = false; space.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = TIM.gw, GC = GW + 2.35, AFTER = GW + 5.1;
const CUT = { b: w(1, 0) - 0.1, idea: w(1, 7) - 0.1, send: w(2, 0) - 0.1, all: w(2, 4) - 0.1, moon: w(2, 9) - 0.1, melt: w(2, 14) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: AFTER, ask: w(4, 5) - 0.1 };
const MELT = w(2, 16);
// ---------- street + building ----------
const world = new THREE.Group(); scene.add(world);
box(80, 0.1, 60, mat('#2a2d33', { r: 1 }), 0, -0.05, 5, world);          // street
box(80, 0.2, 3, mat('#5a5a5e', { r: 1 }), 0, 0.1, 1.2, world);              // sidewalk
const facade = mat('#c9b08a', { r: 0.95 }), slab = mat('#8a7a66'), inner = ['#9fb7d8', '#d8b0b8', '#b8d0a8', '#e0d0a0', '#c0b0e0', '#a8d8d0', '#e0b890', '#b0c0e8', '#d8c8b8'];
const FX = [-3.3, 0, 3.3], FY = [0.2, 3.1, 6.0], RW = 3.1, RH = 2.7, RD = 3.2;
const B = new THREE.Group(); world.add(B);
box(10.4, 0.2, RD + 0.4, slab, 0, 0.1, -RD / 2, B);
FY.forEach((y, f) => { box(10.4, 0.2, RD + 0.4, slab, 0, y + RH + 0.1, -RD / 2, B); FX.forEach((x, c) => { const m = mat(inner[f * 3 + c], { r: 1 }); box(RW, RH, 0.1, m, x, y + RH / 2, -RD, B); box(RW, 0.05, RD, mat('#7a5a3a'), x, y + 0.03, -RD / 2, B); }); });
for (const x of [-5.05, -1.65, 1.65, 5.05]) box(0.2, 9.0, RD + 0.4, facade, x, 4.5, -RD / 2, B);
// roof
const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 7.6, 2.6, 4, 1), mat('#7a2f24', { r: 0.9 })); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.42); roof.position.set(0, 10.3, -RD / 2); B.add(roof);
box(0.6, 1.4, 0.6, mat('#6a3a2a'), 2.6, 10.8, -2.0, B);
// neighbour houses (dark, few lit windows)
for (const [x, h, col] of [[-10.5, 8, '#6a6070'], [10.5, 9.5, '#5e6a70'], [-17, 6, '#605a58'], [17, 7, '#585e66']]) {
  box(6.5, h, 6, mat(col, { r: 1 }), x, h / 2, -2.5, world);
  for (let i = 0; i < 6; i++) { const lit = rnd(x + i) > 0.6; const wnd = box(0.9, 1.1, 0.05, mat(lit ? '#ffd98a' : '#1a1e2a', { e: lit ? '#ffb84a' : '#000', ei: lit ? 0.9 : 0 }), x - 1.6 + (i % 3) * 1.6, 2 + Math.floor(i / 3) * 3, 0.52, world); }
}
// clock on schreiber's wall
const SX = FX[1], SY = FY[1];
const clockTex = canvasTex(256, 128, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff3a2a'; g.font = '900 96px IN'; g.textAlign = 'center'; g.fillText('3:00', 128, 100); });
plane(0.8, 0.4, clockTex, SX + 0.9, SY + 2.0, -RD + 0.07, 0, B, true);
// ---------- beds + people ----------
const beds = [], phones = [], sleepers = [];
const PJ = ['#5a7ac0', '#c05a7a', '#5ab07a', '#c0a05a', '#8a6ac0', '#5aa0b0', '#c07a4a', '#6a8ab0'];
let k = 0;
FY.forEach((y, f) => FX.forEach((x, c) => {
  const bed = new THREE.Group(); B.add(bed); bed.position.set(x - 0.5, y, -1.9);
  box(1.1, 0.4, 2.1, mat('#6a4a2a'), 0, 0.25, 0, bed); box(1.0, 0.15, 2.0, mat('#f0f0f0'), 0, 0.5, 0, bed); box(1.1, 0.8, 0.1, mat('#6a4a2a'), 0, 0.5, -1.05, bed);
  box(0.6, 0.14, 0.35, mat('#ffffff'), 0, 0.62, -0.8, bed);
  const stand_ = box(0.45, 0.55, 0.45, mat('#8a6a4a'), 0.95, 0.28, -0.75, bed);
  const ph = new THREE.Group(); bed.add(ph); ph.position.set(0.95, 0.57, -0.75);
  const scr = box(0.14, 0.02, 0.26, mat('#111', { e: '#7ac8ff', ei: 0 }), 0, 0, 0, ph); ph.scr = scr; phones.push(ph);
  bed.f = f; bed.c = c; beds.push(bed);
  const isS = (f === 1 && c === 1);
  const p = person({ shirt: isS ? '#e07a1a' : PJ[k % 8], pants: isS ? '#3a4a6a' : PJ[k % 8], buzz: ['#2a1a10', '#c9903a', '#6a4020', '#1a1a1a', '#e0c070'][k % 5], glasses: k % 4 === 2, brows: isS, belly: isS ? 0.06 : 0 });
  const blanket = box(1.05, 0.12, 1.4, mat(isS ? '#e8c060' : inner[(k + 4) % 9], { r: 1 }), 0, 0.64, 0.25, bed);
  if (!isS) { p.bed = bed; p.blanket = blanket; sleepers.push(p); k++; } else { p.bed = bed; p.blanket = blanket; }
  bed.p = p;
}));
const pr = beds[4].p;
const myPhone = phones[4]; myPhone.visible = false;
const sPhone = new THREE.Group(); pr.arms[1].add(sPhone); sPhone.position.set(0.12, -0.72, 0.1);
const sBody = box(0.12, 0.24, 0.03, mat('#1a1a1a', { m: 0.4 }), 0, 0, 0, sPhone);
const sScr = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.2), new THREE.MeshBasicMaterial({ color: '#9ad8ff', toneMapped: false })); sScr.position.z = -0.017; sScr.rotation.y = Math.PI; sPhone.add(sScr);
const glow = new THREE.PointLight('#7ac8ff', 0, 3); scene.add(glow);
const drops = []; for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), mat('#2a2a2a', { m: 0.5, r: 0.3 })); scene.add(d); drops.push(d); }
const smoke = makePuffs(10, '#9a9aa2');
// zzz sprites
const zTex = canvasTex(128, 128, (g) => { g.fillStyle = '#fff'; g.font = '900 100px IN'; g.textAlign = 'center'; g.fillText('z', 64, 100); });
const zs = []; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: zTex, transparent: true, depthWrite: false })); scene.add(s); zs.push(s); }
// chat bubbles flying from his window to all others
const bubTex = canvasTex(160, 110, (g) => { g.fillStyle = '#3ad16a'; g.beginPath(); g.roundRect(6, 6, 148, 80, 26); g.fill(); g.beginPath(); g.moveTo(30, 80); g.lineTo(20, 106); g.lineTo(60, 82); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(50 + i * 30, 46, 10, 0, 6.3); g.fill(); } });
const bubs = []; for (let i = 0; i < 40; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubTex, transparent: true, depthWrite: false, toneMapped: false })); s.scale.set(0.55, 0.38, 1); scene.add(s); bubs.push(s); }
// ---------- the moon ----------
const moon = new THREE.Group(); scene.add(moon); moon.position.set(9, 17, -30);
moon.add(new THREE.Mesh(new THREE.SphereGeometry(4, 32, 24), mat('#f4ecc8', { e: '#d8cc98', ei: 0.55, r: 1 })));
for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.4 + rnd(i) * 0.5, 16), mat('#d8cc98', { e: '#b8ac78', ei: 0.4 })); const a = rnd(i + 3) * 6.3, r = 1.2 + rnd(i + 5) * 2.2; c.position.set(Math.cos(a) * r, Math.sin(a) * r, 3.4 - r * 0.25); c.lookAt(c.position.clone().multiplyScalar(2)); moon.add(c); }
const mEyes = [-1, 1].map(s => { const e = new THREE.Group(); moon.add(e); e.position.set(s * 1.3, 0.8, 3.75); const white = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), mat('#ffffff', { e: '#ffffff', ei: 0.3 })); white.scale.z = 0.4; e.add(white); const pup = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mat('#111')); pup.position.z = 0.2; e.add(pup); const lid = box(1.2, 1.2, 0.2, mat('#e8dcb0', { e: '#c8bc88', ei: 0.5 }), 0, 0, 0.32, e); e.lid = lid; const brow = box(1.0, 0.16, 0.1, mat('#6a5a3a'), 0, 0.75, 0.3, e); e.brow = brow; e.s = s; return e; });
const mMouth = box(1.4, 0.18, 0.1, mat('#6a4a2a'), 0, -1.3, 3.8, moon);
const nightcap = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4, 16), mat('#3a5ac0', { e: '#1a2a60', ei: 0.4 })); nightcap.position.set(-1.2, 4.2, 0); nightcap.rotation.z = 0.5; moon.add(nightcap);
{ const bb = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), mat('#ffffff', { e: '#fff', ei: 0.3 })); bb.position.set(-2.3, 5.9, 0); moon.add(bb); }
// ---------- Wischmann on the garage across the street ----------
const gar = new THREE.Group(); world.add(gar); const WP = V(-1.0, 2.6, 9.5);
box(5, 2.6, 4, mat('#8a8a90', { r: 1 }), WP.x, 1.3, WP.z + 1.2, gar); box(3.6, 2.0, 0.05, mat('#b0b0b6'), WP.x, 1.0, WP.z - 0.82, gar);
for (let i = 0; i < 6; i++) box(3.6, 0.03, 0.06, mat('#909096'), WP.x, 0.2 + i * 0.32, WP.z - 0.85, gar);
const lamp = new THREE.Group(); world.add(lamp); lamp.position.set(4.5, 0, 6.5); cyl(0.08, 0.1, 5.5, mat('#333'), 0, 2.75, 0, lamp); { const l = box(0.6, 0.15, 0.3, mat('#ffe9a0', { e: '#ffd060', ei: 1.5 }), -0.2, 5.5, 0, lamp); }
const streetL = new THREE.PointLight('#ffcf80', 12, 14, 1.6); streetL.position.set(4.3, 5.2, 6.5); scene.add(streetL);
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const wmFace = Math.PI - 0.25; // facing the building (towards -z)
const CAMW = V(WP.x - 0.2 + Math.sin(wmFace) * 4.2, WP.y + 1.55, WP.z + Math.cos(wmFace) * 4.2);
world.traverse(m => { if (m.isMesh) m.castShadow = false; });
// ---------- helpers ----------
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
function lie(p) { const b = p.bed; stand(p, 0, 0, 0); b.add(p.g); p.g.position.set(0, 0.62, -0.75); p.g.rotation.set(-Math.PI / 2, 0, 0); p.g.position.z = 0.95; p.g.position.y = 0.66; p.blanket.visible = true; }
function sitUp(p) { const b = p.bed; b.add(p.g); stand(p, 0, 0, 0); p.g.position.set(0, 0.62 - 0.88 + 0.05, -0.55); p.legs.rotation.x = -1.45; p.blanket.visible = true; }
const msgs = (t) => t < CUT.send ? 0 : t < MELT ? Math.round(4000 * Math.pow(clamp((t - CUT.send) / (CUT.all + 0.8 - CUT.send)), 2.2)) : 4000;
const buzzK = (t) => t < CUT.all ? 0 : t < CUT.wm ? 1 : 0;
const PHV = () => V(SX - 0.5, SY + 1.55, -1.6);
// ================= FRAME =================
function frame(t) {
  setSky('#05081a', '#0c1430', '#1a2240'); scene.fog.near = 60; scene.fog.far = 200; snow.visible = false; placeStars(V(0, 10, 0), 120, 1);
  hemi.color.set('#8aa0ff'); hemi.groundColor.set('#1a1a2a'); hemi.intensity = 0.75; sun.intensity = 0.9; sun.color.set('#b0c4ff');
  sun.target.position.set(0, 3, -1); sun.position.set(-6, 14, 16);
  const bz = buzzK(t);
  // sleepers
  sleepers.forEach((p, i) => {
    const b = p.bed; b.position.y = FY[b.f] + (bz ? Math.abs(Math.sin(t * 22 + i * 1.7)) * 0.12 * (1 + 0.6 * clamp((t - CUT.moon) / 1)) : 0);
    b.position.x = FX[b.c] - 0.5 + (bz ? Math.sin(t * 31 + i) * 0.04 : 0);
    if (t < CUT.crowd) { lie(p); if (bz && t > CUT.all + 0.6) { p.head.rotation.y = 0.25 * Math.sin(t * 9 + i); } }
    else if (t < CUT.after) { sitUp(p); gestureOn(p, t, GC + 0.04 * (i % 4), false); }
    else { sitUp(p); p.head.rotation.y = (b.c === 1 ? 0 : b.c === 0 ? 1 : -1) * (b.f === 1 ? 0.9 : 0.5); p.head.rotation.x = (b.f === 0 ? -0.35 : b.f === 2 ? 0.35 : 0); p.arms.forEach((a, j) => a.rotation.set(-1.2, 0, (j ? 1 : -1) * 0.6)); }
  });
  phones.forEach((ph, i) => { if (i === 4) return; const on = t >= CUT.send + 0.3 + (i % 4) * 0.15 && t < CUT.crowd; ph.scr.material.emissiveIntensity = on ? 1.6 + 0.8 * Math.sin(t * 20 + i) : 0; ph.rotation.y = on && bz ? Math.sin(t * 40 + i) * 0.4 : 0; ph.position.y = 0.57 + (on && bz ? Math.abs(Math.sin(t * 35 + i)) * 0.06 : 0); });
  // schreiber
  const b4 = beds[4]; b4.position.y = SY; sitUp(pr);
  pr.arms.forEach((a, j) => a.rotation.set(-1.15, 0, (j ? -1 : 1) * 0.32)); pr.head.rotation.x = 0.35;
  const typing = t >= CUT.idea && t < MELT;
  if (typing) { pr.arms.forEach((a, j) => a.rotation.x += 0.06 * Math.sin(t * (t > CUT.send ? 60 : 25) + j * 3)); }
  if (t >= CUT.idea && t < CUT.idea + 0.8) pr.head.rotation.x = 0.35 - 0.5 * Math.sin(Math.PI * (t - CUT.idea) / 0.8);
  sPhone.visible = true; const hot = clamp((t - CUT.all) / (MELT - CUT.all));
  sScr.material.color.set(lc('#9ad8ff', '#ff3a1a', hot));
  const mk = clamp((t - MELT + 0.6) / 1.0); sPhone.scale.set(1 + 0.6 * mk, 1 - 0.55 * mk, 1); sPhone.rotation.set(0, 0, 0.5 * mk); sBody.material.color.set(lc('#1a1a1a', '#5a2a1a', hot));
  if (t >= CUT.melt && t < CUT.wm) sPhone.position.x = 0.12 + Math.sin(t * 50) * 0.01 * hot;
  glow.position.copy(PHV()); glow.color.set(lc('#7ac8ff', '#ff4a1a', hot)); glow.intensity = t >= CUT.crowd && t < CUT.after ? 0.4 : 3 + 3 * hot;
  if (t >= CUT.after) { pr.head.rotation.x = 0.35; pr.arms.forEach((a, j) => a.rotation.x += 0.05 * Math.sin(t * 40 + j * 3)); }
  if (t >= CUT.crowd && t < CUT.after) { pr.head.rotation.y = 0.5 * Math.sin(t * 3); pr.head.rotation.x = 0; }
  const pp = new THREE.Vector3(); sPhone.getWorldPosition(pp);
  drops.forEach((d, i) => { const q = (t - MELT + 0.3 - i * 0.12) % 1.0; d.visible = t > MELT - 0.3 && t < CUT.crowd && t - MELT + 0.3 - i * 0.12 > 0; if (!d.visible) return; d.position.set(pp.x + (rnd(i) - 0.5) * 0.12, pp.y - 0.1 - 2.2 * q * q, pp.z + (rnd(i + 2) - 0.5) * 0.08); d.scale.set(1, 1 + q, 1); if (d.position.y < SY + 0.55) d.visible = false; });
  puff(smoke, t, MELT - 0.4, pp.clone().add(V(0, 0.5, -0.4)), 0.5); smoke.forEach(s => s.scale.multiplyScalar(0.35));
  // zzz
  zs.forEach((s, i) => { const p = sleepers[i % sleepers.length]; const q = ((t * 0.5 + i * 0.37) % 1); s.visible = t < CUT.send + 0.4 && i < sleepers.length * 2; if (!s.visible) return; const b = p.bed; s.position.set(b.position.x + 0.2 + q * 0.6, b.position.y + 0.9 + q * 1.2, -1.9 - 0.6); s.scale.setScalar(0.25 + q * 0.25); s.material.opacity = 1 - q; });
  // bubbles
  bubs.forEach((s, i) => { const tgt = beds[[0, 1, 2, 3, 5, 6, 7, 8][i % 8]]; const st = CUT.send + 0.2 + i * 0.09; const q = ((t - st) / 0.7) % 1; s.visible = t > st && t < MELT; if (!s.visible) return; const a = PHV(), bb = V(tgt.position.x + 0.95, tgt.position.y + 0.8, -1.9 - 0.75); s.position.lerpVectors(a, bb, q); s.position.y += Math.sin(Math.PI * q) * 1.0; s.position.z += 0.8 * Math.sin(Math.PI * q); });
  // moon
  const mo = ease((t - CUT.moon - 0.5) / 0.35);
  mEyes.forEach(e => { e.lid.position.y = mo * 1.05; e.lid.scale.y = 1 - 0.0 * mo; e.brow.visible = mo > 0.5; e.brow.rotation.z = -e.s * 0.35; e.brow.position.y = 0.75; });
  mMouth.scale.x = 1 - 0.4 * mo; mMouth.rotation.z = 0.15 * mo;
  moon.position.y = 17 + (t > CUT.moon && t < CUT.wm ? Math.sin(t * 30) * 0.15 * mo : 0);
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  gestureOn(wm, t, GW, true);
  if (t < GW) wm.head.rotation.y = 0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4));
  // ---------- camera ----------
  const S0 = V(SX - 0.5, SY + 1.3, -1.8);
  if (t < CUT.b) shot(t, [[0, [4, 9, 22], [1, 6, -2], 50], [CUT.b, [1.5, 6.0, 11], [0, 4.6, -1.8], 46]]);
  else if (t < CUT.idea) shot(t, [[CUT.b, [3.0, 7.5, 7], [0, 4.0, -1.8], 46], [CUT.idea, [1.5, 5.4, 4.2], [S0.x, S0.y, S0.z], 44]]);
  else if (t < CUT.send) shot(t, [[CUT.idea, [1.0, 5.3, 3.6], [S0.x, S0.y + 0.1, S0.z], 44], [CUT.send, [0.6, 5.1, 3.0], [S0.x, S0.y + 0.1, S0.z], 42]]);
  else if (t < CUT.all) shot(t, [[CUT.send, [1.2, 5.6, 4.8], [0, 4.4, -1.8], 52], [CUT.all, [1.6, 6.2, 7.0], [0, 4.4, -1.8], 52]]);
  else if (t < CUT.moon) { shot(t, [[CUT.all, [2.5, 6.5, 16], [0, 4.6, -1.8], 48], [CUT.moon, [2.0, 7.0, 18], [1, 6.0, -2], 50]]); camShake(t, CUT.all, 0.12, CUT.moon - CUT.all); }
  else if (t < CUT.melt) shot(t, [[CUT.moon, [8.5, 11, 9], [9, 17, -30], 30], [CUT.melt, [8.6, 11.2, 8], [9, 17, -30], 26]]);
  else if (t < CUT.wm) { shot(t, [[CUT.melt, [1.2, 5.4, 3.0], [pp.x, pp.y, pp.z], 42], [CUT.wm, [0.9, 5.2, 2.5], [pp.x, pp.y - 0.05, pp.z], 40]]); camShake(t, MELT, 0.05, 1.0); }
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [WP.x - 3.5, WP.y + 2.2, WP.z - 7.5], [WP.x, WP.y + 1.0, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.45, WP.z], 41], [CUT.crowd, [CAMW.x, CAMW.y, CAMW.z - 0.2], [WP.x, WP.y + 1.48, WP.z], 40]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [0, 5.0, 13.5], [0, 4.4, -1.8], 52], [CUT.after, [0, 5.0, 13.0], [0, 4.4, -1.8], 52]]);
  else shot(t, [[CUT.after, [1.8, 6.0, 5.4], [S0.x, S0.y, S0.z], 46], [CUT.ask, [1.0, 5.5, 4.0], [S0.x, S0.y, S0.z], 44], [TOT - 1.4, [0.9, 5.45, 3.8], [S0.x, S0.y, S0.z], 44], [TOT, [1.5, 6.5, 9], [0, 4.6, -1.8], 50]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="right:40px;transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Gruppenchat-Schreiber</div><div class="l">Homo tippus nocturnus</div><div class="h">LEBENSRAUM: GRUPPENCHAT „HAUS 12 🏠“ · 3:00 UHR</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  const cnt = (s, bg = '#111') => o.h.push(`<div class="tag" style="right:30px;left:auto;top:240px;font-size:32px;background:${bg};color:#fff">${s}</div>`);
  if (t >= CUT.b && t < CUT.idea) pTag('🕒 03:00 · alle schlafen 😴', CUT.b + 0.1, '#1d3f8f', '#fff');
  if (t >= CUT.idea && t < CUT.send) pTag('💡 eine Idee', CUT.idea + 0.05);
  if (t >= CUT.send && t < CUT.wm) { const m = msgs(t); cnt(`💬 ${m.toLocaleString('de-DE')} Nachrichten`, m >= 1000 ? '#e3262f' : '#111'); }
  if (t >= CUT.all && t < CUT.moon) pTag('📳 Ganzes Haus vibriert', CUT.all + 0.05, '#e3262f', '#fff');
  if (t >= CUT.moon + 0.5 && t < CUT.melt) pTag('🌕 Mond: wach', CUT.moon + 0.5, '#f4ecc8', '#111');
  if (t >= CUT.melt && t < CUT.wm) pTag('🔥 Handy: 900 °C', CUT.melt + 0.05, '#e3262f', '#fff');
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= CUT.ask) o.h.push(`<div class="tag" style="left:110px;top:780px;font-size:36px;background:#3ad16a;color:#fff;border-radius:28px;transform:scale(${eob((t - CUT.ask) / 0.25)})">Seid ihr noch wach? 🙂</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;font-size:25px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.idea, CUT.send, CUT.all, CUT.moon, CUT.melt, CUT.wm, CUT.crowd, CUT.after], [MELT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
