// ================= EPISODE 077: Jimmy will nur Kaugummi holen (Nebelschlussleuchte) =================
RED = new Set(['kaugummi', 'nebel', '40', 'aufsitzrasenmäher', '50', '20', '400', 'blinken', 'mittelalter', 'ritter', 'bauchtasche', 'ziege', 'kreidezeit', 't-rex', 'sicht', 'anzeige', 'lakritz', 'buchstaben']);
const HOOK = L[1], JNIMMT = 9.0, TEMPO = 16.7, SONST = 17.84, JKLEBT = 23.44, ALLE = 27.92, EXAKT = 31.74, NACH = 35.54, MITTEL = 36.68,
  FS = 40.98, BAUCH = 42.86, ZIEGE = 46.78, KREIDE = 50.72, TREX = 51.92, MIT = 54.16, BEST = 56.72, FOTO = 60.22, LAK = 65.76;

// ================= SETS =================
// --- Unterwamberg (kit village group) ---
house(-14, 10, '#efe3c9', '#8a3a2e'); house(-25, 10.5, '#e9e4d8', '#a33b2b'); house(8, 10.5, '#e4ecef', '#45505e'); house(52, 10.5, '#efe6e0', '#a33b2b');
house(-4, -11, '#ece4d4', '#6a4033', Math.PI); house(14, -11, '#f3efe6', '#a33b2b', Math.PI); house(30, -11, '#e8e0d0', '#45505e', Math.PI);
[[-6, 15], [2, 15], [-20, 16], [18, 16], [-30, -12], [44, -12], [0, -17]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.5));
// gas station "TANKE" at x=36
const tanke = new THREE.Group(); village.add(tanke); tanke.position.set(36, 0, 9);
{ const wm = mat('#f2f2f2'), rm = mat('#e3262f');
  box(6, 3.2, 4, wm, 0, 1.6, 2.5, tanke); box(0.06, 1.6, 2.6, mat('#2a3550', { r: 0.2 }), 0, 1.3, 0.48, tanke).rotation.y = Math.PI / 2;
  box(8, 0.4, 5, rm, 0, 4.2, -2.2, tanke); for (const x of [-3.5, 3.5]) cyl(0.12, 0.12, 4.0, wm, x, 2.0, -3.8, tanke, 8);
  for (const x of [-1.2, 1.2]) { box(0.5, 1.4, 0.4, rm, x, 0.7, -2.6, tanke); box(0.3, 0.3, 0.05, mat('#111'), x, 1.1, -2.82, tanke); }
  const st = canvasTex(512, 128, (g) => { g.fillStyle = '#e3262f'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 86px IN'; g.textAlign = 'center'; g.fillText('TANKE', 256, 98); });
  plane(4.6, 1.1, st, 0, 4.2, -4.71, Math.PI, tanke); }
const lakritzSign = canvasTex(256, 160, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 160); g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 150); g.fillStyle = '#111'; g.font = '900 40px IN'; g.textAlign = 'center'; g.fillText('NUR NOCH', 128, 66); g.fillText('LAKRITZ', 128, 122); });
plane(1.3, 0.8, lakritzSign, 36 + 1.6, 1.6, 9 + 0.46, Math.PI, village);

