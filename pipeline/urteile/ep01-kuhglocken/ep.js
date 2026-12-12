// ================= KURIOSE URTEILE 01: Kuhglocken (Holzkirchen, LG München II / OLG München, 2015–2020) =================
RED = new Set(['verklagt', 'kühe', 'glocken', 'auge', 'weide', 'dünger', 'verliert', 'zweimal', 'gestank', 'fliegen', 'gewinnt', 'kommentare', 'hörprobe', 'still', 'fünf', 'einigung', 'nie', 'geäußert']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const VERK = w(0, 6), HAUS = w(1, 3), GLO = w(1, 5), MANN = L[3], ANW = w(3, 3), XW = w(3, 6), XD = w(3, 8), XG = w(3, 10),
  VER = w(4, 1), ZW = w(4, 2), FRAU = L[5], GEST = w(5, 5), FLIE = w(5, 7), FRAGE = L[6], WER = w(6, 3), SCHR = w(6, 5),
  RICH = L[7], HOER = w(7, 5), STILLQ = L[8], STILL = w(8, 3), ENDE = L[9], EIN = w(9, 3), DIE = w(9, 4), TOT = TIM.total;

// ================= SET =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
function sunAt(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x - 18, 26, z - 14); }
const DAY = () => { setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.4; sun.intensity = 2.4; groundM.color.set('#6fae4c'); scene.fog.near = 70; scene.fog.far = 260; };
// Alps
const alps = new THREE.Group(); scene.add(alps);
[[-80, -140, 46, 34], [-25, -160, 62, 44], [35, -150, 54, 40], [95, -140, 44, 32], [5, -190, 40, 60], [-120, -170, 50, 40]].forEach(([x, z, h, r]) => {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mat('#8e97a8', { flat: true })); m.position.set(x, h / 2, z); alps.add(m);
  const c = new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.38, 6), mat('#f4f7fb', { flat: true })); c.position.set(x, h * 0.81 + 0.2, z); alps.add(c); });
// house of the couple (facade facing the meadow, +x)
const hs = house(-10, 0, '#f3ede0', '#8b3a2a', -Math.PI / 2, 8, 7, 4);
for (let i = 0; i < 9; i++) box(0.12, 0.9, 0.12, mat('#7a4a26'), -6.35, 2.9 + 0.45, -3.5 + i * 0.9, village); // balcony
box(0.16, 0.12, 8.2, mat('#7a4a26'), -6.35, 3.8, 0.1, village); box(1.2, 0.12, 8.2, mat('#7a4a26'), -6.9, 2.85, 0.1, village);
const gera = []; for (let i = 0; i < 6; i++) gera.push(box(0.4, 0.25, 0.4, mat('#e0473c'), -6.3, 4.0, -3 + i * 1.2, village));
// barn of the farmer
house(18, -9, '#a8774a', '#6b4a32', 0, 9, 7, 4.5);
// fence
const fenceM = mat('#8a6238');
for (let z = -12; z <= 12; z += 2) { box(0.16, 1.2, 0.16, fenceM, -2, 0.6, z, village); }
box(0.08, 0.1, 24.2, fenceM, -2, 0.95, 0, village); box(0.08, 0.1, 24.2, fenceM, -2, 0.55, 0, village);
for (let i = 0; i < 14; i++) { const t = new THREE.Group(); village.add(t); }
[[26, -18, 1.4], [30, 6, 1.2], [-20, -14, 1.3], [-22, 10, 1.1], [8, -22, 1.3]].forEach(([x, z, s]) => tree(x, z, s));
// flowers
for (let i = 0; i < 70; i++) box(0.12, 0.12, 0.12, mat(['#fff', '#ffd21a', '#e86aa0'][i % 3]), -1 + rnd(i) * 20, 0.06, -11 + rnd(i + 30) * 22, village).castShadow = false;

