// ================= EPISODE 074: Mama, der Panzer und das Altglas =================
RED = new Set(['altglas', 'panzer', 'rosa', 'tot', 'laubbläser', 'heinz-dieter', 'ordnung', 'sonne', 'verklagen', 'blaues', 'grünglas', 'wirklich', 'orbit', 'hupt', 'buchstaben', 'gehweg']);
const HOOK = L[1];
const ST1 = 27.42, ST2 = 29.02, ST3 = 31.64, LAUNCH = 33.3, ST5 = 61.42, HUP = 66.3, MOON = 64.5;

// ---- village ----
const houseMama = house(-14, 10, '#f4e1c1', '#8a3a2e'); house(-25, 10.5, '#f1ead8', '#a33b2b');
const houseHeinz = house(10, 10, '#e6eef2', '#45505e'); house(22, 10.5, '#efe6e0', '#a33b2b'); house(-4, -11, '#ece4d4', '#6a4033', Math.PI); house(14, -11, '#f3efe6', '#a33b2b', Math.PI);
[[-6, 14], [4, 15], [-20, 16], [18, 16], [-30, -12], [28, -12], [0, -17]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.5));
for (let x = 6.5; x <= 13.5; x += 0.32) box(0.08, 0.8, 0.05, mat('#f4f4f4'), x, 0.4, 4.75, village);
// gnomes in Heinz's garden
const gnomes = [];
for (let i = 0; i < 5; i++) { const g = new THREE.Group(); scene.add(g); cyl(0.12, 0.16, 0.3, mat('#2f5fb0'), 0, 0.15, 0, g, 10); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat('#f0c8a8')); hd.position.y = 0.38; g.add(hd); const hat = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), mat('#d42020')); hat.position.y = 0.58; g.add(hat); const bd = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 8), mat('#fafafa')); bd.position.set(0, 0.3, 0.07); bd.rotation.x = Math.PI; g.add(bd); g.userData.home = V(7.4 + i * 1.3, 0, 5.6 + (i % 2) * 0.6); gnomes.push(g); }
// Corsa wreck
const wreck = new THREE.Group(); scene.add(wreck); wreck.position.set(-12.5, 0, 6.2); wreck.rotation.set(0, 0.3, 0.05);
{ const m = mat('#a8807a', { r: 0.95 }); box(3.7, 0.55, 1.62, m, 0, 0.42, 0, wreck); box(2.0, 0.55, 1.5, mat('#3a4048', { r: 0.4 }), -0.4, 0.95, 0, wreck); box(2.0, 0.06, 1.55, m, -0.4, 1.25, 0, wreck); for (let i = 0; i < 6; i++) box(0.2, 0.15, 0.02, mat('#6a3a1e'), -1.4 + i * 0.5, 0.4, 0.82, wreck);
  [[-1.2, 0.8], [1.2, 0.8], [-1.2, -0.8]].forEach(([a, b]) => { const w = cyl(0.3, 0.3, 0.2, mat('#111'), a, 0.3, b, wreck); w.rotation.x = Math.PI / 2; }); const fw = cyl(0.3, 0.3, 0.2, mat('#111'), 2.4, 0.2, -1.4, wreck); fw.rotation.set(0.3, 0, 1.3); }
const smoke = []; for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: '#555', transparent: true, opacity: 0 })); scene.add(s); smoke.push(s); }