// --- Mittelalter ---
const medSet = new THREE.Group(); scene.add(medSet);
{ const stone = mat('#8d8579', { flat: true }), dk = mat('#5a5048');
  box(90, 0.05, 6, mat('#7a7064', { r: 1 }), 0, 0.03, 0, medSet).castShadow = false;
  for (let i = 0; i < 60; i++) box(0.5 + rnd(i) * 0.5, 0.06, 0.4, mat(rnd(i + 2) > 0.5 ? '#6a6156' : '#8a8073'), -40 + i * 1.4, 0.04, (rnd(i + 5) - 0.5) * 5, medSet).castShadow = false;
  box(90, 6, 1.4, stone, 0, 3, -15, medSet); for (let i = 0; i < 45; i++) box(1.0, 0.9, 1.4, stone, -44 + i * 2, 6.45, -15, medSet);
  for (const x of [-12, 12]) { cyl(2.4, 2.6, 10, stone, x, 5, -15, medSet, 10); const r = new THREE.Mesh(new THREE.ConeGeometry(3.0, 3.5, 10), mat('#3e4a7a', { flat: true })); r.position.set(x, 11.7, -15); medSet.add(r); }
  box(5, 5, 1.6, dk, 0, 2.5, -14.9, medSet);
  const ban = canvasTex(128, 256, (g) => { g.fillStyle = '#b02a2a'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#ffd21a'; g.fillRect(52, 30, 24, 180); g.fillRect(20, 80, 88, 24); });
  for (const x of [-6, 6, -24, 24]) plane(1.4, 2.8, ban, x, 3.8, -14.25, 0, medSet);
  for (const [x, c] of [[-18, '#e9dcc0'], [-7, '#efe2c6'], [5, '#e4d6b8'], [17, '#ecdcc0']]) { const h = house(x, 11, c, '#5a3420', 0, 7, 6, 3.6, medSet); for (const bx of [-3, -1, 1, 3]) box(0.18, 3.6, 0.1, mat('#4a2e1c'), bx, 1.8, -3.04, h); box(7, 0.18, 0.1, mat('#4a2e1c'), 0, 1.8, -3.04, h); }
  for (const x of [-10, 10]) { cyl(0.06, 0.08, 2.4, mat('#4a2e1c'), x, 1.2, 4.6, medSet, 6); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffa030', transparent: true, depthWrite: false, toneMapped: false })); s.position.set(x, 2.55, 4.6); s.scale.setScalar(1.4); medSet.add(s); }
  // hay cart
  const cart = new THREE.Group(); medSet.add(cart); cart.position.set(-6, 0, 5.5); box(2.6, 0.2, 1.4, mat('#6b4628'), 0, 0.7, 0, cart); box(2.2, 0.9, 1.2, mat('#d8b850', { flat: true }), 0, 1.25, 0, cart);
  for (const x of [-0.9, 0.9]) { const w = cyl(0.5, 0.5, 0.1, mat('#5a3a22'), x, 0.5, 0.75, cart, 10); w.rotation.x = Math.PI / 2; } }

// --- Kreidezeit ---
const dinoSet = new THREE.Group(); scene.add(dinoSet);
{ const volc = new THREE.Mesh(new THREE.ConeGeometry(28, 32, 9, 1, true), mat('#5b4a3e', { flat: true })); volc.position.set(-20, 16, -80); dinoSet.add(volc);
  const lava = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff5a1a', transparent: true, depthWrite: false, toneMapped: false })); lava.position.set(-20, 34, -80); lava.scale.setScalar(22); dinoSet.add(lava);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(4 + i, 0), mat('#4a4440', { flat: true, t: 0.8 })); s.position.set(-20 + i * 3, 36 + i * 6, -80 - i * 2); dinoSet.add(s); }
  box(120, 0.05, 5, mat('#a08a5a', { r: 1 }), 0, 0.03, 0, dinoSet).castShadow = false;
  const palm = (x, z, h) => { const g = new THREE.Group(); g.position.set(x, 0, z); dinoSet.add(g); const tr = cyl(0.25, 0.35, h, mat('#7a5a32', { flat: true }), 0, h / 2, 0, g, 6); tr.rotation.z = 0.08;
    for (let k = 0; k < 6; k++) { const l = box(3.2, 0.08, 0.7, mat('#3f8a2a', { flat: true }), 0, 0, 0, g); const a = k / 6 * Math.PI * 2; l.position.set(Math.cos(a) * 1.4 + 0.3, h + 0.1, Math.sin(a) * 1.4); l.rotation.set(0, -a, -0.35); } };
  [[-18, 9, 7], [-6, 12, 9], [6, 9, 6], [20, 11, 8], [32, 9, 7], [-26, -10, 8], [-8, -12, 9], [12, -10, 7], [28, -13, 9], [44, 10, 8]].forEach(([x, z, h]) => palm(x, z, h));
  for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.8 + rnd(i) * 0.8, 1.4, 6), mat('#4f9a32', { flat: true })); f.position.set(-50 + rnd(i + 1) * 110, 0.6, (rnd(i + 2) > 0.5 ? 1 : -1) * (4 + rnd(i + 3) * 10)); dinoSet.add(f); }
  for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 + rnd(i) * 1.2, 0), mat('#7a7066', { flat: true })); r.position.set(-40 + i * 10 + rnd(i) * 4, 0.3, (i % 2 ? 1 : -1) * (5 + rnd(i + 9) * 6)); dinoSet.add(r); } }

