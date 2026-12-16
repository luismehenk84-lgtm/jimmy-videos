// ================= WISCHMANN NEU 01 – DER FAHRER =================
// Kein Sprecher. Eine Situation, dann die Geste mit Luis' Originalton (geste_luis.wav, 2.07 s):
// "Hey" 0.10–0.70, pff 1.17–1.33, pfff 1.60–1.95 (relativ zu GS).
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const GS = 5.7;           // gesture sound start
const HONK = [8.75, 9.05];

// ---------- set: quiet street ----------
house(-14, -10, '#f2d9b3', '#b5523b', 0, 8, 6, 4.2); house(-4, -10, '#cfe0ea', '#4a5f7a', 0, 8, 6, 3.8); house(6, -10, '#efe6d8', '#8a5a3a', 0, 8, 6, 4.4); house(16, -10, '#d9e8c8', '#7a3a3a', 0, 8, 6, 3.6);
house(-10, 13, '#e8d8c8', '#6a4a3a', Math.PI, 8, 6, 4); house(10, 13, '#dcd4ea', '#5a5a7a', Math.PI, 8, 6, 4);
tree(-9, -6.5, 0.8); tree(1, -6.5, 0.7); tree(11, -6.5, 0.85);
// zebra crossing
for (let i = 0; i < 7; i++) box(0.5, 0.05, 5.6, mat('#f4f4f4'), -3.4 + i * 0.9, 0.03, 0, road).castShadow = false;
// trash bin on far sidewalk
const bin = new THREE.Group(); scene.add(bin); cyl(0.32, 0.28, 0.95, mat('#2f6b3a'), 0, 0.48, 0, bin, 12); box(0.72, 0.08, 0.72, mat('#244f2c'), 0, 0.98, 0, bin);
const BIN0 = V(-3.9, 0, -4.1);

function makeCar(c) {
  const g = new THREE.Group(); scene.add(g); const bm = mat(c, { r: 0.4, m: 0.4 });
  box(4.0, 0.7, 1.75, bm, 0, 0.6, 0, g); box(2.2, 0.6, 1.6, mat('#1c2a3a', { r: 0.1, m: 0.4 }), -0.3, 1.2, 0, g); box(2.3, 0.08, 1.64, bm, -0.3, 1.52, 0, g);
  for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const w = cyl(0.32, 0.32, 0.22, mat('#111'), x, 0.32, z, g, 10); w.rotation.x = Math.PI / 2; }
  g.blink = []; for (const [x, z] of [[2.02, -0.65], [2.02, 0.65], [-2.02, -0.65], [-2.02, 0.65]]) { const b = box(0.06, 0.14, 0.3, mat('#ffa21a', { e: '#ff9a00', ei: 2 }), x, 0.75, z, g); g.blink.push(b); }
  box(0.05, 0.16, 0.4, mat('#fff6c8', { e: '#fff6c8', ei: 0.6 }), 2.02, 0.72, -0.35, g); box(0.05, 0.16, 0.4, mat('#fff6c8', { e: '#fff6c8', ei: 0.6 }), 2.02, 0.72, 0.35, g);
  return g;
}
const car = makeCar('#e3262f');
const driver = person({ shirt: '#3a3a3a', pants: '#222', comb: '#c9a06a', glasses: true }); car.add(driver.g); driver.g.scale.setScalar(0.72);

// car path: [t, x, z, ry]  (ry: heading, car faces +x locally; ry=0 → driving towards +x)
const CK = [[0, -11.5, -1.4, 0], [1.6, -6.8, -1.4, 0], [2.2, -3.6, -3.6, 0.35], [2.8, 0.0, -2.0, -0.3], [3.0, 1.4, -1.4, 0],
            [4.2, 2.6, -1.0, Math.PI * 2], [5.0, 3.4, 1.4, Math.PI * 2 + 0.85], [99, 3.4, 1.4, Math.PI * 2 + 0.85]];
function carAt(t) {
  let i = 0; while (i < CK.length - 2 && t > CK[i + 1][0]) i++;
  const a = CK[i], b = CK[i + 1]; const k = clamp((t - a[0]) / (b[0] - a[0])); const e = i === 4 ? k : ease(k);
  let z = lerp(a[2], b[2], e); if (t < 1.6) z += Math.sin(t * 5.5) * 1.3 * clamp(t / 0.4); // swerving
  return [lerp(a[1], b[1], e), z, lerp(a[3], b[3], e)];
}

// ---------- Wischmann ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WX = 1.6, WZ = 4.7;
const CAM = V(WX - 2.3, 1.8, WZ + 4.4);
const faceCam = Math.atan2(CAM.x - WX, CAM.z - WZ);

