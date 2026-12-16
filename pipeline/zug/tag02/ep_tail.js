// ---------- Tag 2 extras ----------
const mini = new THREE.Group(); world.add(mini); WG.concat([LOCO]).forEach(wg => mini.add(wg.g)); mini.scale.setScalar(0.05);
const tent = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.7, 4), mat('#f08a2a', { flat: true })); tent.position.set(-1.8, 1.75, 5.2); tent.rotation.y = Math.PI / 4; world.add(tent);
const bag = box(1.8, 0.25, 0.8, mat('#2f6b3a'), -1.4, 1.03, 3.9, world);
const mug = cyl(0.08, 0.07, 0.16, mat('#ffffff'), 0, 0, 0, world, 10);
// ================= FRAME =================
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); cow.visible = false; law.visible = false; fam.visible = false; spot.visible = false; cookie.visible = false;
  sun.target.position.set(10, 0, 0); sun.position.set(25, 40, 25);
  drawBoard('404  München Hbf', t < EIN ? 'MÄRZ 2028' : 'JETZT 🎉', t < EIN ? '#ff6b6b' : '#7dff8a', t < VIER ? 'Grund: Kuh (anwaltl. vertreten)' : 'Zuglänge: 4 cm');
  // passenger
  let px = 1.6, py = 0.95, walking = false;
  if (t > TRAG + 0.8) { const k = t - (TRAG + 0.8); px = 1.6 + (t < ANK ? k * 2.2 : (ANK - TRAG - 0.8) * 2.2 + (t - ANK) * 9); walking = true; if (px > 22) py = 0.05; }
  stand(pax, px, 4.3, walking ? Math.PI / 2 : 0); pax.g.position.y = py; pax.g.scale.setScalar(0.9);
  if (walking) walk(pax, t);
  mug.visible = t < D1; if (mug.visible) { pax.arms[0].rotation.set(-1.2, 0, 0); const hnd = V(0, -0.7, 0.1); pax.arms[0].localToWorld(hnd); world.worldToLocal(hnd); mug.position.copy(hnd); }
  if (t > VIER - 0.3 && t < TRAG) pax.head.rotation.x = 0.7; // looks down at the tiny train
  // tiny train: rolls in, then gets carried
  if (t < TRAG + 0.3) { const k = clamp((t - D1 - 0.3) / (EIN - D1 + 0.6)); mini.position.set(lerp(30, 1.8, ease(k)), 0.03, 0); mini.rotation.set(0, 0, 0); placeTrain(0); }
  else { pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25); const c = V(0.55, 1.05, 0); c.multiplyScalar(0.9); mini.position.set(px + 0.5, py + 0.95, 4.3); mini.rotation.set(0, 0, 0); placeTrain(0.9); }
  // cow + lawyer cheering on the way
  if (t > ANK) { cow.visible = true; law.visible = true; cow.position.set(62, 0, 8.5); cow.rotation.y = -1.2; cow.scale.setScalar(0.8); }
  // camera
  if (t < D1) shot(t, [[0, [-6, 30, 24], [0, 0, 3], 40], [D1, [-1, 15, 12], [0, 1, 4], 40]]);
  else if (t < VIER - 0.2) shot(t, [[D1, [6, 24, 20], [8, 0, 1], 42], [VIER - 0.2, [6, 22, 18], [4, 0, 1], 42]]); // nothing to see… a train?
  else if (t < D2) shot(t, [[VIER - 0.2, [3.4, 3.4, -3.2], [0.6, 0.3, 0.2], 42], [D2, [3.0, 3.0, -2.8], [0.6, 0.3, 0.4], 38]]);
  else if (t < ANK) shot(t, [[D2, [px + 1, 5, -4], [px, 1.3, 4.3], 40], [TRAG + 0.8, [3, 4.6, -3.5], [2.5, 1.4, 4.3], 38], [ANK, [px + 3, 6, -5], [px + 1, 1.3, 4.3], 40]]);
  else if (t < ENDE) { camera.position.set(px - 5, 11, -8); camera.lookAt(px + 1, 0.8, 4.3); camera.fov = 42; camera.updateProjectionMatrix(); }
  else shot(t, [[ENDE, [px - 10, 26, 24], [px + 6, 0, 4], 42], [TOT, [px - 20, 60, 50], [px + 10, 0, 4], 46]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'MÄRZ 2028'], [EIN, 'ZUG IST DA ✅'], [VIER, '4 cm 🤏'], [TRAG, 'ZU FUSS 🚶'], [OST, 'OSTERN 🐣']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>2</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, VIER + 0.1, D2, 'ZUGLÄNGE', '📏 4 cm', { cls: 'yel', top: 340, right: 30 });
  if (t >= ANK && t < ENDE) { const km = Math.max(0, Math.round(612 - (t - ANK) * 9)); o.h.push(`<div class="calc" style="top:420px">🚶 noch <b>${km} km</b> bis München</div>`); }
  o.chip(t, OST, ENDE, 'ANKUNFT', '🐣 OSTERN', { cls: 'red', top: 340, right: 30 });
  if (t >= OST + 0.4 && t < ENDE + 0.2) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - OST - 0.4) / 0.3)})">Würdest DU ihn tragen? 👇</div>`);
  if (t >= ENDE + 0.2) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.2) / 0.3)})">🚆 MORGEN: TAG 3</div>`);
  finishOverlay(t, o, [D1, VIER - 0.2, D2, ANK, ENDE], [VIER]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
