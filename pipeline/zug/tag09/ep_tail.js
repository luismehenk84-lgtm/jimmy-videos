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


const LIEX = HX - 12.4, LIEZ = 0.6; // passenger lies here since Tag 8
const bobAt = (t) => { const a = t * 1.5 + 2; const bx = BCX + Math.cos(a) * BCR, bz = BCZ + Math.sin(a) * BCR, rb = -a - Math.PI / 2; return [bx, bz, rb]; };
const SOCK = V(SPX - 0.334, 0.33, SPZ + 0.103), HAND = V(HX + 5.0, 1.15, 0.45);
const UNP = FAEHRT + 0.12, WB = FAEHRT + 0.26;
const cowAt = (t) => { if (t < FAEHRT) return [CX, t > STECK && t < GEL ? Math.abs(Math.sin(t * 25)) * 0.04 : 0, CZ]; const k = t - FAEHRT; const x = CX + 4 * k + 14 * k * k; return [x, Math.abs(Math.sin(k * 13)) * 0.18, lerp(CZ, 0, clamp((x - HX - 8) / 6))]; };
const DX = HX - 15.4, DZ = 0, DON0 = ESEL - 0.35, RIDE0 = ESEL + 0.25, RIDE1 = RIDE0 + 0.7, TIP0 = SCHL - 0.3, TIP1 = TIP0 + 0.45;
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
  holo.visible = false; holoPuffs.forEach(s => s.visible = false); akku.visible = false; dgStamp.visible = false; fallPuffs.forEach(s => s.visible = false);
  drawTV9(t); tvGlow.intensity = 1.2;
  // family on the sofa, heads turn to the cow
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); if (t > STECK) p.head.rotation.y = t > WB ? 0.1 : 0.35; });
  // opa plugs the cow in
  stand(opa, HX + 5.2, 1.15, Math.PI); opa.head.rotation.x = 0.35;
  if (t < STECK + 0.2) opa.arms[0].rotation.set(-1.3, 0, 0.1); else if (t < FAEHRT) { opa.arms[0].rotation.set(-2.9, 0, 0.2); opa.arms[1].rotation.set(-2.9, 0, -0.2); opa.g.position.y = 0.05 + Math.abs(Math.sin(t * 6)) * 0.12; }
  else { opa.head.rotation.y = -0.9; opa.arms[0].rotation.set(-1.4, 0, 0.6); }
  remote.visible = true; remote.scale.setScalar(0.8); remote.position.set(HX + 2.4, 0.95, 3.45); remote.rotation.set(0, 0.4, 0); remote.userData.btn.material.color.set('#ff2a2a');
  rpk.rotation.z = 0;
  // cow = Zugchefin, charges, drives off through the east wall
  const [cx, cy, cz] = cowAt(t); cow.visible = cx < HX + 220; cow.position.set(cx, cy, cz); cow.rotation.set(0, 0, t > FAEHRT ? -0.06 : 0); cow.scale.setScalar(1.15); law.visible = true; law.children[law.children.length - 1].visible = false; cowCap.visible = true; cowCap.scale.setScalar(1);
  const chg = t < STECK ? 0 : t < GEL ? (0.15 + 0.35 * clamp((t - STECK) / (GEL - STECK))) * (0.6 + 0.4 * Math.abs(Math.sin(t * 9))) : 0.75 + 0.15 * Math.sin(t * 20);
  cowM.emissive.set('#ffd21a'); cowM.emissiveIntensity = chg; cowLight.intensity = chg * 6; cowLight.position.set(cx, 2.6, cz);
  const mouth = V(cx + 1.70, cy + 1.52, cz);
  cable.visible = t > UNP; plug9.visible = t < UNP + 0.5; strip.visible = true; strip.position.set(SPX, 0.12, SPZ); strip.rotation.set(0, 0.3, 0);
  strip.userData.sw.material.color.set(t > STECK && t < UNP ? '#ffd21a' : '#ff3a2a');
  let pp;
  if (t < STECK - 0.45) pp = HAND.clone(); else if (t < STECK - 0.05) { const k = ease((t - STECK + 0.45) / 0.4); pp = V(lerp(HAND.x, SOCK.x, k), lerp(HAND.y, SOCK.y + 0.25, k) + Math.sin(k * Math.PI) * 0.4, lerp(HAND.z, SOCK.z, k)); }
  else if (t < UNP) pp = V(SOCK.x, SOCK.y + 0.25, SOCK.z); else { const k = t - UNP; pp = V(SOCK.x + 5 * k, SOCK.y + 0.25 + 3 * k - 4.9 * k * k, SOCK.z - 1.5 * k); strip.position.y = 0.12 + Math.max(0, 1.5 * k - 4.9 * k * k); strip.rotation.z = k < 0.4 ? -k * 3 : 0; }
  plug9.position.copy(pp); plug9.rotation.set(0, 0.3, t < STECK - 0.45 ? 0 : -Math.PI / 2);
  if (t < UNP) setCable9(mouth, V(pp.x, pp.y + 0.12, pp.z), t < FAEHRT ? 0.9 : 0.1); else if (cab9) cab9.visible = false;
  if (cab9 && t < UNP) cab9.visible = true;
  spark9.forEach(s => s.visible = false); if (t > STECK && t < UNP) puff(spark9, t, STECK - 0.05, V(SOCK.x, 0.6, SOCK.z), 1.2); else if (t > UNP) puff(spark9, t, UNP, V(SOCK.x, 0.6, SOCK.z), 1.6);
  bat.visible = t > STECK - 0.05 && t < FAEHRT + 0.25; if (bat.visible) { drawBat(Math.max(1, Math.round(clamp((t - STECK) / (GEL - STECK)) * 100))); bat.position.set(CX + 0.2, 3.7 + (t > FAEHRT ? (t - FAEHRT) * 6 : 0), CZ + 0.3); bill(bat); bat.scale.setScalar(0.55 * eob(clamp((t - STECK + 0.05) / 0.3)) * (t > GEL ? 1 + 0.12 * Math.abs(Math.sin((t - GEL) * 8)) * Math.max(0, 1 - (t - GEL)) : 1)); }
  // east wall breaks
  eWall.visible = t < WB; eStubs.forEach(s => s.visible = t >= WB); burstE(t, WB, CZ);
  eDust.forEach(s => s.visible = false); if (t > WB) puff(eDust, t, WB, V(HX + 7.5, 1.2, CZ), 3);
  dust9.forEach(s => s.visible = false); if (t > FAEHRT + 0.5) puff(dust9, t, FAEHRT + 0.5, V(cowAt(FAEHRT + 0.5)[0] - 1.5, 0.5, 0), 2.2);
  // bobby car keeps circling, empty
  bobby.visible = true; ring.visible = true; bobPuffs.forEach(s => s.visible = false); bobby.scale.setScalar(1);
  const [bx, bz, rb] = bobAt(t); bobby.position.set(bx, Math.abs(Math.sin(t * 14)) * 0.03, bz); bobby.rotation.set(0, rb, 0);
  // passenger: lying -> waves -> gets up -> rides the donkey -> donkey falls asleep, he falls off
  pax.g.visible = true;
  const RX = DX - 0.1, RY = 1.22;
  if (t < D2 + 0.3) { stand(pax, LIEX, LIEZ, 0.4); pax.g.position.y = 0.2; pax.g.rotation.x = -Math.PI / 2; pax.arms[0].rotation.set(-3.0, 0, 0.5); pax.arms[1].rotation.set(-3.0, 0, -0.5); pax.head.rotation.z = Math.sin(t * 5) * 0.2;
    if (t > OHNE - 0.3) { pax.arms[0].rotation.set(-1.6 + Math.sin(t * 14) * 0.5, 0, 0.3); pax.head.rotation.x = -0.5; }
    mini.position.set(LIEX + 1.3, 0.1, LIEZ - 0.6); mini.rotation.set(0, 0.6, 0.3); }
  else if (t < RIDE0) { const k = ease(clamp((t - D2 - 0.3) / 0.5)); stand(pax, LIEX, LIEZ, lerp(0.4, Math.PI, k)); pax.g.position.y = lerp(0.2, 0.05, k); pax.g.rotation.x = lerp(-Math.PI / 2, 0, k);
    pax.arms[0].rotation.set(-1.2 * k, 0, 0.2); pax.arms[1].rotation.set(-1.2 * k, 0, -0.2);
    const mk = clamp((t - D2 - 0.8) / 0.3); mini.position.set(lerp(LIEX + 1.3, LIEX + 0.95, mk), lerp(0.1, 1.15, mk), lerp(LIEZ - 0.6, LIEZ - 0.55, mk)); mini.rotation.set(0, lerp(0.6, 0, mk), lerp(0.3, 0, mk)); if (t > DON0) pax.head.rotation.y = -0.6; }
  else if (t < TIP0) { const k = clamp((t - RIDE0) / (RIDE1 - RIDE0));
    if (k < 1) { stand(pax, lerp(LIEX, RX, k), lerp(LIEZ, DZ, k), lerp(Math.PI, Math.PI / 2, k)); pax.g.position.y = lerp(0.05, RY - 0.88, k) + Math.sin(k * Math.PI) * 1.4; pax.arms[0].rotation.set(-2.6, 0, 0.3); pax.arms[1].rotation.set(-2.6, 0, -0.3); }
    else { sit(pax, RX, RY, DZ, Math.PI / 2); pax.arms[0].rotation.set(-1.0, 0, 0.1); pax.arms[1].rotation.set(-1.0, 0, -0.1); if (t > STREIK) { pax.head.rotation.z = 0.25; pax.arms[1].rotation.set(-2.7, 0, -0.4); } }
    mini.position.set(pax.g.position.x + 0.6, pax.g.position.y + (k < 1 ? 2.3 : 1.95), pax.g.position.z); mini.rotation.set(0, 0, 0); }
  else { const k = clamp((t - TIP0) / 0.45); stand(pax, RX, lerp(DZ, -1.5, k), Math.PI / 2); pax.g.position.y = lerp(RY - 0.88, 0.2, k) + Math.sin(k * Math.PI) * 0.4; pax.g.rotation.x = -Math.PI / 2 * k; pax.legs.rotation.x = -1.45 * (1 - k);
    pax.arms[0].rotation.set(-3.0, 0, 0.5); pax.arms[1].rotation.set(-3.0, 0, -0.5); pax.head.rotation.z = t > TIP1 + 0.3 ? Math.sin(t * 5) * 0.2 : 0;
    mini.position.set(RX + 1.1, lerp(1.9, 0.1, Math.min(1, k * k)), lerp(DZ, -2.4, k)); mini.rotation.set(0, 0.3, k * 0.3); }
  pax.g.scale.setScalar(0.9);
  placeTrain(0.9);
  // donkey (Schienenersatzverkehr)
  donkey.visible = t > DON0; donPuffs.forEach(s => s.visible = false); fallPuffs9.forEach(s => s.visible = false);
  if (donkey.visible) { donkey.position.set(DX, 0, DZ); donkey.scale.setScalar(1.25 * eob(clamp((t - DON0) / 0.35))); puff(donPuffs, t, DON0, V(DX, 0.8, DZ), 2.0);
    const tk = ease(clamp((t - TIP0) / 0.45)); donkey.rotation.set(-Math.PI / 2 * tk * 0.98, 0, 0); donkey.position.y = 0.0;
    donkey.userData.head.rotation.set(0, t > STREIK && t < TIP0 ? Math.sin(t * 16) * 0.5 : 0, t > TIP0 ? -0.2 : 0);
    donB.position.y = t > STREIK && t < TIP0 && (t * 4 % 1) < 0.25 ? 0.06 : 0;
    strike.visible = t > STREIK - 0.1 && t < TIP0 + 0.25; strike.scale.setScalar(eob(clamp((t - STREIK + 0.1) / 0.3))); strike.rotation.z = t > TIP0 ? 0.4 * tk : Math.sin(t * 3) * 0.08;
    if (t > TIP0 + 0.3) puff(fallPuffs9, t, TIP0 + 0.3, V(DX, 0.3, DZ - 1.0), 2.0); }
  zz.forEach((z, i) => { const k = ((t - TIP1) * 0.6 + i / 3) % 1; z.visible = t > TIP1 && k >= 0; if (!z.visible) return; z.position.set(DX + 1.3 + k * 0.8 + Math.sin(k * 6 + i) * 0.3, 0.8 + k * 3.2, DZ - 2.0 + k * 0.3); bill(z); z.scale.setScalar(0.5 + k * 0.9); z.material.opacity = 1 - k * k; });
  marz.visible = t > MAERZ - 0.1; if (marz.visible) { marz.position.set(DX - 0.4, 2.3, DZ + 0.8); bill(marz); marz.scale.setScalar(0.85 * eob(clamp((t - MAERZ + 0.1) / 0.3))); }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false); if (t > WB && t < WB + 2.2) doSpout(t, WB, V(wx + 2.6, 4.8, 0));
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  if (t < KUHW - 0.8) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [KUHW - 0.8, [HX - 1, 15, -16], [HX + 3, 1.5, -0.5], 46]]);
  else if (t < FAEHRT - 0.2) shot(t, [[KUHW - 0.8, [CX + 0.6, 12.5, CZ - 7.0], [CX + 1.0, 1.0, CZ + 0.9], 46], [FAEHRT - 0.2, [CX + 0.2, 13.5, CZ - 7.6], [CX + 1.0, 1.2, CZ + 0.9], 46]]);
  else if (t < OHNE - 0.2) shot(t, [[FAEHRT - 0.2, [HX + 3, 17, -11], [HX + 8, 1.0, -1], 48], [OHNE - 0.2, [HX + 5, 18, -12], [HX + 12, 1.0, -0.5], 48]]);
  else if (t < D2) shot(t, [[OHNE - 0.2, [HX - 18, 7, -9], [HX - 12, 0.8, 0.3], 46], [D2, [HX - 18.5, 7.2, -9.5], [HX - 12.6, 0.8, 0.3], 46]]);
  else if (t < ENDC) shot(t, [[D2, [HX - 21, 8, -10], [HX - 14, 1.0, 0], 46], [ANK, [HX - 21.5, 7.5, -10], [HX - 14.6, 1.2, 0], 46], [ENDC, [HX - 21.5, 6.8, -9.2], [HX - 14.8, 1.0, -0.4], 44]]);
  else shot(t, [[ENDC, [HX - 20, 10, -16], [HX - 13, 1, 0], 50], [TOT, [HX - 22, 40, -44], [HX - 4, 0, 2], 50]]);
  if (t > WB) camShake(t, WB, 0.25, 0.7);
  if (t > TIP0) camShake(t, TIP0 + 0.35, 0.12, 0.5);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [STECK, 'KUH LÄDT 🔌'], [GEL, 'KUH 100 % 🔋'], [FAEHRT, 'KUH FÄHRT AB 🐄💨'], [ESEL, 'ERSATZVERKEHR: ESEL 🫏'], [STREIK, 'ESEL STREIKT ✊'], [SCHL, 'ESEL SCHLÄFT 💤']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>9</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, STECK, GEL, 'OPA', '🔌 Kuh eingesteckt', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, GEL, FAEHRT, 'KUH', '🔋 100 % geladen', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, FAEHRT, OHNE, 'ZUG 404', '🐄 fährt ab', { cls: 'red', top: 340, right: 30 });
  o.chip(t, OHNE, D2 + 0.6, 'FAHRGAST', '❌ nicht dabei', { cls: 'red', top: 340, right: 30 });
  o.chip(t, ESEL, STREIK, 'ERSATZVERKEHR', '🫏 1 Esel', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, STREIK, ANK, 'ESEL', '✊ streikt', { cls: 'red', top: 340, right: 30 });
  o.chip(t, AUFW, SCHL, 'ANKUNFT', '⏰ wenn Esel aufwacht', { cls: 'red', top: 340, right: 30 });
  o.chip(t, SCHL, ENDC, 'ESEL', '💤 schläft bis März', { cls: 'red', top: 340, right: 30 });
  if (t >= MAERZ + 0.3 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - MAERZ - 0.3) / 0.3)})">Wie weckst DU den Esel? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 10</div>`);
  finishOverlay(t, o, [KUHW - 0.8, FAEHRT - 0.2, OHNE - 0.2, D2, ENDC], [WB, TIP0 + 0.35]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
