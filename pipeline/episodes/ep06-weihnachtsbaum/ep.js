// ================= EPISODE 075: Jimmy und der Weihnachtsbaum =================
RED = new Set(['weihnachtsbaum', 'panzer', '14', 'ladung', '9', 'fahne', 'trainingsjacke', 'übererfüllt', 'stern', 'tür', 'heinz-dieter', 'buchstaben']);
const HOOK = L[1], LEND = 9.64, JACK = 24.82, UEB = 32.42, ERWAR = 36.96, LAND = 39.96, JETZT = 43.84, MAMA_GO = 49.62, CRASH = 51.0, MITP = 53.24;

// ---- winter village ----
groundM.color.set('#e6edf2');
house(-14, 10, '#f4e1c1', '#8a3a2e'); house(-25, 10.5, '#f1ead8', '#a33b2b');
house(10, 10, '#e6eef2', '#45505e'); house(22, 10.5, '#efe6e0', '#a33b2b'); house(-4, -11, '#ece4d4', '#6a4033', Math.PI); house(14, -11, '#f3efe6', '#a33b2b', Math.PI);
[[-6, 14], [4, 15], [-20, 16], [18, 16], [-30, -12], [28, -12], [0, -17]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.5));
// snow caps on roofs are implied by white ground; Mama's wall hole (appears on crash)
const hole = box(3.9, 3.0, 0.3, mat('#1a1414'), -14, 1.5, 6.92); hole.visible = false;
const rubble = []; for (let i = 0; i < 10; i++) { const r = box(0.35 + rnd(i) * 0.3, 0.25, 0.3, mat('#f4e1c1'), 0, 0, 0); rubble.push(r); }
const dust = makePuffs(12, '#d9d2c8');

// ---- the field tree (standing, before loading) ----
const fieldTree = makeFir(14); fieldTree.position.set(30, 0, 15); fieldTree.scale.set(0.55, 1, 0.55);

// ---- tank + tree cargo ----
const tk = makeTank(); tk.bottles.visible = false;
const cargo = makeFir(14.5, tk.g); cargo.position.set(2.6, 2.3, 0); cargo.rotation.z = Math.PI / 2; cargo.scale.set(0.5, 1, 0.5);
const jacket = new THREE.Group(); tk.g.add(jacket); jacket.position.set(-11.4, 1.75, 0);
{ const jt = canvasTex(160, 140, (g) => { g.fillStyle = '#c41f2c'; g.fillRect(0, 0, 160, 140); g.fillStyle = '#fff'; g.fillRect(28, 0, 8, 140); g.fillRect(124, 0, 8, 140); g.fillStyle = '#111'; g.fillRect(78, 0, 4, 140); });
  const j = plane(0.8, 0.7, jt, 0, 0, 0, 0, jacket); j.material.side = THREE.DoubleSide; box(0.9, 0.04, 0.04, mat('#5a3a22'), 0, 0.36, 0, jacket); }
// measuring bars beside the tank (allowed vs. actual)
const meas = new THREE.Group(); tk.g.add(meas); meas.position.set(0, 0.25, 2.4);
box(3.0, 0.12, 0.12, mat('#2fbf5a', { e: '#2fbf5a', ei: 0.5 }), -3.2 - 1.5, 0, 0, meas); box(5.7, 0.12, 0.12, mat('#e23a3a', { e: '#e23a3a', ei: 0.5 }), -6.2 - 2.85, 0, 0, meas);
const jimmy = makeJimmy(), mama = makeMama(), heinz = makeHeinz(); const sgn = hvSign(heinz.arms[1]); sgn.rotation.x = Math.PI;
const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffe066', transparent: true, depthWrite: false, toneMapped: false })); scene.add(star);
const tipW = () => { tk.g.updateMatrixWorld(true); return cargo.localToWorld(V(0, 15.0, 0)); };

