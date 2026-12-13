// ================= VOR MEINEM FENSTER 01 =================
RED = new Set(['normal', 'schlafanzug', 'föhn', 'kuh', 'rein', 'pinguin', 'rückwärts', 'besser', 'dreht', 'mond', 'gehweg', 'klopft', 'du']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const E = TIM.lines.map(l => l.start), TOT = TIM.total;
const OPEN = w(2, 7), REIN = w(2, 11), BESSER = w(3, 6), KLOPF = w(6, 2), DU = w(6, 8);
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target); sun.target.position.set(0, 0, -8); sun.position.set(10, 20, 6);

// ---------- inside: wall with window opening at z = 2 ----------
const inside = new THREE.Group(); scene.add(inside);
{ const wm = mat('#efe6d6'); box(6, 4, 0.3, wm, -4.6, 2, 2, inside); box(6, 4, 0.3, wm, 4.6, 2, 2, inside); box(3.2, 0.9, 0.3, wm, 0, 0.45, 2, inside); box(3.2, 1.2, 0.3, wm, 0, 3.6, 2, inside);
  const fm = mat('#ffffff'); box(3.3, 0.12, 0.4, fm, 0, 0.95, 2, inside); box(3.3, 0.12, 0.4, fm, 0, 2.95, 2, inside); box(0.12, 2.1, 0.4, fm, -1.6, 1.95, 2, inside); box(0.12, 2.1, 0.4, fm, 1.6, 1.95, 2, inside); 
  box(3.6, 0.08, 0.6, mat('#f4f1ea'), 0, 0.92, 2.3, inside); // sill
  // curtains
  for (const s of [-1, 1]) { const c = box(0.9, 2.6, 0.06, mat('#c8574a'), s * 2.1, 2.0, 2.4, inside); }
  // mug + plant + photo of "you"
  cyl(0.09, 0.08, 0.18, mat('#ffd21a'), -1.0, 1.05, 2.35, inside, 14); const pot = cyl(0.14, 0.11, 0.2, mat('#c96a3a'), 1.1, 1.06, 2.3, inside, 12); const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), mat('#4f9a4a', { flat: true })); lf.position.set(1.1, 1.3, 2.3); inside.add(lf);
  const phT = canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#8a5a32'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfe8f8'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = '#ffd21a'; g.fillRect(34, 92, 60, 58); g.fillStyle = '#f2c49b'; g.beginPath(); g.arc(64, 66, 26, 0, 7); g.fill(); g.fillStyle = '#4a3220'; g.fillRect(38, 38, 52, 16); g.fillStyle = '#111'; g.fillRect(52, 62, 6, 6); g.fillRect(70, 62, 6, 6); });
  const ph = plane(0.28, 0.35, phT, 0.55, 1.14, 2.38, Math.PI, inside); ph.rotation.y = Math.PI + 0.3;
  const il = new THREE.PointLight('#fff1d8', 4, 6); il.position.set(0, 2.5, 4); inside.add(il); }

// ---------- outside ----------
const out = new THREE.Group(); scene.add(out);
box(80, 0.04, 5, mat('#4d5057'), 0, 0.02, -5, out); box(80, 0.1, 2, mat('#c9ccd0'), 0, 0.05, -1.6, out); box(80, 0.1, 2, mat('#c9ccd0'), 0, 0.05, -8.4, out);
for (let x = -38; x < 40; x += 4) box(2, 0.05, 0.15, mat('#f2f2f2'), x, 0.05, -5, out);
// neighbour's house (left, door facing +z) + lawn
const nh = new THREE.Group(); out.add(nh); nh.position.set(-7, 0, -14);
{ box(6, 4, 5, mat('#b8d4a8'), 0, 2, 0, nh); const r = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2, 4), mat('#8a3a2a', { flat: true })); r.position.y = 5; r.rotation.y = Math.PI / 4; nh.add(r); }
const ndoor = new THREE.Group(); ndoor.position.set(0.5, 0, 2.52); nh.add(ndoor); box(1.0, 2.1, 0.08, mat('#8a4a2a'), 0.5, 1.05, 0, ndoor);
box(7, 0.06, 4.6, mat('#6fae4c'), -7, 0.05, -11.2, out);
// the house across (centre) – turns around
const ah = new THREE.Group(); out.add(ah); ah.position.set(3.5, 0, -15);
{ box(7, 5, 5, mat('#f2d9b3'), 0, 2.5, 0, ah); const r = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.2, 4), mat('#9c3b2b', { flat: true })); r.position.y = 6.1; r.rotation.y = Math.PI / 4; ah.add(r);
  for (const x of [-2, 2]) for (const y of [1.6, 3.6]) box(1.2, 1.0, 0.06, mat('#2a3550', { r: 0.2 }), x, y, 2.52, ah); box(1.2, 2.2, 0.06, mat('#6b3a1c'), 0, 1.1, 2.52, ah);
  box(7.02, 5, 0.06, mat('#c9a77a'), 0, 2.5, -2.52, ah); const bT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#c9a77a'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '900 34px IN'; g.textAlign = 'center'; g.fillText('RÜCKSEITE', w / 2, 74); }); plane(4, 2, bT, 0, 2.6, -2.56, Math.PI, ah); }
