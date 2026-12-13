// ================= NUR KURZ… 01: Brötchen holen =================
RED = new Set(['brötchen', 'schiefgehen', 'tür', 'drin', 'unterhose', 'minus', '7', 'grad', 'filmt', '2,3', 'millionen', '10', 'euro', '41', 'taube', 'klaut', 'hinterher', 'müllabfuhr', 'schlüssel', 'außen', 'tür', 'nummer', 'bett', 'kommentare']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const K = [L[1], L[2], L[3], L[4], L[5], L[6]], TWIST = L[7], STECK = w(7, 3), FRAGE = L[8], TOT = TIM.total;
const SCH = w(1, 3), GRAD = w(2, 6), FILMT = w(3, 3), MIO = w(3, 4), KARTE = w(4, 3), KAUF = w(4, 8), N41 = w(4, 10), TAUBE = w(5, 2), RENN = w(5, 6), MUELL = w(6, 4);

// ================= SET (street, winter morning) =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target, snow);
function sunAt(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x + 14, 20, z + 16); }
const street = new THREE.Group(); scene.add(street);
box(80, 0.04, 7, mat('#4d5057', { r: 0.95 }), 0, 0.02, 1.5, street); // road z -2..5
box(80, 0.12, 3, mat('#c9ccd0'), 0, 0.06, -3.5, street); box(80, 0.12, 3, mat('#c9ccd0'), 0, 0.06, 6.5, street);
for (let x = -38; x < 40; x += 4) box(2, 0.05, 0.15, mat('#f2f2f2'), x, 0.05, 1.5, street);
// snow patches
for (let i = 0; i < 40; i++) { const s = box(0.6 + rnd(i) * 1.4, 0.06, 0.5 + rnd(i + 3) * 1.0, mat('#f4f8fc'), -30 + rnd(i + 5) * 60, 0.12, rnd(i + 7) > 0.5 ? -4.6 : 7.6, street); s.castShadow = false; }
// apartment building (our house) – facade at z = -5
const bld = new THREE.Group(); scene.add(bld);
{ box(14, 11, 6, mat('#e8dcc4'), 0, 5.5, -8, bld); box(14.4, 0.4, 6.4, mat('#9c4a32'), 0, 11.2, -8, bld);
  for (const x of [-5, -2.5, 2.5, 5]) for (const y of [2.2, 5.4, 8.6]) { box(1.3, 1.5, 0.12, mat('#2f4a66', { r: 0.2 }), x, y, -4.95, bld); box(1.5, 0.12, 0.25, mat('#f2f2f2'), x, y - 0.8, -4.9, bld); }
  box(1.8, 0.2, 0.6, mat('#bdbdbd'), 0, 2.9, -4.7, bld); // canopy
  box(2.6, 0.25, 1.4, mat('#cfcfcf'), 2.5, 4.5, -4.3, bld); for (let i = 0; i < 9; i++) box(0.05, 0.9, 0.05, mat('#555'), 1.3 + i * 0.3, 5.05, -3.62, bld); box(2.6, 0.06, 0.06, mat('#555'), 2.5, 5.5, -3.62, bld); }
