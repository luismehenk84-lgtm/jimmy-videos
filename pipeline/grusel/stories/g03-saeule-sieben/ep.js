// ===== Gruselstory 3: Säule sieben (Raststätte) =====
RED = new Set(['nacht', '317', 'sieben', 'nie', 'niemand', 'licht', 'jemand', 'winken', 'voll', 'platz', 'fahrer', '316', 'still', 'beifahrertür', 'neun', 'holzkreuz', 'namen']);
const WT = (i, k) => TIM.lines[i].wt ? TIM.lines[i].wt[Math.min(k, TIM.lines[i].wt.length - 1)][0] : L[i];
const KOMBI = WT(0, 9), IMMER = WT(0, 11), KAFFEE = WT(1, 6), KIPPEN = WT(1, 7), KLO = WT(1, 8), KUNDEN = WT(1, 9),
  NIEMAND = WT(2, 4), NACH = WT(2, 7), FAEHRT = WT(2, 10), OHNE = WT(2, 13), DRITTEN = WT(3, 7), WINKEN = WT(3, 11),
  PLATZ = WT(4, 5), VORNE = WT(4, 9), NEBEN = WT(4, 10), GEHE = WT(5, 2), STILL = WT(5, 5), KOMMT = WT(6, 0), TUER = WT(6, 2),
  SAGT = WT(6, 6), WIR = WT(6, 9), KREUZ = WT(7, 5), MIT = WT(7, 10), NAMEN = WT(7, 12);
