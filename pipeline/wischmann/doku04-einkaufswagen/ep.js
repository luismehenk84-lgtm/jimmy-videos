// ================= DIE WISCHMANN-DOKU 04 – DER EINKAUFSWAGEN-STEHENLASSER =================
RED = new Set(['einkaufswagen-stehenlasser', 'einkaufswagenstehenlasser', '20', 'herde', '400', 'süden', 'mond', 'euro']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 19.25, GC = 21.6;
const CUT = { b: w(1, 0) - 0.1, c: w(2, 0) - 0.1, air: w(2, 5) - 0.1, mig: w(2, 7) - 0.1, moon: w(3, 0) - 0.15, back: w(4, 0) - 0.1, wm: 18.6, crowd: GC - 0.25, after: 24.4 };
const QC = ['#e3262f', '#1d6fd0', '#ffd21a', '#2f9a4a', '#f08a2a', '#7a3ab0', '#6b4a2e', '#e8e8e8', '#3fa0a8'];
// ---------- parking lot ----------
const lot = new THREE.Group(); scene.add(lot);
box(90, 0.04, 60, mat('#55585e', { r: 0.95 }), 0, 0.02, 4, lot).castShadow = false;
const LINE = mat('#f2f2f2');
for (const zr of [-3, 11]) for (let x = -27; x <= 27; x += 3) box(0.12, 0.05, 5, LINE, x, 0.045, zr, lot).castShadow = false;
// supermarket
const store = new THREE.Group(); lot.add(store);
box(44, 7, 12, mat('#f1efe8', { r: 0.9 }), 0, 3.5, -18, store); box(44.4, 0.8, 12.4, mat('#e3262f'), 0, 7.2, -18, store);
box(8, 3, 0.1, mat('#9fc3dc', { r: 0.1, m: 0.3 }), 0, 1.5, -11.95, store);
for (let x = -18; x <= 18; x += 6) if (Math.abs(x) > 5) box(4, 2.2, 0.1, mat('#9fc3dc', { r: 0.1, m: 0.3 }), x, 2.0, -11.95, store);
const smTex = canvasTex(1024, 160, (g) => { g.fillStyle = '#e3262f'; g.fillRect(0, 0, 1024, 160); g.fillStyle = '#fff'; g.font = '900 110px IN'; g.textAlign = 'center'; g.fillText('SUPERMARKT', 512, 120); });
plane(16, 2.5, smTex, 0, 5.3, -11.9, 0, store);
// loading ramp where Wischmann stands
box(6, 1.0, 4, mat('#9a9ea6', { r: 0.9 }), 13, 0.5, -10, store); for (const x of [10.1, 15.9]) box(0.06, 1.0, 4, mat('#ffd21a'), x, 1.5, -10, store);
// cart shelter ("Wagenhäuschen")
const shel = new THREE.Group(); lot.add(shel); shel.position.set(16, 0, 2);
box(3, 0.15, 7, mat('#2a4a8a'), 0, 2.4, 0, shel); for (const x of [-1.4, 1.4]) for (const z of [-3.4, 3.4]) cyl(0.06, 0.06, 2.4, mat('#888', { m: 0.6 }), x, 1.2, z, shel, 6);
const shTex = canvasTex(512, 128, (g) => { g.fillStyle = '#2a4a8a'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('🛒 WAGENBOX', 256, 88); });
plane(3, 0.75, shTex, 0, 2.9, 3.52, 0, shel);
// trees around
const TREES = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); scene.add(g); cyl(0.2, 0.25, 1.6, mat('#6b4a2e'), 0, 0.8, 0, g, 6); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + rnd(i) * 0.6, 0), mat(['#3f8a3a', '#4f9a3f', '#2f7a3a'][i % 3], { flat: true })); c.position.y = 2.6; g.add(c);
  const a = i / 26 * Math.PI * 2; g.position.set(i < 13 ? -46 + rnd(i) * 4 : 46 + rnd(i) * 4, 0, -10 + (i % 13) * 4.5); TREES.push(g); }