// door + key in the lock (outside!)
const door = new THREE.Group(); door.position.set(-0.55, 0.12, -4.95); bld.add(door);
box(1.1, 2.3, 0.1, mat('#6b3a1c'), 0.55, 1.15, 0, door); box(0.7, 0.9, 0.05, mat('#9fc4e0', { r: 0.1 }), 0.55, 1.7, 0.04, door);
box(0.05, 0.05, 0.12, mat('#c9a43a', { m: 0.9, r: 0.3 }), 0.95, 1.05, 0.08, door);
const key = new THREE.Group(); key.position.set(0.95, 0.95, 0.12); door.add(key);
box(0.02, 0.02, 0.1, mat('#d6c26a', { m: 0.9, r: 0.25 }), 0, 0, 0, key); { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 14), mat('#d6c26a', { m: 0.9, r: 0.25 })); ring.position.z = 0.07; key.add(ring); const tag = box(0.05, 0.07, 0.01, mat('#e3262f'), 0, -0.07, 0.08, key); }
const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 8, 28), new THREE.MeshBasicMaterial({ color: '#e3262f', toneMapped: false })); keyRing.position.set(0.95, 0.95, 0.2); door.add(keyRing);
box(1.3, 0.12, 0.9, mat('#bdbdbd'), 0, 0.06, -4.5, bld); box(1.2, 2.5, 0.12, mat('#8a8a8a'), 0, 1.25, -5.0, bld);
// bakery across the street (facade at z = 8, facing -z)
const bak = new THREE.Group(); scene.add(bak);
{ box(10, 6, 4, mat('#f3e3c8'), -14, 3, 10, bak); box(10.4, 0.3, 4.4, mat('#8a5a32'), -14, 6.1, 10, bak);
  const sT = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#8a3a1c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe9b0'; g.font = '900 70px IN'; g.textAlign = 'center'; g.fillText('🥐 BÄCKEREI', w / 2, 90); });
  plane(5, 1.2, sT, -14, 4.6, 7.97, Math.PI, bak); box(6, 2.2, 0.1, mat('#bfe0f2', { r: 0.1 }), -14, 1.6, 7.98, bak); }
// garbage truck
const truck = new THREE.Group(); scene.add(truck);
{ const og = mat('#f07a1a', { r: 0.6 }); box(2.0, 2.3, 2.4, og, 2.6, 1.6, 0, truck); box(0.1, 0.9, 2.0, mat('#2a3550', { r: 0.1 }), 3.62, 2.1, 0, truck);
  box(5.0, 2.8, 2.5, og, -1.0, 1.9, 0, truck); box(1.2, 2.6, 2.5, mat('#d9661a'), -4.1, 1.7, 0, truck); box(0.1, 1.4, 2.0, mat('#151515'), -4.72, 1.6, 0, truck);
  const tT = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#f07a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('MÜLLABFUHR', w / 2, 86); });
  plane(4.4, 1.1, tT, -1.0, 2.2, 1.26, 0, truck); for (const x of [-3, -0.5, 2.6]) for (const z of [-1.2, 1.2]) { const wh = cyl(0.55, 0.55, 0.35, mat('#151515'), x, 0.55, z, truck, 14); wh.rotation.x = Math.PI / 2; }
  box(0.4, 0.2, 0.4, mat('#ffcc22', { e: '#ffaa00', ei: 0.8 }), 2.6, 2.85, 0, truck); }
// pigeon
function makePigeon() { const g = new THREE.Group(); scene.add(g); const gm = mat('#8a8f9a', { r: 0.8 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), gm); body.scale.set(1.3, 0.9, 0.9); g.add(body);
  const head = new THREE.Group(); head.position.set(0.28, 0.16, 0); g.add(head); head.add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), gm));
  const neck = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat('#5c8a6e', { m: 0.6, r: 0.3 })); neck.position.set(0.2, 0.05, 0); g.add(neck);
  box(0.08, 0.03, 0.04, mat('#e8a040'), 0.1, -0.01, 0, head); for (const z of [-0.06, 0.06]) box(0.03, 0.03, 0.02, mat('#d63a1a'), 0.05, 0.03, z, head);
  const wings = []; for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(0, 0.08, 0.12 * s); g.add(wg); box(0.3, 0.03, 0.34, mat('#6d727c'), -0.05, 0, 0.17 * s, wg); wings.push([wg, s]); }
  box(0.2, 0.04, 0.16, mat('#6d727c'), -0.32, 0.02, 0, g);
  return { g, head, wings }; }
