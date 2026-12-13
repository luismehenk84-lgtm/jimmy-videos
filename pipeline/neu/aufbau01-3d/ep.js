// ================= AUFBAUANLEITUNG 01 (3D): Kleiderschrank VERZWEIFELBORG =================
RED = new Set(['verzweifelborg', '20', 'minuten', 'jürgen', 'gefühl', '4200', 'auto', 'zweiten', 'bürgermeister', '2039', 'kinder', '12', 'drin', 'rücken', '2993', 'morgen']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const ST = [L[1], L[2], L[3], L[4], L[5], L[6], L[7]], TW = L[8], FIN = L[9], TOT = TIM.total;
const JUERGEN = w(1, 8), NIE = w(2, 8), GEF = w(2, 14), N4200 = w(3, 6), AUTO = w(3, 11), J2 = w(4, 5), BGM = w(5, 7), DIENST = w(6, 4), Y2039 = w(6, 5), KIND = w(6, 9), FERTIG = w(7, 5), CM = w(7, 6), JDRIN = w(7, 8), RUECK = w(8, 9);

// ================= SET: small apartment living room =================
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false; grass.visible = false;
scene.add(sun.target); sun.target.position.set(0, 0, 0); sun.position.set(6, 14, 10);
const room = new THREE.Group(); scene.add(room);
const woodT = canvasTex(256, 256, (g) => { g.fillStyle = '#c99a62'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#c2925a' : '#cfa36c'; g.fillRect(0, i * 32, 256, 30); g.fillStyle = '#a77a48'; g.fillRect((i * 97) % 256, i * 32, 3, 30); } });
woodT.wrapS = woodT.wrapT = THREE.RepeatWrapping; woodT.repeat.set(3, 3);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ map: woodT, roughness: 0.7 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; room.add(f);
  box(12, 4, 0.2, mat('#e9e4d8'), 0, 2, -4, room); box(0.2, 4, 10, mat('#e3ddcf'), -5, 2, 1, room);
  box(2.2, 1.6, 0.08, mat('#9fc8e8', { r: 0.1 }), 2.2, 2.2, -3.88, room); box(2.4, 0.12, 0.2, mat('#fff'), 2.2, 1.36, -3.84, room);
  box(3.4, 0.03, 2.4, mat('#b8574a'), 0.6, 0.02, 0.2, room); // rug
  // sofa
  const so = new THREE.Group(); so.position.set(-3.2, 0, -2.6); room.add(so); box(2.6, 0.5, 1.0, mat('#5f7a8f'), 0, 0.35, 0, so); box(2.6, 0.8, 0.25, mat('#56707f'), 0, 0.8, -0.4, so); box(0.25, 0.6, 1.0, mat('#56707f'), -1.25, 0.6, 0, so); box(0.25, 0.6, 1.0, mat('#56707f'), 1.25, 0.6, 0, so);
  // lamp + plant
  cyl(0.03, 0.03, 1.8, mat('#333'), 4.2, 0.9, -3.2, room, 8); cyl(0.25, 0.35, 0.35, mat('#f4e6c4', { e: '#ffcf7a', ei: 0.4 }), 4.2, 1.9, -3.2, room, 16);
  const pl = new THREE.PointLight('#fff1d8', 10, 18); pl.position.set(0, 3.6, 1); room.add(pl);
}
// carton with flaps + label
const cartonG = new THREE.Group(); scene.add(cartonG); cartonG.position.set(1.4, 0, -1.2);
const cardM = mat('#d9b98a'); box(1.5, 1.0, 1.0, cardM, 0, 0.5, 0, cartonG);
const flaps = [-1, 1].map(s => { const f = new THREE.Group(); f.position.set(0.75 * s, 1.0, 0); cartonG.add(f); box(0.75, 0.04, 1.0, mat('#cfae7c'), -0.375 * s, 0, 0, f); return [f, s]; });
const labT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#d9b98a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 5; g.strokeRect(20, 20, 60, 110); g.beginPath(); g.moveTo(50, 20); g.lineTo(50, 130); g.stroke(); g.fillStyle = '#111'; g.font = '900 28px IN'; g.fillText('VERZWEIFEL-', 92, 64); g.fillText('BORG', 92, 100); g.font = '800 18px IN'; g.fillText('⏱ 20 MIN', 92, 132); });
plane(1.2, 0.75, labT, 0, 0.5, 0.51, 0, cartonG);
// parts
const parts = []; for (let i = 0; i < 46; i++) { let m; if (i % 3 === 0) { m = new THREE.Group(); cyl(0.025, 0.025, 0.16, mat('#b8b8b8', { m: 0.8, r: 0.3 }), 0, 0, 0, m, 6); cyl(0.05, 0.05, 0.03, mat('#cfcfcf', { m: 0.8, r: 0.3 }), 0, 0.09, 0, m, 8); } else if (i % 3 === 1) { m = new THREE.Group(); cyl(0.03, 0.03, 0.14, mat('#e2c48e'), 0, 0, 0, m, 6); } else { m = new THREE.Group(); box(0.5 + rnd(i) * 0.6, 0.04, 0.16, mat('#e8d2a8'), 0, 0, 0, m); } scene.add(m); parts.push(m); }
function spreadParts(t, k, settle = true) { parts.forEach((p, i) => { const tx = -2.6 + rnd(i) * 5.6, tz = -1.5 + rnd(i + 9) * 3.6; p.visible = true; const kk = clamp(k * 1.3 - rnd(i + 4) * 0.3);
  p.position.set(lerp(1.4, tx, kk), 0.04 + Math.sin(kk * Math.PI) * (1.6 + rnd(i) * 1.4), lerp(-1.2, tz, kk)); p.rotation.set(rnd(i) * 6 * kk, rnd(i + 1) * 6, (i % 3 === 2 ? 0 : Math.PI / 2) * (settle ? 1 : kk)); }); }
// car (full size, it's one of the parts)
const car = new THREE.Group(); scene.add(car);
{ box(3.6, 0.7, 1.6, mat('#e3262f', { r: 0.4 }), 0, 0.6, 0, car); box(2.0, 0.6, 1.4, mat('#e3262f', { r: 0.4 }), -0.2, 1.2, 0, car); box(1.9, 0.5, 1.42, mat('#2a3550', { r: 0.1 }), -0.2, 1.2, 0, car);
  for (const x of [-1.2, 1.2]) for (const z of [-0.8, 0.8]) { const wh = cyl(0.32, 0.32, 0.25, mat('#151515'), x, 0.32, z, car, 14); wh.rotation.x = Math.PI / 2; } }
const tagT = canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#111'; g.font = '900 46px IN'; g.textAlign = 'center'; g.fillText('TEIL 3.817', w / 2, 64); });
const carTag = plane(1.4, 0.52, tagT, 0, 2.1, 0, 0, car, true);
// parts list sheet + feeling heart
const listT = canvasTex(256, 360, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '900 34px IN'; ['A ×1', 'B ×12', 'C ×340', 'D ×7', 'E ×2', 'F ×1'].forEach((r, i) => { g.fillText(r, 24, 50 + i * 54); if (i < 5) { g.strokeStyle = '#1f8a4c'; g.lineWidth = 6; g.beginPath(); g.moveTo(190, 36 + i * 54); g.lineTo(204, 50 + i * 54); g.lineTo(230, 22 + i * 54); g.stroke(); } }); g.strokeStyle = '#e3262f'; g.lineWidth = 7; g.beginPath(); g.ellipse(80, 315, 70, 30, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(186, 296); g.lineTo(230, 336); g.moveTo(230, 296); g.lineTo(186, 336); g.stroke(); });
const sheet = plane(0.9, 1.26, listT, 0, 0, 0, 0, scene, true);
const heartT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#ff7aa0'; g.strokeStyle = '#111'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 220); g.bezierCurveTo(-40, 110, 40, -10, 128, 70); g.bezierCurveTo(216, -10, 296, 110, 128, 220); g.fill(); g.stroke(); g.setLineDash([12, 10]); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(80, 110, 96, 26); g.beginPath(); g.arc(70, 123, 20, 0, 7); g.stroke(); });
const heart = plane(1.2, 1.2, heartT, 0, 0, 0, 0, scene, true);
// wooden second Jürgen (built piece by piece)
const woodJ = new THREE.Group(); scene.add(woodJ); const wjM = mat('#e2c48e');
const wjParts = [box(0.12, 0.8, 0.12, wjM, -0.14, 0.4, 0, woodJ), box(0.12, 0.8, 0.12, wjM, 0.14, 0.4, 0, woodJ), box(0.6, 0.75, 0.3, wjM, 0, 1.2, 0, woodJ), box(0.1, 0.7, 0.1, wjM, -0.38, 1.2, 0, woodJ), box(0.1, 0.7, 0.1, wjM, 0.38, 1.2, 0, woodJ), box(0.4, 0.4, 0.4, wjM, 0, 1.8, 0, woodJ), box(0.3, 0.06, 0.06, mat('#3a2a1c'), 0, 1.72, 0.21, woodJ)];
// allen key mayor on a podium
const mayor = new THREE.Group(); scene.add(mayor);
{ box(1.4, 0.9, 0.9, mat('#8a5a32'), 0, 0.45, 0, mayor); const km = mat('#8a93a3', { m: 0.8, r: 0.3 }); box(0.16, 2.0, 0.16, km, 0, 1.9, 0, mayor); box(0.9, 0.16, 0.16, km, 0.37, 2.82, 0, mayor);
  const ch = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 8, 24, Math.PI), mat('#d6a632', { m: 0.9, r: 0.3 })); ch.position.set(0, 2.3, 0.12); ch.rotation.z = Math.PI; mayor.add(ch); cyl(0.09, 0.09, 0.03, mat('#ffd84a', { m: 0.9, r: 0.3 }), 0, 2.02, 0.14, mayor, 16).rotation.x = Math.PI / 2;
  const rT = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#8a5a32'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe9b0'; g.font = '900 34px IN'; g.textAlign = 'center'; g.fillText('BÜRGERMEISTER', w / 2, 44); }); plane(1.3, 0.32, rT, 0, 0.55, 0.46, 0, mayor); }
// wall calendar
const calT = canvasTex(256, 256, (g) => {}); const cal = plane(0.9, 0.9, calT, -1.6, 2.2, -3.88, 0, scene);
function drawCal(txt, day) { const g = calT.userData.g; g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e3262f'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#fff'; g.font = '900 32px IN'; g.textAlign = 'center'; g.fillText(day, 128, 44); g.fillStyle = '#111'; g.font = '900 96px IN'; g.fillText(txt, 128, 190); calT.needsUpdate = true; }
// beard kids
const kids = []; for (let i = 0; i < 4; i++) { const k = new THREE.Group(); scene.add(k); const b = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 10), mat('#5a3820', { flat: true })); b.position.y = 0.18; k.add(b); for (const s of [-1, 1]) { const e = box(0.04, 0.04, 0.02, mat('#fff'), 0.05 * s, 0.24, 0.13, k); } kids.push(k); }
// tiny wardrobe (12 cm)
const tiny = new THREE.Group(); scene.add(tiny); box(0.07, 0.12, 0.04, mat('#f4f1ea'), 0, 0.06, 0, tiny); box(0.002, 0.11, 0.002, mat('#111'), 0, 0.06, 0.021, tiny);
const tinyJ = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), mat('#f2c49b')); tinyJ.position.set(0.02, 0.07, 0.03); tiny.add(tinyJ);
const nameT = canvasTex(128, 40, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '900 26px IN'; g.textAlign = 'center'; g.fillText('JÜRGEN', w / 2, 30); }); const nameTag = plane(0.06, 0.02, nameT, 0, 0.14, 0.03, 0, tiny, true);
const rulerT = canvasTex(64, 256, (g, w, h) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; for (let i = 0; i < 13; i++) g.fillRect(0, h - i * 20, i % 5 ? 16 : 30, 3); g.font = '900 18px IN'; g.fillText('12', 30, 22); }); const ruler = plane(0.03, 0.13, rulerT, 0.06, 0.065, 0, 0, tiny);
// red ring for the screw
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 32), new THREE.MeshBasicMaterial({ color: '#e3262f', toneMapped: false })); scene.add(ring);
const B1 = makeBoom(16);