// ---- the pink tank ----
const tank = new THREE.Group(); scene.add(tank);
const pink = mat('#f07ab8', { r: 0.55, m: 0.15 }), dark = mat('#3a3038', { r: 0.9 });
box(6.0, 1.0, 3.0, pink, 0, 1.05, 0, tank); box(1.2, 0.6, 3.0, pink, 3.2, 0.95, 0, tank).rotation.z = 0.5;
for (const z of [-1.5, 1.5]) { box(6.4, 0.95, 0.7, dark, 0, 0.5, z, tank); for (let i = 0; i < 6; i++) { const w = cyl(0.36, 0.36, 0.72, mat('#555'), -2.5 + i, 0.42, z, tank, 12); w.rotation.x = Math.PI / 2; } }
const plateT = plane(1.6, 0.4, canvasTex(400, 100, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 400, 100); g.fillStyle = '#e8609e'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('ALTGLAS', 200, 74); }), 0, 1.2, 1.51, 0, tank);
const turret = new THREE.Group(); turret.position.set(-0.4, 1.55, 0); tank.add(turret);
box(2.6, 0.9, 2.3, pink, 0, 0.45, 0, turret); cyl(0.45, 0.45, 0.2, pink, -0.5, 1.0, 0.4, turret, 16);
const barrel = new THREE.Group(); barrel.position.set(1.2, 0.5, 0); turret.add(barrel);
{ const b = cyl(0.22, 0.22, 3.0, mat('#f28a1a', { r: 0.5 }), 1.5, 0, 0, barrel, 16); b.rotation.z = Math.PI / 2; const n = cyl(0.42, 0.24, 0.6, mat('#222'), 3.2, 0, 0, barrel, 16); n.rotation.z = Math.PI / 2; box(0.5, 0.35, 0.3, mat('#222'), 0.4, 0.3, 0, barrel); }
const stageTex = canvasTex(160, 100, () => { });
function stageDisp(n) { const { g } = stageTex.userData; g.fillStyle = '#111'; g.fillRect(0, 0, 160, 100); g.fillStyle = n >= 5 ? '#ff3b3b' : '#3cff6a'; g.font = '900 60px IN'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n ? 'S' + n : 'AUS', 80, 54); stageTex.needsUpdate = true; }
plane(0.5, 0.32, stageTex, 0.3, 0.6, 1.17, 0, turret, true);
const bottles = new THREE.Group(); tank.add(bottles); bottles.position.set(-2.4, 1.6, 0.6); box(0.7, 0.5, 0.5, mat('#d8c8a0'), 0, 0, 0, bottles); for (let i = 0; i < 4; i++) cyl(0.06, 0.06, 0.4, mat(['#2a7a3a', '#6a3a1a', '#eee', '#2a4ab0'][i], { r: 0.1, t: 0.85 }), -0.2 + i * 0.13, 0.35, 0, bottles, 8);
const mama = makeMama();
// blast particles
const NBL = 420; const blG = new THREE.BufferGeometry(); blG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NBL * 3), 3)); blG.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NBL * 3), 3));
const blast = new THREE.Points(blG, new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true })); scene.add(blast);
function emitBlast(t, power, leafy) {
  tank.updateMatrixWorld(true); const o = barrel.localToWorld(V(3.5, 0, 0)), d = barrel.localToWorld(V(5, 0, 0)).sub(o).normalize();
  const p = blG.attributes.position.array, c = blG.attributes.color.array;
  for (let i = 0; i < NBL; i++) { const life = (t * 2.5 + rnd(i)) % 1; const sp = (8 + rnd(i + 2) * 10) * power; const j = V((rnd(i + 3) - 0.5), (rnd(i + 4) - 0.5), (rnd(i + 5) - 0.5)).multiplyScalar(2.2 * life);
    p[i * 3] = o.x + d.x * sp * life + j.x; p[i * 3 + 1] = o.y + d.y * sp * life + j.y; p[i * 3 + 2] = o.z + d.z * sp * life + j.z;
    const col = new THREE.Color(leafy && i % 2 ? ['#d9822b', '#b5651d', '#e0b030'][i % 3] : '#e8f0ff'); c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
  blG.attributes.position.needsUpdate = true; blG.attributes.color.needsUpdate = true; blast.visible = power > 0;
}
// Halteverbot sign carried by Heinz
const heinz = makeHeinz();
const sign = new THREE.Group(); heinz.arms[1].add(sign); sign.position.set(0, -0.7, 0.05);
cyl(0.03, 0.03, 2.0, mat('#9aa2ab', { m: 0.6 }), 0, 0.6, 0, sign, 8);
const hvTex = canvasTex(256, 256, (g) => { g.fillStyle = '#d42020'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = '#1b5bb5'; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.fill(); g.strokeStyle = '#d42020'; g.lineWidth = 30; g.beginPath(); g.moveTo(60, 60); g.lineTo(196, 196); g.moveTo(196, 60); g.lineTo(60, 196); g.stroke(); });
const hv1 = plane(0.6, 0.6, hvTex, 0, 1.7, 0.04, 0, sign); const hv2 = plane(0.6, 0.6, hvTex, 0, 1.7, -0.04, Math.PI, sign);
// clouds + sun
const clouds = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); scene.add(g); for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2 + rnd(i * 7 + k) * 1.6, 1), mat('#ffffff', { r: 1, flat: true })); b.position.set(k * 2.2 - 4, rnd(i + k) * 1.2, rnd(i * 3 + k) * 2); g.add(b); } g.userData.home = V(-60 + i * 16, 30 + rnd(i) * 10, 30 + rnd(i + 9) * 40); clouds.push(g); }
const sunS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#fff2b0', transparent: true, fog: false, toneMapped: false, depthWrite: false })); scene.add(sunS); sunS.position.set(40, 80, 160); sunS.scale.setScalar(60);
// Wertstoffhof
const WSH = V(-90, 0, 0);
const yard = new THREE.Group(); yard.position.copy(WSH); scene.add(yard);
box(30, 0.05, 20, mat('#8e8e88', { r: 1 }), 0, 0.03, 4, yard).castShadow = false;
for (let x = -15; x <= 15; x += 1.5) box(0.08, 2, 0.08, mat('#7a8a7a', { m: 0.5 }), x, 1, 13.9, yard);
box(30, 1.8, 0.02, mat('#7a9a7a', { t: 0.35 }), 0, 1, 13.9, yard);
const iglu = {};
[['BRAUNGLAS', '#7a4a20', -4], ['GRÜNGLAS', '#2f7a3a', 0], ['WEISSGLAS', '#e8e8e2', 4]].forEach(([n, c, x]) => { const g = new THREE.Group(); g.position.set(x, 0, 8); yard.add(g); cyl(1.25, 1.35, 1.9, mat(c, { r: 0.6 }), 0, 0.95, 0, g, 18); const d = new THREE.Mesh(new THREE.SphereGeometry(1.25, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(c, { r: 0.6 })); d.position.y = 1.9; g.add(d); cyl(0.22, 0.22, 0.1, mat('#222'), 0, 3.15, 0, g, 12);
  plane(1.6, 0.36, canvasTex(400, 90, (gg) => { gg.fillStyle = '#fff'; gg.fillRect(0, 0, 400, 90); gg.fillStyle = '#111'; gg.font = '900 58px IN'; gg.textAlign = 'center'; gg.fillText(n, 200, 66); }), 0, 1.2, -1.32, Math.PI, g); iglu[n] = g; });
const blueBottle = new THREE.Group(); scene.add(blueBottle); cyl(0.09, 0.09, 0.3, mat('#2a4ab0', { r: 0.1, t: 0.85 }), 0, 0.15, 0, blueBottle, 10); cyl(0.035, 0.05, 0.14, mat('#2a4ab0', { r: 0.1, t: 0.85 }), 0, 0.37, 0, blueBottle, 8);
const greenFly = iglu['GRÜNGLAS'].clone(); scene.add(greenFly);

// ---- frame ----
function frame(t) {
  setSky('#3f86e0', '#8fc0f2', '#d8ecff'); scene.fog.near = 60; scene.fog.far = 220; hemi.intensity = 1.4; sun.intensity = 2.6;
  village.visible = true; road.visible = true; grass.visible = true; earth.visible = true;
  [mama, heinz].forEach(p => { if (p.g.parent !== scene) scene.add(p.g); stand(p, 0, -200, 0, false); });
  blast.visible = false; smoke.forEach(s => s.material.opacity = 0); hupRings.forEach(r => r.material.opacity = 0); stars.visible = false; greenFly.visible = false; blueBottle.visible = false;
  iglu['GRÜNGLAS'].visible = true; iss.visible = false;
  clouds.forEach(c => { c.position.copy(c.userData.home); c.scale.setScalar(1); c.visible = true; });
  gnomes.forEach(g => { g.position.copy(g.userData.home); g.rotation.set(0, Math.PI, 0); g.visible = true; });
  tank.position.set(-3, 0, 2.4); tank.rotation.set(0, 0, 0); turret.rotation.set(0, 0, 0); barrel.rotation.set(0, 0, 0); stageDisp(0); bottles.visible = true;
  // Mama in the hatch
  turret.add(mama.g); stand(mama, -0.5, 0.4, Math.PI / 2); mama.g.position.y = 0.05; mama.arms[1].rotation.set(-0.6, 0, 0);
  const heinzLaunch = (tt) => { const k = clamp((tt - LAUNCH) / 1.6); return V(9.5 + k * 30, 0.05 + Math.sin(k * Math.PI * 0.6) * 22 + k * 8, 4.3 + k * 6); };
  const stage = t >= ST5 ? 5 : t >= S.clouds ? 4 : t >= ST3 ? 3 : t >= ST2 ? 2 : t >= ST1 ? 1 : 0;

  if (t < HOOK) { // HOOK: Heinz flying past the pink tank
    tank.position.set(2, 0, 2.4); turret.rotation.y = 0.5; barrel.rotation.z = 0.25; stageDisp(3); emitBlast(t, 1.2, false);
    const k = clamp(t / HOOK); stand(heinz, 6 + k * 14, 4 + k * 3, -0.6); heinz.g.position.y = 2 + k * 9; heinz.g.rotation.z = -0.6 - k; heinz.arms[1].rotation.set(-2.8, 0, 0); heinz.arms[0].rotation.set(0, 0, -2.4); heinz.legs.rotation.x = 0.5;
    shot(t, [[0, [-3, 1.2, -7], [8, 4, 4], 48], [HOOK, [-2, 1.4, -6], [12, 8, 6], 48]]);
  } else if (t < S.tank) { // village swoop
    shot(t, [[HOOK, [-30, 26, -30], [-6, 0, 4], 44], [S.tank, [-22, 14, -20], [-8, 0, 4], 44]]);
  } else if (t < S.legal) { // dead Corsa, then pink tank
    if (t < L[2] + 2.0) { smoke.forEach((s, i) => { const k = ((t * 0.5 + i / 8) % 1); s.position.set(-11 + Math.sin(i) * 0.3, 1.0 + k * 3, 6.3); s.scale.setScalar(0.6 + k * 2.5); s.material.opacity = 0.55 * (1 - k); });
      shot(t, [[S.tank, [-5.5, 3.2, -4.5], [-12.3, 0.8, 6.2], 40], [L[2] + 2.0, [-6.5, 2.8, -3.2], [-12.3, 0.8, 6.2], 38]]); }
    else { const k = ease((t - L[2] - 2.0) / 1.2); mama.g.position.y = lerp(-1.4, 0.05, k); mama.arms[1].rotation.set(-2.6, 0, 0.3);
      shot(t, [[L[2] + 2.0, [6, 2.2, -8], [-3, 1.6, 2.4], 42], [S.legal, [4.5, 2.4, -6.5], [-3, 1.8, 2.4], 40]]); }
  } else if (t < S.width) { // legal
    const k = (t - S.legal) / LD[3]; tank.position.x = lerp(-6, -1, k);
    shot(t, [[S.legal, [8, 3.2, -9], [-2, 1.4, 2.4], 44], [S.width, [7, 2.6, -7.5], [0, 1.4, 2.4], 44]]);
  } else if (t < S.blower) { // too wide: half on the sidewalk, front view
    tank.position.set(-1, 0, 2.4); tank.rotation.y = 0;
    shot(t, [[S.width, [14, 2.2, 2.2], [0, 1.2, 2.2], 36], [S.blower, [12, 2.0, 2.2], [0, 1.2, 2.2], 36]]);
  } else if (t < S.heinz) { // blower + stages
    tank.position.set(-1, 0, 2.4); turret.rotation.y = lerp(0, 0.42, ease((t - S.blower) / 1.5)); barrel.rotation.z = 0.05; stageDisp(stage);
    stand(heinz, 9.5, 4.3, -1.3); heinz.arms[1].rotation.set(-0.3, 0, 0); heinz.head.rotation.y = 0.3;
    if (stage >= 1) emitBlast(t, 0.4 + stage * 0.35, stage <= 2);
    if (stage >= 2) gnomes.forEach((g, i) => { const k = clamp((t - ST2 - i * 0.18) / 1.3); g.position.addScaledVector(V(1, 1.4, 0.6), k * 12); g.rotation.set(k * 9, 0, k * 7); });
    if (t > LAUNCH) { heinz.g.position.copy(heinzLaunch(t)); heinz.g.rotation.z = -(t - LAUNCH) * 2; heinz.arms[1].rotation.set(-2.8, 0, 0); heinz.arms[0].rotation.set(0, 0, -2.4); heinz.legs.rotation.x = 0.6; }
    if (t < ST1) shot(t, [[S.blower, [1.2, 3.6, -2.4], [3.5, 2.0, 2.4], 42]]);
    else if (t < ST3) shot(t, [[ST1, [-2, 3.0, -5.5], [7, 1.2, 4.5], 44], [ST3, [-1, 3.0, -5.0], [8, 1.2, 4.5], 44]]);
    else shot(t, [[ST3, [2, 2.2, -4.5], [9.5, 1.5, 4.3], 44], [LAUNCH + 1.2, [3, 3, -6], [18, 12, 8], 48]]);
  } else if (t < S.clouds) { // Heinz flies over three districts
    const k = (t - S.heinz) / LD[7]; const hp = V(200 + k * 120, 70, 0);
    stand(heinz, hp.x, hp.z, Math.PI / 2); heinz.g.position.y = hp.y + Math.sin(t * 2) * 0.5; heinz.g.rotation.z = -1.3; heinz.arms[1].rotation.set(-2.9, 0, 0); heinz.arms[0].rotation.set(0, 0, -2.6); heinz.legs.rotation.x = 0.3; heinz.head.rotation.set(-0.4, 0, 0);
    clouds.forEach((c, i) => c.position.set(hp.x - 40 + i * 14 - k * 30, 58 + rnd(i) * 8, -10 + rnd(i + 4) * 20));
    shot(t, [[S.heinz, [hp.x - 4, hp.y + 1.5, hp.z - 6], [hp.x, hp.y, hp.z], 46]]); camera.position.set(hp.x - 3.5, hp.y + 1.2, hp.z - 5.5); camera.lookAt(hp.x + 1, hp.y - 1, hp.z);
  } else if (t < S.glass) { // clouds blown away
    tank.position.set(-1, 0, 2.4); turret.rotation.y = 0.2; barrel.rotation.z = lerp(0.1, 0.9, ease((t - S.clouds) / 1.2)); stageDisp(4); emitBlast(t, 2.2, false);
    const k = ease((t - S.clouds - 0.8) / 3.0); clouds.forEach((c, i) => { c.position.x = c.userData.home.x + k * (220 + i * 10); c.scale.setScalar(1 - k * 0.6); });
    const blu = ease((t - S.clouds - 1.5) / 2.5); setSky(lc('#3f86e0', '#1f6fe6', blu), lc('#8fc0f2', '#5aa8ff', blu), lc('#d8ecff', '#bfe0ff', blu)); sun.intensity = 2.6 + blu * 1.2; sunS.scale.setScalar(60 + blu * 40);
    shot(t, [[S.clouds, [-10, 2.0, -9], [8, 14, 30], 52], [S.glass, [-11, 1.8, -10], [10, 18, 40], 52]]);
  } else if (t < S.orbit) { // Wertstoffhof, blue glass
    village.visible = false; tank.position.set(WSH.x - 7, 0, WSH.z + 2); tank.rotation.y = 0.2; bottles.visible = false;
    stand(mama, WSH.x - 1.6, WSH.z + 4.6, Math.PI * 0.85); mama.arms[1].rotation.set(-1.6, 0, 0); mama.head.rotation.y = Math.sin(t * 1.2) * 0.2;
    blueBottle.visible = true; mama.g.updateMatrixWorld(true); blueBottle.position.copy(mama.arms[1].localToWorld(V(0, -0.78, 0.05)));
    if (t > L[9] + 4.5) { mama.arms[0].rotation.set(0, 0, -0.5); mama.head.rotation.x = 0.15; }
    shot(t, [[S.glass, [WSH.x + 4, 2.4, WSH.z - 3.5], [WSH.x, 1.4, WSH.z + 6], 46], [S.orbit, [WSH.x + 2.5, 2.0, WSH.z - 1.5], [WSH.x - 1, 1.4, WSH.z + 6], 42]]);
  } else if (t < S.quiz) { // stage 5: container to orbit
    village.visible = false; bottles.visible = false;
    tank.position.set(WSH.x - 3, 0, WSH.z + 2); tank.rotation.y = 0.0; turret.rotation.y = 0; barrel.rotation.z = lerp(0.1, 0.8, ease((t - S.orbit) / 1.4)); stageDisp(5);
    if (t < MOON) {
      emitBlast(t, t > ST5 ? 3 : 0.6, false);
      const k = clamp((t - ST5 - 0.4) / 2.6); iglu['GRÜNGLAS'].visible = k <= 0; greenFly.visible = k > 0; greenFly.position.set(WSH.x + k * 20, Math.pow(k, 1.6) * 90, WSH.z + 8); greenFly.rotation.set(k * 4, 0, k * 3);
      stand(mama, WSH.x - 5, WSH.z - 0.5, Math.PI); mama.arms.forEach(a => a.rotation.set(0, 0, 0));
      shot(t, [[S.orbit, [WSH.x - 9, 2.4, WSH.z - 8], [WSH.x - 1, 3, WSH.z + 4], 50], [MOON, [WSH.x - 10, 1.4, WSH.z - 9], [WSH.x + 6, 30, WSH.z + 8], 54]]);
    } else { // space
      village.visible = false; road.visible = false; grass.visible = false; scene.fog.near = 1e5; scene.fog.far = 2e5; setSky('#000000', '#02030a', '#060a1c'); hemi.intensity = 0.9; sun.intensity = 3;
      iss.visible = true; iss.position.set(2, 1.2, -2); iss.rotation.set(0.2, (t - MOON) * 0.1, 0);
      greenFly.visible = true; greenFly.position.set(SP.x - 6 + (t - MOON) * 1.2, SP.y + 0.5, SP.z + 1.5); greenFly.rotation.set((t - MOON) * 0.4, (t - MOON) * 0.3, 0);
      placeStars(SP, 600, 1);
      if (t > HUP) hupRings.forEach((r, i) => { const k = ((t - HUP) * 1.5 + i / 3) % 1; r.position.set(2, 1.2, -2); r.scale.setScalar(1 + k * 5); r.material.opacity = 0.7 * (1 - k); r.lookAt(camera.position); });
      shot(t, [[MOON, P(SP, -4, 4, 16), P(SP, -1, 0.5, -0.5), 50], [S.quiz, P(SP, -2, 4.5, 14), P(SP, 0, 0.5, -0.5), 50]]);
    }
  } else { // quiz: wide village, tank, Heinz still airborne far away
    tank.position.set(-1, 0, 2.4); turret.rotation.y = 0.4 + Math.sin(t * 0.5) * 0.3; stageDisp(6);
    clouds.forEach(c => c.visible = false); setSky('#1f6fe6', '#5aa8ff', '#bfe0ff');
    shot(t, [[S.quiz, [-18, 16, -22], [0, 1, 3], 44], [TIM.total, [-21, 19, -25], [0, 1, 3], 44]]);
  }
  ov(t);
  renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'MAMA WILL NUR', 'ZUM ALTGLAS.', 'PRÜFUNGSFRAGE 074', { top: 300 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 240 });
  o.chip(t, L[2] + 0.3, L[2] + 2.0, 'CORSA', '✝ 150 RUNDEN', { cls: 'red' });
  o.chip(t, L[2] + 2.6, S.legal, 'FARBE', '🎀 ROSA', { top: 330 });
  o.chip(t, L[2] + 3.8, S.legal, 'HERKUNFT', 'FLOHMARKT', { top: 420 });
  o.title(t, S.legal + 0.3, S.width - 0.1, 'RECHTLICHE BEZEICHNUNG', 'GLEISKETTENFAHRZEUG<br>ZUR BEFÖRDERUNG<br>VON ALTGLAS', '', { top: 230, bSize: 30, aSize: 22 });
  o.para(t, S.width, S.width + 4.2, '§ 32 Abs. 1 StVZO (sinngemäß)', 'MAXIMALE BREITE', 'Fahrzeuge dürfen höchstens 2,55 m breit sein.', { top: 230 });
  o.chip(t, S.width + 3.0, S.blower, 'ERLAUBT', '2,55 M', { top: 470 });
  o.chip(t, S.width + 3.9, S.blower, 'PANZER', '3,70 M', { cls: 'red', top: 560, size: 34 });
  o.chip(t, S.blower + 0.6, S.heinz, 'BEWAFFNUNG', '🍂 LAUBBLÄSER');
  const stg = [[ST1, 'STUFE 1', 'LAUB'], [ST2, 'STUFE 2', 'GARTENZWERGE'], [ST3, 'STUFE 3', 'HEINZ-DIETER']];
  stg.forEach(([a, s, b], i) => { const e = i < 2 ? stg[i + 1][0] : S.heinz; o.chip(t, a, e, s, b, { cls: i === 2 ? 'red' : 'yel', top: 330, size: 34 }); });
  if (t >= S.heinz && t < S.clouds) { const n = Math.min(3, 1 + Math.floor((t - S.heinz) / 1.6)); o.h.push(`<div class="chip" style="left:40px;top:240px"><small>LANDKREIS</small>${n} / 3</div>`); }
  o.stamp(t, L[7] + 4.6, S.clouds, 'ORDNUNG MUSS SEIN', { blue: true, left: 90, size: 42 });
  o.chip(t, S.clouds, S.glass, 'STUFE 4', 'DIE WOLKEN', { cls: 'yel', size: 34 });
  o.chip(t, S.clouds + 3.0, S.glass, 'SONNENTAGE', '☀ 365', { top: 330 });
  o.chip(t, S.clouds + 5.0, S.glass, 'KLAGE', '🚜 BAUERN VS. PANZER', { cls: 'red', top: 420 });
  o.chip(t, L[9] + 1.6, S.orbit, 'MAMAS GLAS', '🔵 BLAU', { top: 240 });
  o.chip(t, L[9] + 4.0, S.orbit, 'GEHÖRT IN', '🟢 GRÜNGLAS', { cls: 'yel', top: 330 });
  o.stamp(t, L[9] + 6.4, S.orbit, 'WIRKLICH SO', { green: true, left: 170 });
  o.chip(t, ST5, S.quiz, 'STUFE 5', 'ORBIT', { cls: 'red', size: 34 });
  o.add(t, HUP, S.quiz, `<div class="bubble" style="left:300px;top:430px;STY">HUUUUP!</div>`);
  o.quiz(t, S.quiz, 'Wie verhalten Sie sich richtig?', ['Schmaler fahren.', 'Blau ins Grünglas.', 'Heinz-Dieter zurückholen.', 'Mama nicht widersprechen.'], [70.24, 71.7, 74.64, 77.9], L[12]);
  finishOverlay(t, o, [HOOK, S.tank, L[2] + 2.0, S.legal, S.width, S.blower, S.heinz, S.clouds, S.glass, S.orbit, MOON, S.quiz]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
