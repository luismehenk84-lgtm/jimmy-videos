// ================= DIE WISCHMANN-DOKU 11 – DER BÜRGERSTEIG-NEBENEINANDERLÄUFER =================
RED = new Set(['bürgersteig-nebeneinanderläufer', '4', '1', '0', 'zentimeter', '400', 'leute', 'italien', 'sie', 'auf']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 17.55, GC = 19.90;
const CUT = { b: w(1, 0) - 0.1, steig: w(1, 2) - 0.1, zero: w(1, 4) - 0.15, join: w(2, 0) - 0.15, aerial: w(2, 4) - 0.1, ital: w(2, 9) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 22.85, meet: w(4, 2) - 0.15 };
const SPACE = 0.9, FZ = [3.45, 4.35, 5.25, 6.15];
// ---------- town ----------
const HC = [['#e8d9b5', '#8a3a2a'], ['#cfe0e8', '#4a4a52'], ['#f0c9a8', '#7a2a22'], ['#dfe8c8', '#5a3a2a'], ['#f2e6d0', '#3a4a5a'], ['#f6d4d4', '#6a2a2a']];
const ROWS = [13, 27, 41, 55, 69, -12, -26, -40, -54, -68, -82, -96];
ROWS.forEach((z, r) => { for (let i = -2; i <= 2; i++) { const c = HC[(i + 7 + r * 2) % 6]; house(i * 11, z, c[0], c[1], z > 0 ? 0 : Math.PI); } });
[-44, -33, 33, 44].forEach((x, i) => { house(x, 13, HC[i][0], HC[i][1], 0); house(x, -12, HC[i + 1][0], HC[i + 1][1], Math.PI); });
const wideWalk = box(120, 0.06, 3.7, mat('#b4b2ac', { r: 0.95 }), 0, 0.03, 4.8); wideWalk.castShadow = false;
for (let i = -48; i < 48; i++) box(0.03, 0.065, 3.7, mat('#8f8d88'), i * 1.2, 0.031, 4.8).castShadow = false;
box(120, 0.14, 0.16, mat('#d0cec8'), 0, 0.07, 2.93);
const hedgeM = mat('#3d7a34', { r: 1, flat: true }); const hedge = new THREE.Group(); village.add(hedge);
for (let i = -60; i < 60; i++) { const h = box(1.04, 1.15 + rnd(i) * 0.14, 0.95 + rnd(i + 4) * 0.15, hedgeM, i + 0.5, 0.58, 7.35, hedge); h.rotation.y = (rnd(i + 8) - 0.5) * 0.1; }
[-38, -27.5, -16.5, -5.5, 5.5, 16.5, 27.5, 38].forEach((x) => { tree(x, 9.3, 0.8); tree(x, -6.6, 0.8); });
const lamp0 = [];
for (let x = -36; x <= 36; x += 12) { const a = cyl(0.05, 0.07, 4.2, mat('#4a4f55', { m: 0.5 }), x, 2.1, 2.7, village, 8); const b = box(0.7, 0.1, 0.2, mat('#4a4f55'), x, 4.2, 2.95, village); if (x === 0) lamp0.push(a, b); }
// ---------- advertising column (Wischmann stands on it) ----------
const LX = 8, LZ = -4.4; { const g = new THREE.Group(); village.add(g); g.position.set(LX, 0, LZ);
  const tx = canvasTex(1024, 512, (g) => { g.fillStyle = '#e9e2d0'; g.fillRect(0, 0, 1024, 512); const P = [['#d7262e', '#fff', 'PLATZ', 'DA!'], ['#1d3f8f', '#ffd21a', 'BLAS-', 'KAPELLE'], ['#ffd21a', '#111', 'SPIEßER-', 'FLOHMARKT'], ['#2f6d2a', '#fff', 'ALLES', 'GURKE']];
    P.forEach((p, i) => { g.fillStyle = p[0]; g.fillRect(i * 256 + 12, 40, 232, 420); g.fillStyle = p[1]; g.textAlign = 'center'; g.font = '900 40px IN'; g.fillText(p[2], i * 256 + 128, 200); g.fillText(p[3], i * 256 + 128, 260); }); });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 2.7, 28, 1, true), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8 })); c.position.y = 1.55; c.castShadow = true; g.add(c); c.rotation.y = 0.6;
  cyl(0.8, 0.8, 0.22, mat('#3c5a48'), 0, 0.11, 0, g, 28); cyl(0.86, 0.9, 0.2, mat('#3c5a48'), 0, 2.98, 0, g, 28); }
