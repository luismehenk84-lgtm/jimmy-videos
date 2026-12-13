// ===== Gruselstory 4: Das Klopfen (Plattenbau, 5. Stock) =====
RED = new Set(['zwei', 'dreimal', 'nie', 'oktober', 'fünfter', 'viermal', 'hausverwaltung', 'still', 'leer', 'eiskalt', 'außenwand', 'stock', 'wieder']);
const WT = (i, k) => TIM.lines[i].wt ? TIM.lines[i].wt[Math.min(k, TIM.lines[i].wt.length - 1)][0] : L[i];
const KLOPFT = WT(0, 4), WAND0 = WT(0, 9), DREI0 = WT(0, 10), DREI1 = WT(1, 3), SEIT = WT(1, 4), UNSER = WT(1, 6),
  WOHNE = WT(2, 5), PLATTE = WT(2, 11), VIER = WT(3, 3), DANN = WT(3, 4), OB = WT(4, 5), DANN2 = WT(5, 7), DIEW = WT(5, 10), LEER = WT(5, 18),
  HAND = WT(6, 3), SIE = WT(6, 7), ERST = WT(6, 10), AUSSEN = WT(7, 9), FUENF = WT(7, 10), UND = WT(7, 12), KL2 = WT(7, 14), WIEDER = WT(7, 15);
