// ===== Gruselstory 2: Maschine vier =====
RED = new Set(['regel', 'niemand', 'nein', 'mitternacht', 'vier', 'dreimal', 'lautsprecher', 'rote', 'kindergröße', 'sieben', 'name', 'kinderschrift', 'kalt']);
const WT = (i, k) => TIM.lines[i].wt ? TIM.lines[i].wt[Math.min(k, TIM.lines[i].wt.length - 1)][0] : L[i];
const UNTEN = WT(1, 7), PLAN = WT(1, 13), NEIN = WT(1, 21), CLOSEAT = WT(3, 7), START = WT(3, 9), PIEPT = WT(4, 6), DREI = WT(4, 8), OBWOHL = WT(4, 9),
  OPENAT = WT(5, 0), NUR = WT(5, 5), ROTE = WT(5, 8), NAMEW = WT(6, 11), JEANS = WT(7, 6), KIND = WT(8, 9), KALT = WT(9, 6);
grass.visible = false; road.visible = false; village.visible = false;
const NAME = 'JONAS';
function flick(t, seed) { return (Math.sin(t * 23 + seed) + Math.sin(t * 7.1 + seed * 2)) > 1.5 ? 0.25 : 1; }
// ---------- exterior: Altbau at night ----------
const ext = new THREE.Group(); scene.add(ext); ext.position.set(0, 0, -60);
box(80, 0.1, 60, mat('#1b1d22'), 0, 0, 0, ext);
box(20, 16, 10, mat('#6b625a', { r: 1 }), 0, 8, -6, ext);
box(21, 0.5, 10.6, mat('#4c453f'), 0, 16.2, -6, ext); const roof = box(21, 4, 8, mat('#3a2f2c'), 0, 18, -6.5, ext); roof.rotation.x = 0.0;
const winOn = mat('#ffd98a', { e: '#ffcf70', ei: 1.2 }), winOff = mat('#15171c');
for (let fl = 0; fl < 4; fl++) for (let c = 0; c < 5; c++) { const w = box(1.5, 2.2, 0.1, rnd(fl * 7 + c) > 0.55 ? winOn : winOff, -7 + c * 3.5, 3.4 + fl * 3.4, -0.95, ext); box(1.8, 0.15, 0.25, mat('#857a70'), -7 + c * 3.5, 2.2 + fl * 3.4, -0.85, ext); }
box(2.2, 3, 0.2, mat('#2a2420'), 0, 1.5, -0.9, ext);
const kWin = box(1.4, 0.5, 0.1, mat('#b8e0a0', { e: '#9fd08a', ei: 1.5 }), 5, 0.4, -0.92, ext); // basement window glowing
const extLamp = box(0.6, 0.2, 0.3, mat('#fff1c4', { e: '#fff1c4', ei: 2 }), 0, 3.2, -0.7, ext);
// ---------- the Waschkeller ----------
const concrete = canvasTex(256, 256, (g) => { g.fillStyle = '#7a7770'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '40,38,34' : '150,146,138'},${0.08 + rnd(i + 3) * 0.12})`; g.fillRect(rnd(i + 1) * 256, rnd(i + 2) * 256, 2 + rnd(i + 4) * 6, 2 + rnd(i + 5) * 6); } g.fillStyle = 'rgba(30,40,30,.25)'; g.fillRect(0, 200, 256, 56); });
concrete.wrapS = concrete.wrapT = THREE.RepeatWrapping; concrete.repeat.set(3, 1);
const wallM = new THREE.MeshStandardMaterial({ map: concrete, roughness: 1 });
const cellar = new THREE.Group(); scene.add(cellar);
box(10, 0.1, 8, mat('#4d4a45', { r: 1 }), 0, -0.05, 0, cellar);
const bw = new THREE.Mesh(new THREE.BoxGeometry(10, 3, 0.2), wallM); bw.position.set(0, 1.5, -4.1); cellar.add(bw);
const lw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3, 8), wallM); lw.position.set(-5.1, 1.5, 0); cellar.add(lw);
const rw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3, 4), wallM); rw.position.set(5.1, 1.5, -2); cellar.add(rw);
box(10, 0.2, 8, mat('#3b3934'), 0, 3.1, 0, cellar);
// pipes
cyl(0.06, 0.06, 10, mat('#8a8f92', { m: 0.6, r: 0.4 }), 0, 2.75, -3.85, cellar).rotation.z = Math.PI / 2;
cyl(0.04, 0.04, 10, mat('#a3653e', { m: 0.6, r: 0.4 }), 0, 2.6, -3.9, cellar).rotation.z = Math.PI / 2;
// laundry line with a forgotten sock
box(6, 0.01, 0.01, mat('#ddd'), -1, 2.3, -1, cellar); box(0.1, 0.25, 0.02, mat('#c9c3b6'), -2.5, 2.15, -1, cellar);
// bulb + light
cyl(0.005, 0.005, 0.5, mat('#111'), 0.4, 2.75, -1.6, cellar);
const bulbM = mat('#fff1c4', { e: '#ffe7a0', ei: 2.5 });
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), bulbM); bulb.position.set(0.4, 2.45, -1.6); cellar.add(bulb);
const pl = new THREE.PointLight('#ffdf9a', 6, 12, 1.4); pl.position.set(0.4, 2.35, -1.6); scene.add(pl);
// laundry textures
const laundryT = (cols) => canvasTex(128, 128, (g) => { g.fillStyle = '#1a2330'; g.fillRect(0, 0, 128, 128); cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.ellipse(30 + rnd(i * 3) * 68, 30 + rnd(i * 3 + 1) * 68, 26, 16, rnd(i) * 3, 0, 7); g.fill(); }); });
const jacketT = canvasTex(128, 128, (g) => { g.fillStyle = '#1a1416'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#c4161c'; g.fillRect(28, 20, 72, 92); g.fillRect(8, 26, 22, 64); g.fillRect(98, 26, 22, 64); g.fillStyle = '#e8e8e8'; g.fillRect(62, 24, 4, 86); g.fillStyle = '#8e0f14'; g.fillRect(40, 8, 48, 20); });
const jeansT = laundryT(['#2f4f86', '#3a5d99', '#e9e9e9', '#dcdcdc', '#e5e5f0', '#2a477a']);
// washing machines
const machines = [];
function machine(x, n, old) {
  const g = new THREE.Group(); g.position.set(x, 0, -3.55); cellar.add(g);
  const bodyM = mat(old ? '#cfc6a8' : '#e9eaec', { r: 0.5 });
  box(0.62, 0.86, 0.6, bodyM, 0, 0.43, 0, g);
  box(0.62, 0.12, 0.02, mat(old ? '#b8ae8f' : '#d5d7da'), 0, 0.78, 0.31, g); // panel
  const knob = cyl(0.04, 0.04, 0.03, mat('#888', { m: 0.6 }), old ? 0 : 0.2, 0.78, 0.33, g, 14); knob.rotation.x = Math.PI / 2;
  const led = box(0.03, 0.03, 0.02, mat('#202020', { e: '#000000' }), old ? 0.1 : -0.2, 0.78, 0.33, g);
  if (!old) box(0.14, 0.05, 0.02, mat('#0e1e14', { e: '#2aff80', ei: 0.6 }), 0, 0.78, 0.325, g); // display
  const numT = canvasTex(64, 64, (c) => { c.fillStyle = old ? '#8a1a1a' : '#333'; c.font = '900 50px IN'; c.textAlign = 'center'; c.fillText(String(n), 32, 50); });
  plane(0.09, 0.09, numT, -0.24, 0.12, 0.305, 0, g, false);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.17, 28), new THREE.MeshStandardMaterial({ map: old ? jacketT : laundryT(['#7a4b8c', '#e6c341', '#e9e9e9', '#4a7a52', '#d06a3a'].map((c, i) => i === n ? '#2f4f86' : c)), roughness: 0.9 }));
  disc.position.set(0, 0.46, 0.306); g.add(disc);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.17, 28), mat('#050506')); hole.position.set(0, 0.46, 0.305); g.add(hole);
  const door = new THREE.Group(); door.position.set(-0.21, 0.46, 0.32); g.add(door);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 8, 28), mat(old ? '#9c9478' : '#c9ccd0', { m: 0.5, r: 0.4 })); ring.position.x = 0.21; door.add(ring);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.17, 28), new THREE.MeshStandardMaterial({ color: '#4a6a8a', transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0.3 })); glass.position.set(0.21, 0, 0.01); door.add(glass);
  const m = { g, disc, door, led, knob, x, old }; machines.push(m); return m;
}
[-2.6, -1.4, -0.2].forEach((x, i) => machine(x, i + 1, false));
const M4 = machine(1.6, 4, true);
const M4P = (dx, dy, dz) => [1.6 + dx, dy, -3.55 + 0.31 + dz];
// jacket model (small kids jacket) for drum / on the machine / in hand
function makeJacket() {
  const g = new THREE.Group(); const r = mat('#c4161c', { r: 0.8 }), d = mat('#8e0f14');
  box(0.26, 0.3, 0.07, r, 0, 0, 0, g); box(0.08, 0.26, 0.07, r, -0.17, -0.01, 0, g).rotation.z = 0.25; box(0.08, 0.26, 0.07, r, 0.17, -0.01, 0, g).rotation.z = -0.25;
  box(0.14, 0.08, 0.08, d, 0, 0.17, -0.005, g); box(0.012, 0.29, 0.075, mat('#e8e8e8', { m: 0.5 }), 0, 0, 0.002, g);
  const tagT = canvasTex(160, 64, (c) => { c.fillStyle = '#f5f1e6'; c.fillRect(0, 0, 160, 64); c.strokeStyle = '#2a4aa8'; c.lineWidth = 3; c.strokeRect(4, 4, 152, 56); c.fillStyle = '#1a3fa8'; c.font = '900 36px IN'; c.textAlign = 'center'; c.fillText(NAME, 80, 46); });
  const tag = plane(0.09, 0.036, tagT, 0, 0.12, 0.041, 0, g, true);
  return g;
}
const jacket = makeJacket(); scene.add(jacket);
// plan on the wall
const planT = canvasTex(320, 420, (g) => {
  g.fillStyle = '#efe9d8'; g.fillRect(0, 0, 320, 420); g.fillStyle = '#222'; g.font = '900 30px IN'; g.fillText('WASCHPLAN', 20, 44);
  g.font = '700 18px IN'; g.fillText('Haus Lindenstraße', 20, 70);
  const cols = ['', '1', '2', '3', '4']; const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  g.strokeStyle = '#555'; g.lineWidth = 1.5;
  for (let r = 0; r <= 8; r++) { g.beginPath(); g.moveTo(16, 92 + r * 38); g.lineTo(304, 92 + r * 38); g.stroke(); }
  for (let c = 0; c <= 5; c++) { g.beginPath(); g.moveTo(16 + c * 57.6, 92); g.lineTo(16 + c * 57.6, 396); g.stroke(); }
  g.font = '900 20px IN'; cols.forEach((c, i) => g.fillText(c, 38 + i * 57.6, 118));
  days.forEach((d, r) => { g.fillStyle = '#222'; g.font = '800 18px IN'; g.fillText(d, 28, 156 + r * 38); for (let c = 1; c < 4; c++) { g.font = '700 14px IN'; g.fillStyle = '#444'; g.fillText(['EG l', 'EG r', '1. OG', '2. OG', '3. OG'][(r + c) % 5], 22 + c * 57.6, 156 + r * 38); } });
  g.save(); g.translate(16 + 4.5 * 57.6, 244); g.rotate(-Math.PI / 2); g.fillStyle = '#c0151b'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('NEIN', 0, 14); g.restore();
});
const plan = plane(0.75, 0.98, planT, -3.9, 1.6, -3.99, 0, cellar, false);
box(0.05, 0.05, 0.01, mat('#c0151b'), -3.9, 2.07, -3.98, cellar);
// clock
const clockG = new THREE.Group(); clockG.position.set(0.6, 2.2, -3.99); cellar.add(clockG);
cyl(0.22, 0.22, 0.04, mat('#f2f0ea'), 0, 0, 0.02, clockG, 32).rotation.x = Math.PI / 2;
const ringC = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 32), mat('#222')); ringC.position.z = 0.04; clockG.add(ringC);
for (let i = 0; i < 12; i++) { const tk = box(0.015, 0.04, 0.01, mat('#222'), Math.sin(i * Math.PI / 6) * 0.18, Math.cos(i * Math.PI / 6) * 0.18, 0.045, clockG); tk.rotation.z = -i * Math.PI / 6; }
const hH = new THREE.Group(), hM = new THREE.Group(); hH.position.z = 0.05; hM.position.z = 0.055; clockG.add(hH); clockG.add(hM);
box(0.02, 0.1, 0.01, mat('#111'), 0, 0.05, 0, hH); box(0.012, 0.16, 0.01, mat('#111'), 0, 0.08, 0, hM);
function setClock(h, m) { hM.rotation.z = -m / 60 * Math.PI * 2; hH.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; }
// stairs (right front), going up towards +z
const stairs = new THREE.Group(); scene.add(stairs); stairs.position.set(4.0, 0, 0.2);
for (let i = 0; i < 14; i++) box(1.4, 0.2, 0.3, mat('#6e6a62'), 0, 0.1 + i * 0.2, i * 0.3, stairs), box(1.4, 0.2 + i * 0.2, 0.3, mat('#5d5952'), 0, (0.2 + i * 0.2) / 2, i * 0.3, stairs);
box(0.05, 0.05, 4.2, mat('#3a3a3a', { m: 0.6 }), -0.65, 1.0, 2.1, stairs).rotation.x = -0.58;
const doorLight = box(1.2, 2.0, 0.05, mat('#ffe9b0', { e: '#ffe1a0', ei: 1.0 }), 4.0, 3.8, 4.5);
// sticky note on M4
const noteT = canvasTex(200, 200, (g) => { g.fillStyle = '#f7e86a'; g.fillRect(0, 0, 200, 200); g.fillStyle = '#1a3fa8'; g.font = '700 30px IN'; const txt = [['Das', 'ist'], ['meine'], ['Jacke.'], ['Mir', 'ist'], ['kalt.']]; txt.forEach((ln, r) => ln.forEach((w, k) => { g.save(); g.translate(18 + k * 78 + rnd(r * 5 + k) * 10, 40 + r * 36); g.rotate((rnd(r * 3 + k) - 0.5) * 0.25); g.fillText(w, 0, 0); g.restore(); })); });
const note = plane(0.16, 0.16, noteT, 0, 0, 0, 0, scene, false);
const man = person({ shirt: '#3a4452', pants: '#23262c' });
const beepRings = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 6, 30), new THREE.MeshBasicMaterial({ color: '#ff5040', transparent: true })); scene.add(r); beepRings.push(r); }

function frame(t) {
  setSky('#05060a', '#0a0c14', '#11131c'); scene.fog.color.set('#07080c'); scene.fog.near = 5; scene.fog.far = 30; hemi.intensity = 0.28; sun.intensity = 0.15;
  stand(man, 0, -300, 0, false); jacket.visible = false; note.visible = false; beepRings.forEach(r => r.visible = false);
  pl.intensity = 6 * flick(t, 2); bulbM.emissiveIntensity = 2.5 * flick(t, 2);
  M4.door.rotation.y = 0; M4.disc.material.color.set('#fff'); M4.disc.material.map = jeansT; M4.disc.visible = true; M4.led.material.emissive.set('#000'); M4.g.position.x = 1.6; M4.g.position.y = 0;
  setClock(23, 55);
  const spin = (m, on, s = 1) => { m.disc.rotation.z = on ? -t * 9 * s : 0; m.g.position.y = on ? Math.abs(Math.sin(t * 31 + m.x)) * 0.006 : 0; m.led.material.emissive.set(on ? '#2aff60' : '#000'); };
  machines.forEach(m => spin(m, false));
  if (t < S.house) { // HOOK: machine 4 in the dark, red jacket pressed against the glass
    M4.disc.material.map = jacketT; M4.disc.rotation.z = Math.sin(t * 0.8) * 0.3; pl.intensity = 3.5 * flick(t * 1.3, 4); bulbM.emissiveIntensity = 2 * flick(t * 1.3, 4);
    M4.led.material.emissive.set(t % 1.6 < 0.4 ? '#ff2a1a' : '#000');
    shot(t, [[0, M4P(0.0, 0.62, 1.9), M4P(0, 0.46, 0), 52], [S.house, M4P(0.0, 0.5, 0.55), M4P(0, 0.46, 0), 44]]);
  } else if (t < UNTEN) { // Altbau exterior, basement window glows
    kWin.material.emissiveIntensity = 1.5 * flick(t, 7); hemi.intensity = 0.9; sun.intensity = 0.5; setSky('#070a14', '#101626', '#1a2236'); scene.fog.near = 40; scene.fog.far = 140;
    shot(t, [[S.house, [0, 5, -32], [0, 6, -66], 52], [UNTEN, [3, 2.5, -40], [5, 0.6, -61], 44]]);
  } else if (t < PLAN) { // cellar wide: four machines
    shot(t, [[UNTEN, [-0.5, 1.9, 3.8], [-0.3, 0.8, -3.5], 64], [PLAN, [-1.0, 1.8, 2.8], [-0.7, 0.8, -3.5], 60]]);
  } else if (t < S.night) { // the plan: NEIN
    shot(t, [[PLAN, [-3.6, 1.6, -2.3], [-3.9, 1.6, -4], 38], [NEIN, [-3.75, 1.6, -3.0], [-3.75, 1.6, -4], 34], [S.night, [-3.72, 1.6, -3.3], [-3.72, 1.58, -4], 30]]);
  } else if (t < S.load) { // Sunday night: 1-3 running, 4 free
    setClock(23, 52 + (t - S.night) * 0.6); machines.slice(0, 3).forEach((m, i) => spin(m, true, 1 + i * 0.2));
    shot(t, [[S.night, [-2.0, 1.4, 0.6], [-1.4, 0.6, -3.5], 46], [S.load, [0.9, 1.3, -1.0], [1.6, 0.5, -3.5], 44]]);
  } else if (t < S.run) { // loading machine 4
    setClock(23, 58); machines.slice(0, 3).forEach((m, i) => spin(m, true, 1 + i * 0.2));
    const close = ease((t - CLOSEAT + 0.6) / 0.6); M4.door.rotation.y = -1.9 * (1 - close);
    M4.disc.material.map = jeansT; M4.disc.rotation.z = 0;
    if (t > START) M4.led.material.emissive.set('#ff9a2a');
    if (t < CLOSEAT - 0.6) shot(t, [[S.load, M4P(0.5, 1.2, 1.0), M4P(0, 0.46, 0), 44], [CLOSEAT, M4P(0.3, 1.0, 0.8), M4P(0, 0.46, 0), 40]]);
    else shot(t, [[CLOSEAT - 0.6, M4P(0.25, 0.95, 0.6), M4P(0.05, 0.62, 0), 38], [S.run, M4P(0.2, 0.9, 0.45), M4P(0.05, 0.7, 0), 34]]);
  } else if (t < S.open) { // running; clock races; three beeps
    const tk = clamp((t - S.run) / (PIEPT - S.run)); setClock(23 + Math.floor((58 + tk * 62) / 60), (58 + tk * 62) % 60);
    if (t < PIEPT) { spin(M4, true, 1.6); M4.led.material.emissive.set('#ff9a2a'); }
    const beeps = [DREI - 0.05, DREI + 0.45, DREI + 0.95];
    beeps.forEach((b, i) => { const k = (t - b) / 0.6; if (k > 0 && k < 1) { const r = beepRings[i]; r.visible = true; r.position.set(...M4P(0, 0.78, 0.04)); r.scale.setScalar(1 + k * 3); r.material.opacity = 1 - k; } if (t > b && t < b + 0.2) { M4.led.material.emissive.set('#ff2a1a'); pl.intensity = 0.4; bulbM.emissiveIntensity = 0.3; } });
    if (t < PIEPT) shot(t, [[S.run, [0.4, 1.6, -0.2], [0.9, 1.2, -3.5], 48], [PIEPT, [1.0, 1.0, -1.6], [1.6, 0.6, -3.5], 44]]);
    else if (t < OBWOHL) shot(t, [[PIEPT, M4P(0, 1.1, 1.2), M4P(0, 0.55, 0), 42], [OBWOHL, M4P(0, 1.0, 0.9), M4P(0, 0.6, 0), 40]]);
    else shot(t, [[OBWOHL, M4P(-0.15, 0.85, 0.45), M4P(0, 0.78, 0), 34], [S.open, M4P(-0.1, 0.82, 0.3), M4P(0.02, 0.78, 0), 30]]);
  } else if (t < S.know) { // door opens: red jacket
    setClock(1, 2); const ok = ease((t - OPENAT - 0.3) / 1.2); M4.door.rotation.y = -1.9 * ok; M4.disc.visible = false;
    jacket.visible = true; jacket.position.set(...M4P(0.0, 0.44, 0.0)); jacket.rotation.set(0.2, 0, 0.5); jacket.scale.setScalar(0.85);
    shot(t, [[S.open, M4P(0.35, 0.9, 1.3), M4P(0, 0.46, 0), 40], [NUR, M4P(0.25, 0.7, 0.8), M4P(0, 0.46, 0), 34], [S.know, M4P(0.08, 0.55, 0.45), M4P(0, 0.45, 0), 28]]);
  } else if (t < S.up) { // the jacket on top of the machine, name tag
    M4.door.rotation.y = -1.9; M4.disc.visible = false; jacket.visible = true; jacket.scale.setScalar(1); jacket.position.set(1.6, 0.9, -3.45); jacket.rotation.set(-Math.PI / 2, 0, 0.1);
    if (t < NAMEW - 0.3) shot(t, [[S.know, [1.6, 1.9, -3.0], [1.6, 0.9, -3.45], 40], [NAMEW, [1.6, 1.5, -3.25], [1.6, 0.9, -3.47], 34]]);
    else shot(t, [[NAMEW - 0.3, [1.58, 1.15, -3.52], [1.592, 0.9, -3.565], 30], [S.up, [1.58, 1.05, -3.53], [1.592, 0.9, -3.565], 24]]);
  } else if (t < S.note) { // up the stairs with the jacket; the drum stays empty
    if (t < JEANS) {
      const k = clamp((t - S.up) / (JEANS - S.up)); const st = k * 10; stand(man, 4.0, 0.2 + st * 0.3, 0); man.g.position.y = 0.05 + st * 0.2 + 0.2; walk(man, t);
      man.arms[0].add(jacket); jacket.visible = true; jacket.scale.setScalar(1); jacket.position.set(0, -0.75, 0.05); jacket.rotation.set(0, 0, 0);
      if (k > 0.75) man.head.rotation.y = Math.PI * 0.6 * ease((k - 0.75) / 0.2);
      shot(t, [[S.up, [2.4, 1.5, -1.6], [4.0, 1.4, 1.2], 50], [JEANS, [3.0, 1.8, -1.2], [4.0, 2.6, 2.8], 48]]);
    } else {
      M4.door.rotation.y = -1.9 * (1 - ease((t - JEANS - 1.0) / 2.5) * 0.3); M4.disc.visible = false; pl.intensity = 2 * flick(t, 9); bulbM.emissiveIntensity = flick(t, 9);
      shot(t, [[JEANS, M4P(0.2, 0.7, 1.3), M4P(0, 0.46, 0), 40], [S.note, M4P(0.05, 0.55, 0.6), M4P(0, 0.46, 0), 34]]);
    }
  } else { // the note in a child's handwriting
    hemi.intensity = 0.4; pl.intensity = 7; bulbM.emissiveIntensity = 2.5; M4.disc.material.map = jacketT; M4.disc.rotation.z = 0; M4.disc.visible = true;
    M4.disc.material.color.set(t > S.end ? '#555' : '#000');
    note.visible = true; note.position.set(...M4P(0.03, 0.5, 0.035)); note.rotation.set(0, 0, 0.08);
    if (t > KALT - 0.1) { M4.led.material.emissive.set('#ff2a1a'); M4.disc.material.color.set('#fff'); M4.disc.rotation.z = -(t - KALT) * 1.2; }
    if (t < S.end) shot(t, [[S.note, M4P(0.3, 1.0, 1.6), M4P(0, 0.5, 0), 42], [S.end, M4P(0.05, 0.62, 0.7), M4P(0.02, 0.5, 0), 30]]);
    else shot(t, [[S.end, M4P(0.05, 0.62, 0.7), M4P(0.02, 0.5, 0), 30], [TIM.total, M4P(0.0, 0.5, 0.9), M4P(0, 0.48, 0), 38]]);
  }
  ov(t); renderer.render(scene, camera);
  if (jacket.parent !== scene) { jacket.parent.remove(jacket); scene.add(jacket); }
}
function kid(s) { return s.split('').map((c, i) => `<span style="display:inline-block;transform:rotate(${((rnd(i * 7) - 0.5) * 14).toFixed(1)}deg) translateY(${((rnd(i * 3) - 0.5) * 6).toFixed(1)}px)">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); }
function ov(t) {
  const o = makeOverlay();
  o.add(t, 0.2, S.house - 0.1, `<div class="ttl" style="STY">Maschine vier<br>benutzt <b>niemand</b>.</div>`);
  o.add(t, KIND + 0.2, TIM.total + 2, `<div class="paper" style="STY;background:#f7e86a;font:700 46px/1.25 IN;color:#1a3fa8;rotate:-3deg;top:260px">${kid('Das ist')}<br>${kid('meine Jacke.')}<br>${t > KALT - 0.2 ? kid('Mir ist kalt.') : ''}</div>`);
  o.add(t, 69.0 > KALT ? KALT + 0.3 : 69.0, TIM.total + 2, `<div class="ttl" style="STY;top:1120px;font-size:30px">Würdest du die Jacke zurückbringen? 👇</div>`);
  finishOverlay(t, o, [S.house, UNTEN, PLAN, S.night, S.load, CLOSEAT - 0.6, S.run, PIEPT, OBWOHL, S.open, S.know, NAMEW - 0.3, S.up, JEANS, S.note], [NEIN, ROTE, KALT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