// ================= CAST =================
const du = person({ shirt: '#7a8fa6', pants: '#34465e', glasses: true, comb: '#4a3220', shoes: '#eeeeee' });
const jur = person({ shirt: '#2f5fa8', pants: '#2f5fa8', stache: '#3a2a1c', cap: '#d6a632', shoes: '#3a2a1e', belly: 0.12 });
[du, jur].forEach(p => p.g.rotation.order = 'YXZ');
// screw F on du's back (always there)
const screwF = new THREE.Group(); du.torso.add(screwF); screwF.position.set(0.18, 0.62, -0.25); screwF.rotation.x = Math.PI / 2;
cyl(0.018, 0.018, 0.1, mat('#b8b8b8', { m: 0.8, r: 0.3 }), 0, 0.05, 0, screwF, 6); cyl(0.04, 0.04, 0.02, mat('#d0d0d0', { m: 0.8, r: 0.3 }), 0, 0.1, 0, screwF, 8);
// beard that grows
const beard = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1, 10), mat('#5a3820', { flat: true })); beard.rotation.x = Math.PI; du.head.add(beard); beard.position.set(0, -0.2, 0.12);
const phone = box(0.08, 0.15, 0.02, mat('#111'), 0, -0.68, 0.08, du.arms[0]);

// ================= FRAME =================
const tmp = V(0, 0, 0);
function frame(t) {
  setSky('#9db4cf', '#c9d6e4', '#e6ecf2'); hemi.intensity = 1.1; sun.intensity = 1.2; scene.fog.near = 60; scene.fog.far = 200;
  [du, jur].forEach(p => { p.g.visible = false; p.g.rotation.set(0, 0, 0); p.g.scale.setScalar(1); p.head.rotation.set(0, 0, 0); p.arms.forEach(a => a.rotation.set(0, 0, 0)); });
  parts.forEach(p => p.visible = false); car.visible = false; sheet.visible = false; heart.visible = false; woodJ.visible = false; mayor.visible = false; kids.forEach(k => k.visible = false);
  tiny.visible = false; ring.visible = false; cartonG.visible = true; flaps.forEach(([f, s]) => f.rotation.z = 0); phone.visible = false; cal.visible = true; boom(B1, t, -99, tmp);
  const bk = t < ST[5] ? 0 : t < KIND ? clamp((t - DIENST) / 2.0) : 1; beard.visible = bk > 0.01; beard.scale.set(1 + bk, 0.05 + bk * 1.0, 1); beard.position.y = -0.2 - bk * 0.5;
  drawCal(t < Y2039 ? '14' : '2039', t < Y2039 ? 'MONTAG' : 'DIENSTAG');
  let shakeT = -99, shakeA = 0.15;
  const open = (k) => flaps.forEach(([f, s]) => f.rotation.z = s * 2.2 * k);

  if (t < ST[0]) { // HOOK: happy, 20 minutes
    stand(du, -0.4, -0.4, 0.3); du.arms[0].rotation.set(0, 0, 2.6 + Math.sin(t * 6) * 0.2); du.arms[1].rotation.set(0, 0, -2.6 - Math.sin(t * 6) * 0.2); du.g.position.y = 0.05 + Math.abs(Math.sin(t * 6)) * 0.12;
    shot(t, [[0, [2.6, 2.5, 7.0], [0.4, 1.1, -0.8], 42], [ST[0], [2.2, 2.3, 6.0], [0.4, 1.1, -0.8], 40]]);
  } else if (t < ST[1]) { // 1: Jürgen in the box
    const up = clamp((t - JUERGEN + 0.5) / 0.5); open(clamp((t - ST[0]) / 0.8));
    stand(jur, 1.4, -1.2, 0, up > 0); jur.g.position.y = -1.0 + up * 1.0; jur.arms[0].rotation.set(0, 0, 2.5 + Math.sin(t * 9) * 0.3); jur.arms[1].rotation.set(0, 0, -0.3);
    stand(du, -0.6, -0.2, 0.5); if (up > 0) { du.head.rotation.x = -0.15; du.arms[0].rotation.set(-0.4, 0, 0.4); du.arms[1].rotation.set(-0.4, 0, -0.4); }
    if (up > 0 && up < 1) { shakeT = JUERGEN - 0.5; shakeA = 0.06; }
    shot(t, [[ST[0], [2.2, 2.3, 6.0], [0.5, 1.2, -0.8], 40], [JUERGEN - 0.5, [2.2, 2.0, 4.8], [0.8, 1.4, -1.0], 40], [ST[1], [2.0, 1.95, 4.4], [0.9, 1.45, -1.0], 38]]);
  } else if (t < ST[2]) { // 2: screw F is a feeling
    open(1); sheet.visible = true; sheet.scale.setScalar(0.6); sheet.position.set(-0.55, 1.45, 0.2); sheet.rotation.set(-0.3, 0.25, 0);
    stand(du, -0.7, -0.3, 0.2); du.arms[0].rotation.set(-1.4, 0, 0); du.arms[1].rotation.set(-1.4, 0, 0); du.head.rotation.x = 0.25;
    stand(jur, 2.6, -0.6, -0.6); jur.arms[0].rotation.set(0, 0, 0.3);
    if (t > GEF - 0.3) { heart.visible = true; const k = eob((t - GEF + 0.3) / 0.4); heart.scale.setScalar(k); heart.position.set(0.5, 2.0 + Math.sin(t * 3) * 0.05, 0.2); }
    shot(t, [[ST[1], [1.8, 2.1, 5.0], [0.0, 1.4, -0.3], 40], [ST[2], [1.5, 2.0, 4.4], [0.1, 1.5, -0.3], 38]]);
  } else if (t < ST[3]) { // 3: 4.200 parts, one is your car
    open(1); spreadParts(t, clamp((t - ST[2]) / 1.6));
    stand(du, -1.2, 0.6, 0.4); if (t > N4200) { du.arms[0].rotation.set(0, 0, 2.6); du.arms[1].rotation.set(0, 0, -2.6); }
    if (t > AUTO - 0.3) { car.visible = true; const k = eob((t - AUTO + 0.3) / 0.5); car.scale.setScalar(k); car.position.set(1.6, 0, 1.2); car.rotation.y = -0.4; carTag.lookAt(camera.position); shakeT = AUTO - 0.1; shakeA = 0.08; }
    shot(t, [[ST[2], [0.6, 3.6, 6.2], [0.2, 0.6, -0.4], 46], [AUTO - 0.3, [0.8, 3.0, 6.6], [0.4, 0.8, 0.2], 46], [ST[3], [1.0, 2.8, 6.8], [0.6, 0.9, 0.4], 48]]);
  } else if (t < ST[4]) { // 4: Jürgen builds a second Jürgen
    spreadParts(t, 1); cartonG.visible = false;
    woodJ.visible = t > J2 - 0.2; woodJ.position.set(1.2, 0, -0.6); const kb = clamp((t - J2) / 2.6); wjParts.forEach((p, i) => p.visible = kb * wjParts.length > i);
    stand(jur, 0.6, -0.4, 0.9); jur.arms[1].rotation.set(-1.6 + Math.sin(t * 14) * 0.5, 0, 0);
    stand(du, -1.4, 0.4, 0.5); du.head.rotation.y = 0.4;
    shot(t, [[ST[3], [-0.9, 2.1, 5.6], [0.6, 1.1, -0.6], 40], [ST[4], [-0.6, 2.0, 5.0], [0.8, 1.2, -0.6], 38]]);
  } else if (t < ST[5]) { // 5: the allen key is now your mayor
    spreadParts(t, 1); cartonG.visible = false; mayor.visible = true; mayor.position.set(1.2, 0, -1.6);
    const k = eob((t - ST[4] - 0.3) / 0.6); mayor.scale.setScalar(Math.max(0.01, k));
    stand(du, -0.9, -0.7, -0.6); if (t > BGM) { du.g.rotation.x = 0.35; du.head.rotation.x = 0.3; }
    shot(t, [[ST[4], [-1.9, 1.8, 5.2], [0.8, 1.7, -1.4], 42], [ST[5], [-1.6, 1.7, 4.6], [0.9, 1.8, -1.4], 40]]);
  } else if (t < ST[6]) { // 6: Tuesday 2039, the beard has kids
    spreadParts(t, 1); cartonG.visible = false;
    stand(du, -0.2, -0.2, 0.2); du.g.position.y = 0.05; sit(du, -0.2, 0.55, -0.2, 0.2); du.head.rotation.x = 0.1;
    kids.forEach((k, i) => { const kk = eob((t - KIND + 0.2 - i * 0.12) / 0.35); k.visible = kk > 0; k.scale.setScalar(Math.max(0.01, kk)); k.position.set(0.5 + i * 0.35, 0, 0.6 + (i % 2) * 0.2); k.rotation.y = -0.3; });
    if (t < Y2039 - 0.2) shot(t, [[ST[5], [-1.4, 2.4, 1.4], [-1.6, 2.2, -3.8], 36], [Y2039 - 0.2, [-1.5, 2.3, 0.6], [-1.6, 2.2, -3.8], 32]]);
    else shot(t, [[Y2039 - 0.2, [2.2, 1.7, 4.8], [0.3, 0.9, 0.0], 42], [ST[6], [1.9, 1.6, 4.2], [0.3, 0.9, 0.0], 40]]);
  } else if (t < TW) { // 7: finished. 12 cm. Jürgen lives in it.
    spreadParts(t, 1); cartonG.visible = false; tiny.visible = true; tiny.position.set(0.5, 0.0, 0.6); tinyJ.visible = t > JDRIN - 0.2; nameTag.visible = t > JDRIN - 0.2;
    stand(du, -0.3, 0.0, 0.6); du.head.rotation.x = 0.55; du.arms[0].rotation.set(0, 0, 0.2); du.arms[1].rotation.set(0, 0, -0.2);
    if (t < CM - 0.2) shot(t, [[ST[6], [2.2, 1.9, 4.4], [0.1, 0.8, 0.2], 42], [CM - 0.2, [1.7, 1.3, 3.2], [0.4, 0.4, 0.5], 38]]);
    else shot(t, [[CM - 0.2, [0.95, 0.3, 1.55], [0.5, 0.08, 0.6], 30], [TW, [0.9, 0.27, 1.42], [0.5, 0.08, 0.6], 28]]);
  } else if (t < FIN) { // TWIST: screw F on your back
    spreadParts(t, 1); cartonG.visible = false; tiny.visible = true; tiny.position.set(0.5, 0.0, 0.6);
    stand(du, -0.3, 0.0, 0.6); du.head.rotation.x = 0.3;
    screwF.getWorldPosition(tmp); ring.visible = t > RUECK - 0.2; ring.position.copy(tmp); ring.lookAt(camera.position); ring.scale.setScalar(1 + 0.12 * Math.sin(t * 9));
    const back = V(-0.3 - Math.sin(0.6) * 1.0, 0, 0.0 - Math.cos(0.6) * 1.0);
    shot(t, [[TW, [1.5, 1.6, 2.4], [-0.3, 1.2, 0.0], 38], [TW + 1.6, [back.x - 0.6, 1.5, back.z - 0.3], [tmp.x, tmp.y, tmp.z], 36], [FIN, [back.x - 0.3, 1.4, back.z], [tmp.x, tmp.y, tmp.z], 26]]);
    if (t > RUECK) { shakeT = RUECK; shakeA = 0.03; }
  } else { // FIN: lying on the floor among the parts
    spreadParts(t, 1); cartonG.visible = false; tiny.visible = true; tiny.position.set(0.5, 0.0, 0.6); tinyJ.visible = true;
    stand(du, -1.4, 0.4, Math.PI / 2); du.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0); du.g.position.y = 0.2; du.arms[0].rotation.set(0, 0, 2.8); du.arms[1].rotation.set(0, 0, -2.8);
    stand(jur, 2.0, -0.8, -0.5); jur.arms[0].rotation.set(0, 0, 2.4 + Math.sin(t * 8) * 0.3);
    shot(t, [[FIN, [0.4, 5.5, 4.2], [0.2, 0, 0.2], 48], [TOT, [0.4, 6.2, 4.6], [0.2, 0, 0.2], 50]]);
  }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  let n = 0; ST.forEach((k, i) => { if (t >= k) n = i + 1; }); if (t >= FIN) n = 8;
  const at = n ? (n === 8 ? FIN : ST[n - 1]) : 0, kk = n ? eob((t - at) / 0.3) : 1;
  const plan = t < ST[0] ? '0 MIN' : t < ST[2] ? '40 MIN' : t < ST[4] ? '6 STD' : t < Y2039 ? '9 MONATE' : '13 JAHRE';
  o.h.push(`<div class="prog"><span>⏱ AUFBAUZEIT</span><div class="tm">GEPLANT: <b>20 MIN</b> · BISHER: <b class="r">${plan}</b></div></div>`);
  o.h.push(`<div class="yr" style="transform:scale(${0.7 + 0.3 * kk})"><small>SCHRITT</small>${n}<em>/3.000</em></div>`);
  if (n && t < FIN) o.h.push(`<div class="stp" style="transform:scale(${kk})">${n}</div>`);
  if (t >= FIN + 0.3) o.h.push(`<div class="big" style="transform:translateX(-50%) scale(${eob((t - FIN - 0.3) / 0.35)})"><small>NOCH</small>2.993<small>SCHRITTE</small></div>`);
  if (t >= FIN + 0.9) o.h.push(`<div class="pillx" style="top:640px;transform:scale(${eob((t - FIN - 0.9) / 0.35)})">Bei welchem Schritt hättest DU aufgegeben? 👇</div>`);
  if (t >= FIN + 2.0) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - FIN - 2.0) / 0.3)})">🔧 TEIL 2 MORGEN</div>`);
  o.chip(t, JUERGEN, ST[1], 'IM KARTON', '🧔 JÜRGEN', { top: 340, right: 30 });
  o.chip(t, AUTO, ST[3], 'TEIL 3.817', '🚗 DEIN AUTO', { cls: 'red', top: 340, right: 30 });
  o.chip(t, BGM, ST[5], 'NEU GEWÄHLT', '🔧 BÜRGERMEISTER', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, CM, TW, 'HÖHE', '📏 12 cm', { cls: 'red', top: 340, right: 30 });
  o.stamp(t, RUECK, FIN, 'SCHRAUBE F.', { left: 120, top: 880, size: 60 });
  finishOverlay(t, o, [...ST, Y2039 - 0.2, CM - 0.2, TW, FIN], [AUTO, RUECK]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
