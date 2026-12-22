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
const YU = V(0, 1, 0), XU = V(1, 0, 0), SS = 0.85;
const N1 = V(Math.sin(0.34), Math.cos(0.34), 0), N2 = V(Math.sin(-0.30), Math.cos(-0.30), -0.42).normalize(), N3 = V(0.02, 1, 0.30).normalize(), N4 = V(Math.sin(-0.62), Math.cos(-0.62), -0.12).normalize(), N5 = V(Math.sin(-0.56), Math.cos(-0.56), -0.30).normalize();
const X1 = TX - 6.5, PX = X1 - 5.75, PZ13 = -2.6;
const BF = EINGEF - 0.55, BL = EINGEF + 0.15, SQ0 = SCHIEB + 0.1, SQ1 = SQ0 + 1.1, POP = ANGEK - 0.25, FALL = SQ0 + 0.05, UP = ANK + 0.5;
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); scene.environmentIntensity = 0.4; hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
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
  const cheer = t > LAUNCH && t < SPACE;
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
  // home + doormat stay (since Tag 10)
  home10.visible = true; home10.position.set(MBX, 0, MBZ); home10.rotation.set(0, Math.PI + 0.35, 0); home10.scale.setScalar(1);
  doormat.visible = true; doormat.position.set(RX, 0.03, PZ); doormat.rotation.set(-Math.PI / 2, 0, 0); doormat.scale.setScalar(1.6);
  [homePuffs, sleighTrail, coalPuffs, blast11, blastB, mDust, pDust].forEach(a => a.forEach(s => s.visible = false)); smoke11.forEach(s => s.visible = false); bits.forEach(s => s.visible = false);
  sleigh.visible = false; list10.visible = false; unStamp.visible = false; cal10.visible = false;
  mini.position.set(RX + 1.1, 0.1, PZ - 0.9); mini.rotation.set(0, 0.3, 0.3); placeTrain(0.9);
  space.visible = false; stars.visible = false; world.visible = true; steam.visible = false;
  shovel.visible = false; torch.visible = false; torchL.intensity = 0; flame11.visible = false; pile11.visible = false; coal.visible = false;
  [land12, hit12, splat12, click12, push12, drip13, plop13, splat13, sp13].forEach(a => a.forEach(s => s.visible = false)); chunks12.forEach(c => c.visible = false);
  if (pax.g.parent !== scene) scene.add(pax.g); if (moonG.parent !== world) world.add(moonG);
  pax.g.quaternion.identity(); stand(pax, 0, 0, Math.PI); pax.g.scale.setScalar(1.35);
  sw12.visible = mSign.visible = moonSale.visible = false; berg.visible = true; berg.scale.set(1, 1, 1);
  moonM.emissiveIntensity = 0.3; cratM.emissiveIntensity = 0.16; hemi.intensity = 1.1; sun.intensity = 2.0;
  trees.forEach(g => { const f = Math.abs(g.position.z) < 8.5 && g.position.x > -123 && g.position.x < X1 + 3.5 ? 1 : 0; g.scale.set(g.userData.s * (1 + f * 0.5), g.userData.s * lerp(1, 0.05, f), g.userData.s * (1 + f * 0.5)); });
  // ---- butter ----
  const bk = clamp((t - BL) / 2.2); moonM.color.copy(moonC0).lerp(butM13, bk); cratM.color.copy(cratC0).lerp(butM13, bk * 0.8); moonM.roughness = lerp(0.95, 0.3, bk);
  butter13.visible = t > BF && t < SQ0;
  if (butter13.visible) { const top = 2 * MR + 0.1; if (t < BL) { const k = (t - BF) / (BL - BF); butter13.position.set(X1, lerp(44, top + 0.75, k * k), 0); butter13.rotation.set(0.3 * (1 - k), (1 - k) * 2, 0.2 * (1 - k)); butter13.scale.setScalar(1); }
    else { const m = clamp((t - BL - 0.25) / (BUTTER + 0.6 - BL)); const sq = t < BL + 0.2 ? 0.75 : 1; butter13.position.set(X1, top + 0.75 * lerp(1, 0.12, m) * sq - 0.1, 0); butter13.rotation.set(0, 0, 0); butter13.scale.set(lerp(1, 2.2, m), lerp(1, 0.12, m) * sq, lerp(1, 2.6, m)); } }
  if (t > BL) puff(splat13, t, BL, V(X1, 2 * MR + 0.6, -1), 3.5);
  if (t > BL + 0.4 && t < SQ0) drip13.forEach((s, i) => { const k = ((t - BL) * 0.45 + i / 16) % 1, an = -1.2 - rnd(i + 900) * 0.8; s.visible = true; s.material.opacity = 0.95; s.scale.set(0.35, 0.6, 0.35); s.position.set(X1 + Math.cos(an) * (MR + 0.15) * (i % 2 ? 1 : -1), MR + 0.1 + Math.sin(-an) * MR * (1 - k) * 0.95, -MR * 0.5 + (rnd(i + 901) - 0.5) * 6); });
  // ---- moon: stuck, squeezes through, pops out of the mountain top ----
  let mx = X1, my = MR + 0.1, sx = 1, sy = 1, mrot = 0; moonG.visible = true; hub12.visible = true;
  if (t >= SQ0 && t < POP) { const k = ease(clamp((t - SQ0) / (SQ1 - SQ0))), s = clamp(k * 1.7); mx = lerp(X1, TX + 22, k); sy = lerp(1, 0.28, ease(s)); sx = lerp(1, 2.6, ease(s)); my = MR * sy + 0.1; mrot = -k * 4; hub12.visible = t < SQ0 + 0.25; if (t > SQ1) moonG.visible = false; }
  if (t >= POP) { const k = t - POP; mx = TX + 12 + 9 * k; my = 10 + 26 * k + 4 * k * k; const r = eob(clamp(k / 0.35)); sx = lerp(0.4, 1, r); sy = lerp(2.2, 1, r); mrot = -k * 3; }
  moonG.position.set(mx, my, 0); moonG.rotation.set(0, 0, mrot); const sz = sy < 1 ? sy : sx; moonG.scale.set(sx, sy, sz);
  hub12.position.set(mx, my, -MR * sz - 0.12); hub12.rotation.z = Math.sin(t * 3) * 0.05; hub12.scale.setScalar(t >= POP ? 1 : 1);
  if (t > SQ1 && t < POP + 0.3) { const k = (t - SQ1); berg.scale.set(1 + Math.sin(k * 30) * 0.015, 1 + Math.abs(Math.sin(k * 14)) * 0.05 * Math.min(1, k * 2), 1); }
  if (t > SQ0) puff(sp13, t, SQ0 + 0.55, V(TX - 0.5, 2, -1), 3);
  if (t > POP) { puff(plop13, t, POP, V(TX + 12, 22, 0), 7); chunks12.forEach((c, i) => { const k = t - POP; c.visible = true; const a = rnd(i + 760) * 6.28, sp = 3 + rnd(i + 761) * 6, vy = 8 + rnd(i + 762) * 10; const tl = (vy + Math.sqrt(vy * vy + 19.6 * 21)) / 9.8, q = Math.min(k, tl); c.position.set(TX + 12 + Math.cos(a) * sp * q, Math.max(0.25, 21.5 + vy * q - 4.9 * q * q), Math.sin(a) * sp * q - 2); c.rotation.set(q * 5, q * 4 + i, 0); }); }
  sun.target.position.set(TX - 4, 0, 0); sun.position.set(TX - 18, 44, -24);
  // ---- passenger ----
  if (t < FALL) {
    const idle = t > BF && t < SCHIEB - 0.5; pax.g.position.set(PX + (idle ? 0 : Math.sin(t * 9) * 0.12), 0.12, PZ13); pax.g.rotation.set(0, Math.PI / 2, 0);
    if (idle) { pax.head.rotation.x = -0.55; pax.torso.rotation.x = -0.1; pax.arms[0].rotation.set(-0.4, 0, 0.5); pax.arms[1].rotation.set(-0.4, 0, -0.5); if (t > BL) { pax.arms[0].rotation.set(-2.9, 0, 0.3); pax.arms[1].rotation.set(-2.9, 0, -0.3); pax.g.position.y += Math.abs(Math.sin(t * 9)) * 0.2; } }
    else { const hard = t > SCHIEB - 0.5; pax.torso.rotation.x = hard ? 0.7 : 0.45; pax.arms[0].rotation.set(-1.7, 0, 0.1); pax.arms[1].rotation.set(-1.7, 0, -0.1); pax.legs.rotation.x = 0.35 + Math.sin(t * (hard ? 30 : 18)) * 0.5; if (!hard) puff(push12, (t % 0.8) + 0, 0, V(PX - 0.8, 0.2, PZ13), 0.9); }
  } else if (t < UP) {
    const q = clamp((t - FALL) / 0.35), sl = ease(clamp((t - FALL - 0.2) / 1.3)); pax.g.rotation.set(0, Math.PI / 2, 0); pax.g.rotateX(q * Math.PI / 2 * 0.98);
    pax.g.position.set(lerp(PX, TX - 3.2, sl), 0.12 + (q < 1 ? Math.sin(q * Math.PI) * 0.6 : 0.15), PZ13); pax.arms[0].rotation.set(-3, 0, 0.4); pax.arms[1].rotation.set(-3, 0, -0.4); pax.legs.rotation.x = 0.2;
    if (t > FALL + 0.35) puff(splat13, t, FALL + 0.35, V(TX - 3, 0.4, PZ13), 1.5); if (t > SIE) { pax.legs.rotation.x = Math.sin(t * 7) * 0.25; }
  } else {
    const u = ease(clamp((t - UP) / 0.5)); pax.g.rotation.set(0, Math.PI / 2 - u * 2.4, 0); pax.g.rotateX((1 - u) * Math.PI / 2 * 0.98); pax.g.position.set(TX - 3.2 - u * 1.4, 0.12, PZ13 + u * 0.6);
    pax.head.rotation.x = 0.35; pax.arms[0].rotation.set(0, 0, 0.1); pax.arms[1].rotation.set(0, 0, -0.1);
    if (t > ELF) { const s = eob(clamp((t - ELF) / 0.35)); pax.arms[0].rotation.set(-0.5 * s, 0, 1.1 * s); pax.arms[1].rotation.set(-0.5 * s, 0, -1.1 * s); pax.head.rotation.x = 0.1; pax.head.rotation.z = 0.25 * s; }
  }
  // ---- barrier ----
  sperr13.visible = t > TREIN - 0.2; if (sperr13.visible) { const s = eob(clamp((t - TREIN + 0.2) / 0.35)); sperr13.position.set(TX - 1.0, 0, 0); sperr13.scale.set(1, s, s); }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false);
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  if (t < D1) shot(t, [[0, [X1 - 21, 13, -22], [X1 + 0.5, 6.5, -1], 50], [D1, [X1 - 24, 15, -26], [X1 + 1, 7, -1], 52]]);
  else if (t < SCHIEB - 0.3) shot(t, [[D1, [X1 - 22, 20, -30], [X1 + 0.5, 10, -1], 50], [BL, [X1 - 21, 21, -29], [X1 + 0.5, 11, -1], 50], [SCHIEB - 0.3, [X1 - 19, 17, -25], [X1 + 0.5, 9, -1], 50]]);
  else if (t < SQ1) shot(t, [[SCHIEB - 0.3, [X1 - 15, 12, -21], [TX - 4, 4.5, 0], 50], [SQ1, [X1 - 18, 15, -25], [TX - 1, 5, 0], 50]]);
  else if (t < POP - 0.15) shot(t, [[SQ1, [TX - 30, 30, -40], [TX + 3, 7, 0], 50], [POP - 0.15, [TX - 32, 33, -44], [TX + 5, 10, 0], 52]]);
  else if (t < SIE) shot(t, [[POP - 0.15, [TX - 32, 36, -46], [TX + 8, 18, 0], 54], [SIE, [TX - 34, 42, -50], [TX + 12, 30, 0], 56]]);
  else if (t < ANK) shot(t, [[SIE, [TX - 11, 6.5, -10.5], [TX - 3, 0.5, -2.2], 48], [ANK, [TX - 12, 7, -11.5], [TX - 3, 0.8, -2.2], 48]]);
  else if (t < ENDC) shot(t, [[ANK, [TX - 15, 7.5, -13], [TX - 2.5, 2.8, -1.2], 50], [ENDC, [TX - 16, 8.5, -14], [TX - 2.5, 3.2, -1.2], 50]]);
  else shot(t, [[ENDC, [TX - 16, 8.5, -14], [TX - 2.5, 3.2, -1.2], 50], [TOT, [TX - 22, 13, -22], [TX - 1, 4.5, -1], 52]]);
  if (t > BL) camShake(t, BL, 0.5, 0.6); if (t > SQ1) camShake(t, SQ1, 0.4, 0.6); if (t > POP) camShake(t, POP, 1.0, 0.9); if (t > FALL + 0.35) camShake(t, FALL + 0.35, 0.3, 0.4);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'MOND STECKT FEST ⛰️'], [EINGEF, 'MOND WIRD EINGEFETTET 🧈'], [SQ0, 'MOND RUTSCHT DURCH 💨'], [ANGEK, 'MOND ANGEKOMMEN ✅'], [SIE, 'FAHRGAST NICHT ❌'], [TREIN, 'TUNNEL GESPERRT 🚧']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>13</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, 0.6, D1, 'TUNNEL 4,5 M · MOND', '14 m', { cls: 'red', top: 340, right: 30 });
  o.chip(t, BL, D2, 'BUTTER', '🧈 250 g', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, BUTTER, D2, 'MOND', '73 Trillionen t', { cls: 'red', top: 340, left: 30 });
  o.chip(t, ANGEK, SIE, 'MOND', '🌕 angekommen', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, SIE, ANK, 'FAHRGAST', '❌ nicht', { cls: 'red', top: 340, left: 30 });
  o.chip(t, ELF, ENDC + 0.4, 'TUNNELREINIGUNG', '11 Jahre', { cls: 'red', top: 340, right: 30 });
  if (t >= ELF + 0.7 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - ELF - 0.7) / 0.3)})">Butter oder Margarine? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 14</div>`);
  finishOverlay(t, o, [D1, SCHIEB - 0.3, SQ1, POP - 0.15, SIE, ANK, ENDC], [BL, POP]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