grass.visible = false; road.visible = false; village.visible = false;
function flick(t, seed) { return (Math.sin(t * 23 + seed) + Math.sin(t * 7.1 + seed * 2)) > 1.5 ? 0.2 : 1; }
// ---------- ground, highway, guardrail ----------
box(120, 0.1, 60, mat('#1d1f24', { r: 1 }), 0, -0.05, 0);
box(200, 0.06, 10, mat('#2a2c31', { r: 0.95 }), 0, 0.0, 17);
for (let i = -40; i < 40; i++) box(2.2, 0.02, 0.14, mat('#cfcfcf', { e: '#888', ei: 0.3 }), i * 5, 0.04, 17);
const steel = mat('#8d949a', { m: 0.7, r: 0.35 });
box(200, 0.3, 0.06, steel, 0, 0.62, 11.2);
for (let i = -40; i < 40; i++) box(0.1, 0.7, 0.1, steel, i * 2.5, 0.35, 11.3);
// ---------- canopy + pumps ----------
const canopyM = mat('#d9d9d9', { r: 0.6 });
box(18, 0.6, 8, canopyM, 0, 4.7, 0.6); box(18.1, 0.28, 8.1, mat('#b3121a', { r: 0.5 }), 0, 4.95, 0.6);
for (const x of [-6.5, 6.5]) cyl(0.18, 0.18, 4.4, mat('#9a9ea3', { m: 0.5 }), x, 2.2, 0.6);
const panels = [], pumpScreens = [];
[-4.5, -1.5, 1.5, 4.5].forEach((x, i) => {
  const n = i + 4;
  panels.push(box(2.4, 0.05, 1.4, mat('#fff', { e: '#f4f8ff', ei: 1.6 }), x, 4.38, 0.6));
  box(1.0, 0.22, 2.6, mat('#5b5e63'), x, 0.11, 0);
  box(0.7, 1.8, 0.55, mat('#e8e8e8', { r: 0.5 }), x, 1.12, 0);
  box(0.72, 0.3, 0.57, mat('#b3121a'), x, 2.0, 0);
  pumpScreens.push(box(0.4, 0.25, 0.02, mat('#0e1e14', { e: '#3aff8a', ei: 0.5 }), x, 1.45, 0.28));
  const nt = canvasTex(64, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#b3121a'; g.font = '900 52px IN'; g.textAlign = 'center'; g.fillText(String(n), 32, 52); });
  plane(0.28, 0.28, nt, x, 2.0, 0.29, 0, scene, false);
  const hose = cyl(0.025, 0.025, 1.0, mat('#111'), x + 0.36, 1.0, 0.1); hose.rotation.z = 0.15;
});
const p7 = new THREE.PointLight('#eef4ff', 10, 14, 1.3); p7.position.set(4.5, 4.0, 1.4); scene.add(p7);
const pC = new THREE.PointLight('#eef4ff', 8, 16, 1.3); pC.position.set(-2, 4.0, 1.0); scene.add(pC);
// pylon sign
const signT = canvasTex(256, 384, (g) => { g.fillStyle = '#1a4fa3'; g.fillRect(0, 0, 256, 384); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(10, 10, 236, 364); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('A7', 128, 92); g.font = '800 34px IN'; g.fillText('Raststätte', 128, 170); g.font = '700 26px IN'; g.fillText('24 h', 128, 220); g.fillText('☕  ⛽  WC', 128, 300); });
cyl(0.15, 0.15, 6, mat('#777', { m: 0.5 }), -10, 3, 5);
const sign = plane(2.4, 3.6, signT, -10, 6.6, 5.1, 0, scene, true);
// ---------- shop ----------
const shop = new THREE.Group(); scene.add(shop);
const wallM = mat('#8b8478', { r: 1 });
box(18, 0.1, 8, mat('#c9c5bb', { r: 0.7 }), 0, 0.02, -10, shop);
box(18, 4.2, 0.2, wallM, 0, 2.1, -14.1, shop); box(0.2, 4.2, 8, wallM, -9.1, 2.1, -10, shop); box(0.2, 4.2, 8, wallM, 9.1, 2.1, -10, shop);
box(18.4, 0.5, 8.4, mat('#3a3a3e'), 0, 4.45, -10, shop);
const glassM = mat('#9fb3c8', { t: 0.12, r: 0.05, m: 0.3 });
box(11.2, 3.4, 0.05, glassM, -3.4, 1.9, -6, shop); box(5.2, 3.4, 0.05, glassM, 6.5, 1.9, -6, shop); // door gap x 2.2..3.9
box(18, 0.4, 0.25, mat('#2a2a2e'), 0, 3.95, -6, shop); box(18, 0.2, 0.25, mat('#2a2a2e'), 0, 0.1, -6, shop);
for (let x = -8; x <= 8; x += 2.6) box(1.8, 0.04, 0.6, mat('#fff', { e: '#e8f0ff', ei: 1.3 }), x, 4.18, -10, shop);
const shopL = new THREE.PointLight('#dfe8ff', 9, 18, 1.2); shopL.position.set(0, 3.6, -9.5); scene.add(shopL);
// counter, register, coffee machine, cigarettes
box(3.2, 1.0, 0.8, mat('#6f4c32'), 2.0, 0.5, -8.2, shop); box(3.3, 0.06, 0.9, mat('#d8d4cc'), 2.0, 1.02, -8.2, shop);
box(0.45, 0.3, 0.35, mat('#222'), 1.2, 1.2, -8.2, shop); box(0.35, 0.25, 0.04, mat('#0d1a12', { e: '#38d680', ei: 0.6 }), 1.2, 1.45, -8.05, shop);
const coffee = new THREE.Group(); coffee.position.set(5.0, 0, -8.4); shop.add(coffee);
box(1.0, 1.0, 0.8, mat('#6f4c32'), 0, 0.5, 0, coffee); box(0.6, 0.8, 0.5, mat('#1b1b1d', { m: 0.4, r: 0.3 }), 0, 1.4, -0.05, coffee);
box(0.3, 0.12, 0.02, mat('#111', { e: '#ff9a2a', ei: 0.6 }), 0, 1.6, 0.21, coffee);
const cup = cyl(0.06, 0.045, 0.13, mat('#f4f1ea'), 0, 1.08, 0.3, coffee); box(0.02, 0.2, 0.02, mat('#8a5a2a'), 0, 1.18, 0.3, coffee);
const cigs = new THREE.Group(); cigs.position.set(2.0, 0, -13.9); shop.add(cigs); box(3.2, 1.6, 0.3, mat('#2b2b2e'), 0, 2.0, 0, cigs);
const cigCols = ['#e6e6e6', '#c9152a', '#1d3f8f', '#d9b23a', '#2e7d4f', '#111'];
for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) box(0.2, 0.26, 0.06, mat(cigCols[(r * 5 + c * 7) % 6]), -1.4 + c * 0.25, 1.4 + r * 0.3, 0.18, cigs);
// shelves with products + toilet paper tower
const shelves = new THREE.Group(); shop.add(shelves);
for (const sx of [-7.2, -4.6]) { box(2.0, 1.8, 0.6, mat('#bdbdbd', { m: 0.3 }), sx, 0.9, -10.5, shelves); for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) box(0.2, 0.3, 0.2, mat(['#d14b2a', '#e6c341', '#3a6fb0', '#4a9a52', '#ececec'][(r * 3 + c + (sx > -6 ? 2 : 0)) % 5]), sx - 0.8 + c * 0.27, 0.35 + r * 0.42, -10.15, shelves); }
const tpT = canvasTex(64, 64, (g) => { g.fillStyle = '#f6f6f2'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#7fb6e0'; g.fillRect(0, 22, 64, 18); });
const tpM = new THREE.MeshStandardMaterial({ map: tpT, roughness: 0.9 });
for (let i = 0; i < 18; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.3, 14), tpM); r.position.set(-2.2 + (i % 3) * 0.34, 0.17 + Math.floor(i / 3) * 0.31, -8.6 + (Math.floor(i / 3) % 2) * 0.05); shop.add(r); }
// ---------- people ----------
const me = person({ shirt: '#b3121a', pants: '#24262b', shoes: '#111' });
const customer = person({ shirt: '#5a6b4a', pants: '#3a3226', sleeve: '#5a6b4a', comb: '#4a3a2a' });
// ---------- the white Kombi ----------
const ghostSkin = mat('#bdbab2', { r: 0.9 });
function occupant(col) {
  const g = new THREE.Group();
  box(0.46, 0.55, 0.34, mat(col), 0, 0.98, 0, g);
  const head = new THREE.Group(); head.position.y = 1.43; g.add(head);
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), ghostSkin); hm.scale.set(0.95, 1.1, 0.95); head.add(hm);
  for (const z of [-0.055, 0.055]) box(0.02, 0.035, 0.035, mat('#050505'), 0.14, 0.02, z, head);
  const arm = new THREE.Group(); arm.position.set(0.05, 1.18, 0.26); g.add(arm); box(0.1, 0.42, 0.1, mat(col), 0, 0.2, 0, arm); box(0.09, 0.1, 0.09, ghostSkin, 0, 0.44, 0, arm);
  arm.visible = false; return { g, head, arm };
}
function makeKombi() {
  const g = new THREE.Group(); scene.add(g);
  const white = mat('#ecebe6', { r: 0.35, m: 0.2 });
  box(4.6, 0.72, 1.86, white, 0, 0.66, 0, g);
  box(3.3, 0.66, 1.78, mat('#0a0c11', { t: 0.42, r: 0.05, m: 0.4 }), -0.4, 1.35, 0, g);
  box(3.3, 0.07, 1.8, white, -0.4, 1.71, 0, g);
  for (const x of [1.22, -0.3, -2.02]) box(0.1, 0.66, 1.8, white, x, 1.35, 0, g);
  box(0.9, 0.12, 1.8, white, 1.65, 1.03, 0, g);
  const head = [], tail = [];
  for (const z of [-0.62, 0.62]) { head.push(box(0.04, 0.16, 0.4, mat('#fffbe8', { e: '#fff3c4', ei: 0 }), 2.31, 0.8, z, g)); tail.push(box(0.04, 0.2, 0.32, mat('#5a0a0a', { e: '#ff1a1a', ei: 0 }), -2.31, 0.85, z, g)); }
  const plateT = canvasTex(256, 56, (c) => { c.fillStyle = '#f5f5f5'; c.fillRect(0, 0, 256, 56); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 26, 56); c.fillStyle = '#111'; c.font = '900 36px IN'; c.fillText('HN · K 317', 36, 41); });
  plane(0.52, 0.11, plateT, -2.33, 0.5, 0, -Math.PI / 2, g, false);
  for (const x of [1.5, -1.5]) for (const z of [-0.88, 0.88]) { const w = cyl(0.34, 0.34, 0.24, mat('#141414'), x, 0.34, z, g, 18); w.rotation.x = Math.PI / 2; }
  const door = new THREE.Group(); door.position.set(1.2, 0, 0.93); g.add(door); // front passenger door, hinge at front edge (+z side)
  box(1.4, 0.72, 0.06, white, -0.7, 0.66, 0, door); box(1.4, 0.62, 0.04, mat('#0a0c11', { t: 0.5 }), -0.7, 1.33, 0, door);
  const seats = [[0.35, -0.42], [0.35, 0.42], [-0.95, -0.5], [-0.95, 0.0], [-0.95, 0.5]];
  const occ = ['#2b2e36', null, '#3d3a4a', '#4a3e36', '#2f3d3a'].map((c, i) => { if (!c) return null; const o = occupant(c); o.g.position.set(seats[i][0], -0.08, seats[i][1]); g.add(o.g); return o; });
  const seatEmpty = box(0.12, 0.75, 0.5, mat('#1a1a1d'), 0.02, 1.05, 0.42, g);
  return { g, head, tail, door, occ };
}
const car = makeKombi();
const PARK = [4.5, 0, 2.5];
function carAt(x, lights) { car.g.position.set(x, 0, PARK[2]); car.head.forEach(h => h.material.emissiveIntensity = lights ? 2.2 : 0); car.tail.forEach(h => h.material.emissiveIntensity = lights ? 1.6 : 0); }
const CP = (dx, dy, dz) => [PARK[0] + dx, dy, PARK[2] + dz];
// ---------- the cross at the guardrail ----------
const crossG = new THREE.Group(); crossG.position.set(6.5, 0, 10.95); scene.add(crossG);
const woodM = mat('#7a5530', { r: 1 });
box(0.08, 1.05, 0.06, woodM, 0, 0.52, 0, crossG); box(0.46, 0.08, 0.06, woodM, 0, 0.78, 0, crossG);
const plaqueT = canvasTex(256, 128, (g) => { g.fillStyle = '#efe6cf'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#6b5a3a'; g.lineWidth = 6; g.strokeRect(5, 5, 246, 118); g.fillStyle = '#2a2218'; g.textAlign = 'center'; g.font = '900 44px IN'; g.fillText('MARKUS', 128, 58); g.font = '700 26px IN'; g.fillText('† 03.12.2026 · 3:17', 128, 100); });
const plaque = plane(0.3, 0.15, plaqueT, 0, 0.6, -0.04, Math.PI, crossG, false);
const candle = cyl(0.05, 0.05, 0.12, mat('#8a0f14', { e: '#ff2a1a', ei: 0.8, t: 0.85 }), 0.25, 0.06, -0.12, crossG);
const candleL = new THREE.PointLight('#ff4a2a', 1.6, 3, 1.5); candleL.position.set(6.75, 0.3, 10.8); scene.add(candleL);
for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(['#e6e6e6', '#c9a0d8', '#f0d040'][i % 3])); f.position.set(-0.25 + i * 0.07, 0.05, -0.14 + rnd(i) * 0.06); crossG.add(f); }