// ================= PROPS =================
// riding mower, front +x
function makeMower() {
  const g = new THREE.Group(); scene.add(g); const green = mat('#2f8a3a', { r: 0.45, m: 0.2 }), dk = mat('#222', { r: 0.8 }), yel = mat('#f2c21a', { r: 0.5 });
  box(2.0, 0.45, 1.0, green, -0.1, 0.72, 0, g); const hood = box(1.0, 0.5, 0.95, green, 0.85, 0.85, 0, g); hood.rotation.z = -0.18;
  box(0.08, 0.2, 0.7, mat('#ffffee', { e: '#ffffcc', ei: 0.6 }), 1.36, 0.85, 0, g);
  box(1.7, 0.14, 1.5, dk, 0.1, 0.32, 0, g); box(1.72, 0.05, 1.52, yel, 0.1, 0.4, 0, g);
  box(0.55, 0.14, 0.6, dk, -0.55, 1.02, 0, g); box(0.12, 0.6, 0.6, dk, -0.85, 1.35, 0, g);
  const col = cyl(0.03, 0.03, 0.7, dk, 0.25, 1.3, 0, g, 6); col.rotation.z = 0.55;
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 6, 18), dk); sw.position.set(0.08, 1.6, 0); sw.rotation.set(Math.PI / 2, 0.55, 0); g.add(sw);
  const wheels = [];
  for (const [x, r] of [[-0.65, 0.42], [0.85, 0.27]]) for (const z of [-0.62, 0.62]) { const w = cyl(r, r, 0.28, mat('#151515'), x, r, z, g, 14); w.rotation.x = Math.PI / 2; wheels.push(w); cyl(r * 0.5, r * 0.5, 0.29, yel, x, r, z, g, 10).rotation.x = Math.PI / 2; }
  // the light wall: 400 bicycle rear lights (20 x 20)
  const board = new THREE.Group(); g.add(board); board.position.set(-1.15, 0, 0);
  cyl(0.05, 0.05, 2.6, mat('#9aa2ab', { m: 0.5 }), 0, 1.3, 0, board, 6);
  box(0.12, 2.3, 2.3, mat('#1a1a1a'), -0.05, 2.65, 0, board);
  const lt = canvasTex(512, 512, () => { });
  const lm = new THREE.MeshBasicMaterial({ map: lt, toneMapped: false, transparent: true });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), lm); front.position.set(-0.12, 2.65, 0); front.rotation.y = -Math.PI / 2; board.add(front);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff2020', transparent: true, depthWrite: false, toneMapped: false, fog: false })); glow.position.set(-0.5, 2.65, 0); glow.scale.setScalar(4.5); glow.material.opacity = 0.75; board.add(glow);
  let drawn = -1;
  const lights = (n, on) => { const key = n * 2 + (on ? 1 : 0); if (key === drawn) return; drawn = key; const { g: c } = lt.userData; c.clearRect(0, 0, 512, 512); c.fillStyle = '#151515'; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 400; i++) { const x = 13 + (i % 20) * 24.6, y = 13 + Math.floor(i / 20) * 24.6; c.fillStyle = i < n ? (on ? '#ff2a2a' : '#5a1010') : '#2a2a2a'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); if (i < n && on) { c.fillStyle = '#ffd0d0'; c.beginPath(); c.arc(x - 2, y - 2, 3, 0, 7); c.fill(); } }
    lt.needsUpdate = true; };
  lights(0, false);
  return { g, wheels, board, glow, lights };
}
const mw = makeMower();

function makeKnight() {
  const k = person({ shirt: '#a9b1ba', pants: '#8b939c', shoes: '#4a4f55', sleeve: '#a9b1ba' }); const metal = mat('#c4ccd4', { r: 0.3, m: 0.7 });
  cyl(0.3, 0.29, 0.56, metal, 0, 0.06, 0, k.head, 14); box(0.34, 0.045, 0.03, mat('#111'), 0, 0.07, 0.29, k.head); box(0.05, 0.32, 0.5, mat('#c41f2c'), 0, 0.45, -0.05, k.head);
  box(0.52, 0.66, 0.02, mat('#f2ead8'), 0, 0.34, 0.175, k.torso); box(0.1, 0.5, 0.025, mat('#b02a2a'), 0, 0.36, 0.18, k.torso); box(0.36, 0.1, 0.025, mat('#b02a2a'), 0, 0.46, 0.18, k.torso);
  const sh = box(0.06, 0.72, 0.55, mat('#3e4a7a'), -0.12, -0.45, 0.12, k.arms[0]);
  const scroll = new THREE.Group(); k.arms[1].add(scroll); scroll.position.set(0, -0.72, 0.12); box(0.36, 0.46, 0.02, mat('#f0e2b8'), 0, 0, 0.05, scroll); cyl(0.03, 0.03, 0.42, mat('#d8c898'), 0, 0.24, 0.05, scroll, 6).rotation.z = Math.PI / 2;
  const quill = box(0.02, 0.36, 0.06, mat('#ffffff'), 0.15, 0.1, 0.12, scroll); quill.rotation.z = -0.5;
  return Object.assign(k, { scroll });
}
const knight = makeKnight();