// cows
const spotTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f6f3ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2522'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rnd(i) * w, rnd(i + 4) * h, 14 + rnd(i + 9) * 26, 10 + rnd(i + 2) * 18, rnd(i) * 3, 0, 7); g.fill(); } });
const brass = mat('#d6a632', { r: 0.25, m: 0.9 });
function makeCow(tint = '#ffffff') {
  const g = new THREE.Group(); scene.add(g);
  const bm = new THREE.MeshStandardMaterial({ map: spotTex, roughness: 0.9, color: tint });
  box(1.7, 0.85, 0.8, bm, 0, 1.15, 0, g);
  box(0.3, 0.16, 0.34, mat('#f0a8b0'), -0.45, 0.68, 0, g); // udder
  for (const x of [-0.65, 0.65]) for (const z of [-0.27, 0.27]) { const l = box(0.18, 0.78, 0.18, mat('#efe9e0'), x, 0.39, z, g); box(0.2, 0.1, 0.2, mat('#2a2522'), 0, -0.36, 0, l); }
  const tail = new THREE.Group(); tail.position.set(-0.86, 1.45, 0); g.add(tail); box(0.06, 0.8, 0.06, mat('#efe9e0'), 0, -0.4, 0, tail); box(0.12, 0.18, 0.12, mat('#2a2522'), 0, -0.82, 0, tail);
  const neck = new THREE.Group(); neck.position.set(0.8, 1.32, 0); g.add(neck);
  box(0.4, 0.5, 0.5, bm, 0.12, 0, 0, neck);
  const head = new THREE.Group(); head.position.set(0.42, 0.08, 0); neck.add(head);
  box(0.5, 0.5, 0.48, bm, 0.08, 0, 0, head); box(0.24, 0.3, 0.44, mat('#e8a8a0'), 0.4, -0.12, 0, head);
  for (const z of [-0.09, 0.09]) box(0.02, 0.07, 0.06, mat('#5a2a2a'), 0.525, -0.08, z, head);
  const eyes = [];
  for (const z of [-0.14, 0.14]) { const e = new THREE.Group(); e.position.set(0.345, 0.13, z); head.add(e); box(0.04, 0.13, 0.13, mat('#fff', { r: 0.4 }), 0, 0, 0, e); box(0.05, 0.085, 0.075, mat('#050505', { r: 1 }), 0.004, -0.01, 0, e); eyes.push(e); }
  for (const z of [-0.33, 0.33]) { const ear = box(0.08, 0.12, 0.24, bm, 0.02, 0.12, z, head); ear.rotation.x = z > 0 ? -0.3 : 0.3; }
  for (const z of [-0.17, 0.17]) { const h = cyl(0.03, 0.05, 0.18, mat('#efe2c4'), 0.02, 0.32, z, head, 6); h.rotation.x = z > 0 ? -0.5 : 0.5; }
  box(0.08, 0.06, 0.56, mat('#5a3a22'), 0.18, -0.22, 0, neck); // strap
  const bell = new THREE.Group(); bell.position.set(0.24, -0.25, 0); neck.add(bell);
  cyl(0.07, 0.14, 0.24, brass, 0, -0.14, 0, bell, 10); box(0.05, 0.08, 0.05, mat('#333'), 0, -0.3, 0, bell);
  return { g, neck, head, bell, tail, eyes };
}
const COWS = [[3.5, 0.5, -Math.PI / 2], [6, -5, 0.4], [9, 3.5, 2.6], [12.5, -2, -1.2], [5.5, 7, 0.9], [14, 6, 3.6], [10, -8, 1.8]].map(([x, z, r], i) => ({ c: makeCow(i % 3 === 2 ? '#c99a6c' : '#ffffff'), x, z, r }));
const hero = COWS[0].c;
function cowsDefault(t, quiet = false, look = null) {
  COWS.forEach((q, i) => { const c = q.c; c.g.visible = true; c.g.position.set(q.x, 0, q.z); c.g.rotation.set(0, q.r, 0);
    const graze = quiet ? 0 : 0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.7);
    c.neck.rotation.set(0, 0, quiet ? 0.05 : -0.55 * graze);
    c.head.rotation.set(0, 0, 0);
    c.bell.rotation.set(quiet ? 0 : Math.sin(t * 5.2 + i * 2.1) * 0.45 * (0.4 + graze), 0, 0);
    c.tail.rotation.set(quiet ? 0 : Math.sin(t * 2.3 + i) * 0.4, 0, 0);
    c.eyes.forEach(e => e.scale.set(1, 1, 1));
    if (look) { const a = Math.atan2(-(look.z - q.z), look.x - q.x); c.g.rotation.y = a; }
  });
}
function blink(c, t, period = 3.1, off = 0) { const k = ((t + off) % period); c.eyes.forEach(e => e.scale.y = k < 0.12 ? 0.1 : 1); }