const pig = makePigeon(); pig.g.scale.setScalar(1.6);
const bag = new THREE.Group(); scene.add(bag);
{ const bT = canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#d9b98a'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3a1c'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('41', w / 2, 100); g.font = '800 20px IN'; g.fillText('BRÖTCHEN', w / 2, 140); });
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.75, 0.4), [mat('#d9b98a'), mat('#d9b98a'), mat('#d9b98a'), mat('#d9b98a'), new THREE.MeshStandardMaterial({ map: bT }), new THREE.MeshStandardMaterial({ map: bT })]); m.castShadow = true; bag.add(m);
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat('#c98a3e', { r: 0.8 })); b.scale.set(1.2, 0.75, 1); b.position.set((rnd(i) - 0.5) * 0.4, 0.42 + rnd(i + 1) * 0.08, (rnd(i + 2) - 0.5) * 0.25); bag.add(b); } }
// rolls flying everywhere (for the truck)
const rolls = []; for (let i = 0; i < 24; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat('#c98a3e', { r: 0.8 })); b.scale.set(1.2, 0.75, 1); scene.add(b); rolls.push(b); }
const breath = makePuffs(6, '#ffffff');
const B1 = makeBoom(24);

// ---- bakery interior (x = 300) ----
const BK = V(300, 0, 0);
const bin = new THREE.Group(); bin.position.copy(BK); scene.add(bin);
{ box(12, 0.1, 10, mat('#c9b08a'), 0, 0.05, 0, bin); box(12, 5, 0.2, mat('#f4ead6'), 0, 2.5, -3, bin); box(0.2, 5, 10, mat('#ecdcc0'), -5, 2.5, 0, bin); box(0.2, 5, 10, mat('#ecdcc0'), 5, 2.5, 0, bin);
  box(6, 1.1, 1.0, mat('#8a5a32'), 0, 0.55, -0.8, bin); box(6, 0.6, 0.9, mat('#cfe6f2', { r: 0.1, t: 0.5 }), 0, 1.4, -0.8, bin);
  for (let s = 0; s < 3; s++) { box(5, 0.08, 0.6, mat('#8a5a32'), 0, 1.6 + s * 0.8, -2.6, bin); for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat(['#c98a3e', '#b0702a', '#d9a35a'][(i + s) % 3], { r: 0.8 })); b.scale.set(1.2, 0.75, 1); b.position.set(-2.2 + i * 0.34, 1.75 + s * 0.8, -2.6); bin.add(b); } }
  const cT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e3262f'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 40px IN'; g.fillText('💳 KARTE', w / 2, 66); g.fillStyle = '#e3262f'; g.font = '900 46px IN'; g.fillText('AB 10 €', w / 2, 122); });
  const cs = plane(0.9, 0.56, cT, 1.6, 1.95, -0.32, 0, bin); cs.rotation.x = -0.2;
  box(0.3, 0.12, 0.4, mat('#222'), 1.0, 1.17, -0.5, bin);
  const bl = new THREE.PointLight('#fff0d8', 16, 16); bl.position.set(0, 4, 2); bin.add(bl); }
const pile = new THREE.Group(); bin.add(pile); for (let i = 0; i < 41; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat(['#c98a3e', '#b0702a', '#d9a35a'][i % 3], { r: 0.8 })); b.scale.set(1.2, 0.75, 1); const lvl = Math.floor(i / 9); b.position.set(((i % 9) - 4) * 0.2 * (1 - lvl * 0.15), 1.18 + lvl * 0.15, (rnd(i) - 0.5) * 0.3 - 0.6); pile.add(b); }

// ---- cast ----
const duSkin = mat('#eab995', { r: 0.7 });
const du = person({ shirt: '#f2f2f2', pants: '#eab995', slides: true, skinMat: duSkin, comb: '#4a3220' });
const boxer = canvasTex(64, 64, (g) => { g.fillStyle = '#2f6fb8'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#e3262f'; for (let i = 0; i < 6; i++) { g.font = '20px sans-serif'; g.fillText('♥', (i % 3) * 22 + 2, Math.floor(i / 3) * 30 + 22); } });
{ const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.34), new THREE.MeshStandardMaterial({ map: boxer })); b.position.y = -0.12; du.legs.add(b); b.castShadow = true; }
const bubble = box(0.01, 0.01, 0.01, mat('#fff'), 0, 0, 0, du.head);
const neighbor = person({ shirt: '#8a3a5a', pants: '#333', glasses: true, ring: '#ddd' });
const phone = box(0.1, 0.18, 0.02, mat('#111'), 0, -0.7, 0.12, neighbor.arms[0]);
const baker = person({ shirt: '#ffffff', pants: '#ffffff', belly: 0.15, stache: '#3a2a1c' });
{ const hat = cyl(0.2, 0.22, 0.3, mat('#ffffff'), 0, 0.42, 0, baker.head, 12); }
const PEOPLE = [du, neighbor, baker];
PEOPLE.forEach(p => p.g.rotation.order = 'YXZ');

