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


const bobAt = (t) => { const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2; return [bx, bz, rb]; };
const DX = HX - 15.4, DZ = 0, RX = DX - 0.1, PZ = -1.5; // donkey asleep on the track, passenger lies next to it (since Tag 9)
const MBX = RX - 2.8, MBZ = 2.6; // mailbox + house number
const SL_IN = D2 + 0.2, SL_ARR = WM + 0.2, SL_OUT = HEIL + 0.6;
const HOV = V(RX - 0.6, 4.4, PZ + 1.4);
function sleighAt(t) {
  if (t < SL_ARR) { const k = ease(clamp((t - SL_IN) / (SL_ARR - SL_IN))); return [V(lerp(RX - 34, HOV.x, k), lerp(16, HOV.y, k), lerp(PZ - 14, HOV.z, k)), 0.45 * (1 - k), -0.15 * (1 - k)]; }
  if (t < SL_OUT) return [V(HOV.x + Math.sin(t * 1.3) * 0.3, HOV.y + Math.sin(t * 2.1) * 0.18, HOV.z), 0, Math.sin(t * 1.7) * 0.05];
  const k = t - SL_OUT; return [V(HOV.x + 6 * k + 10 * k * k, HOV.y + 2 * k + 5 * k * k, HOV.z + 3 * k), -0.3, 0.2];
}
const DROP0 = UNART - 0.45, LAND = UNART;
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX - 8, 0, 0); sun.position.set(HX + 7, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, 0.12, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  cal.scale.setScalar(1.4); lawP.visible = false; stamp.visible = false; tagSale.visible = false; cowPuffs.forEach(s => s.visible = false); klPuffs.forEach(s => s.visible = false);
  holo.visible = false; holoPuffs.forEach(s => s.visible = false); akku.visible = false; dgStamp.visible = false; fallPuffs.forEach(s => s.visible = false);
  drawTV10(t); tvGlow.intensity = 1.2;
  // family on the sofa: cheers when the cow arrives in Munich
  const cheer = t > MUC - 0.1 && t < D2 + 0.5;
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1);
    if (cheer) { p.arms[0].rotation.set(-2.9 + Math.sin(t * 12 + i) * 0.2, 0, 0.3); p.arms[1].rotation.set(-2.9 - Math.sin(t * 12 + i) * 0.2, 0, -0.3); p.g.position.y += Math.abs(Math.sin(t * 9 + i)) * 0.15; } });
  stand(opa, HX + 5.2, 1.15, -Math.PI / 2 - 0.4); opa.head.rotation.x = 0.1;
  if (cheer) { opa.arms[0].rotation.set(-2.9, 0, 0.3); opa.arms[1].rotation.set(-2.9, 0, -0.3); opa.g.position.y = 0.05 + Math.abs(Math.sin(t * 8)) * 0.15; }
  remote.visible = true; remote.scale.setScalar(0.8); remote.position.set(HX + 2.4, 0.95, 3.45); remote.rotation.set(0, 0.4, 0); remote.userData.btn.material.color.set('#ff2a2a');
  rpk.rotation.z = 0;
  // cow is gone (Munich); Tag 9 leftovers
  cow.visible = false; law.visible = false; cowCap.visible = false; cowLight.intensity = 0; cowM.emissiveIntensity = 0;
  cable.visible = true; plug9.visible = true; plug9.position.set(SPX + 2.0, 0.1, SPZ - 0.6); plug9.rotation.set(0, 0.9, 0); if (cab9) cab9.visible = false;
  strip.visible = true; strip.position.set(SPX, 0.12, SPZ); strip.rotation.set(0, 0.3, 0); strip.userData.sw.material.color.set('#ff3a2a');
  spark9.forEach(s => s.visible = false); bat.visible = false; dust9.forEach(s => s.visible = false); eDust.forEach(s => s.visible = false);
  eWall.visible = false; eStubs.forEach(s => s.visible = true); burstE(99, 0, CZ);
  // bobby car keeps circling, empty
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const [bx, bz, rb] = bobAt(t); bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  // donkey asleep (tipped over) + Zzz + BITTE NICHT WECKEN
  donkey.visible = true; donkey.position.set(DX, 0, DZ); donkey.scale.setScalar(1.25); donkey.rotation.set(-Math.PI / 2 * 0.98, 0, 0); donkey.userData.head.rotation.set(0, 0, -0.2); donB.position.y = 0;
  strike.visible = false; donPuffs.forEach(s => s.visible = false); fallPuffs9.forEach(s => s.visible = false);
  zz.forEach((z, i) => { const k = ((t + 10) * 0.6 + i / 3) % 1; z.visible = true; z.position.set(DX + 1.3 + k * 0.8 + Math.sin(k * 6 + i) * 0.3, 0.8 + k * 3.2, DZ + 2.0 - k * 0.3); bill(z); z.scale.setScalar(0.5 + k * 0.9); z.material.opacity = 1 - k * k; });
  marz.visible = true; marz.position.set(DX - 0.4, 2.3, DZ + 1.2); bill(marz); marz.scale.setScalar(0.7);
  // passenger lies next to the donkey; now "lives" there
  const hit = t > LAND;
  stand(pax, RX, PZ, Math.PI / 2); pax.g.position.y = 0.2; pax.g.rotation.x = -Math.PI / 2; pax.g.scale.setScalar(0.9);
  if (t < LISTE - 0.3) { pax.arms[0].rotation.set(-0.3, 0, 0.3); pax.arms[1].rotation.set(-0.3, 0, -0.3); pax.head.rotation.z = Math.sin(t * 3) * 0.15; if (t > WOHNT - 0.2 && t < D1) { pax.arms[1].rotation.set(-1.5 + Math.sin(t * 12) * 0.5, 0, -0.3); } }
  else if (!hit) { pax.head.rotation.x = -0.6; pax.arms[0].rotation.set(-1.6, 0, 0.3); pax.arms[1].rotation.set(-1.6, 0, -0.3); }
  else { pax.arms[0].rotation.set(-3.0, 0, 0.9); pax.arms[1].rotation.set(-3.0, 0, -0.9); pax.legs.rotation.x = Math.sin(t * 20) * 0.08 * Math.max(0, 1 - (t - LAND)); pax.head.rotation.z = Math.sin(t * 4) * 0.2; }
  mini.position.set(RX + 1.1, 0.1, PZ - 0.9); mini.rotation.set(0, 0.3, 0.3);
  placeTrain(0.9);
  // home: doormat + mailbox + house number pop in
  const hk = eob(clamp((t - (WOHNT - 0.15)) / 0.35));
  home10.visible = t > WOHNT - 0.15; home10.position.set(MBX, 0, MBZ); home10.rotation.set(0, Math.PI + 0.35, 0); home10.scale.setScalar(Math.max(0.001, hk));
  doormat.visible = t > GLEIS - 0.2; doormat.position.set(RX, 0.03, PZ); doormat.rotation.set(-Math.PI / 2, 0, 0); doormat.scale.setScalar(Math.max(0.001, eob(clamp((t - GLEIS + 0.2) / 0.3))) * 1.6);
  homePuffs.forEach(s => s.visible = false); if (t > WOHNT - 0.15) puff(homePuffs, t, WOHNT - 0.15, V(MBX, 0.6, MBZ), 2);
  // sleigh with Santa
  const [sp, sr, sz] = sleighAt(t); sleigh.visible = t > SL_IN && t < SL_OUT + 3; sleigh.position.copy(sp); sleigh.rotation.set(0, 0, sz + sr * 0.3); sleigh.scale.setScalar(1.1);
  santa.arms.forEach(a => a.rotation.set(0, 0, 0)); santa.head.rotation.set(0, 0, 0);
  if (t > SL_ARR && t < SL_OUT) { santa.head.rotation.set(0.5, 0, 0); santa.arms[0].rotation.set(-1.6, 0, 0.2); if (t > SIE - 0.2) santa.arms[1].rotation.set(-2.0, 0, -0.2); if (t > DROP0 - 0.2 && t < DROP0 + 0.4) santa.arms[0].rotation.set(-2.6, 0, 0.2); }
  else if (t >= SL_OUT) { santa.arms[0].rotation.set(-2.9 + Math.sin(t * 12) * 0.3, 0, 0.3); }
  sleighTrail.forEach(s => s.visible = false); if (sleigh.visible) { const st = t < SL_ARR ? Math.floor((t - SL_IN) * 4) / 4 + SL_IN : t > SL_OUT ? Math.floor((t - SL_OUT) * 4) / 4 + SL_OUT : -9; if (st > 0) puff(sleighTrail, t, st, V(sp.x - 1.8, sp.y + 0.6, sp.z), 1.0); }
  // the list
  list10.visible = t > SIE - 0.15 && t < HEIL; if (list10.visible) { list10.position.set(HOV.x + 1.4, HOV.y - 1.7, HOV.z - 0.9); bill(list10); list10.scale.setScalar(1.15 * eob(clamp((t - SIE + 0.15) / 0.35))); }
  // coal drops on him
  coal.visible = t > DROP0; coalPuffs.forEach(s => s.visible = false);
  if (coal.visible) { const k = clamp((t - DROP0) / (LAND - DROP0)); const s0 = sleighAt(DROP0)[0];
    coal.position.set(lerp(s0.x, RX, k), lerp(s0.y + 0.3, 0.62, k * k), lerp(s0.z, PZ, k)); coal.rotation.set(k * 3, k * 2, 0.3); coal.scale.set(1.2, 0.85, 1);
    if (hit) { coal.position.set(RX, 0.62, PZ); coal.rotation.set(3, 2, 0.3); const sq = Math.max(0, 1 - (t - LAND) * 4); coal.scale.set(1.2 * (1 + 0.15 * sq), 0.85 * (1 - 0.2 * sq), 1); puff(coalPuffs, t, LAND, V(RX, 0.5, PZ), 2.2); } }
  unStamp.visible = t > UNART && t < ENDC + 0.3; if (unStamp.visible) { unStamp.position.set(RX + 1.5, 1.7, PZ - 1.6); bill(unStamp); const k = clamp((t - UNART) / 0.22); unStamp.scale.setScalar(lerp(2.2, 1, ease(k))); unStamp.rotateZ(-0.12); }
  cal10.visible = t > HEIL - 0.1; if (cal10.visible) { cal10.position.set(RX - 2.3, 2.1, PZ - 0.6); bill(cal10); cal10.scale.setScalar(0.85 * eob(clamp((t - HEIL + 0.1) / 0.35)) * (t > NJ ? 1 + 0.1 * Math.abs(Math.sin((t - NJ) * 7)) * Math.max(0, 1 - (t - NJ)) : 1)); }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false); if (t > MUC && t < MUC + 2.2) doSpout(t, MUC, V(wx + 2.6, 4.8, 0));
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  if (t < D1) shot(t, [[0, [RX - 6.5, 8.5, PZ - 9.5], [RX + 0.2, 1.0, PZ - 0.6], 46], [D1, [RX - 4.5, 6.5, PZ - 7.2], [RX - 0.3, 1.2, PZ - 1.0], 46]]);
  else if (t < D2) shot(t, [[D1, [HX - 2.8, 8, -4.2], [HX + 5.4, 1.5, -3.7], 46], [D2, [HX - 1.8, 7.2, -4.0], [HX + 5.4, 1.6, -3.7], 44]]);
  else if (t < SL_ARR) shot(t, [[D2, [RX - 9, 5, PZ - 13], [RX - 4, 5, PZ - 2], 52], [SL_ARR, [RX - 6, 5.5, PZ - 12.5], [RX - 0.5, 3.0, PZ], 52]]);
  else if (t < ANK) shot(t, [[SL_ARR, [RX - 6, 5.5, PZ - 12.5], [RX - 0.5, 3.0, PZ], 52], [LISTE, [RX - 5, 5.5, PZ - 11.5], [RX, 2.6, PZ], 52], [ANK, [RX - 4.5, 5.2, PZ - 10], [RX, 1.8, PZ], 50]]);
  else if (t < ENDC) shot(t, [[ANK, [RX - 4.5, 5.2, PZ - 10], [RX, 1.8, PZ], 50], [ENDC, [RX - 5.5, 6.5, PZ - 9.5], [RX - 0.6, 2.0, PZ - 1.2], 50]]);
  else shot(t, [[ENDC, [RX - 6, 9, PZ - 12], [RX, 1, PZ], 50], [TOT, [HX - 22, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > LAND) camShake(t, LAND, 0.3, 0.7);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'WOHNT AM GLEIS 🏠'], [MUC, 'KUH IN MÜNCHEN 🐄'], [WM, 'KOMMT PER SCHLITTEN 🎅'], [UNART, 'FAHRGAST UNARTIG ⛔'], [HEIL, 'HEILIGABEND 2027 🎄']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>10</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, WOHNT, D1, 'ADRESSE', '🏠 Gleis 4 ½', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, MUC, ALLEIN, 'KUH', '🐄 in München', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, ALLEIN, D2 + 0.4, 'FAHRGAST', '❌ nicht dabei', { cls: 'red', top: 340, right: 30 });
  o.chip(t, WM, UNART, 'ZUG 404', '🎅 per Schlitten', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, UNART, ANK, 'GESCHENK', '🪨 1 Kohle', { cls: 'red', top: 340, right: 30 });
  o.chip(t, HEIL, ENDC, 'ANKUNFT', '🎄 24.12.2027', { cls: 'red', top: 340, right: 30 });
  if (t >= NJ + 0.3 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - NJ - 0.3) / 0.3)})">Artig oder unartig? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 11</div>`);
  finishOverlay(t, o, [D1, D2, ENDC], [LAND]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