[[14, -15, '#a8c0dc'], [-16, -15, '#e8b4a0']].forEach(([x, z, c]) => house(x, z, c, '#6b4a32', 0, 6, 5, 4.4, out));
// parked cars (for the penguin)
function makeCar(col) { const c = new THREE.Group(); out.add(c); box(3.6, 0.7, 1.6, mat(col, { r: 0.4 }), 0, 0.6, 0, c); box(2.0, 0.6, 1.4, mat(col, { r: 0.4 }), -0.2, 1.2, 0, c); box(1.9, 0.5, 1.42, mat('#2a3550', { r: 0.1 }), -0.2, 1.2, 0, c); for (const x of [-1.2, 1.2]) for (const z of [-0.8, 0.8]) { const wh = cyl(0.32, 0.32, 0.25, mat('#151515'), x, 0.32, z, c, 14); wh.rotation.x = Math.PI / 2; } return c; }
const carA = makeCar('#3a5a8a'), carB = makeCar('#8ac06a'), pcar = makeCar('#e3262f'); carA.position.set(-1, 0, -7.2); carB.position.set(7.4, 0, -7.2);
// penguin (sits in pcar)
const peng = new THREE.Group(); pcar.add(peng); peng.position.set(0.3, 1.0, 0);
{ const b = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), mat('#151515')); b.scale.set(1, 1.3, 1); peng.add(b); const be = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), mat('#ffffff')); be.scale.set(0.6, 1.1, 1); be.position.set(0, -0.02, 0.12); peng.add(be);
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), mat('#151515')); h.position.y = 0.45; peng.add(h); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 8), mat('#f2a23a')); bk.rotation.x = Math.PI / 2; bk.position.set(0, 0.43, 0.22); peng.add(bk);
  for (const s of [-1, 1]) box(0.05, 0.05, 0.02, mat('#fff'), 0.08 * s, 0.5, 0.18, peng); }
// garbage truck
const truck = new THREE.Group(); out.add(truck);
{ const og = mat('#f07a1a'); box(2.0, 2.3, 2.4, og, 2.6, 1.6, 0, truck); box(5.0, 2.8, 2.5, og, -1.0, 1.9, 0, truck); box(0.1, 0.9, 2.0, mat('#2a3550'), 3.62, 2.1, 0, truck); for (const x of [-3, -0.5, 2.6]) for (const z of [-1.2, 1.2]) { const wh = cyl(0.55, 0.55, 0.35, mat('#151515'), x, 0.55, z, truck, 14); wh.rotation.x = Math.PI / 2; } }
// cow
const spotT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f6f3ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2522'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(i) * w, rnd(i + 4) * h, 14 + rnd(i + 9) * 26, 10 + rnd(i + 2) * 18, 0, 0, 7); g.fill(); } });
const cow = new THREE.Group(); out.add(cow); const cowM = new THREE.MeshStandardMaterial({ map: spotT, roughness: 0.9 });
{ box(1.7, 0.85, 0.8, cowM, 0, 1.15, 0, cow); for (const x of [-0.65, 0.65]) for (const z of [-0.27, 0.27]) box(0.18, 0.78, 0.18, mat('#efe9e0'), x, 0.39, z, cow);
  const h = new THREE.Group(); h.position.set(1.15, 1.45, 0); cow.add(h); box(0.55, 0.5, 0.48, cowM, 0, 0, 0, h); box(0.24, 0.3, 0.44, mat('#e8a8a0'), 0.32, -0.12, 0, h); }