// people
function hairDo(p, col, long) { const hm = mat(col, { r: 1 }); const h = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hm); h.rotation.x = -0.25; p.head.add(h); if (long) box(0.5, 0.45, 0.12, hm, 0, -0.12, -0.2, p.head); return p; }
const mann = person({ shirt: '#2f6f8f', pants: '#3b3f4a', glasses: true, shoes: '#222', comb: '#8a8a8a' });
const frau = hairDo(person({ shirt: '#b84a6a', pants: '#2e2e3a', shoes: '#ddd' }), '#c9a06a', true);
const anwalt = person({ shirt: '#15151a', pants: '#15151a', tie: '#ffffff', shoes: '#111', glasses: true, comb: '#3a2a1c' });
const judges = [0, 1, 2].map(i => person({ shirt: '#15151a', pants: '#15151a', tie: '#ffffff', shoes: '#111', ring: i === 1 ? undefined : '#cfcfcf', comb: i === 1 ? '#5a4128' : undefined, glasses: i !== 2 }));
const bauerin = hairDo(person({ shirt: '#2f6b3a', pants: '#2f6b3a', shoes: '#3a2a1e', belly: 0.08 }), '#7a5230', true);
{ const ap = canvasTex(64, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#d23a3a'; for (let i = 0; i < 64; i += 16) { g.fillRect(i, 0, 8, 64); g.fillRect(0, i, 64, 8); } });
  plane(0.5, 0.6, ap, 0, 0.3, 0.2, 0, bauerin.torso); }
const PEOPLE = [mann, frau, anwalt, ...judges, bauerin];
// gavel
const gavel = new THREE.Group(); judges[0].arms[0].add(gavel); gavel.position.set(0, -0.66, 0.12);
{ const h = cyl(0.025, 0.025, 0.4, mat('#6b3a1c'), 0, 0, 0.15, gavel, 8); h.rotation.x = Math.PI / 2; const hd = cyl(0.07, 0.07, 0.22, mat('#6b3a1c'), 0, 0, 0.34, gavel, 10); hd.rotation.z = Math.PI / 2; }

// judges' car
const car = new THREE.Group(); scene.add(car);
{ const bk = mat('#16181d', { r: 0.25, m: 0.6 }); box(4.2, 0.8, 1.8, bk, 0, 0.75, 0, car); box(2.3, 0.7, 1.6, bk, -0.2, 1.45, 0, car); box(2.2, 0.55, 1.62, mat('#2a3550', { r: 0.1 }), -0.2, 1.47, 0, car);
  for (const x of [-1.35, 1.35]) for (const z of [-0.9, 0.9]) { const wh = cyl(0.38, 0.38, 0.25, mat('#111'), x, 0.38, z, car, 14); wh.rotation.x = Math.PI / 2; }
  box(0.05, 0.25, 1.4, mat('#fff', { e: '#fff', ei: 0.4 }), 2.11, 0.8, 0, car); }

// flies + stink
const flies = []; for (let i = 0; i < 22; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), mat('#111')); scene.add(f); flies.push(f); }
function buzz(t, c, on) { flies.forEach((f, i) => { f.visible = on; if (!on) return; const a = t * (5 + rnd(i) * 4) + i; f.position.set(c.x + Math.cos(a) * (0.35 + rnd(i + 1) * 0.5), c.y + Math.sin(a * 1.7) * 0.35, c.z + Math.sin(a) * (0.35 + rnd(i + 2) * 0.5)); }); }
const stink = makePuffs(12, '#9bb83a');
function stinkLoop(t, t0, at) { if (t < t0) { puff(stink, t, -99, at); return; } puff(stink, t, t0 + Math.floor((t - t0) / 1.6) * 1.6, at, 1.6); }