function frame(t) {
  setSky('#020306', '#05060c', '#0a0c14'); scene.fog.color.set('#05060a'); scene.fog.near = 10; scene.fog.far = 55; hemi.intensity = 0.18; sun.intensity = 0.05;
  const f7 = flick(t, 3); p7.intensity = 10 * f7; panels[3].material.emissiveIntensity = 1.6 * f7;
  pC.intensity = 8; shopL.intensity = 9; candleL.intensity = 1.4 + Math.sin(t * 13) * 0.2;
  stand(me, 2.0, -9.0, 0); stand(customer, 0, -300, 0, false);
  carAt(-300, false); car.door.rotation.y = 0;
  car.occ.forEach((o, i) => { if (!o) return; o.g.visible = i === 0; o.head.rotation.set(0, 0, 0); o.arm.visible = false; o.arm.rotation.set(0, 0, 0); });
  const occN = (n) => car.occ.forEach((o, i) => { if (o) o.g.visible = i === 0 || [0, 2, 3, 4].indexOf(i) <= n; });
  if (t < S.shop) { // HOOK: white Kombi at pump 7, flickering light
    carAt(PARK[0], false);
    if (t < IMMER) shot(t, [[0, [-6, 2.4, 13], CP(0, 0.9, 0), 46], [KOMBI, [0.5, 1.6, 9.0], CP(0, 1.0, 0), 40], [IMMER, CP(-2.0, 1.4, 5.5), CP(0, 1.1, 0), 36]]);
    else shot(t, [[IMMER, [4.5, 1.9, 2.0], [4.5, 1.9, 0], 40], [S.shop, [4.5, 2.0, 1.15], [4.5, 2.0, 0], 34]]);
  } else if (t < S.car) { // the shop: coffee, cigarettes, toilet paper, customers don't greet
    if (t < KAFFEE) shot(t, [[S.shop, [-14, 7, 12], [-2, 2, -8], 50], [KAFFEE, [-9, 4, 8], [0, 1.5, -9], 46]]);
    else if (t < KIPPEN) shot(t, [[KAFFEE, [5.4, 1.5, -6.9], [5.0, 1.2, -8.15], 44], [KIPPEN, [5.3, 1.4, -7.2], [5.0, 1.15, -8.12], 36]]);
    else if (t < KLO) shot(t, [[KIPPEN, [2.0, 2.2, -11.0], [2.0, 2.1, -14], 46], [KLO, [2.3, 2.1, -11.6], [2.0, 2.0, -14], 40]]);
    else if (t < KUNDEN) shot(t, [[KLO, [-0.5, 1.4, -7.2], [-1.9, 0.9, -8.6], 44], [KUNDEN, [-0.8, 1.6, -6.8], [-1.9, 1.0, -8.6], 42]]);
    else { // customer walks past the counter without a look; I wave
      const k = clamp((t - KUNDEN) / (S.car - KUNDEN)); stand(customer, lerp(-2.5, 6.5, k), -7.2, Math.PI / 2); walk(customer, t);
      stand(me, 2.0, -9.0, 0); if (t > WT(1, 12)) me.arms[1].rotation.set(0, 0, 2.6 + Math.sin(t * 9) * 0.3);
      shot(t, [[KUNDEN, [6.5, 1.8, -6.6], [1.5, 1.2, -8.4], 50], [S.car, [6.0, 1.7, -6.8], [2.0, 1.2, -8.4], 46]]);
    }
  } else if (t < S.back) { // the Kombi doesn't tank, nobody gets out, leaves without lights
    let x = PARK[0];
    if (t < WT(2, 1)) x = lerp(-30, PARK[0], ease((t - S.car + 1.2) / 1.6));
    if (t > FAEHRT) x = PARK[0] + Math.pow(Math.max(0, t - FAEHRT), 1.6) * 3.2;
    carAt(x, t < WT(2, 1) || (t > FAEHRT && t < OHNE));
    pumpScreens[3].material.emissiveIntensity = 0.5;
    if (t < NIEMAND) shot(t, [[S.car, [2.0, 1.75, -9.6], CP(0, 1.0, 0), 50], [NIEMAND, [2.4, 1.7, -7.0], CP(0, 1.0, 0), 42]]);
    else if (t < NACH) shot(t, [[NIEMAND, CP(-2.4, 1.4, 5.2), CP(0.4, 1.0, 0), 48], [NACH, CP(-2.0, 1.35, 4.6), CP(0.4, 1.0, 0), 44]]);
    else if (t < OHNE) shot(t, [[NACH, [-2, 1.5, 8], CP(0, 0.9, 0), 46], [OHNE, [-1, 1.5, 8], [14, 0.9, 2.5], 46]]);
    else shot(t, [[OHNE, [3, 1.4, 6], [20, 0.9, 2.5], 44], [S.back, [3, 1.4, 6], [30, 0.9, 2.5], 40]]);
  } else if (t < S.full) { // passengers appear in the back, waving
    carAt(PARK[0], false); occN(t < DRITTEN ? 0 : 1);
    car.occ.forEach((o, i) => { if (o && i > 0) o.head.rotation.y = 1.25; });
    if (t > WINKEN) [2, 3].forEach((i, k) => { const o = car.occ[i]; o.arm.visible = true; o.arm.rotation.x = -0.15 + Math.sin(t * 5 + k) * 0.35; });
    if (t < DRITTEN) shot(t, [[S.back, [2.0, 1.75, -9.6], CP(-1, 1.1, 0), 46], [DRITTEN, [3.2, 1.6, -6.4], CP(-1, 1.1, 0), 36]]);
    else if (t < WINKEN) shot(t, [[DRITTEN, CP(-0.9, 1.4, -3.9), CP(-0.9, 1.15, 0), 40], [WINKEN, CP(-0.9, 1.35, -3.4), CP(-0.9, 1.15, 0), 36]]);
    else shot(t, [[WINKEN, CP(-0.9, 1.35, -3.3), CP(-0.95, 1.15, 0), 38], [S.full, CP(-0.9, 1.3, -2.9), CP(-0.95, 1.15, 0), 32]]);
  } else if (t < S.out) { // full car, one free seat next to the driver
    carAt(PARK[0], false); occN(2);
    car.occ.forEach((o, i) => { if (o && i > 0) o.head.rotation.y = 1.25; });
    if (t > NEBEN) car.occ[0].head.rotation.y = -1.4 * ease((t - NEBEN) / 0.8);
    if (t < PLATZ) shot(t, [[S.full, [7.5, 3.2, -5.0], CP(-0.4, 1.0, 0), 44], [PLATZ, [6.5, 2.6, -2.5], CP(-0.4, 1.1, 0), 40]]);
    else if (t < VORNE) shot(t, [[PLATZ, CP(-0.4, 1.5, -4.0), CP(-0.3, 1.1, 0), 46], [VORNE, CP(-0.2, 1.45, -3.6), CP(-0.1, 1.1, 0), 42]]);
    else shot(t, [[VORNE, CP(0.35, 1.35, 3.4), CP(0.35, 1.05, 0), 38], [S.out, CP(0.35, 1.3, 2.4), CP(0.35, 1.08, 0), 32]]);
  } else if (t < S.door) { // 3:16 – I go outside, everything is silent
    p7.intensity = 4; panels[3].material.emissiveIntensity = 0.6;
    if (t < GEHE) { stand(me, 2.0, -9.0, 0); shot(t, [[S.out, [2.0, 1.9, -4.6], [2.0, 1.2, -9], 52], [GEHE, [2.0, 1.85, -5.2], [2.0, 1.2, -9], 48]]); }
    else {
      const k = clamp((t - GEHE) / (S.door - GEHE - 0.6)); const pts = [[2.0, -9.0], [3.0, -6.0], [5.0, -1.5], [5.3, 4.9]];
      const seg = Math.min(2, Math.floor(k * 3)), kk = k * 3 - seg; const a = pts[seg], b = pts[seg + 1];
      stand(me, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), Math.atan2(b[0] - a[0], b[1] - a[1])); if (k < 1) walk(me, t);
      if (k >= 1) { stand(me, 5.3, 4.9, Math.PI); }
      if (t < STILL) shot(t, [[GEHE, [6.0, 2.4, -3.5], [3.0, 1.2, -6], 50], [STILL, [8.0, 2.0, 0], [4.5, 1.2, -2], 50]]);
      else shot(t, [[STILL, [-6, 3.5, 9], [4.5, 1.0, 3], 46], [S.door, [-4, 3.0, 8], [4.5, 1.0, 3], 42]]);
    }
  } else if (t < S.cross) { // the Kombi rolls in, the passenger door opens
    const x = t < TUER ? lerp(-26, PARK[0], ease((t - S.door) / (TUER - S.door))) : PARK[0];
    carAt(x, false); occN(2); stand(me, 5.3, 4.9, Math.PI);
    car.occ.forEach((o, i) => { if (o && i > 0) o.head.rotation.y = -1.25; });
    const op = ease((t - TUER - 0.3) / 1.4); car.door.rotation.y = 1.1 * op;
    if (t > SAGT) car.occ[0].head.rotation.y = -1.35 * ease((t - SAGT) / 0.6);
    if (t < TUER) shot(t, [[S.door, [7.5, 1.7, 7.2], [2, 1.0, 2.5], 46], [TUER, [7.2, 1.7, 6.8], [4.5, 1.0, 2.5], 42]]);
    else if (t < SAGT) shot(t, [[TUER, [8.5, 2.2, 7.0], CP(0.2, 1.1, 0.8), 42], [SAGT, [8.0, 2.0, 6.4], CP(0.2, 1.1, 0.8), 38]]);
    else if (t < WIR) shot(t, [[SAGT, CP(0.9, 1.5, 2.0), CP(0.35, 1.35, -0.42), 36], [WIR, CP(0.8, 1.45, 1.6), CP(0.35, 1.35, -0.42), 32]]);
    else shot(t, [[WIR, CP(0.3, 1.45, 1.7), CP(-1.0, 1.3, -0.1), 48], [S.cross, CP(0.2, 1.42, 1.4), CP(-1.0, 1.3, -0.1), 42]]);
  } else { // the wooden cross at the guardrail – my name
    carAt(PARK[0], false); occN(2); car.door.rotation.y = 1.1;
    car.occ.forEach((o, i) => { if (o) o.head.rotation.y = i ? -1.25 : -1.35; });
    const turn = ease((t - S.cross) / 1.2); stand(me, 5.3, 4.9, Math.PI * (1 - turn));
    p7.intensity = 2.5 * flick(t, 5);
    if (t < KREUZ) shot(t, [[S.cross, [5.3, 1.6, 7.8], [5.3, 1.5, 4.9], 44], [KREUZ, [5.0, 2.0, 3.2], [6.5, 0.6, 10.9], 44]]);
    else if (t < MIT) shot(t, [[KREUZ, [5.2, 1.9, 3.6], [6.5, 0.6, 10.9], 40], [MIT, [5.9, 1.2, 8.2], [6.5, 0.6, 10.9], 36]]);
    else shot(t, [[MIT, [6.5, 0.75, 10.2], [6.5, 0.6, 10.95], 34], [NAMEN, [6.5, 0.66, 10.55], [6.5, 0.6, 10.95], 30], [TIM.total, [6.5, 0.64, 10.45], [6.5, 0.6, 10.95], 28]]);
  }
  ov(t); renderer.render(scene, camera);
}
function ov(t) {
  const o = makeOverlay();
  o.add(t, 0.2, S.shop - 0.1, `<div class="ttl" style="STY">Jede Nacht um <b>3:17</b>.<br>Immer Säule <b>sieben</b>.</div>`);
  o.add(t, S.out + 0.1, GEHE, `<div class="ttl" style="STY;font:900 120px/1 IN;color:#ff3b3b;top:300px">03:16</div>`);
  o.add(t, NAMEN + 0.4, TIM.total + 2, `<div class="ttl" style="STY;top:1120px;font-size:30px">Hast du's beim ersten Mal gecheckt? 👇</div>`);
  finishOverlay(t, o, [IMMER, S.shop, KAFFEE, KIPPEN, KLO, KUNDEN, S.car, NIEMAND, NACH, OHNE, S.back, DRITTEN, WINKEN, S.full, PLATZ, VORNE, S.out, GEHE, STILL, S.door, TUER, SAGT, WIR, S.cross, KREUZ, MIT], [NAMEN]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