// moon
const moonT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, w, h); g.fillStyle = '#a8a8a8'; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(rnd(i) * w, rnd(i + 5) * h, 6 + rnd(i + 2) * 14, 0, 7); g.fill(); } });
const moon = new THREE.Mesh(new THREE.SphereGeometry(2.6, 32, 24), new THREE.MeshStandardMaterial({ map: moonT, roughness: 1 })); out.add(moon);
const dust = makePuffs(10, '#d8d8d8');
// grass clippings
const clips = []; for (let i = 0; i < 40; i++) { const c = box(0.06, 0.02, 0.18, mat('#5fae3c'), 0, 0, 0, out); clips.push(c); }

// ---------- cast ----------
const nb = person({ shirt: '#9fc4e8', pants: '#9fc4e8', stripes: true, slides: true, comb: '#777', glasses: true });
const dryer = new THREE.Group(); nb.arms[0].add(dryer); dryer.position.set(0, -0.7, 0.15); box(0.12, 0.25, 0.12, mat('#e86aa0'), 0, 0, 0, dryer); cyl(0.07, 0.07, 0.3, mat('#e86aa0'), 0, 0.1, 0.18, dryer, 10).rotation.x = Math.PI / 2;
const you = person({ shirt: '#ffd21a', pants: '#34465e', comb: '#4a3220', shoes: '#eee' });
[nb, you].forEach(p => p.g.rotation.order = 'YXZ');

// ================= FRAME =================
const tmp = V(0, 0, 0);
const POV = (t, look = [0, 1.6, -8], fov = 46) => { // slow handheld drift, inside, looking out
  camera.position.set(0.15 * Math.sin(t * 0.4), 1.75 + 0.05 * Math.sin(t * 0.7), 5.2); camera.up.set(0, 1, 0); camera.lookAt(look[0] + 0.3 * Math.sin(t * 0.3), look[1], look[2]); camera.fov = fov; camera.updateProjectionMatrix(); };