// ---- bedroom (x = -300) ----
const BR = V(-300, 0, 0);
const bed = new THREE.Group(); bed.position.copy(BR); scene.add(bed);
{ box(10, 0.1, 8, mat('#b08a62'), 0, 0.05, 0, bed); box(10, 5, 0.2, mat('#d9cdb4'), 0, 2.5, -2.2, bed); box(0.2, 5, 8, mat('#cfc2a8'), -3.6, 2.5, 0, bed); box(0.2, 5, 8, mat('#cfc2a8'), 3.6, 2.5, 0, bed);
  box(2.6, 0.5, 3.0, mat('#8a5a32'), 0, 0.35, -0.6, bed); box(2.6, 1.3, 0.15, mat('#7a4a26'), 0, 0.9, -2.05, bed);
  box(2.5, 0.25, 2.6, mat('#f2f2f2'), 0, 0.72, -0.6, bed);
  const nightT = canvasTex(256, 192, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1433'); gr.addColorStop(1, '#22305a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6cc'; g.beginPath(); g.arc(190, 50, 22, 0, 7); g.fill(); g.fillStyle = '#05081a'; g.fillRect(0, 150, w, 42);
    for (const x of [40, 120, 200]) { g.fillRect(x, 128, 44, 22); g.fillRect(x + 38, 120, 16, 14); for (const lx of [x + 4, x + 36]) g.fillRect(lx, 150, 6, 12); } g.strokeStyle = '#7a4a26'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); });
  plane(2.2, 1.65, nightT, 2.0, 2.6, -2.08, 0, bed, true);
}
const blanket = box(2.5, 0.3, 1.7, mat('#5a7fc0'), 0, 0.95, 0.05, bed);
const bedLamp = new THREE.PointLight('#ffd9a0', 0, 9); bedLamp.position.set(-1.5, 2.5, 1.5); bed.add(bedLamp);
const moonL = new THREE.PointLight('#9fb6ff', 0, 10); moonL.position.set(2, 2.6, -1.5); bed.add(moonL);