function frame(t) {
  setSky('#7f9bb8', '#b9c9d8', '#e8eef3'); scene.fog.near = 50; scene.fog.far = 200; hemi.intensity = 1.5; sun.intensity = 1.8;
  village.visible = true; road.visible = true; grass.visible = true; earth.visible = false; stars.visible = false;
  [jimmy, mama, heinz].forEach(p => { toScene(p); stand(p, 0, -300, 0, false); });
  tk.g.position.set(0, 0, 0); tk.g.rotation.set(0, 0, 0); tk.turret.rotation.set(0, 0, 0); tk.barrel.rotation.set(0, 0, 0); tk.g.visible = true;
  cargo.visible = true; jacket.visible = t >= JACK; meas.visible = false; star.visible = false; fieldTree.visible = true;
  hole.visible = t >= CRASH; rubble.forEach(r => r.visible = false); dust.forEach(s => s.visible = false);
  letItSnow(t, camera.position.clone().setY(0), 25);
  inHatch(tk, jimmy); jimmy.arms[1].rotation.set(-0.5, 0, 0.2);
  const heinzOnTip = (raise) => { const p = tipW(); stand(heinz, p.x, p.z, -Math.PI / 2); heinz.g.position.y = p.y - 0.55; heinz.legs.rotation.x = -1.45; heinz.arms[1].rotation.set(raise ? -2.9 : -1.2, 0, 0); heinz.arms[0].rotation.set(0, 0, -0.4); };

  if (t < HOOK) { // flash-forward: tank with tree and Heinz as the star
    tk.g.position.x = 14 + t * 1.5; heinzOnTip(true); star.visible = true; star.position.copy(tipW()).add(V(0, 2.4, 0)); star.scale.setScalar(2.5);
    const tp = tipW(); shot(t, [[0, [tp.x - 3.5, 3.4, 7.5], [tp.x + 1.5, 2.6, 0], 46], [HOOK, [tp.x - 2.5, 3.0, 6.5], [tp.x + 1.5, 2.8, 0], 46]]);
  } else if (t < S.tree) { // aerial snowy village
    tk.g.visible = false; shot(t, [[HOOK, [-30, 24, -28], [-4, 0, 4], 44], [S.tree, [-22, 14, -20], [2, 0, 6], 44]]);
  } else if (t < S.legal) {
    if (t < LEND) { // 14 m tree, tiny Jimmy
      tk.g.visible = false; toScene(jimmy); stand(jimmy, 28.2, 11.5, 0.2); jimmy.head.rotation.x = -0.6;
      shot(t, [[S.tree, [26, 1.0, 5.5], [30, 9, 15], 50], [LEND, [25.4, 0.8, 4.8], [30, 11, 15], 50]]);
    } else { // tank arrives at the field, tree already loaded
      fieldTree.visible = false; const k = ease((t - LEND) / 1.8); tk.g.position.x = lerp(4, 24, k);
      shot(t, [[LEND, [30, 3.0, -9], [20, 2, 0], 46], [S.legal, [30, 3.2, -9.5], [22, 2, 0], 46]]);
    }
  } else if (t < S.over) { // driving with cargo, legal card
    fieldTree.visible = false; tk.g.position.x = 20 - (t - S.legal) * 0; tk.g.rotation.y = Math.PI; // drives toward village (-x)
    tk.g.position.x = 22 - (t - S.legal) * 2.0;
    const x = tk.g.position.x; shot(t, [[S.legal, [x - 10, 4.5, -6.5], [x + 3, 1.6, 0], 48], [S.over, [x - 9, 4.0, -6.5], [x + 3, 1.6, 0], 48]]);
  } else if (t < S.flag) { // side view with measuring bars
    fieldTree.visible = false; tk.g.position.x = 6; tk.g.rotation.y = 0; meas.visible = true;
    shot(t, [[S.over, [-3.5, 5.5, 21], [-3.5, 1.4, 0], 44], [S.flag, [-3.5, 5.2, 19.5], [-3.5, 1.4, 0], 44]]);
  } else if (t < S.heinz) { // tip close-up with jacket flag
    fieldTree.visible = false; tk.g.position.x = 6; const tp = tipW();
    shot(t, [[S.flag, [tp.x + 1.0, 2.6, 6.0], [tp.x + 1.2, 1.9, 0], 42], [UEB, [tp.x + 1.0, 2.2, 4.2], [tp.x + 1.4, 1.8, 0], 40], [S.heinz, [tp.x + 1.0, 2.2, 3.9], [tp.x + 1.4, 1.8, 0], 40]]);
  } else if (t < S.star) { // Heinz descending from the sky at the Ortsausgang
    fieldTree.visible = false; tk.g.position.x = 0; const tp = tipW();
    const k = clamp((t - S.heinz) / (LAND - S.heinz)); stand(heinz, tp.x + Math.sin(t * 1.5) * (1 - k) * 2, tp.z, -Math.PI / 2); heinz.g.position.y = lerp(38, tp.y - 0.55, ease(k)); flyPose(heinz); heinz.g.rotation.z = Math.sin(t * 2) * 0.15 * (1 - k);
    const hy = heinz.g.position.y; shot(t, [[S.heinz, [tp.x + 7, hy - 4, -9], [tp.x, hy + 1, 0], 50], [S.star, [tp.x + 6, 3, -8], [tp.x, 2.5, 0], 48]]);
    camera.position.set(tp.x - 3, Math.max(2.5, hy - 3), 8); camera.lookAt(tp.x, hy + 0.8, tp.z);
  } else if (t < S.door) { // landed: he is the star
    fieldTree.visible = false; tk.g.position.x = 0; heinzOnTip(t > LAND + 0.8); const tp = tipW();
    if (t < LAND) { heinz.g.position.y += (LAND - t) * 3; }
    if (t > JETZT) { star.visible = true; star.position.copy(tp).add(V(0, 2.6, 0)); star.scale.setScalar(lerp(0.5, 2.5, eob(clamp((t - JETZT) / 0.5)))); }
    shot(t, [[S.star, [tp.x - 2.5, 2.8, 5.5], [tp.x + 0.5, 2.4, 0], 46], [JETZT, [tp.x - 3, 3.4, 7.0], [tp.x + 0.5, 3.0, 0], 46], [S.door, [tp.x - 3, 3.8, 8.0], [tp.x + 0.5, 3.3, 0], 46]]);
  } else { // door scene + quiz: tank drives into Mama's house
    fieldTree.visible = false; tk.g.rotation.y = -Math.PI / 2; toScene(jimmy); inHatch(tk, mama); mama.arms[1].rotation.set(-0.4, 0, 0);
    const k = ease(clamp((t - MAMA_GO) / (CRASH - MAMA_GO))); tk.g.position.set(-14, 0, lerp(-3, 2.6, k));
    stand(jimmy, -18.5, 1.5, -0.6); jimmy.head.rotation.y = 0.5;
    heinzOnTip(true); const tp = tipW();
    star.visible = true; star.position.copy(tp).add(V(0, 2.6, 0)); star.scale.setScalar(2.5 + Math.sin(t * 3) * 0.2);
    if (t >= CRASH) { puff(dust, t, CRASH, V(-14, 1.5, 6.6), 3); rubble.forEach((r, i) => { const kk = clamp((t - CRASH) / 0.8); r.visible = true; r.position.set(-14 + (rnd(i) - 0.5) * 4, Math.max(0.12, 2.5 * kk - 4 * kk * kk + rnd(i + 2) * 1.5 * (1 - kk)), 6.6 - kk * (1 + rnd(i + 5) * 2.5)); r.rotation.set(i, kk * 3, i * 2); }); }
    if (t < S.quiz) shot(t, [[S.door, [-6, 3.2, -6], [-14, 2.2, 4], 46], [CRASH, [-5.5, 3.0, -5], [-14, 2.0, 5], 46], [S.quiz, [-5, 3.0, -4.6], [-14, 2.0, 5], 46]]);
    else shot(t, [[S.quiz, [3, 7, -8], [-14, 2.5, -1.5], 46], [TIM.total, [4, 8, -9.5], [-14, 2.5, -1.5], 46]]);
  }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'JIMMY WILL NUR', 'EINEN WEIHNACHTS&shy;BAUM.', 'PRÜFUNGSFRAGE 075', { top: 280, bSize: 46 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 6.3, LEND, 'HÖHE', '🎄 14 M', { cls: 'red', size: 34 });
  o.chip(t, 7.7, LEND, 'AUTO', '❌ KEINS', { top: 330 });
  o.chip(t, LEND + 0.6, S.legal, 'LEIHGABE', '🎀 MAMAS PANZER', { top: 240 });
  o.title(t, S.legal + 0.2, 13.9, 'RECHTLICHE BEZEICHNUNG', 'LADUNG', '', { top: 240 });
  o.para(t, 13.9, S.over, '§ 22 Abs. 4 StVO (sinngemäß)', 'ÜBERSTAND NACH HINTEN', 'Höchstens 1,50 m. Auf Fahrten bis 100 km: höchstens 3 m.', { top: 230 });
  o.chip(t, S.over + 0.2, S.flag, 'ERLAUBT', '3 M', { cls: 'yel', top: 240 });
  o.chip(t, 19.4, S.flag, 'JIMMY', '9 M', { cls: 'red', top: 330, size: 40 });
  o.para(t, S.flag + 0.2, JACK, '§ 22 Abs. 4 StVO (sinngemäß)', 'AB 1 M ÜBERSTAND', 'Hellrote Fahne, mindestens 30 × 30 cm.', { top: 230 });
  o.chip(t, JACK + 0.3, S.heinz, 'FAHNE', '🔴 TRAININGSJACKE', { top: 240 });
  o.chip(t, 28.0, S.heinz, 'VORGESCHRIEBEN', '30 × 30 CM', { cls: 'yel', top: 330 });
  o.chip(t, 30.0, S.heinz, 'JACKE', '80 × 70 CM', { top: 420 });
  o.stamp(t, UEB, S.heinz, 'ÜBERERFÜLLT', { green: true, left: 120 });
  o.chip(t, S.heinz + 0.3, S.star, 'ORT', '🪧 ORTSAUSGANG', { top: 240 });
  o.chip(t, ERWAR, S.star + 1.5, 'HEINZ-DIETER', '☁ TAG 3 IN DER LUFT', { cls: 'yel', top: 330 });
  o.stamp(t, JETZT + 0.3, S.door, '⭐ STERN', { blue: true, left: 150 });
  o.chip(t, S.door + 0.3, MAMA_GO, 'TÜR', '0,90 M', { top: 240 });
  o.chip(t, 47.8, MAMA_GO, 'BAUM', '5 M BREIT', { cls: 'red', top: 330 });
  o.chip(t, MAMA_GO, S.quiz, 'NEUE TÜR', '3,70 M', { cls: 'yel', top: 240 });
  o.stamp(t, MITP, S.quiz, 'MIT DEM PANZER', { left: 90, size: 44 });
  o.quiz(t, S.quiz, 'Ab wie viel Metern Überstand braucht Ladung eine rote Fahne?', ['Ab 1 Meter.', 'Ab 3 Metern.', 'Nur bei Tannen.', 'Wenn Heinz-Dieter drinhängt.'], [59.74, 61.8, 64.5, 66.96], L[10]);
  finishOverlay(t, o, [HOOK, S.tree, LEND, S.legal, S.over, S.flag, S.heinz, S.star, S.door, S.quiz]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