// ---------- carts ----------
const METAL = mat('#c4c8ce', { m: 0.8, r: 0.3 }), CRED = mat('#e3262f', { r: 0.5 });
function makeCart(parent = scene) {
  const g = new THREE.Group(); parent.add(g);
  const b = new THREE.Group(); g.add(b); b.position.y = 0.55;
  box(0.6, 0.03, 0.9, METAL, 0, 0, 0, b);
  for (const x of [-0.3, 0.3]) for (let k = 0; k < 4; k++) box(0.02, 0.45, 0.02, METAL, x, 0.22, -0.42 + k * 0.28, b);
  for (const x of [-0.3, 0.3]) for (const y of [0.15, 0.44]) box(0.02, 0.02, 0.9, METAL, x, y, 0, b);
  for (const z of [-0.45, 0.45]) { box(0.6, 0.02, 0.02, METAL, 0, 0.44, z, b); box(0.6, 0.02, 0.02, METAL, 0, 0.15, z, b); for (let k = 0; k < 4; k++) box(0.02, 0.45, 0.02, METAL, -0.27 + k * 0.18, 0.22, z, b); }
  box(0.66, 0.06, 0.06, CRED, 0, 0.58, -0.6, b); box(0.03, 0.1, 0.22, METAL, -0.3, 0.5, -0.52, b); box(0.03, 0.1, 0.22, METAL, 0.3, 0.5, -0.52, b);
  g.coin = cyl(0.05, 0.05, 0.015, mat('#e0b33a', { m: 0.9, r: 0.25 }), 0.2, 0.58, -0.56, b, 14); g.coin.rotation.x = Math.PI / 2;
  box(0.08, 0.12, 0.1, mat('#ffd21a'), 0.2, 0.58, -0.6, b); // coin lock
  for (const x of [-0.25, 0.25]) for (const z of [-0.38, 0.38]) { box(0.02, 0.5, 0.02, METAL, x, 0.3, z, g); const wl = cyl(0.07, 0.07, 0.04, mat('#222'), x, 0.07, z, g, 10); wl.rotation.z = Math.PI / 2; }
  return g;
}
const hero = makeCart();
const shelCarts = []; for (let i = 0; i < 5; i++) { const c = makeCart(shel); c.position.set(0, 0, -2.4 + i * 0.35); shelCarts.push(c); }
// herd (instanced)
const NH = 400;
const hBask = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.45, 0.9), new THREE.MeshStandardMaterial({ color: '#c4c8ce', metalness: 0.8, roughness: 0.35, transparent: true, opacity: 0.85 }), NH);
const hHand = new THREE.InstancedMesh(new THREE.BoxGeometry(0.66, 0.06, 0.06), CRED, NH);
const hLegs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.55, 0.5, 0.8), new THREE.MeshStandardMaterial({ color: '#888c92', metalness: 0.7, roughness: 0.4, transparent: true, opacity: 0.35 }), NH);
[hBask, hHand, hLegs].forEach(m => { m.castShadow = true; scene.add(m); m.frustumCulled = false; });
const HOME = [], CL = []; for (let i = 0; i < NH; i++) { { let hx = -34 + rnd(i * 1.3) * 68, hz = -9 + rnd(i * 2.7) * 34; if (Math.hypot(hx - 2, hz - 13) < 6) hx -= 14; HOME.push([hx, hz]); } const r = Math.sqrt(i + 1) * 0.62, a = i * 2.39996; CL.push([-3.6 + Math.cos(a) * r * 1.3, 6 + Math.sin(a) * r * 0.9 - r * 0.6]); }
const HERO0 = V(-3.6, 0, 8.5);
const tG = w(2, 0), tH = w(2, 3), tM = w(2, 8); // appear, gather, migrate
function herdPos(i, t) {
  const [hx, hz] = HOME[i], [cx, cz] = CL[i];
  const kg = ease((t - tH - rnd(i + 9) * 0.5) / 1.2);
  let x = lerp(hx, cx, kg), z = lerp(hz, cz, kg);
  const m = Math.max(0, t - tM - rnd(i + 4) * 0.2); z += m * m * 1.6 + m * 2.5; x += Math.sin(t * 3 + i) * 0.08 * Math.min(1, m);
  return [x, z, kg];
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Euler();
function updHerd(t, vis) {
  [hBask, hHand, hLegs].forEach(m => m.visible = vis); if (!vis) return;
  for (let i = 0; i < NH; i++) { const [x, z, kg] = herdPos(i, t); const sc = Math.max(0.001, eob((t - tG - rnd(i * 5.1) * 1.4) / 0.3));
    const [hx, hz] = HOME[i]; const yaw = kg < 1 ? lerp(rnd(i) * 6.28, 0, kg) : 0; const bob = t > tM ? Math.abs(Math.sin(t * 9 + i)) * 0.04 : 0;
    _q.setFromEuler(_e.set(0, yaw, t > tM ? Math.sin(t * 7 + i) * 0.05 : 0)); _s.setScalar(sc);
    const put = (m, oy, oz) => { _p.set(0, oy, oz).applyQuaternion(_q).multiplyScalar(sc).add(V(x, bob, z)); _m.compose(_p, _q, _s); m.setMatrixAt(i, _m); };
    put(hBask, 0.78, 0); put(hHand, 1.13, -0.6); put(hLegs, 0.3, 0); }
  [hBask, hHand, hLegs].forEach(m => m.instanceMatrix.needsUpdate = true);
}
const dust = makePuffs(14, '#b8ad9a');
// ---------- the Stehenlasser + his car ----------
function makeCar(c) {
  const g = new THREE.Group(); scene.add(g); const bm = mat(c, { r: 0.4, m: 0.4 });
  box(4.0, 0.7, 1.75, bm, 0, 0.6, 0, g); box(2.2, 0.6, 1.6, mat('#1c2a3a', { r: 0.1, m: 0.4 }), -0.3, 1.2, 0, g); box(2.3, 0.08, 1.64, bm, -0.3, 1.52, 0, g);
  for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const wl = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 10); wl.rotation.x = Math.PI / 2; }
  return g;
}
const car = makeCar('#1d6fd0'); const CARP = V(-6.2, 0, 11);
const parked = []; [[-12, 11], [-15, 11], [-9, -3], [-3, -3], [6, -3], [12, -3], [-18, 11]].forEach(([x, z], i) => { const c = makeCar(QC[(i * 3) % QC.length]); c.position.set(x, 0, z); c.rotation.y = Math.PI / 2 + (i % 2) * Math.PI; parked.push(c); });
const guy = person({ shirt: '#2f9a4a', pants: '#3a4a6a', cap: '#e3262f', shoes: '#fafafa', belly: 0.08 }); guy.g.rotation.order = 'YXZ';
const bag = box(0.35, 0.4, 0.2, mat('#f4e3c0'), 0, -0.85, 0.05, guy.arms[1]);
const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), new THREE.MeshStandardMaterial({ color: '#dff2ff', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.32 })); helmet.position.y = 0.02; guy.head.add(helmet);
const tank = box(0.45, 0.6, 0.22, mat('#f4f4f4'), 0, 0.36, -0.28, guy.torso);
const hcoin = cyl(0.07, 0.07, 0.02, mat('#e0b33a', { m: 0.9, r: 0.2, e: '#5a4000', ei: 0.4 }), 0, -0.78, 0.06, guy.arms[1], 14); hcoin.rotation.x = Math.PI / 2;
// shoppers (crowd gesture)
const SHOP = []; [[-9, 4], [-1, 3.2], [2.5, 5.5], [-11, 7], [5.5, 2], [-6, 1.5], [8, 6], [-14, 3], [1, 0], [10.5, 3]].forEach(([x, z], i) => {
  const p = person({ shirt: QC[(i + 2) % QC.length], pants: ['#333', '#2a3a5a', '#5a4a3a'][i % 3], comb: ['#3a2a1c', '#111', '#c9a06a', '#888'][i % 4], glasses: i % 3 === 1, cap: i % 4 === 2 ? QC[i % QC.length] : null }); p.g.rotation.order = 'YXZ'; SHOP.push({ p, x, z, ph: rnd(i + 20) }); });