function frame(t) {
  setSky('#7fb2e6', '#b8d6f2', '#e8f2fa'); hemi.intensity = 1.25; sun.intensity = 2.0; scene.fog.near = 40; scene.fog.far = 140; grass.visible = true;
  [nb, you].forEach(p => { p.g.visible = false; p.g.rotation.set(0, 0, 0); p.arms.forEach(a => a.rotation.set(0, 0, 0)); });
  truck.visible = false; cow.visible = false; pcar.visible = false; moon.visible = false; clips.forEach(c => c.visible = false); puff(dust, t, -99, tmp);
  ah.rotation.y = t < E[4] ? 0 : Math.PI * ease((t - E[4] - 0.6) / 2.4); ah.position.y = t > E[4] + 0.6 && t < E[4] + 3 ? Math.abs(Math.sin(t * 20)) * 0.05 : 0;
  ndoor.rotation.y = 0;
  let shakeT = -99, shakeA = 0.1, look = [0, 1.6, -8], fov = 46;
  if (t < E[1]) { // 7:00 garbage truck
    truck.visible = true; truck.position.set(lerp(-26, 26, t / E[1]), 0, -5);
  } else if (t < E[2]) { // 7:04 neighbour mows with a hair dryer
    stand(nb, -6.5, -10.2, Math.PI * 0.85); nb.arms[0].rotation.set(-1.1, 0, 0); nb.g.position.x += Math.sin(t * 2) * 0.6; nb.head.rotation.x = 0.3;
    dryer.getWorldPosition(tmp); clips.forEach((c, i) => { const k = ((t * 1.8 + rnd(i)) % 1); c.visible = true; c.position.set(tmp.x + (rnd(i + 1) - 0.5) * 1.6 * k, 0.1 + Math.sin(k * Math.PI) * 1.2, tmp.z + 0.4 + k * 1.6); c.rotation.set(k * 9, i, 0); });
    look = [-4, 1.5, -10]; fov = 40;
  } else if (t < E[3]) { // 7:09 cow rings, neighbour opens, cow goes in
    cow.visible = true; const k1 = clamp((t - E[2]) / 1.6); const k2 = clamp((t - REIN) / 1.4);
    cow.position.set(lerp(-1, -6.5 + 1.0, k1), 0, lerp(-6.5, -10.6, k1) - k2 * 2.0); cow.rotation.y = Math.PI / 2 + 0.3 * (1 - k1) + (k1 >= 1 ? 0.2 : 0); cow.rotation.y = -Math.atan2(-10.6 + 6.5, -5.5 + 1) * 0 + (k1 < 1 ? 2.3 : Math.PI / 2 + Math.PI);
    if (t > OPEN - 0.2) { ndoor.rotation.y = -1.4; stand(nb, -6.2, -11.6, 0, t < REIN + 0.3); nb.head.rotation.x = 0.4; }
    if (k2 > 0.8) cow.visible = false; if (t > REIN + 1.6) ndoor.rotation.y = 0;
    look = [-4.5, 1.4, -10]; fov = 36;
  } else if (t < E[4]) { // 7:15 penguin parks backwards, perfectly
    pcar.visible = true; const k = clamp((t - E[3]) / 3.2); pcar.position.set(lerp(9, 3.2, ease(k)), 0, lerp(-4.2, -7.2, ease(clamp((k - 0.3) / 0.7)))); pcar.rotation.y = Math.sin(clamp((k - 0.3) / 0.7) * Math.PI) * 0.35;
    look = [3, 1.0, -7]; fov = 38;
  } else if (t < E[5]) { // 7:20 house across turns around
    pcar.visible = true; pcar.position.set(3.2, 0, -7.2); pcar.rotation.y = 0;
    look = [3, 2.6, -14]; fov = 42; if (t > E[4] + 0.6 && t < E[4] + 3) { shakeT = E[4] + 0.6; shakeA = 0.04; }
  } else if (t < E[6]) { // 7:31 the moon parks on the sidewalk
    pcar.visible = true; pcar.position.set(3.2, 0, -7.2); moon.visible = true; const k = clamp((t - E[5] - 0.4) / 1.6);
    moon.position.set(-3, lerp(40, 2.6, ease(k)), -9.4); moon.rotation.y = t * 0.3;
    if (k >= 1) { shakeT = E[5] + 2.0; shakeA = 0.35; puff(dust, t, E[5] + 2.0, V(-3, 0.3, -8.4), 4); }
    look = [-1, 3 + (1 - k) * 6, -9]; fov = 48;
  } else { // 7:32 someone knocks on your window – it's you
    pcar.visible = true; pcar.position.set(3.2, 0, -7.2); moon.visible = true; moon.position.set(-3, 2.6, -9.4);
    const k = clamp((t - E[6]) / 1.4); stand(you, lerp(4, 0.3, ease(k)), lerp(-3, 0.6, ease(k)), Math.PI, true); if (k < 1) walk(you, t);
    if (t > KLOPF - 0.3 && t < DU) { const kn = Math.sin(t * 16) > 0; you.arms[0].rotation.set(kn ? -2.0 : -1.6, 0, 0.2); if (kn) { shakeT = Math.floor(t * 16 / Math.PI / 2) * Math.PI * 2 / 16; shakeA = 0.025; } }
    if (t > DU - 0.1) { you.arms[0].rotation.set(0, 0, 2.6 + Math.sin(t * 9) * 0.2); }
    look = t > DU - 0.1 ? [0.3, 1.9, 0.4] : [0.3, 1.7, -2]; fov = t > DU - 0.1 ? lerp(46, 26, ease((t - DU + 0.1) / 0.8)) : 46;
  }
  POV(t, look, fov); camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
const CLOCK = ['07:00', '07:04', '07:09', '07:15', '07:20', '07:31', '07:32'];
function ov(t) {
  const o = makeOverlay();
  let n = 0; E.forEach((e, i) => { if (t >= e) n = i; });
  const k = eob((t - E[n]) / 0.3);
  o.h.push(`<div class="clk" style="transform:scale(${0.85 + 0.15 * k})">${CLOCK[n]}</div>`);
  o.h.push(`<div class="prog"><span>🤯 SELTSAM-O-METER</span><div class="cells">${[0, 1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div></div>`);
  if (t >= BESSER && t < E[4]) o.chip(t, BESSER, E[4], 'EINPARKEN', '🐧 10/10', { cls: 'yel', top: 340, right: 30 });
  if (t >= DU) o.h.push(`<div class="kat" style="transform:translateX(-50%) rotate(-2deg) scale(${eob((t - DU) / 0.3)})">😳 ES BIST DU</div>`);
  if (t >= DU + 1.0) o.h.push(`<div class="pillx" style="top:960px;transform:scale(${eob((t - DU - 1.0) / 0.3)})">Was passiert vor DEINEM Fenster? 👇</div>`);
  finishOverlay(t, o, [...E.slice(1), DU], [E[5] + 2.0]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