const LOOP = WIEDER + 0.75;
grass.visible = false; road.visible = false; village.visible = false;
function flick(t, seed) { return (Math.sin(t * 23 + seed) + Math.sin(t * 7.1 + seed * 2)) > 1.5 ? 0.2 : 1; }
const FL = 15; // 5. Stock
// knock times
const KN_IN = [KLOPFT, KLOPFT + 0.3, KLOPFT + 0.6, DREI0, DREI0 + 0.3, DREI0 + 0.6, DREI1, DREI1 + 0.3, DREI1 + 0.6, VIER, VIER + 0.3, VIER + 0.6, VIER + 0.9];
for (let x = DANN; x < S.call - 0.15; x += 0.2) KN_IN.push(x);
const KN_OUT = [KL2, KL2 + 0.3, KL2 + 0.6];
const lastKnock = (arr, t) => { let b = -9; for (const k of arr) if (k <= t && k > b) b = k; return t - b; };
// ---------- ground + building ----------
box(300, 0.1, 300, mat('#5e636b', { r: 1 }), 0, -0.05, 0);
const panelT = canvasTex(512, 512, (g) => { g.fillStyle = '#7d7a72'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(0,0,0,${rnd(i) * 0.08})`; g.fillRect(rnd(i + 3) * 512, rnd(i + 7) * 512, 3, 3); } g.strokeStyle = '#66635b'; g.lineWidth = 3; for (let y = 0; y <= 512; y += 512 / 7) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } for (let x = 0; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } g.fillStyle = 'rgba(60,50,40,.25)'; for (let i = 0; i < 30; i++) g.fillRect(rnd(i * 5) * 512, rnd(i * 9) * 512, 6, 40 + rnd(i) * 80); });
const BX0 = -39.7, BX1 = 4.3, BW = BX1 - BX0, BH = 21;
box(0.3, BH, 12, new THREE.MeshStandardMaterial({ map: panelT, roughness: 1 }), 4.15, BH / 2, 0);   // gable = the "neighbour wall"
const facT = canvasTex(1024, 512, (g) => {
  g.fillStyle = '#8e8a80'; g.fillRect(0, 0, 1024, 512); const sx = 1024 / BW, sy = 512 / BH;
  for (let f = 0; f < 7; f++) for (let w = 0; w < 12; w++) { const x0 = (1.0 + w * 3.6) * sx, y0 = 512 - (f * 3 + 2.4) * sy; const lit = (f === 5 && w === 11) ? 2 : (rnd(f * 13 + w) > 0.86 ? 1 : 0);
    g.fillStyle = lit === 2 ? '#ffcf7a' : lit ? '#e8b86a' : '#14161c'; g.fillRect(x0, y0, 1.6 * sx, 1.4 * sy); g.fillStyle = '#5d594f'; g.fillRect(0, 512 - (f * 3 + 0.05) * sy, 1024, 3); }
});
for (const z of [6.05, -6.05]) { const m = plane(BW, BH, facT, (BX0 + BX1) / 2, BH / 2, z, z > 0 ? 0 : Math.PI, scene, false); m.material.emissive = new THREE.Color('#ffffff'); m.material.emissiveMap = facT; m.material.emissiveIntensity = 0.35; }
box(BW + 0.4, 0.4, 12.4, mat('#4a4844'), (BX0 + BX1) / 2, BH + 0.2, 0);
box(30, 18, 12, mat('#3c3b3a', { r: 1 }), -30, 9, -45);  // other block in the fog
const lampL = new THREE.PointLight('#ffae5c', 55, 34, 1.0); lampL.position.set(10, 5, 4); scene.add(lampL);
cyl(0.08, 0.1, 5, mat('#444', { m: 0.5 }), 10.5, 2.5, 4.5); box(0.6, 0.15, 0.3, mat('#222', { e: '#ffae5c', ei: 2 }), 10.3, 5.05, 4.4);
// ---------- the flat (interior) ----------
const room = new THREE.Group(); scene.add(room);
box(8, 0.1, 6, mat('#6b4a32', { r: 0.8 }), 0, FL - 0.05, 0, room);
box(8, 0.1, 6, mat('#cfcac0'), 0, FL + 2.75, 0, room);
const wallM = mat('#b8b19a', { r: 1 });
box(8, 2.8, 0.1, wallM, 0, FL + 1.4, -3.05, room); box(8, 2.8, 0.1, wallM, 0, FL + 1.4, 3.05, room); box(0.1, 2.8, 6, mat('#a9a38e', { r: 1 }), -4.05, FL + 1.4, 0, room);
const paperT = canvasTex(512, 256, (g) => { g.fillStyle = '#c9c3a4'; g.fillRect(0, 0, 512, 256); g.strokeStyle = 'rgba(120,110,80,.35)'; g.lineWidth = 2; for (let x = 0; x < 512; x += 24) for (let y = 0; y < 256; y += 32) { g.beginPath(); g.arc(x + (y / 32 % 2) * 12, y, 6, 0, Math.PI * 2); g.stroke(); } for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${rnd(i) * 0.06})`; g.fillRect(rnd(i + 1) * 512, rnd(i + 2) * 256, 2, 2); } });
const kWall = plane(6, 2.8, paperT, 3.97, FL + 1.4, 0, -Math.PI / 2, room, false);  // knock wall (inner face)
// tally marks
const tallyT = canvasTex(256, 128, (g) => { g.strokeStyle = '#3a3428'; g.lineWidth = 4; g.lineCap = 'round'; for (let n = 0; n < 6; n++) { const x0 = 12 + n * 40; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + i * 7, 30 + (n % 2) * 40); g.lineTo(x0 + i * 7 + 1, 62 + (n % 2) * 40); g.stroke(); } g.beginPath(); g.moveTo(x0 - 4, 56 + (n % 2) * 40); g.lineTo(x0 + 28, 36 + (n % 2) * 40); g.stroke(); } });
plane(0.9, 0.45, tallyT, 3.955, FL + 1.25, 1.55, -Math.PI / 2, room, false);
// picture frame that rattles
const frameG = new THREE.Group(); frameG.position.set(3.93, FL + 1.85, -1.6); room.add(frameG);
box(0.04, 0.5, 0.65, mat('#3a2a1a'), 0, 0, 0, frameG);
const picT = canvasTex(128, 96, (g) => { g.fillStyle = '#6f8fa8'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#3f5f3a'; g.beginPath(); g.moveTo(0, 96); g.lineTo(40, 40); g.lineTo(80, 70); g.lineTo(128, 30); g.lineTo(128, 96); g.fill(); });
plane(0.55, 0.4, picT, -0.025, 0, 0, -Math.PI / 2, frameG, false);
// bed + nightstand + clock
box(1.9, 0.45, 2.1, mat('#3c3f4a'), 2.95, FL + 0.23, -1.9, room); box(1.85, 0.15, 2.0, mat('#7d8799'), 2.95, FL + 0.52, -1.9, room); box(0.55, 0.15, 0.6, mat('#e6e2d8'), 3.55, FL + 0.66, -1.9, room);
box(0.5, 0.55, 0.5, mat('#5a4030'), 3.65, FL + 0.28, -0.45, room);
const clockT = canvasTex(256, 96, (g) => { g.fillStyle = '#080808'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#ff2a1a'; g.font = '900 78px IN'; g.textAlign = 'center'; g.fillText('02:00', 128, 80); });
box(0.18, 0.13, 0.36, mat('#151515'), 3.65, FL + 0.62, -0.45, room);
plane(0.33, 0.12, clockT, 3.555, FL + 0.62, -0.45, -Math.PI / 2, room, true);
const lamp = new THREE.PointLight('#ffb26a', 3.2, 9, 1.4); lamp.position.set(2.6, FL + 1.3, -0.3); scene.add(lamp);
const moonL = new THREE.PointLight('#7f9cff', 4, 14, 1.2); moonL.position.set(-2, FL + 2.4, 2.0); scene.add(moonL);
// moving boxes
const boxT = canvasTex(128, 64, (g) => { g.fillStyle = '#b48a57'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#222'; g.font = '900 22px IN'; g.fillText('KÜCHE', 10, 30); g.font = '700 16px IN'; g.fillText('Umzug Okt.', 10, 54); });
[[-3.3, 2.3, 0], [-2.6, 2.4, 0], [-3.1, 2.3, 1]].forEach(([x, z, l], i) => { box(0.6, 0.45, 0.5, mat('#b48a57'), x, FL + 0.23 + l * 0.45, z, room); plane(0.5, 0.25, boxT, x, FL + 0.25 + l * 0.45, z - 0.26, Math.PI, room, false); });
// frost on the wall
const frostT = canvasTex(256, 256, (g) => { g.strokeStyle = 'rgba(235,245,255,.9)'; g.lineWidth = 1.5; for (let i = 0; i < 70; i++) { let x = 128, y = 128, a = rnd(i) * 6.28; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 8; s++) { a += (rnd(i * 7 + s) - 0.5) * 0.9; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y); } g.stroke(); } const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(230,240,255,.55)'); gr.addColorStop(1, 'rgba(230,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
const frost = plane(1.4, 1.4, frostT, 3.95, FL + 1.4, 0.5, -Math.PI / 2, room, true); frost.material.opacity = 0;
// knock ripples (inside + outside)
const ripM = () => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false });
const ripIn = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 6, 40), ripM()); r.rotation.y = Math.PI / 2; r.position.set(3.94, FL + 1.4, 0.5); scene.add(r); return r; });
const ripOut = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 40), ripM()); r.rotation.y = Math.PI / 2; r.position.set(4.32, FL + 1.35, 0.5); scene.add(r); return r; });
function ripples(rs, arr, t) { const ks = arr.filter(k => k <= t && t - k < 0.7).slice(-3); rs.forEach((r, i) => { const k = ks[i]; if (k === undefined) { r.material.opacity = 0; return; } const a = (t - k) / 0.7; r.scale.setScalar(1 + a * 3); r.material.opacity = 0.7 * (1 - a); }); }
// ---------- me ----------
const me = person({ shirt: '#3b4250', pants: '#2a2d33', shoes: '#111', comb: '#2a1f18' });
const phone = box(0.08, 0.16, 0.02, mat('#111', { e: '#6aa8ff', ei: 0.4 }), 0, -0.7, 0.1, me.arms[1]); phone.visible = false;
const place = (p, x, z, ry) => { stand(p, x, z, ry); p.g.position.y += FL; };
// ---------- hallway set (far away) ----------
const HZ = 200; const hall = new THREE.Group(); hall.position.set(0, 0, HZ); scene.add(hall);
box(8, 0.1, 4, mat('#5a5f58'), 0, -0.05, 0, hall); box(8, 2.8, 0.1, mat('#7f8a7a', { r: 1 }), 0, 1.4, -1.55, hall); box(8, 0.1, 4, mat('#bbb'), 0, 2.8, 0, hall);
box(8, 1.1, 0.02, mat('#4f6a5a'), 0, 0.55, -1.49, hall);
const doorM = mat('#6b4b2e', { r: 0.7 });
box(1.0, 2.05, 0.08, doorM, -1.3, 1.03, -1.48, hall); box(1.0, 2.05, 0.08, doorM, 1.8, 1.03, -1.48, hall);
for (const x of [-0.95, 2.15]) box(0.12, 0.04, 0.06, mat('#c8c8c8', { m: 0.8 }), x, 1.0, -1.42, hall);
const stickT = canvasTex(256, 128, (g) => { g.fillStyle = '#f4e9a0'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#b3121a'; g.font = '900 36px IN'; g.textAlign = 'center'; g.fillText('LEERSTAND', 128, 54); g.fillStyle = '#222'; g.font = '700 20px IN'; g.fillText('seit 11/2024 · HV Süd', 128, 92); });
plane(0.5, 0.25, stickT, -1.3, 1.4, -1.43, 0, hall, false);
const plateT = canvasTex(128, 48, (g) => { g.fillStyle = '#d8d2b8'; g.fillRect(0, 0, 128, 48); g.fillStyle = '#222'; g.font = '800 24px IN'; g.textAlign = 'center'; g.fillText('5.04', 64, 33); });
plane(0.22, 0.08, plateT, 1.8, 1.65, -1.43, 0, hall, false);
for (let i = 0; i < 6; i++) box(0.9, 0.01, 0.6, mat('#7a705e', { t: 0.4 }), -1.3 + (rnd(i) - 0.5) * 0.4, 0.005, -1.0 + rnd(i + 4) * 0.3, hall);  // dust/flyers
const hallL = new THREE.PointLight('#d8ffe6', 6, 8, 1.3); hallL.position.set(0, 2.5, HZ); scene.add(hallL);
// ---------- the thing outside ----------
const lurk = new THREE.Group(); scene.add(lurk); lurk.position.set(4.42, FL + 0.45, -0.79); lurk.rotation.y = -Math.PI / 2;
const dark = mat('#0b0b0e', { r: 1 }), pale = mat('#cfc9bd', { r: 0.9 });
box(0.26, 1.0, 0.14, dark, 0, 0, 0, lurk);
const lHead = new THREE.Group(); lHead.position.y = 0.7; lurk.add(lHead);
const lh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), pale); lh.scale.set(0.9, 1.2, 0.9); lHead.add(lh);
for (const x of [-0.065, 0.065]) box(0.06, 0.05, 0.03, mat('#000'), x, 0.03, 0.145, lHead); box(0.05, 0.08, 0.03, mat('#000'), 0, -0.09, 0.15, lHead);
const lArms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(0.2 * s, 0.4, 0); lurk.add(a); box(0.08, 1.15, 0.08, dark, 0, -0.55, 0, a); box(0.06, 0.22, 0.05, pale, 0, -1.2, 0, a); return a; });
lArms[0].rotation.set(0, 0, -2.3);
for (const s of [-1, 1]) { const l = box(0.08, 1.4, 0.08, dark, 0.3 * s, -1.05, 0, lurk); l.rotation.z = 0.45 * s; }
// ---------- frame ----------
function frame(t) {
  setSky('#020306', '#05060c', '#0a0c14'); scene.fog.color.set('#05060a'); scene.fog.near = 12; scene.fog.far = 70; hemi.intensity = 0.07; sun.intensity = 0.03; scene.environmentIntensity = 0.1; renderer.toneMappingExposure = 0.95;
  lamp.intensity = 2.6 * flick(t, 2); moonL.intensity = 2.2; lampL.intensity = 28 * (t > AUSSEN - 0.1 ? flick(t, 7) : 1); hallL.intensity = 6 * flick(t, 4);
  place(me, 0, -300, 0); me.g.visible = false; phone.visible = false; lurk.visible = false; frost.material.opacity = 0;
  frameG.rotation.x = 0; frameG.position.y = FL + 1.85;
  ripples(ripIn, KN_IN, t >= LOOP ? t - LOOP : t); ripples(ripOut, KN_OUT, t);
  const knockArm = (arr) => { const d = lastKnock(arr, t); me.arms[1].rotation.set(-1.45 + (d < 0.15 ? -0.18 * Math.sin(d / 0.15 * Math.PI) : 0), 0, 0); };
  const tt = t >= LOOP ? t - LOOP : t;  // loop: last image = first image
  if (tt < S.back && (t < S.back || t >= LOOP)) { // HOOK: the wall at 2:00
    if (tt < KLOPFT) shot(tt, [[0, [-1.5, FL + 1.7, 2.4], [3.98, FL + 1.3, 0.2], 50], [KLOPFT, [0.0, FL + 1.6, 1.6], [3.98, FL + 1.35, 0.4], 44]]);
    else if (tt < WAND0) shot(tt, [[KLOPFT, [2.5, FL + 1.45, 0.9], [3.98, FL + 1.4, 0.5], 42], [WAND0, [2.95, FL + 1.42, 0.75], [3.98, FL + 1.4, 0.5], 36]]);
    else if (tt < DREI0) shot(tt, [[WAND0, [2.75, FL + 0.85, -0.3], [3.56, FL + 0.62, -0.45], 40], [DREI0, [2.95, FL + 0.78, -0.38], [3.56, FL + 0.62, -0.45], 34]]);
    else shot(tt, [[DREI0, [1.0, FL + 1.5, -0.4], [3.98, FL + 1.4, 0.5], 46], [S.back, [1.6, FL + 1.45, 0.0], [3.98, FL + 1.4, 0.5], 40]]);
  } else if (t < S.flat) { // I knock back
    place(me, 3.26, 0.89, Math.PI / 2);
    if (t < SEIT) knockArm(KN_IN.filter(k => k >= DREI1 - 0.01 && k < SEIT));
    if (t < DREI1) shot(t, [[S.back, [1.6, FL + 1.8, 2.8], [3.5, FL + 1.3, 0.6], 46], [DREI1, [2.0, FL + 1.75, 2.5], [3.6, FL + 1.35, 0.6], 42]]);
    else if (t < SEIT) shot(t, [[DREI1, [3.0, FL + 1.55, 1.55], [3.95, FL + 1.4, 0.5], 40], [SEIT, [3.15, FL + 1.5, 1.4], [3.95, FL + 1.4, 0.5], 36]]);
    else if (t < UNSER) { me.g.visible = false; shot(t, [[SEIT, [3.0, FL + 1.3, 1.55], [3.98, FL + 1.25, 1.55], 40], [UNSER, [3.3, FL + 1.28, 1.55], [3.98, FL + 1.25, 1.55], 34]]); }
    else { place(me, 2.6, -0.2, Math.PI / 2); me.head.rotation.y = 0.15; shot(t, [[UNSER, [-1.8, FL + 1.7, 1.6], [3.0, FL + 1.2, -0.3], 48], [S.flat, [-1.2, FL + 1.6, 1.2], [3.0, FL + 1.2, -0.3], 44]]); }
  } else if (t < S.four) { // never seen him / Oktober / Plattenbau 5. Stock
    if (t < WOHNE) shot(t, [[S.flat, [0.6, 1.6, HZ + 2.4], [-1.3, 1.2, HZ - 1.5], 46], [WOHNE, [0.2, 1.55, HZ + 1.8], [-1.3, 1.2, HZ - 1.5], 40]]);
    else if (t < PLATTE) shot(t, [[WOHNE, [-1.4, FL + 1.1, 0.6], [-2.9, FL + 0.4, 2.3], 46], [PLATTE, [-1.7, FL + 1.0, 0.9], [-2.9, FL + 0.4, 2.3], 40]]);
    else shot(t, [[PLATTE, [-20, 3, 36], [-4, 12, 6], 40], [S.four, [-13, 7, 31], [1.5, 16, 6], 34]]);
  } else if (t < S.call) { // four knocks, then it never stops
    const d = lastKnock(KN_IN, t); if (t > VIER && d < 0.12) { frameG.rotation.x = 0.06 * Math.sin(t * 90); frameG.position.y = FL + 1.85 + 0.01; }
    if (t < VIER) shot(t, [[S.four, [-1.0, FL + 1.6, 2.2], [3.98, FL + 1.3, 0], 50], [VIER, [0.2, FL + 1.55, 1.6], [3.98, FL + 1.35, 0.3], 44]]);
    else if (t < DANN) shot(t, [[VIER, [2.6, FL + 1.45, 0.95], [3.98, FL + 1.4, 0.5], 40], [DANN, [2.9, FL + 1.42, 0.8], [3.98, FL + 1.4, 0.5], 36]]);
    else { shot(t, [[DANN, [1.4, FL + 1.6, 1.4], [3.95, FL + 1.55, -0.6], 46], [S.call, [1.9, FL + 1.6, 1.1], [3.95, FL + 1.55, -0.6], 42]]); camera.position.x += Math.sin(t * 61) * 0.01; camera.position.y += Math.sin(t * 47) * 0.01; }
  } else if (t < S.wall) { // the call
    place(me, 1.0, 0.2, -0.35); phone.visible = true; me.arms[1].rotation.set(-2.35, 0, 0.55);
    if (t < OB) shot(t, [[S.call, [0.4, FL + 1.75, 2.6], [1.0, FL + 1.65, 0.2], 44], [OB, [0.5, FL + 1.75, 2.3], [1.0, FL + 1.68, 0.2], 40]]);
    else if (t < S.empty) shot(t, [[OB, [-0.6, FL + 1.8, 1.4], [3.98, FL + 1.4, 0.3], 46], [S.empty, [-0.3, FL + 1.78, 1.2], [3.98, FL + 1.4, 0.3], 42]]);
    else if (t < DANN2) shot(t, [[S.empty, [0.6, FL + 1.85, 2.0], [1.0, FL + 1.8, 0.2], 36], [DANN2, [0.7, FL + 1.84, 1.65], [1.0, FL + 1.8, 0.2], 32]]);
    else if (t < DIEW) { me.g.visible = false; shot(t, [[DANN2, [2.2, FL + 1.45, 0.6], [3.98, FL + 1.4, 0.5], 40], [DIEW, [2.4, FL + 1.43, 0.58], [3.98, FL + 1.4, 0.5], 38]]); }
    else { me.g.visible = false; shot(t, [[DIEW, [0.6, 1.6, HZ + 2.4], [-1.3, 1.3, HZ - 1.5], 44], [LEER, [-0.4, 1.5, HZ + 1.2], [-1.3, 1.35, HZ - 1.5], 34], [S.wall, [-0.8, 1.45, HZ + 0.6], [-1.3, 1.38, HZ - 1.5], 28]]); }
  } else if (t < S.outer) { // hand on the wall, ice-cold
    place(me, 3.26, 0.89, Math.PI / 2); me.arms[1].rotation.set(-1.5, 0, 0);
    frost.material.opacity = clamp((t - SIE) / 1.5) * 0.9;
    if (t < SIE) shot(t, [[S.wall, [2.4, FL + 1.75, 2.0], [3.9, FL + 1.4, 0.5], 44], [SIE, [2.7, FL + 1.65, 1.7], [3.95, FL + 1.4, 0.5], 40]]);
    else if (t < ERST) shot(t, [[SIE, [3.1, FL + 1.55, 1.2], [3.97, FL + 1.4, 0.5], 40], [ERST, [3.3, FL + 1.5, 1.05], [3.97, FL + 1.4, 0.5], 34]]);
    else { me.head.rotation.y = 0.9 * ease((t - ERST - 0.4) / 0.8) - 0.9 * ease((t - ERST - 1.6) / 0.6); shot(t, [[ERST, [0.8, FL + 1.7, 2.6], [3.4, FL + 1.5, 0.6], 44], [S.outer, [-0.6, FL + 1.8, 2.7], [3.4, FL + 1.5, 0.4], 46]]); }
  } else if (t < AUSSEN) { // through the wall
    place(me, 3.26, 0.89, Math.PI / 2); me.arms[1].rotation.set(-1.5, 0, 0); frost.material.opacity = 0.9;
    shot(t, [[S.outer, [2.0, FL + 1.6, 2.2], [3.98, FL + 1.4, 0.5], 44], [AUSSEN - 0.05, [3.85, FL + 1.42, 0.55], [4.5, FL + 1.4, 0.5], 40]]);
  } else if (t < FUENF) { // outside: blank gable wall, 5th floor
    shot(t, [[AUSSEN, [18, FL - 2, 12], [4.3, FL + 1.0, 0], 52], [FUENF, [15, FL - 0.5, 9.5], [4.3, FL + 1.2, 0.3], 46]]);
  } else if (t < UND) { // looking down the wall – 15 m
    shot(t, [[FUENF, [9.0, FL + 5.0, 4.5], [5.5, 0, 1.5], 56], [UND, [8.4, FL + 4.4, 4.0], [5.5, 0, 1.5], 50]]);
  } else if (t < LOOP) { // TWIST: it knocks from outside
    lurk.visible = true; const d = lastKnock(KN_OUT, t); lArms[1].rotation.set(d < 0.15 ? -0.35 * Math.sin(d / 0.15 * Math.PI) : 0, 0, 2.0);
    lHead.rotation.y = Math.PI * ease((t - WIEDER - 0.1) / 0.45);
    shot(t, [[UND, [9.5, FL - 0.4, 5.2], [4.4, FL + 0.8, 0.0], 44], [WIEDER, [8.2, FL + 0.2, 4.0], [4.4, FL + 0.9, 0.0], 38], [LOOP, [7.6, FL + 0.4, 3.4], [4.4, FL + 1.0, -0.1], 32]]);
  }
  ov(t); renderer.render(scene, camera);
}
const callUI = (t, a, b) => `<div class="notif" style="STY;top:190px;text-align:center;background:rgba(28,28,30,.95);color:#fff"><div class="ap" style="color:#9a9a9f">ANRUF · ${'00:' + String(Math.max(0, Math.floor(t - a))).padStart(2, '0')}</div><b style="font-size:32px">Hausverwaltung Süd</b><br><span style="color:#9a9a9f;font-size:20px">Notfall-Hotline · 24 h</span></div>`;
function ov(t) {
  const o = makeOverlay();
  const tt = t >= LOOP ? t - LOOP : t;
  if (t < S.back) o.add(t, 0.2, S.back - 0.1, `<div class="ttl" style="STY">Jede Nacht um <b>02:00</b>.<br><b>Dreimal.</b></div>`);
  o.add(t, DREI1, SEIT, `<div class="ttl" style="STY;top:260px;font-size:64px">KLOPF · KLOPF · KLOPF</div>`);
  o.add(t, PLATTE, S.four, `<div class="ttl" style="STY">Plattenbau · <b>5. Stock</b></div>`);
  if (t >= VIER && t < S.call) { const n = t < DANN ? KN_IN.filter(k => k >= VIER && k <= t).length : 4 + KN_IN.filter(k => k >= DANN && k <= t).length; o.add(t, VIER, S.call, `<div class="ttl" style="STY;font:900 110px/1 IN;color:#ff3b3b;top:280px">${n}×</div>`); }
  o.add(t, S.call + 0.15, DIEW - 0.1, callUI(t, S.call + 0.15));
  o.add(t, DIEW, S.wall - 0.1, `<div class="notif" style="STY;top:190px"><div class="ap">HAUSVERWALTUNG · ANRUF</div>„Die Wohnung neben Ihnen steht seit <b>zwei Jahren leer</b>.“</div>`);
  o.add(t, SIE, ERST, `<div class="notif" style="STY;top:190px"><div class="ap">🌡 WETTER · jetzt</div><b>Außen: −9 °C</b><br>Wohnzimmer: 21 °C</div>`);
  o.add(t, S.outer + 0.1, AUSSEN - 0.1, `<div class="paper" style="STY;top:230px"><h4>GRUNDRISS · WHG. 5.04</h4><svg viewBox="0 0 300 150" width="100%"><rect x="10" y="20" width="90" height="110" fill="#ddd" stroke="#555" stroke-width="3"/><text x="55" y="80" font-size="16" text-anchor="middle" font-weight="800" fill="#555">5.03</text><text x="55" y="100" font-size="13" text-anchor="middle" fill="#b3121a" font-weight="800">LEER</text><rect x="100" y="20" width="140" height="110" fill="#fff" stroke="#222" stroke-width="4"/><text x="170" y="82" font-size="18" text-anchor="middle" font-weight="900">ICH</text><line x1="240" y1="14" x2="240" y2="136" stroke="#b3121a" stroke-width="8"/><text x="275" y="82" font-size="34" text-anchor="middle" font-weight="900" fill="#b3121a">?</text></svg></div>`);
  o.add(t, AUSSEN + 0.05, FUENF, `<div class="ttl" style="STY;font-size:60px;top:280px"><b>AUSSENWAND</b></div>`);
  o.add(t, FUENF + 0.05, UND - 0.6, `<div class="ttl" style="STY;top:280px">5. Stock · <b>15 Meter</b></div>`);
  o.add(t, WIEDER + 0.3, TIM.total + 2, `<div class="ttl" style="STY;top:1120px;font-size:30px">Würdest du zurückklopfen? 👇</div>`);
  finishOverlay(t, o, [KLOPFT, WAND0, DREI0, S.back, DREI1, SEIT, UNSER, S.flat, WOHNE, PLATTE, S.four, VIER, DANN, S.call, OB, S.empty, DANN2, DIEW, S.wall, SIE, ERST, S.outer, AUSSEN, FUENF, LOOP], [UND]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