// measuring tape (20 m) on the ground
const tape = []; for (let i = 0; i < 20; i++) { const d = box(0.6, 0.05, 0.12, mat('#ffd21a', { e: '#ffd21a', ei: 0.3 }), 0, 0.06, 0, scene); d.castShadow = false; tape.push(d); }
// ---------- the moon ----------
const MO = V(0, 4000, 0);
const moon = new THREE.Group(); moon.position.copy(MO); scene.add(moon);
const mg = new THREE.Mesh(new THREE.IcosahedronGeometry(220, 5), mat('#a7a7a2', { r: 1, flat: true })); mg.position.y = -220; mg.receiveShadow = true; moon.add(mg);
for (let i = 0; i < 26; i++) { const r = 0.8 + rnd(i) * 3; const cr = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.18, 5, 24), mat('#8d8d88', { r: 1 })); cr.rotation.x = -Math.PI / 2; cr.scale.z = 0.5; cr.position.set((rnd(i + 1) - 0.5) * 60, 0.0, -rnd(i + 2) * 50 + 8); cr.position.y = -(cr.position.x ** 2 + cr.position.z ** 2) / 440 - 0.05; moon.add(cr);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(r, 20), mat('#7e7e79', { r: 1 })); fl.rotation.x = -Math.PI / 2; fl.position.copy(cr.position); fl.position.y += 0.06; moon.add(fl); }
const mearth = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), new THREE.MeshBasicMaterial({ color: '#3a78d8', fog: false })); mearth.position.set(-22, 34, -110); moon.add(mearth);
for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(3 + rnd(i) * 2, 10, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? '#3f9a4a' : '#ffffff', fog: false })); const d = V(rnd(i) - 0.5, rnd(i + 1) - 0.5, 1).normalize().multiplyScalar(7.2); c.position.copy(mearth.position).add(d); c.scale.set(1, 0.5, 0.3); moon.add(c); }
const flagG = new THREE.Group(); moon.add(flagG); flagG.position.set(3.5, 0, -4); cyl(0.03, 0.03, 2.2, mat('#ddd', { m: 0.6 }), 0, 1.1, 0, flagG, 6);
const fTex = canvasTex(256, 160, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#e3262f'; g.font = '900 90px IN'; g.textAlign = 'center'; g.fillText('🛒', 128, 115); });
plane(1.0, 0.62, fTex, 0.5, 1.85, 0, 0, flagG);
const moonCart = makeCart(moon);
const mdust = makePuffs(12, '#cfcfc8');

// ---------- Wischmann on the loading ramp ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(13, 1.0, -10);
const CAMW = V(11.2, 2.45, -4.2);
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
  const onMoon = (t >= CUT.moon && t < CUT.back) || t >= CUT.after;
  if (onMoon) { setSky('#000000', '#03030a', '#0a0a14'); hemi.intensity = 0.5; sun.intensity = 3.2; grass.visible = false; placeStars(camera.position, 600, 1); scene.fog.near = 400; scene.fog.far = 900;
    sun.target.position.copy(MO); sun.position.copy(MO).add(V(14, 18, 10)); }
  else { setSky('#7fa8d6', '#bcd3ea', '#e6eef6'); hemi.intensity = 1.5; sun.intensity = 2.0; grass.visible = true; stars.visible = false; scene.fog.near = 45; scene.fog.far = 160;
    sun.target.position.set(-2, 0, 6); sun.position.set(8, 24, 18); }
  // ---- guy + car ----
  toScene(guy); guy.g.visible = true; helmet.visible = tank.visible = false; hcoin.visible = false; bag.visible = false; hero.visible = true;
  car.position.copy(CARP); car.rotation.y = Math.PI / 2; car.visible = true;
  const tLet = 2.6, tLook = w(1, 0), tGo = w(1, 4) + 0.25, tDrive = tGo + 0.6;
  if (t < tLet) { // pushing the cart to his car
    const k = t / tLet; const z = lerp(1.0, HERO0.z, ease(k)); hero.position.set(HERO0.x, 0, z + 0.0); hero.rotation.y = 0;
    stand(guy, HERO0.x, z - 1.0, 0); walk(guy, t); guy.arms[0].rotation.set(-1.2, 0, 0); guy.arms[1].rotation.set(-1.2, 0, 0);
  } else if (t < CUT.c) {
    hero.position.copy(HERO0); hero.rotation.y = 0;
    let gx = HERO0.x, gz = HERO0.z - 1.0, ry = 0;
    if (t < tLook) { const k = ease((t - tLet) / 1.2); gx = lerp(HERO0.x, CARP.x + 1.3, k); gz = lerp(HERO0.z - 1.0, CARP.z - 2.0, k); ry = -1.2; }
    else { gx = CARP.x + 1.3; gz = CARP.z - 2.0; ry = 0.4; }
    stand(guy, gx, gz, ry, t < tGo); if (t < tLook && t > tLet + 0.1) walk(guy, t);
    bag.visible = true; guy.arms[1].rotation.set(-0.2, 0, 0);
    if (t >= tLook && t < tGo) { guy.head.rotation.y = 0.9; // looks at the shelter
      if (t > w(1, 4) - 0.1) { guy.head.rotation.y = 0.2; guy.arms[0].rotation.set(-1.2, 0, -0.6 + Math.sin(t * 14) * 0.4); } } // waves it off
    if (t > tDrive) { const k = t - tDrive; car.position.z = CARP.z + k * k * 6; }
  } else if (t < CUT.back) { guy.g.visible = false; if (t >= CUT.c) car.visible = false; }
  else if (t < CUT.after) { // comes back for his euro, cart is gone
    car.visible = false; hero.visible = false; const k = ease((t - CUT.back) / 1.4);
    stand(guy, lerp(HERO0.x - 3, HERO0.x, k), HERO0.z - 0.4, lerp(1.4, 0.6, k)); if (k < 1) walk(guy, t);
    if (k >= 1) { guy.head.rotation.y = Math.sin(t * 2.4) * 0.7; guy.arms[1].rotation.set(-1.4, 0, 0.2); guy.arms[0].rotation.set(-0.2, 0, -0.4); }
  }
  if (t >= CUT.c && t < CUT.back) { // hero cart leads the herd
    const m = Math.max(0, t - tM); hero.position.set(HERO0.x, Math.abs(Math.sin(t * 9)) * 0.04 * Math.min(1, m), HERO0.z + m * m * 1.6 + m * 2.5); hero.rotation.y = 0;
  }
  // moon: guy in a space helmet collects his euro
  moonCart.visible = onMoon; flagG.visible = onMoon;
  if (onMoon) {
    if (t < CUT.back) { const k = (t - w(3, 1)) ; const y = k < 0 ? 30 * Math.pow(-k, 1.4) + 0.0 : 0; moonCart.position.set(0, y, 0); moonCart.rotation.set(k < 0 ? -k * 2 : 0, 0.5, k < 0 ? -k * 1.4 : 0); puff(mdust, t, 999, MO, 1); guy.g.visible = false; }
    else { moonCart.position.set(0, 0, 0); moonCart.rotation.set(0, 0.5, 0); puff(mdust, t, 999, MO, 1);
      moon.add(guy.g); helmet.visible = tank.visible = true; const k = ease((t - CUT.after) / 2.2);
      const gx = lerp(-3.5, -0.55, k), gz = lerp(2.5, -0.55, k); stand(guy, gx, gz, 2.3); guy.g.position.y = 0.05 + (k < 1 ? Math.abs(Math.sin(t * 4)) * 0.35 : 0);
      if (k < 1) walk(guy, t * 0.6);
      const tE = w(5, 3) - 0.3; moonCart.coin.visible = t < tE;
      if (t >= tE - 0.6 && t < tE) guy.arms[1].rotation.set(-1.3, 0, 0);
      if (t >= tE) { hcoin.visible = true; const e = eob((t - tE) / 0.4); guy.arms[1].rotation.set(lerp(-1.3, -2.9, e), 0, 0.2); guy.g.rotation.y = lerp(2.3, 0.6, ease((t - tE) / 0.6)); }
    }
  } else { moonCart.coin.visible = true; puff(mdust, t, 999, MO, 1); }
  // ---- herd ----
  updHerd(t, t >= tG && t < CUT.back && !onMoon);
  const mm = t - tM; puff(dust, t, mm > 0 ? tM + Math.floor(mm / 0.8) * 0.8 : 999, V(-3.6, 0.2, 8 + Math.max(0, mm) * (2.5 + mm * 1.6) - 2), 4);
  // shelter carts stay home
  // ---- measuring tape ----
  const tapeOn = t >= w(1, 2) - 0.2 && t < w(1, 4) + 0.6; tape.forEach((d, i) => { const k = clamp((t - w(1, 2) + 0.2) * 2.4 - i * 0.1); d.visible = tapeOn && k > 0; const a = V(HERO0.x + 0.6, 0, HERO0.z), b = V(shel.position.x - 1.6, 0, shel.position.z + 3.4); const p = a.clone().lerp(b, (i + 0.5) / 20); d.position.set(p.x, 0.06, p.z); d.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); });
  // ---- shoppers ----
  SHOP.forEach((s, i) => { const vis = t >= CUT.back && t < CUT.after; stand(s.p, s.x, s.z, Math.atan2(4 - s.x, 22 - s.z) + (rnd(i) - 0.5) * 0.3, vis);
    if (!vis) return; if (t >= CUT.crowd) gestureOn(s.p, t, GC + s.ph * 0.08, false); else { s.p.head.rotation.y = Math.atan2(HERO0.x - s.x, HERO0.z - s.z) * 0.5; } });
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.back && t < CUT.after; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  if (t >= CUT.crowd) wm.g.rotation.y = wmFace;
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  const H = HERO0;
  if (t < 2.2) shot(t, [[0, [4.5, 1.1, 14.5], [-3.6, 0.8, 5], 38], [2.2, [3.2, 1.0, 13.5], [-3.6, 0.8, 7.5], 36]]);
  else if (t < CUT.b) shot(t, [[2.2, [1.2, 1.3, 12.8], [-4.2, 0.9, 8.6], 40], [CUT.b, [0.4, 1.2, 12.6], [-4.4, 0.9, 9.0], 36]]);
  else if (t < w(1, 4) - 0.15) shot(t, [[CUT.b, [-10, 6, 15], [6, 0.5, 4], 50], [w(1, 4), [-9, 5.5, 14], [6, 0.5, 4], 48]]);
  else if (t < CUT.c) shot(t, [[w(1, 4), [-1.2, 1.7, 11.0], [-4.9, 1.3, 9.0], 42], [CUT.c, [-1.4, 1.6, 11.6], [-5.0, 1.1, 9.4], 38]]);
  else if (t < CUT.air) shot(t, [[CUT.c, [2.5, 0.7, 13], [-3.6, 0.7, 7], 42], [CUT.air, [1.5, 0.9, 13.5], [-3.6, 0.8, 6.5], 40]]);
  else if (t < CUT.mig) shot(t, [[CUT.air, [-3.6, 26, 26], [-3.6, 0, 4], 50], [CUT.mig, [-3.6, 34, 30], [-3.6, 0, 6], 50]]);
  else if (t < CUT.moon) { const fz = 8.5 + Math.max(0, t - tM) * (2.5 + Math.max(0, t - tM) * 1.6); shot(t, [[CUT.mig, [10, 4.5, 27], [-3.6, 0.8, fz - 5], 46], [CUT.moon, [10, 4.0, 28], [-3.6, 0.8, 20], 46]]); camera.lookAt(-3.6, 0.5, Math.min(24, fz - 5)); }
  else if (t < CUT.back) shot(t, [[CUT.moon, P(MO, 3.4, 1.3, 4.2), P(MO, 0, 1.8, 0), 46], [CUT.back, P(MO, 2.8, 1.1, 3.4), P(MO, -0.3, 0.7, 0), 42]]);
  else if (t < CUT.wm) shot(t, [[CUT.back, [1.5, 1.4, 14.5], [H.x - 1, 1.1, H.z - 0.4], 38], [CUT.wm, [1.0, 1.4, 13.5], [H.x - 0.5, 1.2, H.z - 0.4], 34]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.3, CAMW.y, CAMW.z + 0.6], [WP.x, WP.y + 1.3, WP.z], 40], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.4, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z + 0.3], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [4, 3.2, 22], [-1, 1.2, 3], 46], [CUT.after, [4, 3.0, 21], [-1, 1.2, 3], 44]]);
  else shot(t, [[CUT.after, P(MO, 4.5, 1.6, 5.0), P(MO, -1.2, 1.0, 0), 42], [w(5, 3) - 0.4, P(MO, 2.8, 1.5, 3.2), P(MO, -0.4, 1.2, -0.3), 38], [TOT, P(MO, 2.4, 1.6, 2.6), P(MO, -0.4, 1.4, -0.4), 34]]);
  if (onMoon && t < CUT.back) camShake(t, w(3, 1), 0.12, 0.6);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Einkaufswagen-Stehenlasser</div><div class="l">Carrus relinquens</div><div class="h">LEBENSRAUM: PARKPLATZ · WEG ZUR BOX: NEIN</div></div>`);
  if (t >= w(1, 2) && t < w(1, 4)) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a">📏 20 m</div>`);
  if (t >= w(1, 4) && t < CUT.c) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#e3262f;color:#fff">🥵 viel zu weit</div>`);
  if (t >= w(2, 3) && t < CUT.air) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px">🐃 Herdentrieb erwacht</div>`);
  if (t >= CUT.air && t < CUT.mig + 0.2) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:40px;background:#ffd21a">🛒 × 400</div>`);
  if (t >= CUT.mig + 0.2 && t < CUT.moon) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px">🧭 Wanderung nach Süden</div>`);
  if (t >= w(3, 1) && t < CUT.back) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#111;color:#ffd21a">🌕 384.400 km entfernt</div>`);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= w(5, 3) - 0.3 && t < TOT) o.h.push(`<div class="tag" style="left:60px;top:930px;font-size:38px;background:#e0b33a;color:#111">🪙 1 € · Mission erfüllt</div>`);
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, w(1, 4) - 0.15, CUT.c, CUT.air, CUT.mig, CUT.moon, CUT.back, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
