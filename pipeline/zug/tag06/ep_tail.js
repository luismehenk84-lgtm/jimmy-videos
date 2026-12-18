// ================= FRAME =================
const WXF = HX - 2.5;
const BALLP = balls.map((b, i) => [V(FX - 0.3 + (rnd(i + 80) - 0.5) * 2.2, 0.18 + rnd(i + 81) * 0.25 + (i > 13 ? 0.22 : 0), FZ - 1.3 + (rnd(i + 82) - 0.5) * 1.6), 0.55 + rnd(i + 83) * 0.25]);
const WETC = new THREE.Color('#a9b9c6');
const bill = (o) => o.quaternion.copy(camera.quaternion);
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX, 0, 0); sun.position.set(HX + 15, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  // leftovers from Tag 5: soggy paper wagon 7, paper balls on the floor
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, 0.38, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  spout.forEach(s => s.visible = false);
  // TV: Eilmeldung
  drawTV6(t); tvGlow.intensity = 1.2;
  // family + opa
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); });
  famP[0].arms[0].rotation.set(-1.0, 0, 0);
  if (t > LAND && t < D1) famP.forEach(p => p.head.rotation.y = 0.5);
  if (t > BOB && t < ANK) famP.forEach(p => p.head.rotation.y = -1.2);
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI);
  if (t > F30 && t < F30 + 1.6) { opa.head.rotation.y = 2.6; opa.arms[0].rotation.set(-2.2 + Math.sin(t * 9) * 0.3, 0, 0.2); }
  // the cow drops in from the sky and lands in the living room
  cow.visible = true; const fall = clamp((t - (COW - 0.55)) / 0.55);
  cow.position.set(CX, t < LAND ? lerp(16, 0, fall * fall) : 0, CZ); cow.rotation.set(0, Math.PI * 0.75, 0); cow.scale.setScalar(1.15);
  if (t > LAND && t < LAND + 0.3) cow.scale.set(1.15 * 1.15, 1.15 * 0.8, 1.15 * 1.15);
  cowPuffs.forEach(s => s.visible = false); if (t > LAND) puff(cowPuffs, t, LAND, V(CX, 0.5, CZ), 2.5);
  law.visible = true; cowCap.visible = t > CHEF; cowCap.scale.setScalar(t > CHEF ? eob(clamp((t - CHEF) / 0.3)) : 0.01);
  // passenger: on the whale until the bobby car arrives
  bobby.visible = t > BOB - 0.05; ring.visible = bobby.visible; bobPuffs.forEach(s => s.visible = false);
  let px, py, pz, pry, fx = 1, fz = 0;
  if (t < BOB) { px = wx + 1.2; py = 4.95; pz = 0; pry = Math.PI / 2; }
  else { puff(bobPuffs, t, BOB, V(BCX + BCR, 0.6, BCZ), 1.6); const a = (t - BOB) * 1.5; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2;
    bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0); bobby.scale.setScalar(eob(clamp((t - BOB) / 0.35)));
    fx = Math.cos(rb); fz = -Math.sin(rb); px = bx - fx * 0.2; pz = bz - fz * 0.2; py = 0.62; pry = rb + Math.PI / 2; }
  sit(pax, px, py, pz, pry); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  if (t > LAND && t < D1) pax.head.rotation.y = -0.6;
  if (t > KREIS) pax.head.rotation.z = Math.sin(t * 6) * 0.15; // dizzy
  mini.position.set(pax.g.position.x + fx * 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, pax.g.position.z + fz * 0.5); mini.rotation.set(0, t < BOB ? 0 : pry - Math.PI / 2, 0); placeTrain(0.9);
  // lawsuit against the fax machine
  faxLed.material.color.set(t > VERK ? (Math.floor(t * 5) % 2 ? '#ff2020' : '#330000') : '#3ad13a');
  fax.position.y = (t > VERK && t < VERK + 1.2) ? Math.abs(Math.sin(t * 30)) * 0.06 : 0;
  klPuffs.forEach(s => s.visible = false); if (t > VERK) puff(klPuffs, t, VERK, V(FX, 1.5, FZ), 1.4);
  // camera
  if (t < COW - 0.6) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [COW - 0.6, [HX - 4, 17, -17], [HX + 2, 1.5, -0.5], 46]]);
  else if (t < D1) shot(t, [[COW - 0.6, [HX - 2, 12, -13], [CX, 1.8, CZ], 46], [D1, [HX - 1, 10, -11.5], [CX, 1.6, CZ], 46]]);
  else if (t < VERK - 0.6) shot(t, [[D1, [HX - 2, 10, -12], [CX, 1.8, CZ], 46], [VERK - 0.6, [HX - 1, 9, -11], [CX, 1.8, CZ], 46]]);
  else if (t < D2) shot(t, [[VERK - 0.6, [HX - 1, 9, -11], [CX + 0.5, 1.8, CZ + 1.5], 46], [VERK, [HX - 0.5, 10.5, -9], [FX - 1.2, 1.4, FZ - 1.5], 46], [D2, [HX - 0.2, 10.5, -8.5], [FX - 1.2, 1.4, FZ - 1.5], 46]]);
  else if (t < BOB - 0.3) shot(t, [[D2, [HX - 5, 13, -16], [HX - 7, 2, -2], 46], [BOB - 0.3, [HX - 7, 11, -14], [BCX + 1, 1, BCZ], 46]]);
  else if (t < ANK) shot(t, [[BOB - 0.3, [HX - 8, 9, -13], [BCX, 0.8, BCZ], 46], [ANK, [HX - 12, 9, -14], [BCX, 0.8, BCZ], 46]]);
  else if (t < ENDC) shot(t, [[ANK, [HX + 2.5, 7.5, -5.5], [HX + 4.6, 2.0, 4.8], 46], [ENDC, [HX + 3.0, 6.5, -4.0], [HX + 4.6, 2.0, 4.8], 44]]);
  else shot(t, [[ENDC, [HX - 6, 14, -24], [HX - 3, 2, -1], 50], [TOT, [HX - 16, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > LAND) camShake(t, LAND, 0.35, 0.7);
  if (t > VERK) camShake(t, VERK, 0.15, 0.5);
  // billboards
  tagSale.visible = t > PRICE && t < VERK; if (tagSale.visible) { tagSale.position.set(CX, 4.6, CZ); bill(tagSale); tagSale.scale.setScalar(0.6 * eob(clamp((t - PRICE) / 0.3))); }
  lawP.visible = t > VERK - 0.6 && t < D2 + 0.5; if (lawP.visible) { const k = ease(clamp((t - (VERK - 0.6)) / 0.6)); lawP.position.set(lerp(CX, FX, k), 3.2 + Math.sin(k * Math.PI) * 2.5, lerp(CZ, FZ, k)); bill(lawP); }
  stamp.visible = t > VERK && t < D2 + 0.6; if (stamp.visible) { stamp.position.set(FX, 2.3, FZ - 0.4); bill(stamp); stamp.scale.setScalar(t < VERK + 0.25 ? lerp(2.2, 1, eob(clamp((t - VERK) / 0.25))) : 1); }
  cal.scale.setScalar(t > F30 ? 1.4 * eob(clamp((t - F30) / 0.35)) : 0.001);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [BUY, 'VERKAUFT 🐄'], [CHEF, 'ZUGCHEFIN: KUH 🐄'], [VERK, 'VERKLAGT ⚖️'], [BOB, 'BOBBYCAR 🔴'], [KREIS, 'FÄHRT IM KREIS 🔁'], [F30, '30. FEBRUAR 📅']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>6</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, PRICE, D1, 'NEUE BESITZERIN', '🐄 Kuh · Kaufpreis 2,99 €', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, CHEF, VERK, 'ZUGCHEFIN', '🐄 mit Anwalt ⚖️', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, VERK, D2, 'KLAGE', '📠 gegen das Faxgerät', { cls: 'red', top: 340, right: 30 });
  o.chip(t, BOB, KREIS, 'ERSATZVERKEHR', '🔴 Bobbycar · 4 km/h', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, KREIS, ANK, 'STRECKE', '🔁 nur im Kreis', { cls: 'red', top: 340, right: 30 });
  o.chip(t, F30, ENDC, 'ANKUNFT', '📅 30. Februar', { cls: 'red', top: 340, right: 30 });
  if (t >= F30 + 0.8 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - F30 - 0.8) / 0.3)})">Wann kommt der Zug WIRKLICH? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 7</div>`);
  finishOverlay(t, o, [D1, VERK, D2, BOB - 0.3, ANK, ENDC], [LAND]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
