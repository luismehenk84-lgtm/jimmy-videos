// ---------- KIT: recurring props ----------
// Mama's pink tank with leaf-blower barrel. Returns {g, turret, barrel, bottles, display(n), hatch}
function makeTank() {
  const tank = new THREE.Group(); scene.add(tank);
  const pink = mat('#f07ab8', { r: 0.55, m: 0.15 }), dark = mat('#3a3038', { r: 0.9 });
  box(6.0, 1.0, 3.0, pink, 0, 1.05, 0, tank); box(1.2, 0.6, 3.0, pink, 3.2, 0.95, 0, tank).rotation.z = 0.5;
  for (const z of [-1.5, 1.5]) { box(6.4, 0.95, 0.7, dark, 0, 0.5, z, tank); for (let i = 0; i < 6; i++) { const w = cyl(0.36, 0.36, 0.72, mat('#555'), -2.5 + i, 0.42, z, tank, 12); w.rotation.x = Math.PI / 2; } }
  plane(1.6, 0.4, canvasTex(400, 100, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 400, 100); g.fillStyle = '#e8609e'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('ALTGLAS', 200, 74); }), 0, 1.2, 1.51, 0, tank);
  const turret = new THREE.Group(); turret.position.set(-0.4, 1.55, 0); tank.add(turret);
  box(2.6, 0.9, 2.3, pink, 0, 0.45, 0, turret); cyl(0.45, 0.45, 0.2, pink, -0.5, 1.0, 0.4, turret, 16);
  const barrel = new THREE.Group(); barrel.position.set(1.2, 0.5, 0); turret.add(barrel);
  { const b = cyl(0.22, 0.22, 3.0, mat('#f28a1a', { r: 0.5 }), 1.5, 0, 0, barrel, 16); b.rotation.z = Math.PI / 2; const n = cyl(0.42, 0.24, 0.6, mat('#222'), 3.2, 0, 0, barrel, 16); n.rotation.z = Math.PI / 2; box(0.5, 0.35, 0.3, mat('#222'), 0.4, 0.3, 0, barrel); }
  const dTex = canvasTex(160, 100, () => { });
  const display = (n) => { const { g } = dTex.userData; g.fillStyle = '#111'; g.fillRect(0, 0, 160, 100); g.fillStyle = n >= 5 ? '#ff3b3b' : '#3cff6a'; g.font = '900 60px IN'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n ? 'S' + n : 'AUS', 80, 54); dTex.needsUpdate = true; };
  plane(0.5, 0.32, dTex, 0.3, 0.6, 1.17, 0, turret, true); display(0);
  const bottles = new THREE.Group(); tank.add(bottles); bottles.position.set(-2.4, 1.6, 0.6); box(0.7, 0.5, 0.5, mat('#d8c8a0'), 0, 0, 0, bottles); for (let i = 0; i < 4; i++) cyl(0.06, 0.06, 0.4, mat(['#2a7a3a', '#6a3a1a', '#eee', '#2a4ab0'][i], { r: 0.1, t: 0.85 }), -0.2 + i * 0.13, 0.35, 0, bottles, 8);
  return { g: tank, turret, barrel, bottles, display, hatch: V(-0.9, 0.95, 0.4) };
}
// put a person standing in the turret hatch
function inHatch(tk, p) { tk.turret.add(p.g); stand(p, -0.5, 0.4, Math.PI / 2); p.g.position.y = 0.05; }
function toScene(p) { if (p.g.parent !== scene) scene.add(p.g); }
// Halteverbot sign (Zeichen 283) held in a person's arm
function hvSign(arm) {
  const s = new THREE.Group(); arm.add(s); s.position.set(0, -0.7, 0.05);
  cyl(0.03, 0.03, 2.0, mat('#9aa2ab', { m: 0.6 }), 0, 0.6, 0, s, 8);
  const tx = canvasTex(256, 256, (g) => { g.fillStyle = '#d42020'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = '#1b5bb5'; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.fill(); g.strokeStyle = '#d42020'; g.lineWidth = 30; g.beginPath(); g.moveTo(60, 60); g.lineTo(196, 196); g.moveTo(196, 60); g.lineTo(60, 196); g.stroke(); });
  plane(0.6, 0.6, tx, 0, 1.7, 0.04, 0, s); plane(0.6, 0.6, tx, 0, 1.7, -0.04, Math.PI, s); return s;
}
// "flying" pose: arms up holding something, legs dangling
function flyPose(p) { p.arms[1].rotation.set(-2.9, 0, 0); p.arms[0].rotation.set(0, 0, -2.5); p.legs.rotation.x = 0.4; }
// conifer, height h, axis +y from base
function makeFir(h = 14, parent = scene) {
  const g = new THREE.Group(); parent.add(g); const m = mat('#1f5a32', { r: 0.9, flat: true });
  cyl(h * 0.025, h * 0.035, h * 0.12, mat('#5a3a22'), 0, h * 0.06, 0, g, 8);
  for (let i = 0; i < 6; i++) { const y0 = h * (0.1 + i * 0.14), r = h * (0.28 - i * 0.04); const c = new THREE.Mesh(new THREE.ConeGeometry(r, h * 0.26, 10), m); c.position.y = y0 + h * 0.13; c.castShadow = true; g.add(c); }
  return g;
}
// falling snow around a center (call each frame)
const NSN = 900; const snG = new THREE.BufferGeometry(); snG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSN * 3), 3));
const snow = new THREE.Points(snG, new THREE.PointsMaterial({ color: '#ffffff', size: 0.12, transparent: true, opacity: 0.9 })); scene.add(snow); snow.visible = false;
function letItSnow(t, c, r = 30) { const p = snG.attributes.position.array; for (let i = 0; i < NSN; i++) { p[i * 3] = c.x + (rnd(i) - 0.5) * r * 2 + Math.sin(t + i) * 0.3; p[i * 3 + 1] = c.y + (((rnd(i + 7) * 20 - t * 1.6) % 20) + 20) % 20; p[i * 3 + 2] = c.z + (rnd(i + 3) - 0.5) * r * 2; } snG.attributes.position.needsUpdate = true; snow.visible = true; }
// dust puffs
function makePuffs(n = 10, col = '#8a8078') { const a = []; for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0 })); scene.add(s); a.push(s); } return a; }
function puff(arr, t, t0, at, spread = 2.5) { arr.forEach((s, i) => { const k = clamp((t - t0) / 1.6); s.visible = k > 0 && k < 1; s.position.set(at.x + (rnd(i) - 0.5) * spread * k * 2, at.y + rnd(i + 1) * spread * k, at.z + (rnd(i + 2) - 0.5) * spread * k * 2); s.scale.setScalar(1 + k * 3); s.material.opacity = 0.7 * (1 - k); }); }
// snowman (3 balls), returns {g, head}; optional face extras via callback
function makeSnowman(s = 1, parent = scene) {
  const g = new THREE.Group(); parent.add(g); const m = mat('#f7fbff', { r: 0.95 });
  const b = (r, y) => { const x = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m); x.position.y = y; x.castShadow = x.receiveShadow = true; g.add(x); return x; };
  b(0.75 * s, 0.6 * s); b(0.55 * s, 1.55 * s); const head = b(0.4 * s, 2.3 * s);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06 * s, 0.3 * s, 8), mat('#f07a1a')); nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.28 * s, 0.48 * s); g.add(nose);
  for (const x of [-0.13, 0.13]) box(0.07 * s, 0.07 * s, 0.03, mat('#111'), x * s, 2.42 * s, 0.37 * s, g);
  return { g, head };
}
// snow shovel held in a person's arm
function makeShovel(arm) { const s = new THREE.Group(); arm.add(s); s.position.set(0, -0.68, 0.05); cyl(0.025, 0.025, 1.3, mat('#8a5a2a'), 0, -0.2, 0, s, 6); box(0.5, 0.04, 0.4, mat('#1d5bd8'), 0, -0.86, 0.12, s); return s; }
// stream of snow chunks from a world point along a direction (call each frame); n reusable spheres
function makeStream(n = 70) { const a = []; const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.9 }); for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 5), m); s.visible = false; scene.add(s); a.push(s); } return a; }
function blowStream(arr, t, from, dir, len = 14, spread = 1.6, on = true) { arr.forEach((s, i) => { if (!on) { s.visible = false; return; } const k = ((t * 1.3 + rnd(i)) % 1); s.visible = true; const d = len * k; s.position.set(from.x + dir.x * d + (rnd(i + 3) - 0.5) * spread * k, from.y + dir.y * d + (rnd(i + 5) - 0.3) * spread * k - 1.5 * k * k, from.z + dir.z * d + (rnd(i + 7) - 0.5) * spread * k); s.scale.setScalar(0.6 + k * 2.2); }); }