// ---- courtroom (x = 300) ----
const CR = V(300, 0, 0);
const court = new THREE.Group(); court.position.copy(CR); scene.add(court);
{ box(16, 0.1, 14, mat('#9a7350'), 0, 0.05, 0, court); box(16, 7, 0.2, mat('#c9a77a'), 0, 3.5, -4, court); box(0.2, 7, 14, mat('#d8c3a0'), -6, 3.5, 0, court); box(0.2, 7, 14, mat('#d8c3a0'), 6, 3.5, 0, court);
  for (let x = -5.5; x <= 5.5; x += 1.1) box(0.06, 2.6, 0.06, mat('#8a6238'), x, 1.3, -3.88, court);
  box(6, 1.6, 1.2, mat('#7a4a26'), 0, 0.8 + 0.4, -2.2, court); box(6.2, 0.12, 1.4, mat('#6b3a1c'), 0, 2.06, -2.2, court); box(6, 0.4, 2, mat('#8a5a32'), 0, 0.2, -2.6, court);
  const sign = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#f3ead8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a0e'; g.textAlign = 'center'; g.font = '900 54px IN'; g.fillText('⚖  GERICHT', w / 2, 70); g.font = '800 30px IN'; g.fillText('Sitzungssaal 2', w / 2, 125); });
  plane(3.2, 1.0, sign, 0, 4.6, -3.88, 0, court);
  box(2.6, 0.9, 1.0, mat('#8a5a32'), -1.8, 0.45, 2.0, court); box(2.6, 0.9, 1.0, mat('#8a5a32'), 2.4, 0.45, 2.0, court);
  const fileT = canvasTex(128, 96, (g) => { g.fillStyle = '#f0d27a'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#222'; g.font = '900 22px IN'; g.fillText('AKTE', 10, 34); g.font = '800 16px IN'; g.fillText('Kuhglocken', 10, 64); });
  const f = plane(0.6, 0.45, fileT, -1.8, 0.91, 2.0, 0, court); f.rotation.x = -Math.PI / 2;
  const cl = new THREE.PointLight('#fff0d8', 18, 22); cl.position.set(0, 5.5, 3); court.add(cl);
}

// ================= FRAME =================
const tmp = V(0, 0, 0);
function frame(t) {
  DAY(); grass.visible = true; village.visible = true; alps.visible = true; car.visible = false; sunAt(4, 0);
  bedLamp.intensity = 0; moonL.intensity = 0;
  PEOPLE.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); });
  buzz(t, tmp, false); puff(stink, t, -99, V(0, 0, 0)); cowsDefault(t);
  gavel.visible = false;
  let shakeT = -99, shakeA = 0.25;
  const H = () => { hero.head.getWorldPosition(tmp); return tmp.clone(); };
  const heroShot = (t, a, b, z0, z1) => { const k = ease((t - a) / (b - a)); const hp = V(3.5 + 0.0, 1.32, 0.5 + 1.25); camera.up.set(0, 1, 0); camera.position.set(hp.x + 0.15, hp.y + 0.05, hp.z + lerp(z0, z1, k)); camera.lookAt(hp.x, hp.y - 0.3, hp.z); camera.fov = 34; camera.updateProjectionMatrix(); };
  const heroCalm = () => { hero.neck.rotation.set(0, 0, 0.05); hero.bell.rotation.set(Math.sin(t * 4) * 0.25, 0, 0); };

  if (t < L[1]) { // HOOK – hero cow close-up, then the couple at the fence
    if (t < VERK) { heroCalm(); blink(hero, t, 2.2, 0.8); heroShot(t, 0, VERK, 4.2, 3.7); const zk = ease(t / 0.35); camera.fov = lerp(46, 34, zk); camera.updateProjectionMatrix(); shakeT = 0; shakeA = 0.16; }
    else if (t < VERK + 1.1) { heroCalm(); heroShot(t, VERK, VERK + 1.1, 2.7, 2.5); shakeT = VERK; shakeA = 0.12; }
    else { // couple glaring over the fence
      stand(mann, -3, 0.4, Math.PI / 2); stand(frau, -3.1, -0.8, Math.PI / 2); frau.g.scale.setScalar(0.95);
      mann.arms[0].rotation.set(-1.5, 0, 0); mann.head.rotation.x = -0.1; frau.arms[0].rotation.set(0, 0, 0.3); frau.arms[1].rotation.set(0, 0, -0.3);
      shot(t, [[VERK + 1.1, [1.6, 1.4, 1.2], [-3, 1.6, -0.2], 42], [L[1], [1.2, 1.5, 0.9], [-3, 1.6, -0.2], 38]]);
    }
  } else if (t < L[2]) { // ORT – drone over the meadow, then the bells
    stand(mann, -7.5, 1.5, Math.PI / 2); stand(frau, -7.5, -0.2, Math.PI / 2);
    if (t < GLO - 0.4) shot(t, [[L[1], [30, 18, 30], [2, 0, -4], 46], [GLO - 0.4, [24, 13, 24], [0, 0, -2], 44]]);
    else { const q = COWS[2]; shot(t, [[GLO - 0.4, [q.x - 2.2, 0.9, q.z + 1.6], [q.x + 0.7, 0.9, q.z - 0.2], 36], [L[2], [q.x - 1.8, 0.95, q.z + 1.3], [q.x + 0.7, 0.9, q.z - 0.2], 32]]); }
  } else if (t < L[3]) { // NACHT – couple sits up in bed, wide awake
    setSky('#050a1e', '#0d1736', '#1b2444'); hemi.intensity = 0.35; sun.intensity = 0.0; bedLamp.intensity = 6; moonL.intensity = 4; sunAt(BR.x, BR.z);
    sit(mann, BR.x + 0.6, 0.95, BR.z - 1.3, 0); sit(frau, BR.x - 0.6, 0.95, BR.z - 1.3, 0);
    [mann, frau].forEach((p, i) => { p.arms[0].rotation.set(-0.3, 0, 0.2); p.arms[1].rotation.set(-0.3, 0, -0.2); p.head.rotation.y = Math.sin(t * 3 + i) * 0.15; });
    shot(t, [[L[2], [BR.x, 2.3, BR.z + 4.6], [BR.x, 1.6, BR.z - 1.3], 42], [L[3], [BR.x, 2.0, BR.z + 3.3], [BR.x, 1.75, BR.z - 1.3], 38]]);
  } else if (t < L[5]) { // MANN klagt + VERLIERT – courtroom
    sunAt(CR.x, CR.z); sun.intensity = 0.8;
    sit(judges[0], CR.x, 1.35, CR.z - 2.75, 0); gavel.visible = true;
    stand(mann, CR.x - 2.4, CR.z + 2.8, Math.PI); stand(anwalt, CR.x - 1.2, CR.z + 2.8, Math.PI);
    stand(bauerin, CR.x + 2.4, CR.z + 2.8, Math.PI);
    judges[0].arms[0].rotation.set(-1.0, 0, 0);
    if (t > ANW) { anwalt.arms[0].rotation.set(-2.4, 0, 0); anwalt.arms[0].rotation.x = -2.2 + Math.sin(t * 7) * 0.25; }
    const bang = (tb) => { const d = t - tb; if (d > -0.25 && d < 0) judges[0].arms[0].rotation.x = -1.0 - 1.2 * (1 + d / 0.25) * 0 - 1.3 * clamp(-d / 0.25); else if (d >= 0 && d < 0.3) judges[0].arms[0].rotation.x = -1.0 + 0.25 * (1 - d / 0.3); };
    bang(VER); bang(ZW); if (t > VER - 0.1) { shakeT = t > ZW ? ZW : VER; shakeA = 0.18; }
    if (t < ANW) shot(t, [[MANN, [CR.x + 2.6, 2.6, CR.z + 6.5], [CR.x, 2.0, CR.z - 2], 36], [ANW, [CR.x + 2.2, 2.5, CR.z + 5.8], [CR.x, 2.0, CR.z - 2], 34]]);
    else if (t < L[4]) shot(t, [[ANW, [CR.x - 0.6, 2.0, CR.z - 0.4], [CR.x - 1.6, 1.6, CR.z + 2.8], 44], [L[4], [CR.x - 0.8, 1.95, CR.z + 0.2], [CR.x - 1.6, 1.6, CR.z + 2.8], 40]]);
    else shot(t, [[L[4], [CR.x + 0.9, 2.5, CR.z + 1.6], [CR.x, 2.1, CR.z - 2.75], 40], [L[5], [CR.x + 0.7, 2.5, CR.z + 1.2], [CR.x, 2.1, CR.z - 2.75], 36]]);
  } else if (t < L[6]) { // FRAU – stink and flies at the fence
    stand(frau, -3, 0.3, Math.PI / 2); frau.arms[0].rotation.set(-0.6, 0, 0.4); frau.arms[1].rotation.set(-1.6, 0, -0.3);
    frau.head.rotation.y = Math.sin(t * 6) * (t > FLIE ? 0.35 : 0.05);
    frau.head.getWorldPosition(tmp); buzz(t, tmp.clone(), t > FLIE - 0.1);
    stinkLoop(t, GEST - 0.2, V(0.2, 0.9, -1.2));
    shot(t, [[FRAU, [2.2, 2.0, 5.2], [-2.6, 1.5, 0.0], 42], [L[6], [1.4, 1.9, 4.2], [-2.6, 1.6, 0.0], 38]]);
  } else if (t < L[7]) { // FRAGE – face-off
    stand(mann, -3, 2.2, Math.PI / 2); stand(frau, -3, 3.3, Math.PI / 2); mann.arms[1].rotation.set(0, 0, -0.5); mann.arms[0].rotation.set(0, 0, 0.5);
    cowsDefault(t, true, V(-3, 0, 0.3));
    shot(t, [[FRAGE, [-7.2, 2.3, 4.6], [5, 1.0, 1.0], 46], [L[7], [-6.6, 2.5, 4.4], [5, 1.0, 1.0], 42]]);
  } else if (t < L[8]) { // RICHTER – black car arrives, three judges step out
    car.visible = true; const k = ease((t - RICH) / 1.6); car.position.set(lerp(-30, -5, k), 0, 7); car.rotation.y = 0;
    judges.forEach((j, i) => { const kk = clamp((t - RICH - 1.7 - i * 0.25) / 0.5); stand(j, -3.6 + i * 1.0, 5.4 - 1.8 * kk, Math.PI * 0.95, kk > 0); if (kk > 0 && kk < 1) walk(j, t); });
    shot(t, [[RICH, [6, 2.4, 14], [-6, 1.2, 6], 44], [L[8], [4.5, 2.2, 12], [-3, 1.4, 4], 40]]);
  } else if (t < L[9]) { // STILL – Hörprobe, cows silent
    car.visible = true; car.position.set(-5, 0, 7);
    cowsDefault(t, true, V(-2.5, 0, 3.5));
    judges.forEach((j, i) => { stand(j, -3.6 + i * 1.0, 3.6, Math.PI / 2 + 0.2); j.arms[0].rotation.set(0, 0, 2.75); j.head.rotation.z = 0.25; });
    if (t < STILL - 1.4) shot(t, [[STILLQ, [0.8, 1.9, 7.2], [-2.6, 1.8, 3.6], 40], [STILL - 1.4, [0.4, 1.9, 6.4], [-2.6, 1.8, 3.6], 36]]);
    else shot(t, [[STILL - 1.4, [-1.0, 1.4, 4.4], [6, 1.3, 1], 44], [L[9], [-0.6, 1.45, 4.0], [6, 1.3, 1], 40]]);
  } else { // ENDE – Einigung, then back to the hero cow (loops into the start)
    if (t < DIE - 0.2) {
      car.visible = true; car.position.set(-5, 0, 7);
      stand(mann, -3.0, 1.0, Math.PI / 2); stand(bauerin, -1.0, 1.0, -Math.PI / 2); stand(frau, -3.6, 0.0, Math.PI / 2 - 0.3);
      mann.arms[0].rotation.set(-1.25, 0, 0); bauerin.arms[1].rotation.set(-1.25, 0, 0); const sh = Math.sin(t * 9) * 0.12; mann.arms[0].rotation.x += sh; bauerin.arms[1].rotation.x += sh;
      // bauerin stands inside the meadow, fence is between them – hands meet over the fence
      judges.forEach((j, i) => stand(j, -5.6 + i * 0.9, -2.2, Math.PI * 0.35));
      shot(t, [[ENDE, [-1.6, 2.1, 7.0], [-2.4, 1.4, 0.4], 42], [DIE - 0.2, [-1.8, 2.0, 6.0], [-2.4, 1.4, 0.4], 38]]);
    } else { heroCalm(); blink(hero, t, 1.15, 0.3); heroShot(t, DIE - 0.2, TOT - 0.3, 3.6, 4.2); }
  }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function yearBadge(t) {
  let small = 'FALL', big = '#1', at = 0;
  const steps = [[MANN, 'JAHR', '2015'], [VER, 'JAHR', '2017'], [ZW, 'JAHR', '2019'], [RICH, 'JAHR', '2020'], [EIN, 'DAUER', '5 J.']];
  for (const [s, a, b] of steps) if (t >= s) { small = a; big = b; at = s; }
  const k = at ? eob((t - at) / 0.3) : 1;
  return `<div class="yr" style="transform:scale(${0.7 + 0.3 * k})"><small>${small}</small>${big}</div>`;
}
function ov(t) {
  const o = makeOverlay();
  o.h.push(yearBadge(t));
  if (t < L[1]) {
    const al = 0.55 + 0.45 * Math.abs(Math.sin(t * 7));
    o.h.push(`<div class="alarm" style="opacity:${al}"></div>`);
    o.h.push(`<div class="ticker"><b>EILMELDUNG</b><div class="tk"><span style="transform:translateX(${-((t * 260) % 1400)}px)">+++ Ehepaar verklagt Kühe +++ 5 Jahre vor Gericht +++ wegen Kuhglocken +++ Richter kommen zur Hörprobe +++ Ehepaar verklagt Kühe +++ 5 Jahre vor Gericht +++ wegen Kuhglocken +++</span></div></div>`);
    o.h.push(`<div class="wp" style="transform:translateX(-50%) rotate(3deg) scale(${1 + 0.06 * Math.abs(Math.sin(t * 7))})">‼️ WIRKLICH PASSIERT</div>`);
  }
  if (t < L[1]) { const k = 1 + 0.04 * Math.sin(t * 6); o.h.push(`<div class="real" style="transform:translateX(-50%) scale(${k}) rotate(-2deg)"><span class="dot"></span>ECHTER FALL<small>Oberbayern · vor Gericht 2015–2020</small></div>`); }
  o.stamp(t, VERK, VERK + 1.1, 'VERKLAGT', { left: 160, top: 520, size: 72 });
  o.chip(t, L[1] + 0.1, GLO - 0.4, 'OBERBAYERN', '📍 AM ORTSRAND', { top: 330 });
  o.chip(t, GLO - 0.2, L[2], 'AN JEDER KUH', '🔔 GLOCKE', { cls: 'yel', top: 330 });
  o.add(t, L[2] + 1.0, L[3], '<div class="bubble" style="left:90px;top:440px;STY">„Kein Auge zu.“</div>');
  o.chip(t, MANN + 0.2, ANW, 'KLAGE 1', '👨 DER MANN', { top: 330 });
  o.chip(t, XW, L[4], 'ANWALT FORDERT', '❌ KEINE WEIDE', { cls: 'red', top: 330, left: 40 });
  o.chip(t, XD, L[4], '', '❌ KEIN DÜNGER', { cls: 'red', top: 400, left: 40 });
  o.chip(t, XG, L[4], '', '❌ KEINE GLOCKEN', { cls: 'red', top: 470, left: 40 });
  o.stamp(t, VER, L[5], 'ABGEWIESEN', { left: 110, top: 840, size: 64 });
  o.stamp(t, ZW, L[5], 'ABGEWIESEN', { left: 140, top: 960, size: 64, rot: 7 });
  o.chip(t, FRAU + 0.2, GEST, 'KLAGE 2', '👩 DIE FRAU', { top: 330 });
  o.chip(t, GEST, L[6], 'GRUND', '🤢 GESTANK', { cls: 'yel', top: 330 });
  o.chip(t, FLIE, L[6], 'UND', '🪰 FLIEGEN', { cls: 'yel', top: 400 });
  if (t >= FRAGE + 0.6 && t < L[7]) {
    const k = eob((t - FRAGE - 0.6) / 0.35), k2 = eob((t - FRAGE - 0.9) / 0.35), kv = eob((t - FRAGE - 1.2) / 0.3);
    o.h.push(`<div class="vs" style="top:340px"><div class="side l" style="transform:scale(${k})">🏠<b>EHEPAAR</b></div><div class="mid" style="transform:scale(${kv})">VS</div><div class="side r" style="transform:scale(${k2})">🐄<b>KÜHE</b></div></div>`);
    if (t >= SCHR) o.h.push(`<div class="pillx" style="transform:scale(${eob((t - SCHR) / 0.3)})">Wer gewinnt? Kommentier JETZT 👇</div>`);
  }
  o.chip(t, RICH + 0.2, HOER, 'BESUCH VOM', '⚖️ OBERLANDESGERICHT', { top: 330, size: 28 });
  o.chip(t, HOER, L[8], 'TERMIN', '👂 HÖRPROBE', { cls: 'yel', top: 330 });
  o.chip(t, STILLQ + 0.4, STILL, 'LAUTSTÄRKE', '🔇 …', { top: 330 });
  o.stamp(t, STILL, L[9], 'STILL.', { left: 200, top: 420, size: 90, blue: true });
  o.chip(t, EIN, DIE - 0.2, 'NACH 5 JAHREN', '🤝 EINIGUNG', { cls: 'yel', top: 330 });
  o.chip(t, DIE + 1.2, TOT + 1, 'ECHTER FALL', 'Holzkirchen · 2015–2020', { top: 330, size: 24 });
  finishOverlay(t, o, [VERK, VERK + 1.1, L[1], GLO - 0.4, L[2], L[3], ANW, L[4], L[5], L[6], L[7], L[8], STILL - 1.4, L[9], DIE - 0.2], [VERK, VER, ZW, STILL]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