function makeGoat() {
  const g = new THREE.Group(); scene.add(g); const w = mat('#f2efe8'), d = mat('#3a3330');
  box(0.9, 0.45, 0.42, w, 0, 0.72, 0, g); for (const x of [-0.32, 0.32]) for (const z of [-0.14, 0.14]) box(0.09, 0.5, 0.09, w, x, 0.25, z, g);
  const hd = new THREE.Group(); g.add(hd); hd.position.set(0.5, 1.05, 0); box(0.3, 0.26, 0.24, w, 0.08, 0, 0, hd); box(0.06, 0.16, 0.05, w, 0.18, -0.2, 0, hd);
  for (const z of [-0.07, 0.07]) { const h = box(0.04, 0.22, 0.04, d, -0.02, 0.2, z, hd); h.rotation.z = 0.5; box(0.04, 0.04, 0.02, mat('#111'), 0.15, 0.05, z * 1.75, hd); box(0.2, 0.05, 0.08, w, -0.05, 0.08, z * 2.6, hd); }
  return { g, hd };
}
const goat = makeGoat();

function makeRex() {
  const g = new THREE.Group(); scene.add(g); const gr = mat('#4f8a3a', { flat: true, r: 0.7 }), bel = mat('#c9c48a', { flat: true });
  const body = box(2.8, 1.7, 1.5, gr, 0, 3.0, 0, g); body.rotation.z = 0.28; box(2.0, 1.0, 1.3, bel, 0.3, 2.6, 0, g).rotation.z = 0.28;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.75, 4.2, 6), gr); tail.rotation.z = Math.PI / 2 + 0.25; tail.position.set(-3.0, 2.4, 0); tail.castShadow = true; g.add(tail);
  const head = new THREE.Group(); g.add(head); head.position.set(1.7, 4.3, 0);
  box(1.6, 0.9, 1.0, gr, 0.5, 0.15, 0, head); const jaw = new THREE.Group(); head.add(jaw); jaw.position.set(-0.1, -0.25, 0); box(1.4, 0.3, 0.9, gr, 0.6, -0.15, 0, jaw);
  for (let i = 0; i < 6; i++) { box(0.08, 0.18, 0.08, mat('#fff'), 0.05 + i * 0.22, -0.38, 0.42, head); box(0.08, 0.18, 0.08, mat('#fff'), 0.05 + i * 0.22, -0.38, -0.42, head); }
  for (const z of [-0.51, 0.51]) { box(0.18, 0.18, 0.02, mat('#ffe14a'), 0.3, 0.35, z, head); box(0.06, 0.16, 0.03, mat('#111'), 0.32, 0.35, z * 1.01, head); }
  const arms = []; for (const z of [-0.6, 0.6]) { const a = box(0.6, 0.18, 0.18, gr, 1.4, 3.1, z, g); a.rotation.z = -0.6; arms.push(a); }
  const legs = []; for (const z of [-0.55, 0.55]) { const l = new THREE.Group(); g.add(l); l.position.set(-0.3, 2.6, z); box(0.7, 1.6, 0.6, gr, 0, -0.6, 0, l); box(0.45, 1.3, 0.45, gr, 0.2, -1.9, 0, l); box(0.9, 0.2, 0.6, gr, 0.45, -2.5, 0, l); legs.push(l); }
  // its own rear fog light, mounted on the snout, red, facing forward
  const lamp = box(0.25, 0.35, 0.6, mat('#ff2020', { e: '#ff1010', ei: 2 }), 1.35, 0.75, 0, head);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ff2020', transparent: true, depthWrite: false, toneMapped: false })); glow.position.set(1.7, 0.75, 0); glow.scale.setScalar(5); head.add(glow);
  g.scale.setScalar(1.35);
  return { g, head, jaw, legs, glow };
}
const rex = makeRex();
const phone = box(0.08, 0.16, 0.02, mat('#111'), 0, -0.76, 0.1); const lak = box(0.06, 0.24, 0.06, mat('#111'), 0, -0.76, 0.1);

// ================= CAST =================
const jimmy = makeJimmy(); jimmy.arms[1].add(phone); jimmy.arms[1].add(lak);
const fogDust = makePuffs(14, '#ffffff');

const onMower = () => { mw.g.add(jimmy.g); sit(jimmy, -0.5, 1.1, 0, Math.PI / 2); jimmy.g.position.y = 1.1 - 0.88 + 0.1; jimmy.arms[0].rotation.set(-1.1, 0, 0.15); jimmy.arms[1].rotation.set(-1.1, 0, -0.15); };
const offMower = () => { toScene(jimmy); };
function spin(t, sp) { mw.wheels.forEach(w => w.rotation.y = -t * sp); }