// ---------- ACTION PROPS (11.12.: mehr Spektakel) ----------
// Fighter jet (nose along +x). Returns group; set .position / .rotation yourself. afterburner(t) flickers the flame.
function makeJet(col = '#7d8a96') {
  const g = new THREE.Group(); scene.add(g); const m = mat(col, { m: 0.5, r: 0.4 }), dk = mat('#2a2f36', { m: 0.6 });
  const body = cyl(0.45, 0.6, 7, m, 0, 0, 0, g, 12); body.rotation.z = Math.PI / 2;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 12), m); nose.rotation.z = -Math.PI / 2; nose.position.x = 4.6; g.add(nose);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#9fd3ff', { t: 0.6, r: 0.1 })); canopy.scale.set(2.2, 1, 1); canopy.position.set(2.2, 0.35, 0); g.add(canopy);
  const wing = box(2.6, 0.12, 7.5, m, -0.6, -0.1, 0, g); const tail = box(1.4, 0.1, 3.2, m, -3.2, 0.05, 0, g); const fin = box(1.4, 1.8, 0.1, m, -3.2, 0.9, 0, g); fin.rotation.z = 0.35;
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.4, 12), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: 0.9 })); flame.rotation.z = Math.PI / 2; flame.position.x = -4.7; g.add(flame);
  const seat = new THREE.Group(); seat.position.set(2.0, 0.1, 0); g.add(seat); // put a person here: seat.add(p.g)
  g.userData = { flame, seat };
  g.afterburner = (t, on = true) => { flame.visible = on; flame.scale.set(1 + Math.sin(t * 60) * 0.15, 1, 1); };
  return g;
}
// Explosion: call every frame with current t, start time t0 and world position. size ~ radius in m.
const BOOMS = [];
function makeBoom(n = 26) {
  const parts = []; for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#ffae42', transparent: true })); s.visible = false; scene.add(s); parts.push(s); }
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);
  const b = { parts, ring }; BOOMS.push(b); return b;
}
function boom(b, t, t0, at, size = 3) {
  const k = (t - t0) / 1.6; const on = k >= 0 && k <= 1; b.ring.visible = on && k < 0.5;
  if (on && k < 0.5) { b.ring.position.set(at.x, at.y + 0.05, at.z); b.ring.scale.setScalar(size * 0.5 + k * size * 6); b.ring.material.opacity = 1 - k * 2; }
  b.parts.forEach((s, i) => { s.visible = on; if (!on) return; const d = V(rnd(i) - 0.5, rnd(i + 1) * 0.9 + 0.2, rnd(i + 2) - 0.5).normalize(); const r = size * (0.3 + eob(Math.min(1, k * 2.2)) * (0.6 + rnd(i + 3) * 0.8));
    s.position.set(at.x + d.x * r, at.y + d.y * r + k * size * 0.8, at.z + d.z * r); s.scale.setScalar(size * (0.35 + rnd(i + 4) * 0.35) * (1 - k * 0.5));
    s.material.color.set(k < 0.15 ? '#fff6c8' : k < 0.45 ? (i % 3 ? '#ff8a1e' : '#ffd23a') : '#3a3634'); s.material.opacity = k < 0.45 ? 1 : 1 - (k - 0.45) / 0.55; });
}
// camera shake helper: call after shot(); strength decays from t0
function camShake(t, t0, amp = 0.25, dur = 0.8) { const k = (t - t0) / dur; if (k < 0 || k > 1) return; const a = amp * (1 - k); camera.position.x += Math.sin(t * 97) * a; camera.position.y += Math.cos(t * 83) * a; }
// ---------- KIT additions (Folge 15) ----------
// snow mound (hemisphere) e.g. over a buried car; set .scale yourself (x,y,z radius)
function makeSnowMound(parent = scene) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f4f8ff', { r: 0.95 })); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
// glass shards bursting from a list of world points along direction dir (call each frame)
function makeShards(points, per = 8) { const a = []; const m = new THREE.MeshStandardMaterial({ color: '#cfe9ff', roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.85 });
  points.forEach((p, j) => { for (let i = 0; i < per; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.12), m); s.visible = false; scene.add(s); s.userData = { p, k: j * per + i }; a.push(s); } }); return a; }
function shatter(arr, t, t0, dir, speed = 7) { arr.forEach((s) => { const k = t - t0; s.visible = k >= 0 && k < 2.2; if (!s.visible) return; const i = s.userData.k, p = s.userData.p;
  const v = V(dir.x * speed * (0.5 + rnd(i)) + (rnd(i + 1) - 0.5) * 3, 2 + rnd(i + 2) * 4, dir.z * speed * (0.5 + rnd(i + 3)) + (rnd(i + 4) - 0.5) * 3);
  s.position.set(p.x + v.x * k, Math.max(0.05, p.y + v.y * k - 4.9 * k * k), p.z + v.z * k); s.rotation.set(k * 9 * rnd(i + 5), k * 7, k * 11 * rnd(i + 6)); }); }
