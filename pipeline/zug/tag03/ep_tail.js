// ================= FRAME =================
const PX0 = -46, PXS = 3.4, PXE = -26;
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  sun.target.position.set(-10, 0, 0); sun.position.set(5, 40, -25);
  drawBoard('404  München Hbf', 'OSTERN', '#ff6b6b', 'Zug wird getragen');
  // station drives away
  const fk = Math.max(0, t - FAHRT); const off = 7 * fk * fk; plat.position.x = off;
  stnWheels.forEach((wh, i) => { if (i % 2 === 0) wh.rotation.y = -off / 0.75; });
  stnPuffs.forEach(s => s.visible = false); if (t > FAHRT) puff(stnPuffs, t, FAHRT, V(off - 30, 1.2, 9), 3);
  // cow on platform as station chief (with lawyer kit), rides along
  cow.visible = true; law.visible = true; cow.position.set(off - 14, 0.9, 5.2); cow.rotation.y = Math.PI; cow.scale.setScalar(0.8);
  // whale
  let wx = -80; if (t > D2) wx = lerp(-80, -24, eob(clamp((t - D2 - 0.2) / (WAL - D2 + 0.3)))); if (t > ANK) wx = lerp(-24, -2, ease(clamp((t - ANK - 0.3) / 2.6)));
  whale.position.set(wx, 0, 0); whale.visible = t > D2;
  if (t > ANK + 0.3 && t < ANK + 2.9) whale.rotation.z = Math.sin(t * 9) * 0.02; else whale.rotation.z = 0;
  spout.forEach(s => s.visible = false); if (t > TEICH - 0.1) doSpout(t, TEICH - 0.1, V(wx + 2.4, 5.0, 0));
  // passenger
  let px = Math.min(PX0 + t * PXS, PXE), pz = -2.2, walking = t < (PXE - PX0) / PXS;
  const jump = clamp((t - WAL - 0.2) / 0.6);
  if (t < WAL + 0.2) { stand(pax, px, pz, Math.PI / 2); pax.g.position.y = 0.05; if (walking) walk(pax, t); }
  else { const x = lerp(px, wx + 1.2, jump), y = lerp(0.05, 4.95, jump) + Math.sin(jump * Math.PI) * 1.5, z = lerp(pz, 0, jump); px = x; pz = z;
    if (jump < 1) { stand(pax, x, z, Math.PI / 2); pax.g.position.y = y; } else { sit(pax, x, y, z, Math.PI / 2); } }
  pax.g.scale.setScalar(0.9);
  if (t > FAHRT + 0.2 && t < D2 + 1) pax.head.rotation.y = 0.5;
  // tiny train in his arms
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  mini.position.set(pax.g.position.x + 0.5, pax.g.position.y + (jump >= 1 ? 0.95 + 0.0 : 0.95) * 0.9 + 0.05, pz); mini.rotation.set(0, 0, 0); placeTrain(0.9);
  // camera
  if (t < D1) shot(t, [[0, [px + 5, 6, -10], [px - 0.5, 1.2, -1.5], 40], [4.0, [px + 5, 7, -11], [px - 0.5, 1.2, -1.5], 40], [D1, [-36, 14, -20], [-22, 1, 0], 42]]);
  else if (t < FAHRT) shot(t, [[D1, [-36, 14, -20], [-22, 1, 0], 42], [FAHRT, [-38, 20, -24], [-14, 1, 4], 46]]);
  else if (t < D2) shot(t, [[FAHRT, [-38, 20, -24], [-14, 1, 4], 46], [D2, [-40, 22, -26], [-4 + off * 0.3, 1, 4], 48]]);
  else if (t < ANK) shot(t, [[D2, [-12, 10, -24], [-32, 2.5, 0], 46], [WAL, [-14, 10, -23], [-26, 2.8, 0], 46], [ANK, [-16, 11, -22], [-24, 3.5, 0], 46]]);
  else if (t < ENDE) shot(t, [[ANK, [-34, 15, -24], [-22, 3.5, 0], 46], [ANK + 2.9, [-12, 17, -27], [-3, 3, -2], 46], [ENDE, [-10, 16, -26], [-3, 3, -2], 46]]);
  else shot(t, [[ENDE, [-10, 18, -30], [-2, 2, -2], 44], [TOT, [-20, 50, -55], [0, 0, 0], 46]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'ZU FUSS 🚶'], [KAS, 'KASSEL ✅'], [FAHRT, 'BAHNHOF WEG 💨'], [WAL, 'WAL 🐋'], [PFI, 'PFINGSTEN 🌸']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>3</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, FAHRT + 0.2, D2, 'BAHNHOF KASSEL', '🚉💨 fährt ab', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, WAL, PFI, 'ERSATZVERKEHR', '🐋 1 Wal', { cls: 'yel', top: 340, right: 30 });
  if (t >= ANK && t < ENDE) { const km = Math.max(0, Math.round(388 - (t - ANK) * 3)); o.h.push(`<div class="calc" style="top:420px">🐋 noch <b>${km} km</b> bis München</div>`); }
  o.chip(t, PFI, ENDE, 'ANKUNFT', '🌸 PFINGSTEN', { cls: 'red', top: 340, right: 30 });
  if (t >= TEICH + 0.3 && t < ENDE + 0.2) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - TEICH - 0.3) / 0.3)})">Wal oder zu Fuß? 👇</div>`);
  if (t >= ENDE + 0.2) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.2) / 0.3)})">🚆 MORGEN: TAG 4</div>`);
  finishOverlay(t, o, [D1, FAHRT, D2, ANK, ENDE], [FAHRT, WAL]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