const WP = V(LX, 3.03, LZ);
// ---------- the four friends + joiners ----------
const F = [['#2a6fd0', '#2f3a4a', '#4a2f1c'], ['#e06a1a', '#3a3a3a', '#1c1410'], ['#2fa05a', '#5a4a38', '#b98a4a'], ['#8a4ac0', '#26303c', '#5a3a22']].map(([s, p, h]) => { const q = person({ shirt: s, pants: p, buzz: h, shoes: '#eee', brows: true }); const cup = cyl(0.06, 0.05, 0.17, mat('#f6f2ea'), 0, -0.68, 0.12, q.arms[1], 10); cyl(0.064, 0.064, 0.03, mat('#5a3a22'), 0, -0.59, 0.12, q.arms[1], 10); cup.castShadow = false; return q; });
const J = [['#d7262e', '#222', '#777'], ['#ffd21a', '#2a3a6a', '#3a2214'], ['#58c0d8', '#444', '#c9a06a'], ['#f3a0c0', '#3a4a5a', '#2a1a10'], ['#f4f4f4', '#6a4a3a', '#8a5a2a'], ['#5a8a3a', '#222', '#111'], ['#c06a3a', '#38424c', '#555'], ['#3a4aa0', '#777', '#4a2a1a']].map(([s, p, h], i) => person({ shirt: s, pants: p, buzz: h, glasses: i % 3 === 1, stache: i % 4 === 2 ? h : undefined }));
const sunhat = new THREE.Group(); J[0].head.add(sunhat); cyl(0.42, 0.42, 0.03, mat('#f0dc9a'), 0, 0.17, 0, sunhat, 20); cyl(0.22, 0.26, 0.18, mat('#f0dc9a'), 0, 0.26, 0, sunhat, 16); cyl(0.265, 0.27, 0.05, mat('#d7262e'), 0, 0.2, 0, sunhat, 16);
const pizza = new THREE.Group(); J[0].arms[0].add(pizza); pizza.position.set(0, -0.8, 0); { const c = cyl(0.34, 0.34, 0.04, mat('#d79a4a'), 0, 0, 0, pizza, 20); cyl(0.29, 0.29, 0.05, mat('#e8c23a'), 0, 0, 0, pizza, 20); for (let i = 0; i < 6; i++) cyl(0.055, 0.055, 0.062, mat('#c42a22'), Math.sin(i) * 0.18, 0, Math.cos(i) * 0.18, pizza, 8); }
// ---------- instanced human chain (400) ----------
const N = 400; const IM = []; const wh = mat('#ffffff');
function part(geo, col) { const m = new THREE.InstancedMesh(geo, wh, N); m.castShadow = true; m.frustumCulled = false; for (let i = 0; i < N; i++) m.setColorAt(i, new THREE.Color(col(i))); scene.add(m); IM.push(m); return m; }
const SC = ['#d7262e', '#2a6fd0', '#ffd21a', '#2fa05a', '#e06a1a', '#8a4ac0', '#f4f4f4', '#58c0d8', '#f3a0c0'], PC = ['#2f3a4a', '#3a3a3a', '#5a4a38', '#26303c', '#4a5a78'], HA = ['#2a1a10', '#4a2f1c', '#b98a4a', '#111', '#777'];
const pick = (a, i) => a[Math.floor(rnd(i) * a.length)];
const iT = part(new THREE.BoxGeometry(0.34, 0.68, 0.6), i => pick(SC, i + 3)), iA = part(new THREE.BoxGeometry(0.17, 0.62, 0.92), i => pick(SC, i + 3));
iA.geometry = new THREE.BoxGeometry(0.15, 0.15, 0.92);
const iL1 = part(new THREE.BoxGeometry(0.26, 0.88, 0.22), i => pick(PC, i + 9)), iL2 = part(new THREE.BoxGeometry(0.26, 0.88, 0.22), i => pick(PC, i + 9));
const iH = part(new THREE.SphereGeometry(0.26, 10, 8), () => '#eab995'), iR = part(new THREE.SphereGeometry(0.275, 10, 6, 0, 6.3, 0, 1.45), i => pick(HA, i + 17));
const M4 = new THREE.Matrix4();
function chain(vis, x, zAt, yAt, t) { IM.forEach(m => m.visible = vis); if (!vis) return;
  for (let i = 0; i < N; i++) { const z = zAt(i), y = yAt(z) + 0.05 + 0.05 * Math.abs(Math.sin(t * 8 + i)), s = Math.sin(t * 8 + i * 0.9) * 0.16;
    const X = x + (rnd(i) - 0.5) * 0.12; const p = (m, a, b, c) => m.setMatrixAt(i, M4.makeTranslation(X + a, y + b, z + c));
    p(iT, 0, 1.22, 0); p(iA, 0, 1.12, 0.45); p(iL1, s, 0.44, -0.14); p(iL2, -s, 0.44, 0.14); p(iH, 0, 1.87, 0); p(iR, -0.02, 1.92, 0); }
  IM.forEach(m => m.instanceMatrix.needsUpdate = true); }
