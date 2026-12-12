// ================= DARFST DU DAS? 01: Handtuch auf der Saunaliege (LG Nürnberg-Fürth, 09.10.2024, 10 O 2087/23) =================
RED = new Set(['handtuch', 'nase', 'gebrochen', 'luxushotel', 'belegt', 'weg', 'besitzer', 'faustschlag', 'operation', 'krankenhaus', 'klagst', 'geld', 'ja', 'nein', 'kommentare', '7900', 'euro', 'mitschuld', 'nicht', 'viertel', 'handtuchs']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const KURZ = w(0, 7), NASE0 = w(0, 11), WEG = w(2, 4), LEG = w(2, 6), KOMMT = L[3], PUNCH = w(4, 1), NASE = w(4, 2), OPx = w(4, 4), KH = w(4, 5),
  KLAGE = L[5], FRAGE = L[6], JN = w(6, 6), SCHR = w(6, 9), URT = L[7], JA = w(7, 3), SUM = w(7, 4), SCHULD = L[8], MIT = w(8, 4), FREMD = w(8, 5),
  VIERT = w(8, 12), ENDE = L[9], TOT = TIM.total;

// ================= SET: Spa (origin) =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false; grass.visible = false;
scene.add(sun.target);
function sunAt(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x - 10, 22, z + 12); }
const spa = new THREE.Group(); scene.add(spa);
const tileT = canvasTex(256, 256, (g) => { g.fillStyle = '#d9d2c4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#bfb6a6'; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } });
tileT.wrapS = tileT.wrapT = THREE.RepeatWrapping; tileT.repeat.set(10, 10);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: tileT, roughness: 0.5 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; spa.add(f);
  box(40, 7, 0.3, mat('#8a6a4a'), 0, 3.5, -9, spa); // wood wall back
  for (let x = -14; x <= 14; x += 0.5) box(0.06, 7, 0.06, mat('#6e5236'), x, 3.5, -8.84, spa);
  const winT = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7fb8e8'); gr.addColorStop(1, '#d8ecf8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8a4a'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 36 - 10, h); g.lineTo(i * 36 + 18, h * 0.45); g.lineTo(i * 36 + 46, h); g.fill(); } });
  for (const x of [-8, 0, 8]) { plane(6, 4.2, winT, x, 3.4, -8.7, 0, spa, true); box(6.3, 0.2, 0.2, mat('#eee'), x, 1.25, -8.65, spa); box(6.3, 0.2, 0.2, mat('#eee'), x, 5.55, -8.65, spa); }
  box(0.3, 7, 40, mat('#c9b79a'), -14, 3.5, 0, spa); box(0.3, 7, 40, mat('#c9b79a'), 14, 3.5, 0, spa);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), mat('#3fa8d8', { r: 0.1, m: 0.2 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.02, 5.5); spa.add(pool);
  box(12.4, 0.15, 0.2, mat('#eee'), 0, 0.07, 3.0, spa); box(12.4, 0.15, 0.2, mat('#eee'), 0, 0.07, 8.0, spa);
  for (const [x, z] of [[-11, -6], [11, -6], [-11, 3], [11, 3]]) { cyl(0.4, 0.3, 0.8, mat('#e9e1d2'), x, 0.4, z, spa, 10); const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 0), mat('#3f7d35', { flat: true })); p.position.set(x, 1.6, z); p.scale.y = 1.4; spa.add(p); }
  const sL = new THREE.PointLight('#fff2dc', 25, 30); sL.position.set(0, 6, 2); spa.add(sL);
}
// loungers
function lounger(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); spa.add(g); const wd = mat('#b88a5a', { r: 0.7 });
  for (let i = 0; i < 9; i++) box(0.72, 0.05, 0.18, wd, 0, 0.42, 0.9 - i * 0.2, g);
  const back = new THREE.Group(); back.position.set(0, 0.45, -0.85); g.add(back); back.rotation.x = -0.55; for (let i = 0; i < 4; i++) box(0.72, 0.05, 0.18, wd, 0, 0.0, -0.1 - i * 0.2, back);
  for (const sx of [-0.33, 0.33]) for (const sz of [-0.85, 0.85]) box(0.06, 0.42, 0.06, wd, sx, 0.21, sz, g); box(0.7, 0.04, 1.85, mat('#f4f1ea'), 0, 0.46, 0.02, g); return g; }