function setWorld(which, fogNear, fogFar) {
  village.visible = road.visible = which === 'v'; medSet.visible = which === 'm'; dinoSet.visible = which === 'd';
  groundM.color.set(which === 'v' ? '#6a8a52' : which === 'm' ? '#6b6a3e' : '#7a8a3a');
  scene.fog.near = fogNear; scene.fog.far = fogFar;
}

function frame(t) {
  earth.visible = false; stars.visible = false; grass.visible = true; hemi.intensity = 1.4; sun.intensity = 2.2;
  if (goat.g.parent !== scene) scene.add(goat.g);
  mw.g.visible = true; mw.g.position.set(0, 0, 0); mw.g.rotation.set(0, 0, 0); mw.board.visible = true; mw.glow.visible = false;
  knight.g.visible = false; goat.g.visible = false; rex.g.visible = false; phone.visible = false; lak.visible = false;
  fogDust.forEach(s => s.visible = false);
  onMower();
  const blink = Math.floor(t * 3) % 2 === 0;
  let nL = 400, on = blink;
  const foggy = (n = 4, f = 34) => { setWorld('v', n, f); setSky('#a7adb3', '#bcc1c6', '#c8ccd0'); hemi.intensity = 1.2; sun.intensity = 0.6; };
  const rexRun = (x, z = 0) => { rex.g.visible = true; rex.g.position.set(x, 0, z); const s = Math.sin(t * 9); rex.legs[0].rotation.z = s * 0.5; rex.legs[1].rotation.z = -s * 0.5; rex.g.position.y = Math.abs(s) * 0.15; rex.jaw.rotation.z = -0.25 - Math.max(0, Math.sin(t * 2.5)) * 0.35; rex.head.rotation.z = Math.sin(t * 4) * 0.05; rex.glow.material.opacity = 0.7 + 0.3 * Math.sin(t * 20); };
  const dino = () => { setWorld('d', 80, 260); setSky('#2f7fe0', '#86c0f2', '#d6ecff'); hemi.intensity = 1.6; sun.intensity = 2.8; };

  if (t < HOOK) { // flash-forward: Kreidezeit, T-Rex chases the blinking mower
    dino(); const x = -2 + t * 3; mw.g.position.x = x; spin(t, 9); mw.glow.visible = true; rexRun(x - 7.5);
    shot(t, [[0, [x + 4.5, 1.6, 7.5], [x - 3, 3.0, 0], 50], [HOOK, [x + 4.0, 1.4, 7.0], [x - 3.5, 3.8, 0], 50]]);
  } else if (t < S.fog) { // aerial foggy village
    foggy(6, 70); nL = 0; mw.g.visible = false;
    shot(t, [[HOOK, [-32, 22, -26], [0, 0, 4], 44], [S.fog, [-26, 15, -20], [2, 0, 6], 44]]);
  } else if (t < S.legal) {
    foggy(3, 28); nL = 0;
    if (t < JNIMMT) { // Jimmy peers into the fog
      mw.g.visible = false; offMower(); stand(jimmy, -14, 5.5, Math.PI); jimmy.arms[1].rotation.set(-2.6, 0, 0.5); jimmy.head.rotation.y = Math.sin(t * 1.5) * 0.4;
      shot(t, [[S.fog, [-13.6, 1.6, 1.8], [-14, 1.5, 5.5], 44], [JNIMMT, [-13.8, 1.5, 3.0], [-14, 1.6, 5.5], 40]]);
    } else { // on the mower
      mw.g.position.set(-14, 0, 2.2); mw.g.rotation.y = -0.3; spin(t, 3);
      shot(t, [[JNIMMT, [-10.5, 1.5, 0.2], [-14, 1.2, 2.2], 46], [S.legal, [-10.8, 1.3, -0.4], [-14, 1.4, 2.2], 44]]);
    }
  } else if (t < S.lights) { // driving in fog, law card
    foggy(3, 26); nL = 0; const x = lerp(-14, -4, clamp((t - S.legal) / (S.lights - S.legal))); mw.g.position.x = x; spin(t, 5);
    shot(t, [[S.legal, [x + 5, 1.6, -4.5], [x, 1.3, 0], 46], [S.lights, [x + 4, 1.8, -5], [x, 1.3, 0], 46]]);
  } else if (t < S.time) { // the light wall
    foggy(3, 26); mw.g.position.x = -4;
    nL = t < JKLEBT ? 0 : Math.min(400, Math.floor((t - JKLEBT) / (ALLE - 0.6 - JKLEBT) * 400)); on = t < ALLE ? true : blink; mw.glow.visible = t >= ALLE && blink;
    if (t >= JKLEBT && t < ALLE) { offMower(); stand(jimmy, -5.9, -1.3, Math.PI / 2 + 0.2); jimmy.arms[1].rotation.set(-2.2 + Math.sin(t * 16) * 0.2, 0, 0); jimmy.arms[0].rotation.set(-1.6, 0, 0); }
    if (t < JKLEBT) shot(t, [[S.lights, [-8.5, 2.0, -3.5], [-4.5, 1.5, 0], 44], [JKLEBT, [-9, 2.4, -3], [-5, 2.0, 0], 44]]);
    else if (t < ALLE) shot(t, [[JKLEBT, [-10, 2.6, -2.8], [-5.2, 2.4, 0], 46], [ALLE, [-11, 2.8, -1.5], [-5.2, 2.6, 0], 46]]);
    else shot(t, [[ALLE, [-11.5, 2.4, -1.0], [-5.2, 2.6, 0], 44], [S.time, [-13, 2.2, -0.5], [-5.2, 2.5, 0], 44]]);
  } else if (t < S.knight) {
    mw.glow.visible = blink; spin(t, 12);
    if (t < MITTEL) { // into the fog, faster and whiter
      const k = clamp((t - NACH) / (MITTEL - NACH)); foggy(lerp(3, 0, k), lerp(30, 5, k)); setSky(lc('#a7adb3', '#ffffff', k), lc('#bcc1c6', '#ffffff', k), lc('#c8ccd0', '#ffffff', k));
      const x = -4 + (t - S.time) * 4.5; mw.g.position.x = x; puff(fogDust, t, NACH - 0.3, V(x - 1.5, 1, 0), 3);
      if (t < EXAKT) shot(t, [[S.time, [x - 7, 2.6, -1.2], [x, 2.2, 0], 46], [EXAKT, [x - 7.5, 2.4, -1.6], [x + 1, 2.0, 0], 46]]);
      else shot(t, [[EXAKT, [x + 3.5, 1.5, -2.8], [x - 0.4, 1.6, 0], 44], [MITTEL, [x + 3.0, 1.4, -2.2], [x - 0.4, 1.6, 0], 44]]);
    } else { // emerging in 1347
      const k = clamp((t - MITTEL) / 1.2); setWorld('m', lerp(0, 25, k), lerp(5, 110, k)); setSky(lc('#ffffff', '#6f9fd6', k), lc('#ffffff', '#b8cfe4', k), lc('#ffffff', '#e8e2d6', k)); hemi.intensity = 1.3; sun.intensity = 2.2;
      const x = lerp(-12, -4, ease((t - MITTEL) / 1.5)); mw.g.position.x = x;
      shot(t, [[MITTEL, [x + 7, 2.0, 5], [x, 1.5, 0], 48], [S.knight, [x + 7.5, 2.4, 5.5], [x - 1, 1.6, 0], 50]]);
    }
  } else if (t < S.dino) { // Verkehrskontrolle 1347
    setWorld('m', 25, 110); setSky('#6f9fd6', '#b8cfe4', '#e8e2d6'); hemi.intensity = 1.3; mw.g.position.x = -4; mw.glow.visible = blink;
    knight.g.visible = true; stand(knight, -1.4, 0.3, -Math.PI / 2); knight.arms[0].rotation.set(-0.3, 0, 0);
    if (t < FS) knight.arms[1].rotation.set(-2.9, 0, 0); else if (t < L[7]) knight.arms[1].rotation.set(-1.5, 0, 0);
    else { knight.arms[1].rotation.set(-1.0, 0, 0.2); knight.arms[0].rotation.set(-0.9, 0, -0.3); knight.head.rotation.x = 0.3; }
    if (t >= BAUCH && t < L[7] + 0.4) { jimmy.arms[1].rotation.set(-2.4, 0, -0.2); lak.visible = false; }
    if (t >= ZIEGE) { goat.g.visible = true; goat.g.position.set(-1.0, 0, 2.0); goat.g.rotation.y = -Math.PI / 2 - 0.6; goat.hd.rotation.z = Math.sin(t * 3) * 0.1; }
    if (t < FS) shot(t, [[S.knight, [-2.2, 2.2, -6.5], [-2.6, 1.4, 0.2], 46], [FS, [-2.4, 2.0, -5.6], [-2.6, 1.5, 0.2], 44]]);
    else if (t < L[7]) shot(t, [[FS, [-1.0, 1.9, -3.0], [-3.9, 1.7, 0], 42], [L[7], [-0.8, 1.8, -2.6], [-4.0, 1.7, 0], 40]]);
    else if (t < ZIEGE) shot(t, [[L[7], [-3.4, 2.0, 3.0], [-1.3, 1.5, 0.3], 40], [ZIEGE, [-3.2, 2.1, 3.4], [-1.2, 1.4, 0.6], 42]]);
    else shot(t, [[ZIEGE, [-4.5, 1.6, 5.6], [-1.4, 1.0, 1.0], 44], [S.dino, [-4.8, 1.8, 6.0], [-1.4, 1.1, 1.0], 44]]);
  } else if (t < L[9]) {
    mw.glow.visible = blink;
    if (t < KREIDE) { // U-turn in the medieval street
      setWorld('m', 25, 110); setSky('#6f9fd6', '#b8cfe4', '#e8e2d6'); knight.g.visible = true; stand(knight, -1.4, 0.3, -Math.PI / 2); knight.arms[1].rotation.set(-1.0, 0, 0.2); goat.g.visible = true; goat.g.position.set(-1.0, 0, 2.0); goat.g.rotation.y = -2.2;
      const k = ease((t - S.dino) / 1.3); mw.g.position.set(-4 - k * 1.5, 0, k * 1.2); mw.g.rotation.y = k * Math.PI; spin(t, 6);
      shot(t, [[S.dino, [-6, 7, 7], [-4.5, 0.8, 0], 46], [KREIDE, [-7, 8, 8], [-5, 0.8, 0], 46]]);
    } else { // Kreidezeit: T-Rex behind, with fog light, perfect visibility
      dino(); const x = (t - KREIDE) * 3; mw.g.position.x = x; spin(t, 9);
      if (t >= TREX) rexRun(x - 8);
      if (t < TREX) shot(t, [[KREIDE, [x - 14, 14, 18], [x, 1, 0], 46], [TREX, [x - 10, 8, 14], [x, 1, 0], 46]]);
      else if (t < MIT) shot(t, [[TREX, [x + 6, 1.4, 4.0], [x - 3, 2.8, 0], 52], [MIT, [x + 5.5, 1.3, 3.4], [x - 4, 3.6, 0], 50]]);
      else if (t < BEST) shot(t, [[MIT, [x - 1.0, 6.8, 5.0], [x - 4.4, 7.0, 0], 42], [BEST, [x - 0.6, 7.0, 4.4], [x - 4.4, 7.1, 0], 40]]);
      else shot(t, [[BEST, [x + 10, 9, 22], [x - 2, 4, 0], 44], [L[9], [x + 12, 11, 26], [x - 2, 5, 0], 44]]);
    }
  } else if (t < S.home) { // fine + photo for the report
    dino(); const x = 30; mw.g.position.x = x; mw.glow.visible = blink; rexRun(x - 7); rex.legs.forEach(l => l.rotation.z = 0); rex.g.position.y = 0;
    if (t >= FOTO) { jimmy.arms[1].rotation.set(-2.0, -0.6, 0); jimmy.head.rotation.y = 1.2; phone.visible = true; jimmy.torso.rotation.y = 0.9; }
    if (t < FOTO) shot(t, [[L[9], [x + 4.5, 2.6, 5], [x - 4, 3.5, 0], 46], [FOTO, [x + 4.0, 2.4, 4.5], [x - 4, 3.5, 0], 46]]);
    else shot(t, [[FOTO, [x + 2.0, 2.2, 4.0], [x - 4.5, 4.0, 0], 52], [S.home, [x + 2.2, 2.3, 4.4], [x - 4.5, 4.2, 0], 52]]);
  } else { // back home: sun, no fog, gas station. goat rides along.
    setWorld('v', 60, 200); setSky('#3f86e0', '#8fc0f2', '#d8ecff'); hemi.intensity = 1.5; sun.intensity = 2.6;
    nL = 400; on = blink; mw.glow.visible = false; mw.g.position.set(31.5, 0, 1.2);
    offMower(); stand(jimmy, 37.2, 4.6, Math.PI); goat.g.visible = true; goat.g.position.set(-0.55, 0.95, 0); goat.g.rotation.y = 0; mw.g.add(goat.g);
    if (t >= LAK) { lak.visible = true; jimmy.arms[1].rotation.set(-1.4, 0, 0); jimmy.head.rotation.x = 0.3; jimmy.g.rotation.y = Math.PI + 0.25; }
    if (t < S.quiz) { if (t < LAK) shot(t, [[S.home, [26, 6, -9], [34, 1.5, 3], 46], [LAK, [28, 3.5, -5], [35, 1.4, 3], 44]]);
      else shot(t, [[LAK, [36.4, 1.9, 1.4], [37.4, 1.4, 5.2], 46], [S.quiz, [36.2, 1.9, 1.0], [37.4, 1.4, 5.2], 46]]); }
    else shot(t, [[S.quiz, [24, 10, -16], [34, 0, 3], 44], [TIM.total, [22, 11, -18], [34, 0, 3], 44]]);
  }
  mw.lights(nL, on);
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'JIMMY WILL NUR', 'KAUGUMMI HOLEN.', 'PRÜFUNGSFRAGE 077', { top: 280, bSize: 50 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 6.0, JNIMMT, 'WETTER', '🌫 NEBEL', { top: 240 });
  o.chip(t, 7.4, JNIMMT, 'SICHTWEITE', '40 M', { cls: 'red', top: 330, size: 34 });
  o.chip(t, JNIMMT + 1.0, S.legal, 'FAHRZEUG', '🚜 AUFSITZRASENMÄHER', { top: 240 });
  o.para(t, S.legal + 0.2, SONST, '§ 17 Abs. 3 StVO (sinngemäß)', 'NEBELSCHLUSSLEUCHTE', 'Nur wenn durch Nebel die Sichtweite unter 50 m liegt. Dann gilt höchstens 50 km/h (§ 3 Abs. 1).', { top: 210 });
  o.chip(t, SONST + 0.3, S.lights, 'SONST', '💶 20 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, S.lights + 0.8, JKLEBT, 'NEBELSCHLUSSLEUCHTE', '❌ KEINE', { top: 240 });
  o.chip(t, JKLEBT + 0.6, ALLE, 'FAHRRADRÜCKLICHTER', '🔴 × 400', { cls: 'red', top: 240 });
  o.stamp(t, ALLE + 0.3, S.time, 'ALLE AUF BLINKEN', { left: 70, size: 44 });
  o.chip(t, EXAKT, NACH, 'TACHO', '⏱ 50,0 KM/H', { cls: 'yel', top: 240, size: 34 });
  o.chip(t, NACH + 0.2, MITTEL, 'STRECKE', '300 M', { top: 330 });
  o.stamp(t, MITTEL + 0.4, S.knight, 'JAHR 1347', { blue: true, left: 160 });
  o.chip(t, S.knight + 0.8, FS, 'VERKEHRSKONTROLLE', '🛡 RITTER', { top: 240 });
  o.chip(t, FS + 0.2, BAUCH, '', '🪪 FÜHRERSCHEIN?', { top: 240 });
  o.chip(t, BAUCH + 0.5, L[7], 'VORGEZEIGT', '👝 BAUCHTASCHE', { cls: 'yel', top: 240 });
  o.stamp(t, L[7] + 0.1, S.dino, '20 €', { left: 230 });
  o.chip(t, ZIEGE + 0.4, S.dino, 'UMGERECHNET', '🐐 1 ZIEGE', { cls: 'yel', top: 240 });
  o.stamp(t, KREIDE + 0.2, TREX, 'KREIDEZEIT', { green: true, left: 150 });
  o.chip(t, TREX + 0.5, MIT, 'HINTERMANN', '🦖 T-REX', { top: 240 });
  o.chip(t, MIT + 0.6, BEST, 'AN BORD', '🔴 NEBELSCHLUSSLEUCHTE', { cls: 'red', top: 240 });
  o.chip(t, BEST + 0.6, L[9], 'SICHTWEITE', '☀ 100 KM', { cls: 'yel', top: 240, size: 34 });
  o.stamp(t, L[9] + 0.3, S.home, '20 €', { left: 230 });
  o.chip(t, FOTO + 0.4, S.home, 'BEWEISFOTO', '📸 FÜR DIE ANZEIGE', { top: 240 });
  o.chip(t, LAK + 0.3, S.quiz, 'KAUGUMMI', '❌ NUR LAKRITZ', { cls: 'red', top: 240 });
  o.quiz(t, S.quiz, 'Ab welcher Sichtweite darf die Nebelschlussleuchte an?', ['Unter 50 Metern (durch Nebel).', 'Ab 400 Rücklichtern.', 'Ab dem Mittelalter.', 'Wenn ein T-Rex drängelt.'], [72.06, 74.26, 77.0, 79.34], L[12]);
  finishOverlay(t, o, [HOOK, S.fog, JNIMMT, S.legal, S.lights, JKLEBT, ALLE, S.time, EXAKT, S.knight, FS, L[7], ZIEGE, S.dino, TREX, MIT, BEST, L[9], S.home, LAK, S.quiz], [MITTEL, KREIDE, FOTO]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