// ================= FRAME =================
const tmp = V(0, 0, 0);
function frame(t) {
  setSky('#9db4cf', '#c9d6e4', '#e6ecf2'); hemi.intensity = 1.0; sun.intensity = 1.35; groundM.color.set('#d7dfe8'); scene.fog.near = 40; scene.fog.far = 140; sunAt(0, 0); grass.visible = true;
  letItSnow(t, V(0, 0, 0), 25);
  PEOPLE.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.set(0, 0, 0); }); duSkin.color.set('#eab995');
  truck.visible = false; pig.g.visible = false; bag.visible = false; rolls.forEach(r => r.visible = false); keyRing.visible = false;
  puff(breath, t, -99, tmp); boom(B1, t, -99, tmp);
  let shakeT = -99, shakeA = 0.3;
  const flap = (s) => pig.wings.forEach(([wg, sg]) => wg.rotation.x = sg * Math.sin(t * s) * 0.9);
  const cold = (k) => duSkin.color.set(lc('#eab995', '#a9c8e8', k));
  // the truck shot (opening flash-forward = last shot → loop)
  const truckShot = (a, b, z0, z1) => { truck.visible = true; truck.position.set(-3, 0, 1.5);
    stand(du, -9.3, 1.5, 0); du.g.position.y = 1.45; du.g.rotation.set(Math.PI / 2, Math.PI / 2, 0); cold(0.6);
    du.legs.children.forEach((c, i) => c.rotation.x = Math.sin(t * 9 + i * 2) * 0.5);
    pig.g.visible = true; du.legs.getWorldPosition(tmp); pig.g.position.set(tmp.x + 0.1, tmp.y + 0.55, tmp.z); pig.g.rotation.set(0, Math.PI * 0.8, 0); flap(0); pig.head.rotation.z = Math.sin(t * 6) * 0.3;
    rolls.forEach((r, i) => { r.visible = i < 14; r.position.set(-8.4 + (rnd(i) - 0.5) * 1.4, 0.15, 1.5 + (rnd(i + 2) - 0.5) * 2.6); });
    shot(t, [[a, [-13.0, 2.3, 1.5 + z0 + 2.4], [-8.4, 1.4, 1.5], 40], [b, [-12.6, 2.25, 1.5 + z1 + 2.4], [-8.4, 1.4, 1.5], 38]]); };
  const atDoor = () => stand(du, -0.2, -4.0, Math.PI);

  if (t < K[0]) { // HOOK: flash-forward (truck) → rewind → leaving the house
    if (t < 1.7) truckShot(0, 1.7, 1.6, 1.2);
    else { atDoor(); du.g.rotation.y = 0; du.arms[0].rotation.set(0, 0, 0.3); du.head.rotation.y = Math.sin(t * 2) * 0.2;
      shot(t, [[1.7, [3.2, 2.1, 2.2], [-0.2, 1.3, -4.2], 42], [K[0], [2.8, 2.0, 1.4], [-0.2, 1.3, -4.2], 40]]); }
  } else if (t < K[1]) { // 1: door shut – key "inside"
    atDoor(); const k = clamp((t - K[0]) / 0.5); du.g.rotation.y = Math.PI * (1 - k); du.arms[0].rotation.set(-1.0 * (1 - k), 0, 0);
    if (t > SCH - 0.4) { du.g.rotation.y = 0; du.arms[0].rotation.set(0, 0, 0.25 + Math.sin(t * 12) * 0.15); du.arms[1].rotation.set(0, 0, -0.25 - Math.sin(t * 12) * 0.15); du.head.rotation.x = 0.35; }
    if (t > K[0] + 0.3 && t < K[0] + 0.8) { shakeT = K[0] + 0.3; shakeA = 0.12; }
    shot(t, [[K[0], [2.4, 1.9, 0.6], [-0.1, 1.2, -4.4], 40], [K[1], [2.0, 1.8, 0.0], [-0.1, 1.2, -4.4], 38]]);
  } else if (t < K[2]) { // 2: underwear, -7 °C
    atDoor(); du.g.rotation.y = 0; const k = clamp((t - K[1]) / 4); cold(k); du.g.position.x += Math.sin(t * 40) * 0.02; du.arms[0].rotation.set(-1.2, 0, -0.9); du.arms[1].rotation.set(-1.2, 0, 0.9);
    
    if (t < GRAD - 0.3) shot(t, [[K[1], [0.6, 2.6, 3.6], [-0.2, 1.2, -4.0], 42], [GRAD - 0.3, [0.4, 2.2, 2.4], [-0.2, 1.2, -4.0], 40]]);
    else shot(t, [[GRAD - 0.3, [0.6, 1.95, -0.4], [-0.2, 1.55, -4.0], 40], [K[2], [0.5, 1.9, -0.9], [-0.2, 1.55, -4.0], 38]]);
  } else if (t < K[3]) { // 3: neighbour films from the balcony
    atDoor(); du.g.rotation.y = 0; cold(1); du.g.position.x += Math.sin(t * 40) * 0.02; du.arms[0].rotation.set(-1.2, 0, -0.9); du.arms[1].rotation.set(-1.2, 0, 0.9);
    stand(neighbor, 2.4, -4.1, Math.PI * 0.85); neighbor.g.position.y = 4.6; neighbor.arms[0].rotation.set(-1.7, 0, 0.2); neighbor.head.rotation.x = 0.4;
    if (t < FILMT + 0.6) shot(t, [[K[2], [5.0, 3.6, 3.0], [1.4, 3.2, -4.2], 42], [FILMT + 0.6, [4.6, 3.8, 2.4], [1.8, 4.6, -4.2], 40]]);
    else shot(t, [[FILMT + 0.6, [2.6, 6.0, -2.0], [-0.2, 0.9, -4.0], 46], [K[3], [2.4, 6.2, -2.5], [-0.2, 0.9, -4.0], 42]]);
  } else if (t < K[4]) { // 4: bakery – card from 10 €, 41 rolls
    sunAt(BK.x, BK.z); sun.intensity = 0.6; snow.visible = false; cold(0.8);
    stand(du, BK.x, BK.z + 1.0, Math.PI); stand(baker, BK.x, BK.z - 1.8, 0);
    pile.visible = t > KAUF; pile.children.forEach((b, i) => b.visible = t > KAUF + i * 0.025);
    if (t > KAUF) { baker.arms[0].rotation.set(-1.4, 0, 0); baker.arms[1].rotation.set(-1.4, 0, 0); du.head.rotation.x = 0.3; }
    if (t < KARTE) shot(t, [[K[3], [BK.x + 2.6, 2.3, BK.z + 4.8], [BK.x + 0.1, 1.4, BK.z - 0.4], 46], [KARTE, [BK.x + 2.3, 2.2, BK.z + 4.3], [BK.x + 0.1, 1.4, BK.z - 0.4], 44]]);
    else if (t < KAUF) shot(t, [[KARTE, [BK.x + 1.3, 1.85, BK.z + 0.9], [BK.x + 1.6, 1.9, BK.z - 0.32], 40], [KAUF, [BK.x + 1.35, 1.88, BK.z + 0.7], [BK.x + 1.6, 1.9, BK.z - 0.32], 36]]);
    else shot(t, [[KAUF, [BK.x - 2.8, 2.6, BK.z + 2.8], [BK.x, 1.3, BK.z - 0.2], 44], [K[4], [BK.x - 2.4, 2.4, BK.z + 2.4], [BK.x, 1.3, BK.z - 0.2], 42]]);
  } else if (t < K[5]) { // 5: the pigeon steals the bag, you run
    cold(0.8); const x0 = -10;
    const kp = clamp((t - TAUBE) / 1.2);
    pig.g.visible = true; flap(30); bag.visible = true;
    if (t < TAUBE) { stand(du, x0, -3.2, Math.PI / 2); bag.position.set(x0 + 0.1, 1.15, -3.0); bag.rotation.set(0, 0, 0); du.arms[0].rotation.set(-0.9, 0, 0); du.arms[1].rotation.set(-0.9, 0, 0);
      pig.g.position.set(lerp(x0 - 8, x0, clamp((t - K[4]) / (TAUBE - K[4]))), 4.5 - 2.5 * clamp((t - K[4]) / (TAUBE - K[4])), -3.0); pig.g.rotation.set(0, 0, 0);
      shot(t, [[K[4], [x0 + 3.5, 2.0, 2.0], [x0 - 1, 1.8, -3.0], 44], [TAUBE, [x0 + 3.0, 2.0, 1.4], [x0 - 0.5, 1.6, -3.0], 42]]); }
    else { const kq = clamp((t - TAUBE) / 4.5); const px = x0 + kq * 6.5, py = 1.6 + kp * 1.4; pig.g.position.set(px, py, -3.0); pig.g.rotation.set(0, 0, 0.2); bag.position.set(px, py - 0.55, -3.0); bag.rotation.z = Math.sin(t * 9) * 0.2;
      const kr = clamp((t - RENN + 0.2) / 2.5); stand(du, x0 + kr * 8, -3.2, Math.PI / 2, true); if (kr > 0) walk(du, t * 2.2); du.arms[0].rotation.x = kr > 0 ? -2.6 : -0.9; du.arms[1].rotation.x = kr > 0 ? -2.6 : -0.9;
      const cx = (du.g.position.x + px) / 2; camera.position.set(cx + 1.5, 2.4, 6.0); camera.lookAt(cx, 1.7, -2.8); camera.fov = 46; camera.updateProjectionMatrix(); }
  } else if (t < TWIST) { // 6: right into the garbage truck
    cold(0.8); const kt = clamp((t - K[5]) / 1.4); truck.visible = true; truck.position.set(lerp(-22, -3, kt), 0, 1.5);
    const jump = clamp((t - MUELL + 0.1) / 0.45);
    if (jump <= 0) { stand(du, -1.4 + (t - K[5]) * 1.5, 3.4, -Math.PI / 2, true); walk(du, t * 2.2); du.arms[0].rotation.x = -2.6; du.arms[1].rotation.x = -2.6; }
    else { stand(du, lerp(-0.3, -9.3, jump), lerp(3.4, 1.5, jump), -Math.PI / 2); du.g.position.y = Math.sin(jump * Math.PI) * 1.6 + jump * 1.0; du.g.rotation.set(-jump * 1.2, -Math.PI / 2, 0); flyPose(du);
      if (jump >= 1) { du.g.position.set(-9.3, 1.45, 1.5); du.g.rotation.set(Math.PI / 2, Math.PI / 2, 0); du.legs.children.forEach((c, i) => c.rotation.x = Math.sin(t * 9 + i * 2) * 0.5); } }
    if (t > MUELL + 0.35) { shakeT = MUELL + 0.35; shakeA = 0.4; boom(B1, t, MUELL + 0.35, V(-7.4, 2.0, 1.5), 1.2); rolls.forEach((r, i) => { const k = t - MUELL - 0.35; r.visible = true; r.position.set(-7.4 + (rnd(i) - 0.5) * k * 6, 2 + k * 5 * rnd(i + 1) - 9 * k * k, 1.5 + (rnd(i + 2) - 0.5) * k * 6); }); }
    shot(t, [[K[5], [6.0, 3.0, 13], [-3, 1.5, 1.5], 46], [TWIST, [4.5, 3.0, 13.5], [-5, 1.5, 1.5], 44]]);
  } else if (t < FRAGE) { // TWIST: the key was in the lock all along
    keyRing.visible = t > STECK; keyRing.scale.setScalar(1 + 0.12 * Math.sin(t * 8));
    shot(t, [[TWIST, [1.4, 1.7, -1.4], [0.2, 1.1, -4.8], 38], [STECK, [0.6, 1.25, -3.7], [0.4, 1.07, -4.85], 30], [FRAGE, [0.55, 1.2, -4.0], [0.4, 1.07, -4.85], 26]]);
    if (t > STECK) { shakeT = STECK; shakeA = 0.06; }
  } else { // FRAGE → loop into the opening shot
    truckShot(FRAGE, TOT, 1.2, 1.6);
  }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