const LX = [-5.4, -4.2, -3.0, -1.8, 1.2, 2.4, 3.6, 4.8];
const loungers = LX.map(x => lounger(x, -2.6));
const L1 = V(1.2, 0, -2.6), L2 = V(2.4, 0, -2.6);
// towel + robe (the reservation)
const towelT = canvasTex(128, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6fb8'; g.fillRect(0, 20, w, 14); g.fillRect(0, h - 34, w, 14); });
const towel = new THREE.Group(); scene.add(towel); { const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 1.3), new THREE.MeshStandardMaterial({ map: towelT, roughness: 1 })); m.castShadow = true; towel.add(m); }
const robe = new THREE.Group(); scene.add(robe); box(0.6, 0.16, 0.85, mat('#f4f4f4', { r: 1 }), 0, 0, 0, robe); box(0.07, 0.05, 0.85, mat('#ddd'), 0.12, 0.1, 0, robe);
// background guests lying on other loungers
const SKIN2 = mat('#e9b896', { r: 0.7 });
function lie(p, x, y, z, ry) { stand(p, x, z, 0); p.g.rotation.order = 'YXZ'; p.g.rotation.set(-Math.PI / 2, ry, 0); p.g.position.y = y; }
const guests = [['#f4f4f4', -5.4], ['#e5c26a', -3.0], ['#f4f4f4', 4.8]].map(([c, x]) => ({ p: person({ shirt: c, pants: c, shoes: '#fff', skinMat: SKIN2, glasses: x > 0 }), x }));

// cast
const duSkin = mat('#eab995', { r: 0.7 }), ownSkin = mat('#e8b08c', { r: 0.7 });
const du = person({ shirt: '#6fb0e8', pants: '#6fb0e8', shoes: '#ffffff', skinMat: duSkin, comb: '#4a3220' });
const duNose = box(0.07, 0.08, 0.06, duSkin, 0, -0.02, 0.27, du.head);
const bandage = box(0.16, 0.12, 0.08, mat('#ffffff'), 0, -0.02, 0.27, du.head); bandage.visible = false;
const owner = person({ shirt: '#f6f6f6', pants: '#f6f6f6', shoes: '#ffffff', skinMat: ownSkin, belly: 0.22, stache: '#2a1d12', buzz: '#2a1d12', brows: true });
const judge = person({ shirt: '#15151a', pants: '#15151a', tie: '#ffffff', shoes: '#111', ring: '#cfcfcf', glasses: true });
const nurse = person({ shirt: '#8fd3c8', pants: '#8fd3c8', shoes: '#fff' });
[du, owner, judge, nurse, ...guests.map(g => g.p)].forEach(p => p.g.rotation.order = 'YXZ');
const towelInHand = new THREE.Group(); du.arms[0].add(towelInHand); towelInHand.position.set(0, -0.72, 0.1);
{ const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.75, 0.03), new THREE.MeshStandardMaterial({ map: towelT, roughness: 1 })); m.position.y = -0.3; towelInHand.add(m); }
// gavel
const gavel = new THREE.Group(); judge.arms[0].add(gavel); gavel.position.set(0, -0.66, 0.12);
{ const h = cyl(0.025, 0.025, 0.4, mat('#6b3a1c'), 0, 0, 0.15, gavel, 8); h.rotation.x = Math.PI / 2; const hd = cyl(0.07, 0.07, 0.22, mat('#6b3a1c'), 0, 0, 0.34, gavel, 10); hd.rotation.z = Math.PI / 2; }
// impact stars
const starRing = new THREE.Group(); scene.add(starRing);
for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), new THREE.MeshBasicMaterial({ color: '#ffd21a', toneMapped: false })); starRing.add(s); }
function starsAt(t, t0, at) { const k = t - t0; starRing.visible = k > 0 && k < 2.2; if (!starRing.visible) return; starRing.position.copy(at); starRing.children.forEach((s, i) => { const a = k * 5 + i * 1.257; s.position.set(Math.cos(a) * 0.38, 0.35 + Math.sin(k * 9 + i) * 0.04, Math.sin(a) * 0.38); s.rotation.y = k * 6; }); }
const B1 = makeBoom(22);
// money rain
const bills = []; { const bt = canvasTex(128, 64, (g) => { g.fillStyle = '#7fbf6a'; g.fillRect(0, 0, 128, 64); g.strokeStyle = '#3f7a34'; g.lineWidth = 6; g.strokeRect(4, 4, 120, 56); g.fillStyle = '#2f5a26'; g.font = '900 34px IN'; g.textAlign = 'center'; g.fillText('100 €', 64, 44); });
  for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: bt, side: THREE.DoubleSide, roughness: 0.8 })); scene.add(b); bills.push(b); } }
