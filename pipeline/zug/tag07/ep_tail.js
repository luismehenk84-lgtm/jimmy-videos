// ================= FRAME =================
const WXF = HX - 2.5;
const BALLP = balls.map((b, i) => [V(FX - 0.3 + (rnd(i + 80) - 0.5) * 2.2, 0.18 + rnd(i + 81) * 0.25 + (i > 13 ? 0.22 : 0), FZ - 1.3 + (rnd(i + 82) - 0.5) * 1.6), 0.55 + rnd(i + 83) * 0.25]);
const WETC = new THREE.Color('#a9b9c6');
const bill = (o) => o.quaternion.copy(camera.quaternion);
const OPEN = NPK - 1;
const fallT = (i) => PAK - 0.7 + i * 0.04, moveT = (i) => NACHB + 0.15 + i * 0.055;
const WV = [V(-2.2, 3.6, -1.4), V(-1.0, 4.2, -2.4), V(-2.8, 3.0, 0.4)];
function placeParcels(t) {
  parcels.forEach((g, i) => { const [pp, pr] = PILE[i], [tp, tr] = TOWER[i]; const f0 = fallT(i), m0 = moveT(i);
    g.visible = t > f0; if (!g.visible) return; g.scale.setScalar(1);
    if (t < f0 + 0.5) { const k = (t - f0) / 0.5; g.position.set(pp.x, lerp(16, pp.y, k * k), pp.z); g.rotation.set(k * 1.5, pr + k * 2, 0); }
    else if (t < m0) { g.position.copy(pp); g.rotation.set(0, pr, 0); if (t < f0 + 0.62) g.scale.set(1.12, 0.85, 1.12); }
    else if (t < m0 + 0.6) { const k = ease((t - m0) / 0.6); g.position.set(lerp(pp.x, tp.x, k), lerp(pp.y, tp.y, k) + Math.sin(k * Math.PI) * 4.5, lerp(pp.z, tp.z, k)); g.rotation.set(0, lerp(pr, tr, k) + k * 6.28, 0); }
    else { g.position.copy(tp); g.rotation.set(0, tr, 0); const wob = t > WAL + 0.15 ? Math.sin(t * 7 + i) * 0.03 : 0; g.rotation.z = wob; }
    g.userData.lid.visible = !(i === OPEN && t > AUF);
  });
  // opened parcel: wheels + bolts pop out
  const p0 = PILE[OPEN][0]; const kk = t - AUF;
  pkWheels.forEach((wg, k) => { wg.visible = kk > 0; if (!wg.visible) return; const v = WV[k]; const tl = (v.y + Math.sqrt(v.y * v.y + 4 * 4.9 * (p0.y + 0.4 - 0.34))) / 9.8; const q = Math.min(kk, tl);
    wg.position.set(p0.x + v.x * q + (kk > tl ? v.x * 0.3 * Math.min(1, kk - tl) : 0), Math.max(0.34, p0.y + 0.4 + v.y * q - 4.9 * q * q), p0.z + v.z * q); wg.rotation.set(0, k, -kk * 5 * (kk < tl + 1 ? 1 : 0)); });
  bolts.forEach((b, k) => { b.visible = kk > 0; if (!b.visible) return; const a = rnd(k + 500) * 6.28, sp = 1 + rnd(k + 501) * 1.5, vy = 3 + rnd(k + 502) * 2; const tl = (vy + Math.sqrt(vy * vy + 4 * 4.9 * (p0.y + 0.4))) / 9.8, q = Math.min(kk, tl);
    b.position.set(p0.x + Math.cos(a) * sp * q, Math.max(0.05, p0.y + 0.4 + vy * q - 4.9 * q * q), p0.z + Math.sin(a) * sp * q); b.rotation.set(kk * 9, k, kk < tl ? kk * 7 : Math.PI / 2); });
}
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX, 0, 0); sun.position.set(HX + 15, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  // leftovers: soggy paper wagon 7 (now under the parcel pile), paper balls, calendar 30. Februar
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, t > PAK ? 0.12 : 0.38, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  cal.scale.setScalar(1.4); lawP.visible = false; stamp.visible = false; tagSale.visible = false; cowPuffs.forEach(s => s.visible = false); klPuffs.forEach(s => s.visible = false);
  drawTV7(t); tvGlow.intensity = 1.2;
  // family + opa
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); });
  famP[0].arms[0].rotation.set(-1.0, 0, 0);
  if (t > PAK && t < D2) famP.forEach(p => p.head.rotation.y = -0.7);
  if (t > NACHB && t < ANK) famP.forEach(p => p.head.rotation.y = 0.6);
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI);
  if (t > DIENST && t < DIENST + 1.4) { opa.head.rotation.y = 0.9; opa.arms[0].rotation.set(-2.4, 0, 0.3); }
  // cow = Zugchefin with lawyer, stays in the living room
  cow.visible = true; cow.position.set(CX, 0, CZ); cow.rotation.set(0, Math.PI * 0.75, 0); cow.scale.setScalar(1.15); law.visible = true; law.children[law.children.length - 1].visible = !((t > D1 && t < D2) || (t > HEILIG - 0.3 && t < ENDC)); cowCap.visible = true; cowCap.scale.setScalar(1);
  if (t > POST && t < POST + 0.5) cow.position.y = Math.sin((t - POST) / 0.5 * Math.PI) * 0.35;
  // passenger circles on the bobby car outside, with the 1:87 model
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2;
  bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  const fx = Math.cos(rb), fz = -Math.sin(rb); sit(pax, bx - fx * 0.2, 0.62, bz - fz * 0.2, rb + Math.PI / 2); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25); pax.head.rotation.z = Math.sin(t * 6) * 0.15;
  mini.position.set(pax.g.position.x + fx * 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, pax.g.position.z + fz * 0.5); mini.rotation.set(0, rb + Math.PI / 2 - Math.PI / 2, 0); placeTrain(0.9);
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // parcels
  placeParcels(t);
  pkPuffs.forEach(s => s.visible = false); if (t > PAK - 0.2) puff(pkPuffs, t, PAK - 0.2, V(PKX, 0.6, PKZ), 2.6);
  towPuffs.forEach(s => s.visible = false); if (t > moveT(NPK - 1) + 0.6) puff(towPuffs, t, moveT(NPK - 1) + 0.6, V(wx - 0.3, 9.5, 0), 1.8);
  spout.forEach(s => s.visible = false); if (t > WAL + 0.15 && t < HEILIG + 1.2) doSpout(t, WAL + 0.15, V(wx + 2.6, 4.8, 0));
  // card, shop sign, hat
  card.visible = t > NICHT && t < NACHB + 0.4; if (card.visible) { card.position.set(BCX, 3.6, BCZ + 0.3); bill(card); card.scale.setScalar(0.8 * eob(clamp((t - NICHT) / 0.3))); }
  shop.visible = t > DIENST - 0.5; if (shop.visible) { shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.8 * eob(clamp((t - DIENST + 0.5) / 0.3))); }
  hat.visible = t > HEILIG; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(t > HEILIG ? 1.1 * eob(clamp((t - HEILIG) / 0.35)) : 0.01);
  // camera
  if (t < POST - 0.6) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [POST - 0.6, [HX - 4, 17, -17], [HX + 2, 1.5, -0.5], 46]]);
  else if (t < D1) shot(t, [[POST - 0.6, [HX - 1, 10, -12.5], [HX + 4.2, 1.6, -2.4], 46], [D1, [HX - 0.5, 9, -11.5], [HX + 4.2, 1.6, -2.4], 46]]);
  else if (t < D2) shot(t, [[D1, [HX + 0.5, 12, -11], [PKX - 0.5, 1.6, PKZ - 0.5], 46], [D2, [HX + 0.5, 10.5, -9.5], [PKX - 0.8, 1.3, PKZ - 0.5], 46]]);
  else if (t < NACHB - 0.2) shot(t, [[D2, [HX - 8, 9.5, -13], [BCX, 2.4, BCZ], 46], [NACHB - 0.2, [HX - 11, 9, -14], [BCX, 2.8, BCZ], 46]]);
  else if (t < HEILIG - 0.3) shot(t, [[NACHB - 0.2, [HX - 2, 17, -19], [HX, 4, 0.5], 46], [HEILIG - 0.3, [HX - 3, 15, -16.5], [wx, 5, 0], 46]]);
  else if (t < ENDC) shot(t, [[HEILIG - 0.3, [wx + 9, 12.5, -14.5], [wx + 3.2, 5.0, 0], 46], [ENDC, [wx + 9.5, 11.5, -13], [wx + 3.6, 4.6, 0], 46]]);
  else shot(t, [[ENDC, [HX - 6, 14, -24], [HX - 3, 3, -1], 50], [TOT, [HX - 16, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > PAK - 0.2) camShake(t, PAK - 0.2, 0.25, 1.2);
  if (t > moveT(NPK - 1) + 0.6) camShake(t, moveT(NPK - 1) + 0.6, 0.2, 0.5);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [POST, 'PER POST 📦'], [PAK, '404 PAKETE 📦'], [AUF, 'OHNE ANLEITUNG ❌'], [NICHT, 'NICHT ANGETROFFEN 🚪'], [WAL, 'BEIM WAL 🐋'], [HEILIG, 'HEILIGABEND 🎄']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>7</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, POST, D1, 'ZUGCHEFIN ENTSCHEIDET', '📦 Zug kommt per Post', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, PAK, AUF, 'LIEFERUNG', '📦 404 Pakete', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, AUF, D2, 'AUFBAUANLEITUNG', '❌ liegt nicht bei', { cls: 'red', top: 340, right: 30 });
  o.chip(t, NICHT, WAL, 'ZUSTELLUNG', '🚪 nicht angetroffen', { cls: 'red', top: 340, right: 30 });
  o.chip(t, WAL, HEILIG, 'ABGEGEBEN BEIM', '🐋 Nachbarn: Wal', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, HEILIG, ENDC, 'ANKUNFT', '🎄 Heiligabend · nur dienstags', { cls: 'red', top: 340, right: 30 });
  if (t >= HEILIG + 0.8 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - HEILIG - 0.8) / 0.3)})">Holst DU ihn beim Wal ab? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 8</div>`);
  finishOverlay(t, o, [POST - 0.6, D1, D2, NACHB - 0.2, HEILIG - 0.3, ENDC], [PAK - 0.2]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
