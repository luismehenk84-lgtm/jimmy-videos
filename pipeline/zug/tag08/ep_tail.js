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

const HSTOP = HX - 13, HX0 = HX + 58, H0 = HOLO - 0.5, H1 = NICHT + 0.7, OFF = LADE + 0.9;
const holoX = (t) => { const k = clamp((t - H0) / (H1 - H0)); return lerp(HX0, HSTOP, 1 - Math.pow(1 - k, 3)); };
const J0 = EIN - 0.9, J1 = J0 + 0.8, LIEX = HSTOP + 0.6, LIEZ = 0.6;
const bobAt = (t) => { const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2; return [bx, bz, rb]; };
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false; sheets.forEach(s => s.visible = false); fSmoke.forEach(s => s.visible = false); pwPuffs.forEach(s => s.visible = false);
  sun.target.position.set(HX, 0, 0); sun.position.set(HX + 15, 40, -25);
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  pw.visible = true; pw.position.set(PWX, 0.15, 0); pw.scale.set(1, 0.12, 1); pw.rotation.set(0.05, 0, -0.1); pwM.color.copy(WETC); pwEndM.color.copy(WETC);
  balls.forEach((b, i) => { b.visible = true; const p = BALLP[i][0]; b.position.set(p.x, p.y, p.z); b.rotation.set(i, i * 2, 0); });
  cal.scale.setScalar(1.4); lawP.visible = false; stamp.visible = false; tagSale.visible = false; cowPuffs.forEach(s => s.visible = false); klPuffs.forEach(s => s.visible = false);
  drawTV8(t); tvGlow.intensity = 1.2;
  // family + opa
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); });
  famP[0].arms[0].rotation.set(-1.0, 0, 0);
  if (t > HOLO && t < OFF) famP.forEach(p => p.head.rotation.y = 0.5);
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI);
  // remote: pops out of parcel 404, flies into opa's hand, opa presses the button
  const rp0 = V(RPX, 1.3, RPZ), rpUp = V(RPX, 3.2, RPZ - 0.3), rpHand = V(HX + 2.25, 1.75, 2.75);
  remote.visible = t > FERN - 0.25; remote.scale.setScalar(t < D1 + 0.6 ? 1.6 : 0.8);
  if (t < FERN - 0.25) {} else if (t < FERN + 0.3) { const k = eob((t - FERN + 0.25) / 0.55); remote.position.lerpVectors(rp0, rpUp, k); remote.rotation.set(-0.5, t * 2, 0); }
  else if (t < D1 + 0.3) { remote.position.copy(rpUp); remote.position.y += Math.sin(t * 4) * 0.12; remote.rotation.set(-0.6, (FERN + 0.3) * 2 + (t - FERN - 0.3) * 1.5, 0.1); }
  else if (t < D1 + 0.9) { const k = ease((t - D1 - 0.3) / 0.6); remote.position.lerpVectors(rpUp, rpHand, k); remote.position.y += Math.sin(k * Math.PI) * 1.2; remote.rotation.set(-0.6 + k * 0.2, lerp(2, Math.PI, k), 0); }
  else { remote.position.copy(rpHand); remote.rotation.set(-0.4, Math.PI, 0); opa.arms[0].rotation.set(-1.5, 0, 0.2); }
  remote.userData.btn.material.color.set(t > HOLO - 0.6 && t < HOLO - 0.2 ? '#ffffff' : '#ff2a2a');
  rpk.rotation.z = t > PAKW && t < FERN - 0.2 ? Math.sin(t * 30) * 0.06 : 0;
  // cow = Zugchefin, eats the charging cable
  cow.visible = true; cow.position.set(CX, 0, CZ); cow.rotation.set(0, Math.PI * 0.75, 0); cow.scale.setScalar(1.15); law.visible = true; law.children[law.children.length - 1].visible = false; cowCap.visible = true; cowCap.scale.setScalar(1);
  cable.visible = t > LADE - 0.2; if (t > KUH) cow.position.y = Math.abs(Math.sin(t * 9)) * 0.06;
  // bobby car keeps circling; passenger jumps into the hologram and falls through
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const [bx, bz, rb] = bobAt(t); bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  const fx = Math.cos(rb), fz = -Math.sin(rb);
  pax.g.visible = true; pax.g.scale.setScalar(0.9);
  if (t < J0) { sit(pax, bx - fx * 0.2, 0.62, bz - fz * 0.2, rb + Math.PI / 2); pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25); pax.head.rotation.z = Math.sin(t * 6) * 0.15;
    mini.position.set(pax.g.position.x + fx * 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, pax.g.position.z + fz * 0.5); mini.rotation.set(0, rb, 0); }
  else { const [jx, jz] = bobAt(J0); const k = clamp((t - J0) / 0.8);
    const inX = HSTOP + 0.3, inZ = 0.2, floorY = 0.85;
    if (t < J1) { stand(pax, lerp(jx, inX, k), lerp(jz, inZ, k), Math.PI / 2); pax.g.position.y = lerp(0.3, floorY, k) + Math.sin(k * Math.PI) * 2.2; pax.arms[0].rotation.set(-2.8, 0, 0.3); pax.arms[1].rotation.set(-2.8, 0, -0.3); pax.legs.rotation.x = -0.5 * Math.sin(k * Math.PI); }
    else if (t < DURCH) { stand(pax, inX, inZ, -Math.PI / 2 + 0.6); pax.g.position.y = floorY; pax.arms[0].rotation.set(-2.9, 0, 0.4); pax.arms[1].rotation.set(-0.3, 0, -0.2); }
    else { const kk = clamp((t - DURCH) / 0.35); stand(pax, lerp(inX, LIEX, kk), lerp(inZ, LIEZ, kk), 0.4); pax.g.position.y = lerp(floorY, 0.2, kk * kk); pax.g.rotation.x = -Math.PI / 2 * kk; pax.arms[0].rotation.set(-3.0, 0, 0.5); pax.arms[1].rotation.set(-3.0, 0, -0.5); pax.head.rotation.z = t > DURCH + 0.5 ? Math.sin(t * 5) * 0.2 : 0; }
    pax.g.scale.setScalar(0.9);
    if (t < DURCH) { mini.position.set(pax.g.position.x + 0.4, pax.g.position.y + 2.0, pax.g.position.z); mini.rotation.set(0, 0, 0); }
    else { const kk = clamp((t - DURCH) / 0.5); mini.position.set(LIEX + 1.3, lerp(pax.g.position.y + 2.0, 0.1, kk * kk), LIEZ - 0.6); mini.rotation.set(0, 0.6, kk * 0.3); } }
  placeTrain(0.9);
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false); const hxNow = holoX(t); if (t > H0 && hxNow - 5.5 < wx + 5 && t < H1 + 1.2) doSpout(t, H0 + 0.6, V(wx + 2.6, 4.8, 0));
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // hologram train
  holo.visible = t > H0 && (t < LADE + 0.2 || (t < OFF && Math.sin(t * 70) > 0.1)); holo.position.set(hxNow, 0, 0);
  holoM.opacity = 0.17 * (0.8 + 0.2 * Math.sin(t * 37)) * (t > ANK ? 0.6 + 0.4 * Math.abs(Math.sin(t * 23)) : 1); holo.position.x += ((t * 7) % 1 < 0.06) ? 0.25 : 0;
  holoPuffs.forEach(s => s.visible = false); if (t > OFF) puff(holoPuffs, t, OFF, V(HSTOP + 8, 2, 0), 5);
  akku.visible = t > ANK + 0.3 && t < OFF + 0.3; if (akku.visible) { akku.position.set(HSTOP + 2, 6.6, 0); bill(akku); akku.scale.setScalar(eob(clamp((t - ANK - 0.3) / 0.3))); }
  dgStamp.visible = t > DURCH + 0.3 && t < ANK + 0.4; if (dgStamp.visible) { dgStamp.position.set(LIEX - 0.5, 4.0, LIEZ - 3.6); bill(dgStamp); dgStamp.scale.setScalar(eob(clamp((t - DURCH - 0.3) / 0.25))); }
  fallPuffs.forEach(s => s.visible = false); if (t > DURCH + 0.3) puff(fallPuffs, t, DURCH + 0.3, V(LIEX, 0.3, LIEZ - 0.8), 1.6);
  // camera
  if (t < FERN - 1.2) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [FERN - 1.2, [HX - 4, 15, -15], [HX + 1.5, 1.5, 0.5], 46]]);
  else if (t < D1 + 1.0) shot(t, [[FERN - 1.2, [RPX + 3.0, 9.0, RPZ - 6.5], [RPX, 1.8, RPZ], 46], [D1 + 1.0, [RPX + 3.6, 9.5, RPZ - 7.0], [RPX + 0.8, 1.8, RPZ], 46]]);
  else if (t < J0) shot(t, [[D1 + 1.0, [HX + 10, 22, -27], [HX + 2, 1.5, 0], 50], [J0, [HX - 2, 20, -27], [HX - 9, 1.5, 0], 50]]);
  else if (t < ANK) shot(t, [[J0, [HX - 27, 13, -21], [HX - 12, 1.2, -1.2], 46], [ANK, [HX - 26, 11.5, -19], [HX - 12.5, 0.8, -0.4], 46]]);
  else if (t < KUH - 0.6) shot(t, [[ANK, [HX - 8, 20, -24], [HX - 5, 2.5, 0], 50], [KUH - 0.6, [HX - 6, 18, -22], [HX - 3, 2.5, 0], 50]]);
  else if (t < ENDC) shot(t, [[KUH - 0.6, [CX - 5.5, 8.5, CZ - 6.5], [CX - 0.2, 1.0, CZ - 0.2], 46], [ENDC, [CX - 5.0, 8.0, CZ - 6.0], [CX - 0.2, 1.0, CZ - 0.2], 46]]);
  else shot(t, [[ENDC, [HX - 6, 14, -24], [HX - 3, 3, -1], 50], [TOT, [HX - 16, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > DURCH) camShake(t, DURCH + 0.3, 0.2, 0.6);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [FERN, 'FERNBEDIENUNG 📺'], [HOLO, 'HOLOGRAMM ✨'], [DURCH, 'DURCHGEFALLEN 🫠'], [ANK + 0.3, 'AKKU 1 % 🪫'], [KUH, 'KABEL IN DER KUH 🐄']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>8</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, FERN, D1 + 0.9, 'INHALT PAKET 404', '📺 1 Fernbedienung', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, HOLO, NICHT, 'ZUG 404', '✨ als Hologramm', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, NICHT, EIN, 'BITTE', '🚫 nicht einsteigen', { cls: 'red', top: 340, right: 30 });
  o.chip(t, EIN, DURCH, 'FAHRGAST', '✅ eingestiegen', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, DURCH, ANK, 'FAHRGAST', '🫠 durchgefallen', { cls: 'red', top: 340, right: 30 });
  o.chip(t, LADE, KUH, 'ANKUNFT', '🔌 wenn Ladekabel da', { cls: 'red', top: 340, right: 30 });
  o.chip(t, KUH, ENDC, 'LADEKABEL', '🐄 von der Kuh gegessen', { cls: 'red', top: 340, right: 30 });
  if (t >= KUH + 0.4 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - KUH - 0.4) / 0.3)})">Hast DU ein Ladekabel? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 9</div>`);
  finishOverlay(t, o, [FERN - 1.2, D1 + 1.0, J0, ANK, KUH - 0.6, ENDC], [DURCH + 0.3]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