function moneyRain(t, t0, c) { bills.forEach((b, i) => { const k = t - t0 - rnd(i) * 0.8; b.visible = k > 0; if (!b.visible) return; b.position.set(c.x + (rnd(i + 3) - 0.5) * 5, c.y + 4 - ((k * (1.3 + rnd(i + 5))) % 4.5), c.z + (rnd(i + 7) - 0.5) * 3); b.rotation.set(k * 3 + i, k * 2 + i, 0); }); }

// ---- hospital (x = -300) ----
const HP = V(-300, 0, 0);
const hosp = new THREE.Group(); hosp.position.copy(HP); scene.add(hosp);
{ box(10, 0.1, 8, mat('#cfd8d6'), 0, 0.05, 0, hosp); box(10, 5, 0.2, mat('#eef3f2'), 0, 2.5, -2.4, hosp); box(0.2, 5, 8, mat('#e3ebea'), -3.6, 2.5, 0, hosp); box(0.2, 5, 8, mat('#e3ebea'), 3.6, 2.5, 0, hosp);
  box(1.3, 0.6, 2.4, mat('#dfe5ea', { m: 0.3, r: 0.4 }), 0, 0.55, -0.6, hosp); box(1.2, 0.2, 2.3, mat('#ffffff'), 0, 0.95, -0.6, hosp); box(1.3, 0.9, 0.08, mat('#b8c2ca', { m: 0.5 }), 0, 1.0, -1.8, hosp);
  cyl(0.02, 0.02, 2.0, mat('#bbb', { m: 0.8 }), 1.1, 1.0, -1.4, hosp, 6); box(0.2, 0.3, 0.05, mat('#bfe3ff', { t: 0.7 }), 1.1, 1.9, -1.4, hosp);
  box(0.9, 0.7, 0.4, mat('#333'), -1.4, 1.6, -2.1, hosp); }