function gesture(t) { // returns phase
  const k = t - GS; lips.visible = false; thumb.visible = false;
  if (k < 0) return 'pre';
  if (k < 0.85) { thumb.visible = true; const e = ease((k - 0.02) / 0.2); wm.arms[0].rotation.set(0, 0, -1.25 * e); wm.head.rotation.y = -0.35 * e; return 'he'; }
  if (k < 2.0) { const e = ease((k - 0.85) / 0.3); wm.head.rotation.y = -0.35 * (1 - e); lips.visible = k > 1.05; wm.arms[0].rotation.set(lerp(0, -2.55, e), 0, lerp(-1.25, -0.15, e)); return 'pff'; }
  if (k < 2.4) { const u = (k - 2.0) / 0.4; if (u < 0.45) { const e = ease(u / 0.45); wm.arms[0].rotation.set(lerp(-2.55, -2.2, e), 0, lerp(-0.15, 0.65, e)); } else { const e = ease((u - 0.45) / 0.55); wm.arms[0].rotation.set(lerp(-2.2, -0.9, e), 0, lerp(0.65, 0.6, e)); } return 'wipe'; }
  const e = ease((k - 2.4) / 0.35); wm.arms[0].rotation.set(lerp(-0.9, 0, e), 0, lerp(0.6, 0, e)); return 'poker';
}

// ================= FRAME =================
function frame(t) {
  setSky('#8fb3d9', '#c4d8ea', '#e8eef4'); hemi.intensity = 1.25; sun.intensity = 2.0;
  sun.target.position.set(0, 0, 0); sun.position.set(10, 18, 12);
  // car
  const [cx, cz, cry] = carAt(t); car.position.set(cx, 0, cz); car.rotation.y = -cry;
  car.rotation.z = t > 1.9 && t < 2.2 ? Math.sin((t - 1.9) / 0.3 * Math.PI) * 0.12 : 0; car.position.y = t > 1.9 && t < 2.2 ? Math.sin((t - 1.9) / 0.3 * Math.PI) * 0.25 : 0;
  stand(driver, -0.2, -0.4, Math.PI / 2); driver.g.position.y = 0.12; driver.arms[0].rotation.set(-1.4, 0, 0); driver.arms[1].rotation.set(-1.4, 0, 0);
  const wrongBlink = t < 1.7 ? [1, 3] : [0, 1, 2, 3]; // right blinker while swerving left, then hazards
  car.blink.forEach((b, i) => b.visible = (t > 5.0 || t < 1.7) && wrongBlink.includes(i) && Math.floor(t * 3) % 2 === 0);
  // bin gets hit at 2.55
  const kb = t - 2.12; if (kb < 0) { bin.position.copy(BIN0); bin.rotation.set(0, 0, 0); } else { bin.position.set(BIN0.x + kb * 3.5, Math.max(0, kb * 6 - kb * kb * 9.8), BIN0.z - kb * 2.2); bin.rotation.set(kb * 4, 0, kb * 7); if (bin.position.y <= 0 && kb > 0.3) bin.rotation.set(Math.PI / 2, 0, 1.2); }
  // Wischmann: watches the car, then turns to camera
  stand(wm, WX, WZ, 0); wm.arms.forEach(a => a.rotation.set(0, 0, 0)); wm.head.rotation.set(0, 0, 0);
  const look = Math.atan2(cx - WX, cz - WZ);
  const watchRy = clamp(look, -2.6, 2.6);
  const turn = ease((t - (GS - 0.45)) / 0.4);
  wm.g.rotation.y = lerp(lerp(faceCam - 0.9, watchRy, 0.75), faceCam, turn);
  gesture(t);
  if (t > HONK[0] - 0.05 && t < HONK[1] + 0.3) wm.head.rotation.x = 0; // stays a poker face
  // camera: wide on the street, push in on Wischmann for the gesture
  const wp = V(WX, 0, WZ);
  shot(t, [[0, [-4.0, 1.5, 7.2], [-8.0, 1.0, -1.4], 54], [1.8, [-3.6, 1.5, 7.2], [-4.0, 1.0, -1.8], 52], [3.4, [-3.0, 1.6, 7.6], [1.0, 1.0, -0.8], 50], [4.9, [-2.6, 1.7, 8.6], [2.4, 1.1, 1.4], 46], [GS - 0.4, [WX - 2.6, 1.7, WZ + 4.8], [WX - 0.2, 1.3, WZ - 0.3], 40],
           [GS + 0.2, [WX - 2.4, 1.8, WZ + 4.5], [WX + 0.2, 1.45, WZ], 38], [GS + 2.6, [WX - 1.9, 1.75, WZ + 3.6], [WX + 0.2, 1.5, WZ], 35],
           [TOT, [WX - 1.7, 1.75, WZ + 3.3], [WX + 0.2, 1.55, WZ], 34]]);
  camShake(t, t > 2.1 && t < 2.7 ? 2.12 : -99, 0.06);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t < GS - 0.2) o.h.push(`<div class="hook" style="opacity:${clamp((GS - 0.2 - t) / 0.3)}">Wenn einer SO fährt:</div>`);
  if (t >= 0.4 && t < 1.8) o.h.push(`<div class="tag" style="left:120px;top:640px">blinkt rechts ➡️ fährt links ⬅️</div>`);
  if (t >= 4.7 && t < 5.5) o.h.push(`<div class="tag" style="left:150px;top:640px">parkt auf dem Zebrastreifen 🦓</div>`);
  if (t >= GS + 0.1 && t < GS + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - GS - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
  if (t >= GS + 1.15 && t < GS + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff</div>`);
  if (t >= HONK[0] && t < HONK[1] + 0.5) o.h.push(`<div class="tag" style="left:40px;top:560px">HUUUP 📯</div>`);
  if (t >= TOT - 1.6) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - TOT + 1.6) / 0.3)})">Wem schickst du das? 👇</div>`);
  finishOverlay(t, o, [], []);
}

window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