const TITLES = ['🔑 TÜR ZU', '🥶 UNTERHOSE · −7 °C', '📱 NACHBAR FILMT', '🥖 KARTE AB 10 €', '🐦 TAUBE KLAUT ALLES', '🗑️ MÜLLABFUHR'];
function ov(t) {
  const o = makeOverlay();
  let n = 0; K.forEach((k, i) => { if (t >= k && t < FRAGE) n = i + 1; }); if (t >= FRAGE) n = 6;
  const cells = [0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const at = n ? K[n - 1] : 0, kk = n ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>KATASTROPHE</span><div class="cells">${cells}</div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>KATASTROPHE</small>${n}/6</div>`);
  if (t < 1.7) { o.h.push(`<div class="ffw">🔜 6 MINUTEN SPÄTER</div>`); }
  if (t >= 1.7 && t < 2.5) { const k = (t - 1.7) / 0.8; o.h.push(`<div class="rew" style="opacity:${1 - k * 0.6}">⏪ 6 MINUTEN VORHER</div>`); }
  for (let i = 0; i < 6; i++) { const a = K[i], b = i < 5 ? K[i + 1] : TWIST; if (t >= a && t < b) { const k = eob((t - a) / 0.3);
    o.h.push(`<div class="kat" style="transform:translateX(-50%) scale(${k})"><b>#${i + 1}</b>${TITLES[i]}</div>`); } }
  if (t >= GRAD && t < K[2]) o.chip(t, GRAD, K[2], 'GEFÜHLT', '🌡️ −7 °C', { cls: 'red', top: 420, left: 40 });
  if (t >= MIO && t < K[3]) { const v = Math.round(2300000 * ease((t - MIO) / 1.2)); o.h.push(`<div class="views">▶ ${v.toLocaleString('de-DE')} Aufrufe<br><small>❤ ${Math.round(v / 9).toLocaleString('de-DE')} · 💬 „bro 💀😂“</small></div>`); }
  if (t >= N41 && t < K[4]) { o.h.push(`<div class="calc" style="transform:scale(${eob((t - N41) / 0.3)})">41 × 0,25 € = <b>10,25 €</b> ✅</div>`); }
  if (t >= TAUBE + 0.4 && t < K[5]) { const left = Math.max(0, 41 - Math.round(41 * clamp((t - TAUBE - 0.4) / 0.6))); o.chip(t, TAUBE + 0.4, K[5], 'DEINE BRÖTCHEN', `🥖 ${left}/41`, { cls: 'red', top: 420, left: 40 }); }
  o.stamp(t, MUELL + 0.35, TWIST, 'RUMS.', { left: 220, top: 440, size: 90 });
  o.stamp(t, STECK, FRAGE, 'DIE GANZE ZEIT.', { left: 60, top: 860, size: 56 });
  if (t >= FRAGE + 0.2) { const k = eob((t - FRAGE - 0.2) / 0.35);
    o.h.push(`<div class="nums" style="transform:translateX(-50%) scale(${k})">${[1, 2, 3, 4, 5, 6].map(i => `<span>${i}</span>`).join('')}</div>`);
    o.h.push(`<div class="pillx" style="top:520px;transform:scale(${k})">Ab welcher Nummer wärst DU wieder ins Bett? 👇</div>`); }
  finishOverlay(t, o, [1.7, K[0], K[1], GRAD - 0.3, K[2], FILMT + 0.6, K[3], KARTE, KAUF, K[4], TAUBE, K[5], TWIST, FRAGE], [K[0] + 0.3, MUELL + 0.35, STECK]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