const roofY = (x) => (z) => { if (Math.abs(((x + 5.5) % 11 + 11) % 11 - 5.5) > 3.8) return 0; for (const r of ROWS) { const d = Math.abs(z - r); if (d < 3.35) return 3.62 + 2.2 * (1 - d / 3.35); } return Math.abs(z - 7.35) < 0.6 ? 1.2 : 0; };
// ---------- Italy ----------
const IX = 190; const ita = new THREE.Group(); scene.add(ita);
box(210, 0.04, 260, mat('#b9b45a', { r: 1 }), IX, 0.02, -60, ita).castShadow = false; box(7, 0.05, 90, mat('#d9c08a', { r: 1 }), IX, 0.03, -10, ita).castShadow = false;
const ALPS = [[0, -74, 34, 30], [0, -108, 44, 34], [0, -146, 38, 34], [-32, -96, 46, 34], [34, -100, 40, 32], [-62, -110, 38, 34], [64, -112, 44, 36], [-30, -140, 50, 40], [32, -146, 54, 40], [-90, -120, 50, 40], [92, -124, 48, 40]];
ALPS.forEach(([x, z, h, r]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mat('#7d8794', { flat: true, r: 1 })); m.position.set(IX + x, h / 2, z); ita.add(m); const s = new THREE.Mesh(new THREE.ConeGeometry(r * 0.4, h * 0.4, 6), mat('#ffffff', { flat: true, r: 0.9 })); s.position.set(IX + x, h * 0.8 + 0.12, z); s.scale.set(1.03, 1, 1.03); ita.add(s); });
const alpY = (z) => { let y = 0; for (let i = 0; i < 3; i++) { const [, cz, h, r] = ALPS[i]; y = Math.max(y, h * (1 - Math.abs(z - cz) / r)); } return y; };
const pisa = new THREE.Group(); ita.add(pisa); pisa.position.set(IX - 5.2, 0, -9); pisa.rotation.z = -0.1;
{ const wm1 = mat('#f3ecdc'), wm2 = mat('#cfc4ab'); cyl(2.0, 2.1, 2.2, wm1, 0, 1.1, 0, pisa, 24); for (let k = 0; k < 6; k++) { const y = 2.2 + k * 1.5; cyl(1.5, 1.5, 1.5, wm2, 0, y + 0.75, 0, pisa, 20); cyl(2.0, 2.0, 0.18, wm1, 0, y + 1.45, 0, pisa, 24); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; cyl(0.09, 0.09, 1.35, wm1, Math.sin(a) * 1.8, y + 0.7, Math.cos(a) * 1.8, pisa, 6); } } cyl(1.3, 1.3, 1.5, wm1, 0, 12.0, 0, pisa, 20); }
for (const [x, z, s] of [[5, -6, 1], [7, -14, 1.3], [5.6, -24, 1.2], [-9, -20, 1.4], [-6, -30, 1.3], [8, -36, 1.5], [-10, 2, 1.1]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.75 * s, 5.6 * s, 8), mat('#2c5a30', { flat: true })); c.position.set(IX + x, 2.9 * s, z); c.castShadow = true; ita.add(c); }
{ const tx = canvasTex(512, 256, (g) => { g.fillStyle = '#1d3f8f'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(12, 12, 488, 232); g.fillStyle = '#fff'; g.font = '900 100px IN'; g.textAlign = 'center'; g.fillText('ITALIEN', 256, 125, 440); ['#1f8a4c', '#ffffff', '#d7262e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(136 + i * 80, 155, 80, 64); }); });
  const g = new THREE.Group(); ita.add(g); g.position.set(IX + 2.5, 0, -1.2); g.rotation.y = 0.15; cyl(0.05, 0.05, 2.6, mat('#999'), -0.9, 1.3, -0.04, g); cyl(0.05, 0.05, 2.6, mat('#999'), 0.9, 1.3, -0.04, g); plane(2.3, 1.15, tx, 0, 2.3, 0, 0, g); }
// ---------- parcel carrier (pushed into the hedge) ----------
const post = person({ shirt: '#f2b51d', pants: '#3a3f4a', cap: '#c8281e', shoes: '#111' });
const parcels = [0, 1, 2].map(i => { const b = box(0.5 - i * 0.08, 0.3, 0.4 - i * 0.05, mat('#b98a58'), 0, 0, 0); box(0.51 - i * 0.08, 0.31, 0.06, mat('#e8d6a8'), 0, 0, 0, b); return b; });
const leaves = []; for (let i = 0; i < 22; i++) { const l = box(0.13, 0.02, 0.09, mat(i % 2 ? '#4f9a40' : '#2f6a2a'), 0, 0, 0); leaves.push(l); }
const hatLeaves = new THREE.Group(); post.head.add(hatLeaves); for (let i = 0; i < 9; i++) { const l = box(0.14, 0.03, 0.1, mat(i % 2 ? '#4f9a40' : '#2f6a2a'), (rnd(i) - 0.5) * 0.5, 0.36 + rnd(i + 2) * 0.05, (rnd(i + 5) - 0.5) * 0.5, hatLeaves); l.rotation.set(rnd(i) * 2, rnd(i + 1) * 3, 0); } box(0.03, 0.4, 0.03, mat('#5a3a22'), 0.1, 0.5, 0, hatLeaves).rotation.z = -0.4;
// ---------- blocked pedestrians + dog ----------
const jogger = person({ shirt: '#e8407a', pants: '#222', comb: '#c9903a', shoes: '#4af08a' }); box(0.55, 0.06, 0.5, mat('#fff'), 0, 0.14, 0, jogger.head);
const busi = person({ shirt: '#2a2f3a', pants: '#2a2f3a', tie: '#d7262e', comb: '#3a2a1c', glasses: true });
const cook = person({ shirt: '#ffffff', pants: '#4a5a6a', stache: '#1c1410' }); cyl(0.22, 0.2, 0.3, mat('#fff'), 0, 0.36, 0, cook.head); cyl(0.3, 0.24, 0.16, mat('#fff'), 0, 0.54, 0, cook.head);
const musi = person({ shirt: '#7a3ac0', pants: '#e0d6c0', buzz: '#c04a1a', goatee: '#c04a1a' });
function makeDog() { const g = new THREE.Group(); scene.add(g); const b = new THREE.Group(); g.add(b); const c1 = mat('#c08040'), c2 = mat('#f4ead8');
  box(0.42, 0.85, 0.36, c1, 0, 0.68, 0, b); box(0.26, 0.7, 0.05, c2, 0, 0.66, 0.18, b); for (const x of [-0.13, 0.13]) { box(0.16, 0.36, 0.18, c1, x, 0.18, 0, b); box(0.17, 0.1, 0.3, c2, x, 0.05, 0.06, b); }
  const head = new THREE.Group(); head.position.y = 1.32; b.add(head); box(0.46, 0.42, 0.4, c1, 0, 0, 0, head); box(0.24, 0.18, 0.24, c2, 0, -0.08, 0.28, head); box(0.1, 0.08, 0.06, mat('#111'), 0, -0.02, 0.41, head); for (const x of [-0.12, 0.12]) box(0.06, 0.08, 0.03, mat('#111'), x, 0.08, 0.205, head); for (const x of [-0.27, 0.27]) box(0.09, 0.36, 0.2, mat('#7a4a20'), x, 0.0, 0, head); box(0.44, 0.08, 0.38, mat('#d7262e'), 0, -0.24, 0, head);
  const arms = [-0.27, 0.27].map(x => { const a = new THREE.Group(); a.position.set(x, 1.0, 0.04); b.add(a); box(0.14, 0.52, 0.15, c1, 0, -0.24, 0, a); box(0.16, 0.12, 0.17, c2, 0, -0.52, 0, a); return a; });
  const tail = box(0.09, 0.4, 0.09, c1, 0, 0.45, -0.25, b); tail.rotation.x = -0.8; return { g, head, arms, tail }; }
const dog = makeDog();
const ALLP = [...F, ...J, post, jogger, busi, cook, musi];
ALLP.forEach(p => p.head.children.forEach(c => { if (c.geometry?.parameters?.radius === 0.268) c.scale.multiplyScalar(1.05); }));
// ---------- Wischmann ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const CAMW = V(9.6, 4.6, 0.0);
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
// dog gesture: same timing, paw in front of the snout
function dogGesture(t, g0) { const k = t - g0, a = dog.arms[0]; dog.arms[1].rotation.set(0, 0, 0.1); dog.head.rotation.set(0, 0, 0); a.rotation.set(0, 0, 0); if (k < 0) return;
  if (k < 0.85) { const e = ease(k / 0.2); a.rotation.set(0, 0, -1.25 * e); dog.head.rotation.y = -0.35 * e; return; }
  if (k < 2.15) { const e = ease((k - 0.85) / 0.25); dog.head.rotation.y = -0.35 * (1 - e); const sw = k > 1.1 ? Math.sin((k - 1.1) * 2 * Math.PI * 1.9) * 0.45 * clamp((2.1 - k) / 0.12) : 0; a.rotation.set(-2.0 * e, 0, lerp(-1.25, 0.35, e) + sw); return; }
  const e = ease((k - 2.15) / 0.35); a.rotation.set(lerp(-2.0, 0, e), 0, lerp(0.35, 0, e)); }
const walkX = (t) => -14 + 1.25 * t;
function stroll(p, x, z, t, i) { stand(p, x, z, Math.PI / 2); walk(p, t * 0.95 + i * 0.35); p.arms[1].rotation.set(-1.0, 0, 0); p.head.rotation.y = 0.35 * Math.sin(t * 1.3 + i * 1.7); p.g.position.y = 0.08 + 0.02 * Math.abs(Math.sin(t * 7.6 + i)); }
// the carrier gets shoved into the hedge at time t0; the row's x at t0 defines where
function shove(t, t0, x, walkIn) {
  const k = clamp((t - t0) / 0.38), z0 = 6.0, e = ease(k); post.g.visible = true;
  if (t < t0) { const q = t0 - t; stand(post, x + q * 1.3, z0, -Math.PI / 2); walk(post, t); post.arms[0].rotation.set(-1.25, 0, 0); post.arms[1].rotation.set(-1.25, 0, 0); }
  else { stand(post, x, lerp(z0, 7.4, e), -Math.PI / 2 - 0.9 * e); post.g.position.y = 0.05 + 0.35 * Math.sin(Math.PI * k) + 0.32 * e; post.g.rotation.x = 0; post.torso.rotation.x = -0.35 * e; post.arms[0].rotation.set(-0.6, 0, -1.7 * e); post.arms[1].rotation.set(-0.6, 0, 1.7 * e); post.legs.rotation.x = -0.5 * e; }
  parcels.forEach((b, i) => { b.visible = true; if (t < t0) { b.position.set(x + (t0 - t) * 1.3 - 0.52, 1.0 + i * 0.3, z0); b.rotation.set(0, Math.PI / 2, 0); } else { const f = t - t0, T1 = 0.75 + i * 0.12; const kk = clamp(f / T1); b.position.set(x - 0.5 + (0.8 + i * 0.5) * kk, Math.max(0.21, 1.0 + i * 0.3 + 3.4 * kk * T1 - 4.9 * kk * kk * T1 * T1), lerp(z0, 6.35 + i * 0.12, kk)); b.rotation.set(kk * 6.28 * (i ? 1 : 0), Math.PI / 2 + kk * 1.2, 0); } });
  leaves.forEach((l, i) => { const f = t - t0 - 0.15; l.visible = f > 0 && f < 1.6; if (l.visible) { l.position.set(x + (rnd(i) - 0.5) * 2.6 * Math.min(1, f * 2), Math.max(0.1, 1.2 + (1.5 + rnd(i + 3) * 2.2) * f - 3.2 * f * f), 7.2 - (rnd(i + 6)) * 1.6 * f); l.rotation.set(f * 6 + i, f * 4, i); } });
}
// ================= FRAME =================
function frame(t) {
  const inIta = t >= CUT.ital && t < CUT.wm, inAir = t >= CUT.aerial && t < CUT.ital;
  if (inIta) setSky('#2f7fe0', '#8cc8f4', '#fbe6bd'); else setSky('#3f86e0', '#8fc0f2', '#d8ecff');
  hemi.intensity = 1.5; sun.intensity = 2.4; snow.visible = false;
  ita.visible = inIta; village.visible = !inIta; road.visible = !inIta;
  scene.fog.near = inIta ? 90 : inAir ? 80 : 45; scene.fog.far = inIta ? 420 : inAir ? 260 : 150;
  ALLP.forEach(p => p.g.visible = false); dog.g.visible = false; parcels.forEach(p => p.visible = false); leaves.forEach(l => l.visible = false); hatLeaves.visible = false; sunhat.visible = pizza.visible = inIta;
  let foc = V(0, 0, 4);
  const X = t < CUT.after ? walkX(t) : walkX(t) - 24;
  const T0 = CUT.zero + 0.35, T1 = CUT.meet + 0.95;
  if (t < CUT.aerial) {
    F.forEach((p, i) => stroll(p, X, FZ[i], t, i)); foc = V(X, 0, 4);
    if (t >= CUT.steig && t < CUT.join) { shove(t, T0, walkX(T0) + 0.75); hatLeaves.visible = t > T0 + 0.3; }
    if (t >= CUT.join) J.forEach((p, i) => { const k = ease((t - CUT.join - 0.12 * i) / 0.4); p.g.visible = k > 0; if (k > 0) { stroll(p, X - (1 - k) * 3.5, 2.55 - i * SPACE, t, i + 4); p.arms[1].rotation.set(0, 0, 0.5); p.arms[0].rotation.set(0, 0, -0.5); p.g.position.y += Math.sin(Math.PI * k) * 0.7; } });
  }
  if (inAir) { const x = lerp(-2.2, 1.6, (t - CUT.aerial) / (CUT.ital - CUT.aerial)); chain(true, x, i => 82 - i * 0.47 * 1.0, roofY(x), t); foc = V(0, 0, 22); }
  else if (inIta) { chain(true, IX, i => -6.3 - i * 0.4, alpY, t); foc = V(IX, 0, -6);
    J.forEach((p, i) => { if (i > 6) return; stand(p, IX, -i * SPACE, Math.PI / 2 - 0.9); walk(p, t); p.g.rotation.y = i === 0 ? 0.35 : 0.7; p.arms[1].rotation.set(0, 0, 0.7); p.arms[0].rotation.set(0, 0, -0.7); if (i === 0) { p.arms[0].rotation.set(0, 0, -2.5 + 0.12 * Math.sin(t * 7)); p.arms[1].rotation.set(0, 0, 0.8); p.legs.children.forEach(c => c.position.z = 0); } });
  } else chain(false);
  lamp0.forEach(l => l.visible = t < CUT.after);
  const crowd = t >= CUT.crowd && t < CUT.after;
  if (crowd) { foc = V(9, 0, 4); [[busi, 9.0, 3.75], [post, 8.7, 5.75], [cook, 10.4, 3.2], [jogger, 10.5, 4.65], [musi, 10.4, 6.15]].forEach(([p, x, z], i) => { stand(p, x, z, -Math.PI / 2); if (i > 1) p.g.position.y = 0.42; gestureOn(p, t, GC + 0.04 * i, false); }); hatLeaves.visible = true; dog.g.visible = true; dog.g.position.set(8.3, 0.05, 4.75); dog.g.rotation.set(0, -Math.PI / 2, 0); dog.tail.rotation.z = Math.sin(t * 16) * 0.5; dogGesture(t, GC + 0.06); }
  if (t >= CUT.after) { foc = V(X, 0, 4);
    const stopX = walkX(T1) - 24, xx = Math.min(X, stopX + 0.0); const talk = t >= T1;
    F.forEach((p, i) => { stroll(p, talk ? stopX : X, FZ[i], talk ? 0 : t, i); if (talk) { p.legs.children.forEach(c => c.position.z = 0); p.arms[0].rotation.set(0, 0, 0); p.head.rotation.y = -0.75 + i * 0.08; } });
    if (t >= CUT.meet) { shove(t, T1, stopX + 0.8); hatLeaves.visible = t > T1 + 0.3; }
    if (t >= w(4, 7) - 0.15) { const p = F[3]; const s = Math.sin(t * 14); p.g.rotation.y = Math.PI / 2 - 0.55; p.head.rotation.set(-0.05 + 0.05 * s, 0, 0); p.arms[0].rotation.set(-1.75 + 0.22 * s, 0, 0.1); p.torso.rotation.x = 0.12; }
  }
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05; if (wm.g.visible) foc = V(WP.x, 0, WP.z);
  gestureOn(wm, t, GW, true);
  if (t < GW) wm.head.rotation.y = 0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4));
  sun.target.position.copy(foc); sun.position.copy(foc).add(V(16, 28, 14));
  if (inAir) { sun.shadow.camera.left = sun.shadow.camera.bottom = -48; sun.shadow.camera.right = sun.shadow.camera.top = 48; } else { sun.shadow.camera.left = sun.shadow.camera.bottom = -17; sun.shadow.camera.right = sun.shadow.camera.top = 17; } sun.shadow.camera.updateProjectionMatrix();
  // ---------- camera ----------
  const fol = (px, py, pz, lx, ly, lz, fov) => shot(t, [[0, [X + px, py, pz], [X + lx, ly, lz], fov]]);
  const k0 = clamp(t / CUT.b);
  if (t < CUT.b) fol(lerp(10.5, 8.6, ease(k0)), lerp(2.3, 1.9, k0), 4.3, 0, 1.05, 4.8, 40);
  else if (t < CUT.steig) fol(6.6, 1.35, 3.0, 0, 1.2, 4.85, 46);
  else if (t < CUT.join) { const k = ease((t - CUT.steig) / (CUT.zero - CUT.steig + 0.3)); const px = walkX(Math.min(t, T0 + 0.5)); shot(t, [[0, [px + lerp(7.6, 5.6, k), lerp(3.4, 2.5, k), lerp(2.6, 1.9, k)], [px + lerp(1.4, 0.7, k), 0.95, lerp(5.2, 6.0, k)], 44]]); }
  else if (t < CUT.aerial) { const k = ease((t - CUT.join) / 1.2); fol(lerp(8, 12.5, k), lerp(2.2, 5.2, k), lerp(5, 7.2, k), 0, 0.8, lerp(4.4, 0.4, k), 44); }
  else if (t < CUT.ital) shot(t, [[CUT.aerial, [15, 11, 52], [0, 2.0, 22], 50], [CUT.ital, [25, 34, 70], [-1, 0, 6], 50]]);
  else if (t < CUT.wm) shot(t, [[CUT.ital, [IX + 3.2, 2.3, 7.5], [IX - 0.3, 2.6, -4], 48], [CUT.wm, [IX + 6.0, 5.2, 15.5], [IX - 0.8, 6.6, -12], 50]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [12.5, 3.4, 5.5], [WP.x, WP.y - 0.1, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x - 0.24, WP.y + 1.42, WP.z], 41], [CUT.crowd, [CAMW.x - 0.1, CAMW.y, CAMW.z - 0.2], [WP.x - 0.24, WP.y + 1.45, WP.z], 40]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [1.0, 2.5, 4.5], [9.4, 1.15, 4.7], 43], [CUT.after, [1.6, 2.4, 4.6], [9.4, 1.15, 4.7], 41]]);
  else if (t < CUT.meet) fol(8.8, 1.7, 4.2, 0, 1.05, 4.8, 40);
  else { const sx = walkX(T1) - 24; shot(t, [[CUT.meet, [sx + 6.6, 2.8, 2.0], [sx + 0.9, 1.0, 5.6], 46], [T1 + 0.4, [sx + 6.4, 2.7, 1.9], [sx + 0.5, 1.05, 6.35], 43], [TOT, [sx + 6.0, 2.6, 2.1], [sx + 0.5, 1.05, 6.4], 42]]); }
  ov(t, T1); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t, T1) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="right:40px;transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n" style="font-size:25px">Bürgersteig-Nebeneinanderläufer</div><div class="l">Homo lateralis blockadus</div><div class="h">LEBENSRAUM: GEHWEG · GANZE BREITE</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  const cnt = (n) => o.h.push(`<div class="tag" style="right:30px;left:auto;top:240px;font-size:30px;background:#111;color:#fff">🚶 ${n} nebeneinander</div>`);
  if (t >= CUT.b && t < CUT.join) cnt(4);
  if (t >= CUT.join && t < CUT.aerial) cnt(4 + J.filter((_, i) => t > CUT.join + 0.12 * i + 0.15).length);
  if (t >= CUT.aerial && t < CUT.ital) cnt(Math.round(lerp(12, 400, ease((t - CUT.aerial) / 0.8))));
  if (t >= CUT.ital && t < CUT.wm) cnt('400');
  if (t >= CUT.steig && t < CUT.zero) pTag('📏 Gehweg: 3,60 m breit', CUT.steig + 0.1);
  if (t >= CUT.zero && t < CUT.join) pTag('↔️ Platz für andere: 0 cm', CUT.zero + 0.1, '#e3262f', '#fff');
  if (t >= CUT.join && t < CUT.aerial) pTag('➕ Straße: auch belegt', CUT.join + 0.5);
  if (t >= CUT.aerial + 0.3 && t < CUT.ital) pTag('🏠 Umweg? Nein. Übers Dach.', CUT.aerial + 0.3);
  if (t >= CUT.ital && t < CUT.wm) pTag('🍕 Letzter Mann: Italien', CUT.ital + 0.4, '#1f8a4c', '#fff', 1165);
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= T1 + 0.2) pTag('🌿 Paket zugestellt: Hecke', T1 + 0.2, '#2f6d2a', '#fff');
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;font-size:25px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.steig, CUT.join, CUT.aerial, CUT.ital, CUT.wm, CUT.crowd, CUT.after, CUT.meet], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