const ecg = canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#05110a'; g.fillRect(0, 0, w, h); });
const ecgM = plane(0.8, 0.6, ecg, -1.4, 1.6, -1.89, 0, hosp, true);
function drawEcg(t) { const g = ecg.userData.g, w = 256, h = 192; g.fillStyle = '#05110a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3cff7a'; g.lineWidth = 5; g.beginPath(); for (let x = 0; x < w; x += 2) { const ph = ((x / w) * 3 + t * 1.2) % 1; const y = h / 2 - (ph > 0.45 && ph < 0.5 ? 70 : ph > 0.5 && ph < 0.55 ? -40 : 0); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.fillStyle = '#3cff7a'; g.font = '900 30px IN'; g.fillText('♥ 88', 150, 40); ecg.needsUpdate = true; }
const hLight = new THREE.PointLight('#ffffff', 14, 12); hLight.position.set(0, 4, 2); hosp.add(hLight);

// ---- courtroom (x = 300) ----
const CR = V(300, 0, 0);
const court = new THREE.Group(); court.position.copy(CR); scene.add(court);
{ box(16, 0.1, 14, mat('#9a7350'), 0, 0.05, 0, court); box(16, 7, 0.2, mat('#c9a77a'), 0, 3.5, -4, court); box(0.2, 7, 14, mat('#d8c3a0'), -6, 3.5, 0, court); box(0.2, 7, 14, mat('#d8c3a0'), 6, 3.5, 0, court);
  for (let x = -5.5; x <= 5.5; x += 1.1) box(0.06, 2.6, 0.06, mat('#8a6238'), x, 1.3, -3.88, court);
  box(6, 1.6, 1.2, mat('#7a4a26'), 0, 1.2, -2.2, court); box(6.2, 0.12, 1.4, mat('#6b3a1c'), 0, 2.06, -2.2, court); box(6, 0.4, 2, mat('#8a5a32'), 0, 0.2, -2.6, court);
  const sign = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#f3ead8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a0e'; g.textAlign = 'center'; g.font = '900 54px IN'; g.fillText('⚖  LANDGERICHT', w / 2, 70); g.font = '800 30px IN'; g.fillText('Zivilkammer', w / 2, 125); });
  plane(3.4, 1.0, sign, 0, 4.6, -3.88, 0, court);
  box(2.6, 0.9, 1.0, mat('#8a5a32'), -1.8, 0.45, 2.0, court); box(2.6, 0.9, 1.0, mat('#8a5a32'), 2.4, 0.45, 2.0, court);
  const cl = new THREE.PointLight('#fff0d8', 18, 22); cl.position.set(0, 5.5, 3); court.add(cl); }

// ================= FRAME =================
const tmp = V(0, 0, 0);
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.25; sun.intensity = 1.6; scene.fog.near = 80; scene.fog.far = 200; sunAt(0, 0);
  [du, owner, judge, nurse].forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); });
  guests.forEach((g, i) => { lie(g.p, g.x, 0.62, -1.75, 0); g.p.head.rotation.x = 0.4; });
  towel.visible = true; towel.position.set(L1.x, 0.5, L1.z + 0.2); towel.rotation.set(0, 0, 0);
  robe.visible = true; robe.position.set(L2.x, 0.56, L2.z + 0.1); robe.rotation.set(0, 0.1, 0);
  towelInHand.visible = false; bandage.visible = false; duNose.material = duSkin; ownSkin.color.set('#e8b08c');
  gavel.visible = false; starRing.visible = false; boom(B1, t, -99, V(0, 0, 0)); moneyRain(t, 1e9, V(0, 0, 0)); drawEcg(t);
  let shakeT = -99, shakeA = 0.3;
  const towelShot = (a, b, z0, z1) => shot(t, [[a, [L1.x + 3.0, 2.3, L1.z + z0], [L1.x - 0.4, 1.15, L1.z + 0.3], 40], [b, [L1.x + 2.8, 2.25, L1.z + z1], [L1.x - 0.4, 1.15, L1.z + 0.3], 38]]);
  const punchScene = (t0) => { // du stands at the lounger, owner punches
    stand(du, L1.x - 0.2, L1.z + 1.6, -Math.PI * 0.25); stand(owner, L1.x - 0.68, L1.z + 2.08, Math.PI * 0.75);
    ownSkin.color.set('#d9604a');
    const k = t - t0; owner.arms[0].rotation.set(k < -0.25 ? -0.4 : k < 0 ? -0.4 - 1.3 * ((k + 0.25) / 0.25) : -1.7 + Math.min(1.1, k * 2), 0, 0);
    owner.torso.rotation.y = k > -0.25 && k < 0.4 ? 0.3 : 0;
    if (k > 0) { const st = Math.min(0.5, k * 1.5); du.head.rotation.x = -Math.min(0.5, k * 3); du.g.position.x += st * 0.4; du.g.position.z -= st * 0.4; duNose.material = mat('#d2283a'); du.arms[1].rotation.set(-1.8, 0, 0.6); }
    du.head.getWorldPosition(tmp); starsAt(t, t0 + 0.05, tmp.clone()); boom(B1, t, t0, tmp.clone(), 0.45); shakeT = t0; shakeA = 0.45;
    shot(t, [[t0 - 0.8, [L1.x + 3.2, 1.85, L1.z + 5.8], [L1.x - 0.45, 1.35, L1.z + 1.85], 42], [t0 + 0.3, [L1.x + 2.8, 1.8, L1.z + 5.4], [L1.x - 0.45, 1.35, L1.z + 1.85], 38], [t0 + 2.5, [L1.x + 2.6, 1.8, L1.z + 5.2], [L1.x - 0.35, 1.35, L1.z + 1.75], 36]]);
  };

  if (t < L[1]) { // HOOK: hand takes the towel – flash-forward to the punch
    if (t < KURZ - 0.1) { stand(du, L1.x - 0.55, L1.z + 0.3, Math.PI / 2); const k = clamp((t - 0.6) / 0.9); du.arms[0].rotation.set(-0.9 - 0.4 * k, 0, 0);
      if (t > 0.9) { towel.visible = false; towelInHand.visible = true; }
      towelShot(0, KURZ, 4.6, 4.0); }
    else punchScene(NASE0 - 0.55);
  } else if (t < L[2]) { // ORT: wide spa, then the two reserved loungers
    if (t < w(1, 3) - 0.2) shot(t, [[L[1], [0, 5.5, 12], [0, 1, -3], 46], [w(1, 3) - 0.2, [1, 4.6, 10], [0.5, 1, -3], 44]]);
    else shot(t, [[w(1, 3) - 0.2, [1.8, 2.2, 1.6], [1.8, 0.5, -2.4], 44], [L[2], [1.8, 2.0, 1.0], [1.8, 0.5, -2.4], 40]]);
  } else if (t < L[3]) { // WEG: du throws the stuff on the floor and lies down
    const k = clamp((t - WEG + 0.6) / 0.6);
    if (t < LEG - 0.2) { stand(du, L1.x - 0.6, L1.z + 0.6, Math.PI / 2); du.arms[0].rotation.set(-1.2 + k * 0.8, 0, 0); du.arms[1].rotation.set(-1.0, 0, 0);
      towel.position.set(lerp(L1.x, L1.x - 1.4, k), lerp(0.5, 0.03, k), L1.z + lerp(0.2, 1.2, k)); towel.rotation.z = k * 0.6;
      robe.position.set(lerp(L2.x, L2.x - 2.4, k), lerp(0.56, 0.08, k), L2.z + lerp(0.1, 1.6, k)); robe.rotation.y = 0.1 + k * 1.5;
      shot(t, [[L[2], [3.6, 2.4, 2.4], [1.6, 0.8, -2.2], 42], [LEG - 0.2, [3.2, 2.2, 2.0], [1.6, 0.8, -2.2], 40]]); }
    else { towel.position.set(L1.x - 1.4, 0.03, L1.z + 1.2); towel.rotation.z = 0.6; robe.position.set(L2.x - 2.4, 0.08, L2.z + 1.6); robe.rotation.y = 1.6;
      lie(du, L1.x, 0.62, L1.z + 0.85, 0); du.head.rotation.x = 0.45; du.arms[0].rotation.set(0, 0, -2.6); du.arms[1].rotation.set(0, 0, 2.6);
      shot(t, [[LEG - 0.2, [L1.x + 1.6, 1.6, L1.z + 2.6], [L1.x, 0.7, L1.z], 40], [L[3], [L1.x + 1.3, 1.5, L1.z + 2.2], [L1.x, 0.7, L1.z], 36]]); }
  } else if (t < OPx) { // KOMMT + PUNCH
    towel.position.set(L1.x - 1.4, 0.03, L1.z + 1.2); towel.rotation.z = 0.6; robe.position.set(L2.x - 2.4, 0.08, L2.z + 1.6); robe.rotation.y = 1.6;
    if (t < PUNCH - 0.7) { lie(du, L1.x, 0.62, L1.z + 0.85, 0); du.head.rotation.x = 0.45;
      const k = clamp((t - KOMMT) / 1.0); stand(owner, lerp(-6, L1.x - 1.0, k), lerp(4, L1.z + 2.4, k), Math.atan2(L1.x - (-6), (L1.z) - 4)); walk(owner, t); ownSkin.color.set('#d9604a');
      owner.arms[1].rotation.set(0, 0, -0.5);
      shot(t, [[KOMMT, [L1.x + 2.2, 1.4, L1.z + 1.0], [-2, 1.6, 2], 44], [PUNCH - 0.7, [L1.x + 2.0, 1.5, L1.z + 1.2], [L1.x - 1.0, 1.6, L1.z + 2.2], 40]]);
    } else punchScene(PUNCH + 0.05);
  } else if (t < KLAGE) { // HOSPITAL
    sunAt(HP.x, HP.z); sun.intensity = 0.6;
    lie(du, HP.x, 1.12, HP.z + 0.45, 0); du.head.rotation.x = 0.35; bandage.visible = true; duNose.visible = false;
    stand(nurse, HP.x + 1.4, HP.z + 0.3, -Math.PI / 2);
    shot(t, [[OPx, [HP.x + 1.2, 2.6, HP.z + 3.6], [HP.x - 0.2, 1.1, HP.z - 0.8], 42], [KLAGE, [HP.x + 0.8, 2.3, HP.z + 2.8], [HP.x - 0.2, 1.1, HP.z - 0.8], 38]]);
  } else if (t < SCHULD) { // COURT: klage, frage, urteil
    sunAt(CR.x, CR.z); sun.intensity = 0.6; bandage.visible = true;
    sit(judge, CR.x, 1.35, CR.z - 2.75, 0); gavel.visible = true; judge.arms[0].rotation.set(-1.0, 0, 0);
    stand(du, CR.x - 1.8, CR.z + 2.8, Math.PI); stand(owner, CR.x + 2.4, CR.z + 2.8, Math.PI); ownSkin.color.set('#e8b08c'); owner.arms[0].rotation.set(0, 0, 0.3); owner.arms[1].rotation.set(0, 0, -0.3);
    const bang = (tb) => { const d = t - tb; if (d > -0.25 && d < 0) judge.arms[0].rotation.x = -1.0 - 1.3 * clamp(-d / 0.25); else if (d >= 0 && d < 0.3) judge.arms[0].rotation.x = -1.0 + 0.25 * (1 - d / 0.3); };
    bang(JA); if (t > JA) { shakeT = JA; shakeA = 0.15; }
    if (t < FRAGE) shot(t, [[KLAGE, [CR.x - 0.6, 2.0, CR.z + 0.2], [CR.x - 1.8, 1.6, CR.z + 2.8], 42], [FRAGE, [CR.x - 0.7, 1.95, CR.z + 0.5], [CR.x - 1.8, 1.6, CR.z + 2.8], 38]]);
    else if (t < URT) shot(t, [[FRAGE, [CR.x + 2.6, 2.6, CR.z + 7.0], [CR.x, 1.9, CR.z - 1], 38], [URT, [CR.x + 2.0, 2.5, CR.z + 6.0], [CR.x, 1.9, CR.z - 1], 34]]);
    else if (t < SUM - 0.2) shot(t, [[URT, [CR.x + 0.9, 2.5, CR.z + 1.6], [CR.x, 2.1, CR.z - 2.75], 40], [SUM - 0.2, [CR.x + 0.7, 2.5, CR.z + 1.2], [CR.x, 2.1, CR.z - 2.75], 36]]);
    else { moneyRain(t, SUM - 0.2, V(CR.x - 1.8, 0, CR.z + 2.8)); du.arms[0].rotation.set(-2.8, 0, 0.2); du.arms[1].rotation.set(-2.8, 0, -0.2); du.g.position.y = 0.05 + Math.abs(Math.sin(t * 7)) * 0.25;
      shot(t, [[SUM - 0.2, [CR.x - 0.6, 2.2, CR.z - 0.2], [CR.x - 1.8, 1.7, CR.z + 2.8], 46], [SCHULD, [CR.x - 0.7, 2.1, CR.z + 0.3], [CR.x - 1.8, 1.7, CR.z + 2.8], 42]]); }
  } else if (t < ENDE) { // SCHULD: replay of the towel grab, frozen with red X
    stand(du, L1.x - 0.55, L1.z + 0.3, Math.PI / 2); du.arms[0].rotation.set(-1.3, 0, 0); towel.visible = false; towelInHand.visible = true; bandage.visible = true; duNose.visible = false;
    stand(owner, L1.x - 1.9, L1.z + 2.6, Math.PI * 0.8); ownSkin.color.set('#d9604a'); owner.arms[0].rotation.set(0, 0, 0.6); owner.arms[1].rotation.set(0, 0, -0.6);
    shot(t, [[SCHULD, [L1.x + 3.6, 2.5, L1.z + 6.2], [L1.x - 0.9, 1.1, L1.z + 1.2], 42], [ENDE, [L1.x + 3.2, 2.4, L1.z + 5.6], [L1.x - 0.9, 1.1, L1.z + 1.2], 40]]);
  } else { // ENDE: the towel lies on the lounger again – same shot as the opening (loop)
    stand(du, L1.x - 0.55, L1.z + 0.3, Math.PI / 2); du.arms[0].rotation.set(-0.9, 0, 0); towelShot(ENDE, TOT - 0.2, 4.0, 4.6);
  }
  duNose.visible = !bandage.visible;
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function badge(t) {
  let s = 'DEINE NASE', b = '✅ OK', at = 0;
  for (const [x, a, bb] of [[NASE0, 'DEINE NASE', '❌'], [L[1], 'DEINE NASE', '✅ OK'], [NASE, 'DEINE NASE', '❌'], [SUM, 'DU KRIEGST', '7.900 €'], [VIERT, 'MITSCHULD', '25 %'], [ENDE, 'DEINE NASE', '✅ OK']]) if (t >= x) { s = a; b = bb; at = x; }
  const k = at ? eob((t - at) / 0.3) : 1;
  return `<div class="yr" style="transform:scale(${0.7 + 0.3 * k})"><small>${s}</small>${b}</div>`;
}
function ov(t) {
  const o = makeOverlay();
  o.h.push(badge(t));
  if (t < L[1]) {
    o.h.push(`<div class="alarm" style="opacity:${0.55 + 0.45 * Math.abs(Math.sin(t * 7))}"></div>`);
    o.h.push(`<div class="ticker"><b>EILMELDUNG</b><div class="tk"><span style="transform:translateX(${-((t * 260) % 1400)}px)">+++ Faustschlag wegen Saunaliege +++ Nase gebrochen +++ Prozess vor dem Landgericht +++ Faustschlag wegen Saunaliege +++ Nase gebrochen +++ Prozess vor dem Landgericht +++</span></div></div>`);
    o.h.push(`<div class="wp" style="transform:translateX(-50%) rotate(3deg) scale(${1 + 0.06 * Math.abs(Math.sin(t * 7))})">‼️ WIRKLICH PASSIERT</div>`);
    o.h.push(`<div class="real" style="transform:translateX(-50%) scale(${1 + 0.04 * Math.sin(t * 6)}) rotate(-2deg)"><span class="dot"></span>ECHTER FALL<small>Landgericht Nürnberg-Fürth · 2024</small></div>`);
  }
  o.stamp(t, NASE0, L[1], 'NASE GEBROCHEN', { left: 70, top: 420, size: 54 });
  o.chip(t, L[1] + 0.1, w(1, 3) - 0.2, 'SPA-BEREICH', '🏨 LUXUSHOTEL', { top: 330 });
  o.chip(t, w(1, 3) - 0.1, L[2], 'RESERVIERT MIT', '🧺 BADEMANTEL + HANDTUCH', { cls: 'yel', top: 330, size: 24 });
  o.chip(t, WEG, L[3], 'DU', '🫳 RÄUMST ES WEG', { top: 330 });
  o.chip(t, KOMMT + 0.1, PUNCH - 0.7, 'ACHTUNG', '😡 DER BESITZER', { cls: 'red', top: 330 });
  o.stamp(t, NASE, OPx, 'KNACK.', { left: 200, top: 860, size: 80 });
  o.chip(t, OPx, KH, '', '🩺 OPERATION', { top: 330 });
  o.chip(t, KH, KLAGE, '', '🏥 3 TAGE KRANKENHAUS', { cls: 'red', top: 330 });
  o.chip(t, KLAGE + 0.1, FRAGE, 'DU', '⚖️ KLAGST', { top: 330 });
  if (t >= FRAGE + 0.6 && t < URT) {
    const k = eob((t - FRAGE - 0.6) / 0.35), k2 = eob((t - FRAGE - 0.9) / 0.35), kv = eob((t - FRAGE - 1.2) / 0.3);
    o.h.push(`<div class="vs" style="top:340px"><div class="side l" style="transform:scale(${k});border-color:#1f8a4c">✅<b>JA, GELD</b></div><div class="mid" style="transform:scale(${kv})">ODER</div><div class="side r" style="transform:scale(${k2});border-color:#e3262f">❌<b>NEIN</b></div></div>`);
    if (t >= SCHR) o.h.push(`<div class="pillx" style="transform:scale(${eob((t - SCHR) / 0.3)})">Was sagst DU? Kommentier JETZT 👇</div>`);
  }
  o.stamp(t, JA, SUM, 'JA.', { left: 250, top: 420, size: 96, green: true });
  if (t >= SUM && t < SCHULD) { const n = Math.round(7900 * ease((t - SUM) / 1.0)); o.add(t, SUM, SCHULD, `<div class="title" style="STY;translate:-50% 0;top:380px;border-color:#1f8a4c"><div class="a" style="color:#1f8a4c">DU BEKOMMST</div><div class="b" style="font-size:84px">${n.toLocaleString('de-DE')} €</div><div class="c">3.000 € SCHMERZENSGELD + KOSTEN</div></div>`); }
  o.stamp(t, MIT, VIERT, 'MITSCHULD', { left: 120, top: 400, size: 72 });
  o.chip(t, FREMD, ENDE, 'VERBOTEN', '❌ FREMDE HANDTÜCHER WEGRÄUMEN', { cls: 'red', top: 330, size: 22 });
  if (t >= VIERT && t < ENDE) { const k = eob((t - VIERT) / 0.35); o.h.push(`<div class="pie" style="transform:scale(${k})"><div class="pc"></div><b>¼</b><small>MITSCHULD</small></div>`); }
  o.chip(t, ENDE + 0.3, TOT + 1, 'ECHTER FALL', 'LG Nürnberg-Fürth · 10 O 2087/23', { top: 330, size: 22 });
  finishOverlay(t, o, [KURZ - 0.1, L[1], w(1, 3) - 0.2, L[2], LEG - 0.2, L[3], OPx, KLAGE, FRAGE, URT, SUM - 0.2, SCHULD, ENDE], [NASE0 - 0.5, PUNCH + 0.05, JA, MIT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
