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
const IMP = N1.clone().multiplyScalar(MR + 3.75 * SS - 1.5);
const CLICK = HINTEN + 0.3, WALK = LICHT - 0.15, LAND = HEUTE + 0.15, HITT = TUNNEL + 0.05, SPL = HITT + 0.4;
const X0 = -116, X1 = TX - 6.5;
const mxAt = (t) => { const r0 = LAND + 0.35; if (t < r0) return X0; if (t >= HITT) return X1 - 0.5 * Math.sin(clamp((t - HITT) / 0.5) * Math.PI); const k = (t - r0) / (HITT - r0); return lerp(X0, X1, 0.25 * k * k + 0.75 * k); };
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
  const inSpace = t < DAFUER; space.visible = inSpace; stars.visible = inSpace; world.visible = true;
  shovel.visible = false; torch.visible = false; torchL.intensity = 0; flame11.visible = false; pile11.visible = false; coal.visible = false; steam.visible = inSpace; fireL.intensity = 6; boilM.emissiveIntensity = 0.15;
  [land12, hit12, splat12, click12, push12].forEach(a => a.forEach(s => s.visible = false)); chunks12.forEach(c => c.visible = false);
  if (steam.parent !== space) space.add(steam); smoke11.forEach(s => { if (s.parent !== space) space.add(s); });
  const parP = inSpace ? space : scene; if (pax.g.parent !== parP) parP.add(pax.g); const parM = inSpace ? space : world; if (moonG.parent !== parM) parM.add(moonG);
  pax.g.quaternion.identity(); stand(pax, 0, 0, Math.PI); pax.g.scale.setScalar(1);
  sw12.visible = mSign.visible = moonSale.visible = inSpace; hub12.visible = !inSpace; berg.visible = !inSpace;
  const mx = mxAt(t);
  if (inSpace) {
    const on = t >= CLICK ? clamp((t - CLICK) / 0.08) : 0, fl = on * (1 + 0.8 * Math.max(0, 1 - (t - CLICK) / 0.5));
    setSky('#05060f', '#0a0c1e', '#131530'); scene.fog.near = 5000; scene.fog.far = 9000; placeStars(SP, 600, 1);
    hemi.intensity = lerp(0.42, 0.8, on); sun.intensity = lerp(0.35, 2.6, on); scene.environmentIntensity = lerp(0.12, 0.38, on);
    sun.target.position.set(0, SP.y + 6, 0); sun.position.set(-14, SP.y + 28, -26);
    moonM.emissiveIntensity = 0.42 * fl; cratM.emissiveIntensity = 0.32 * fl; moonG.position.set(0, 0, 0); moonG.rotation.set(0, 0, 0);
    earth.scale.setScalar(0.2); earth.position.set(-32, -14, 150); earth.rotation.set(0.3, t * 0.05, 0);
    // loco sticks in the moon ... until it literally "fällt aus"
    steam.scale.setScalar(SS); steam.quaternion.setFromUnitVectors(XU, N1.clone().negate()); steam.rotateX(-Math.PI / 2 + 0.5); steam.position.copy(IMP);
    const fk = t - FAELLT; if (fk < 0 && fk > -0.7) steam.rotateZ(Math.sin(t * 40) * 0.03);
    if (fk > 0) { steam.position.addScaledVector(N1, 5 * Math.min(fk, 1) ).add(V(3.2 * fk * fk + 1.2 * fk, -8 * fk * fk, -3 * fk)); steam.rotateZ(-fk * 2.4); }
    chimney(t, -5, FAELLT, () => IMP.clone().addScaledVector(N1, 3.2 * SS), on ? '#d8d8dc' : '#4a4a55', 2.6);
    sw12.quaternion.setFromUnitVectors(YU, N4); sw12.position.copy(N4).multiplyScalar(MR - 0.35); rock12.rotation.x = lerp(0.16, -0.16, on); swLed.material.color.set(on ? '#3aff5a' : '#ff3a2a');
    if (t > CLICK) puff(click12, t, CLICK, V(0, SP.y, 0).addScaledVector(N4, MR + 2.4), 3);
    mSign.quaternion.setFromUnitVectors(YU, N3); mSign.position.copy(N3).multiplyScalar(MR - 0.1); drawMSign(on ? 'mond' : 'neu');
    moonSale.position.set(-5.4, -1.2, -5.6); moonSale.rotation.set(0, Math.PI, -0.3 + Math.sin(t * 2) * 0.05);
    const wk = ease(clamp((t - WALK) / (CLICK - 0.3 - WALK))), jp = clamp((t - (CLICK - 0.3)) / 0.55), n = N2.clone().lerp(N5, wk).normalize();
    pax.g.quaternion.setFromUnitVectors(YU, n); pax.g.position.copy(n).multiplyScalar(MR - 0.03);
    if (t < SCHALT) { pax.g.rotateY(Math.PI + 0.3); pax.g.position.addScaledVector(n, -0.72); pax.legs.rotation.x = -1.45; }
    else if (t < WALK) { pax.g.rotateY(Math.PI + Math.sin((t - SCHALT) * 4) * 0.9); pax.g.position.addScaledVector(n, Math.sin(clamp((t - SCHALT) / 0.3) * Math.PI) * 0.4); }
    else if (t < CLICK + 0.25) { pax.g.rotateY(t < CLICK - 0.3 ? -Math.PI / 2 : -0.35); pax.g.position.addScaledVector(n, wk < 1 ? Math.abs(Math.sin((t - WALK) * 9)) * 0.45 : Math.sin(jp * Math.PI) * 1.4); pax.legs.rotation.x = Math.sin(t * 20) * 0.5; if (wk >= 1) { pax.arms[0].rotation.x = pax.arms[1].rotation.x = -1.9; } }
    else { const cheerF = t < D2; pax.g.rotateY(t > FAELLT ? Math.PI * 0.75 : Math.PI); pax.g.position.addScaledVector(n, cheerF ? Math.abs(Math.sin((t - CLICK) * 7)) * 0.5 : 0); const a = t > FAELLT ? -2.4 : cheerF ? -2.9 : 0; pax.arms[0].rotation.set(a, 0, -0.4); pax.arms[1].rotation.set(a, 0, 0.4); if (t > FAELLT) pax.head.rotation.x = 0.15; }
    if (t < WALK) { torch.visible = true; pax.arms[1].rotation.set(-1.45 + Math.sin(t * 1.6) * 0.12, 0, -0.35 + Math.sin(t * 2.1) * 0.35); pax.head.rotation.y = Math.sin(t * 2.1) * 0.35; torchL.intensity = 22; torchL.position.copy(n).multiplyScalar(MR + 1.7).add(V(0.3, 0, -1.9)); }
    else if (!on) { torchL.intensity = 18; torchL.position.copy(N4).multiplyScalar(MR + 2.6).add(V(0.6, 0, -2.6)); }
  } else {
    // ---- the moon is the train ----
    moonM.emissiveIntensity = 0.3; cratM.emissiveIntensity = 0.16; hemi.intensity = 1.1; sun.intensity = 2.0;
    const fk = clamp((t - DAFUER) / (LAND - DAFUER)), bn = t > LAND ? Math.abs(Math.sin(clamp((t - LAND) / 0.45) * Math.PI)) * 1.3 : 0; const my = MR + 0.1 + (1 - fk * fk) * 34 + bn;
    moonG.position.set(mx, my, 0); moonG.rotation.set(0, 0, -(mx - X0) / MR); hub12.position.set(mx, my, -MR - 0.12); hub12.rotation.z = Math.sin(t * 3) * 0.05;
    sun.target.position.set(mx, 0, 0); sun.position.set(mx - 14, 44, -24);
    trees.forEach(g => { const f = Math.abs(g.position.z) < 8.5 && t > LAND ? clamp((mx + 3.5 - g.position.x) / 2.5) * (g.position.x > X0 - 7 ? 1 : 0) : 0; g.scale.set(g.userData.s * (1 + f * 0.5), g.userData.s * lerp(1, 0.05, f), g.userData.s * (1 + f * 0.5)); });
    if (t > LAND) puff(land12, t, LAND, V(X0, 0.6, -6), 9); if (t > HITT) puff(hit12, t, HITT, V(TX - 1.5, 4, -4), 6);
    const top = my + MR - 0.02;
    if (t < HITT) { // log-rolling on top of the moon
      pax.g.position.set(mx, top, 0); pax.g.rotation.set(0, -Math.PI / 2 - 0.35, 0); pax.g.scale.setScalar(1.35);
      if (t < LAND + 0.35) { pax.g.position.y += 0.9 * (1 - fk) + bn * 0.7; pax.arms[0].rotation.set(-3.0, 0, 0.5 + Math.sin(t * 20) * 0.3); pax.arms[1].rotation.set(-3.0, 0, -0.5 - Math.sin(t * 20) * 0.3); pax.legs.rotation.x = Math.sin(t * 22) * 0.4; }
      else { pax.g.position.y += Math.abs(Math.sin(t * 13)) * 0.25; pax.legs.rotation.x = Math.sin(t * 26) * 0.85; pax.torso.rotation.x = 0.25; pax.torso.rotation.z = Math.sin(t * 5) * 0.2; pax.arms[0].rotation.set(Math.sin(t * 26) * 1.3, 0, 0.7); pax.arms[1].rotation.set(-Math.sin(t * 26) * 1.3, 0, -0.7); }
    } else if (t < ENDC) { // splat against the cliff, slide down onto the moon
      const q = clamp((t - HITT) / (SPL - HITT)), sl = ease(clamp((t - SPL - 0.35) / 0.9)); pax.g.scale.setScalar(1.35);
      pax.g.position.set(lerp(X1, TX - 0.45, q), lerp(MR * 2, 16.2, q) + Math.sin(q * Math.PI) * 1.5 - sl * 4.4, -0.6 * q - 1.2 * sl); pax.g.rotation.set(0, Math.PI / 2, q < 1 ? -q * 6.28 : 0);
      if (q >= 1) { pax.g.scale.set(1.5, 1.35, 0.6); pax.arms[0].rotation.set(0, 0, 2.2); pax.arms[1].rotation.set(0, 0, -2.2); puff(splat12, t, SPL, V(TX - 0.6, 16.5, -0.6), 2.5); } else { pax.arms[0].rotation.set(-3, 0, 0.6); pax.arms[1].rotation.set(-3, 0, -0.6); }
    } else { // pushing the moon
      const px = X1 - 5.75; pax.g.scale.setScalar(1.35); pax.g.position.set(px + Math.sin(t * 9) * 0.12, 0.12, -2.6); pax.g.rotation.set(0, Math.PI / 2, 0); pax.torso.rotation.x = 0.45; pax.arms[0].rotation.set(-1.7, 0, 0.1); pax.arms[1].rotation.set(-1.7, 0, -0.1); pax.legs.rotation.x = 0.35 + Math.sin(t * 18) * 0.5;
      puff(push12, ENDC + ((t - ENDC) % 0.8), ENDC, V(px - 0.8, 0.2, -2.6), 0.9); moonG.position.x += Math.sin(t * 9) * 0.05;
    }
    if (t > HITT) chunks12.forEach((c, i) => { const k = t - HITT; c.visible = true; const y0 = 3 + rnd(i + 750) * 9, vy = 2 + rnd(i + 751) * 5, tl = (vy + Math.sqrt(vy * vy + 19.6 * y0)) / 9.8, q = Math.min(k, tl); c.position.set(TX - 0.5 - rnd(i + 752) * 6 * q, Math.max(0.25, y0 + vy * q - 4.9 * q * q), -5 - rnd(i + 753) * 4 - rnd(i + 754) * 4 * q); c.rotation.set(q * 5, q * 4 + i, 0); });
  }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false);
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  const Y = SP.y;
  if (t < D1) shot(t, [[0, [-4, Y + 11.6, -15.5], [-0.9, Y + 8.6, 0], 50], [D1, [-3.6, Y + 11, -13.5], [-1.1, Y + 8.4, 0], 50]]);
  else if (t < WALK) shot(t, [[D1, [-3, Y + 13, -21], [-0.6, Y + 8.4, 0], 50], [WALK, [-4, Y + 12.4, -18], [-1.8, Y + 8.2, 0], 50]]);
  else if (t < D2) shot(t, [[WALK, [-6, Y + 11.4, -13.5], [-3.6, Y + 8.2, 0], 50], [CLICK, [-6, Y + 11.2, -13], [-3.6, Y + 8.2, 0], 50], [CLICK + 0.5, [-4, Y + 14, -25], [-0.8, Y + 6.6, 0], 50], [D2, [-3, Y + 14, -26], [-0.2, Y + 7.0, 0], 50]]);
  else if (t < DAFUER) shot(t, [[D2, [-2, Y + 14, -24], [0.6, Y + 7.8, 0], 50], [DAFUER, [-1, Y + 14, -27], [1.4, Y + 6.2, 0], 50]]);
  else if (t < MOND) shot(t, [[DAFUER, [X0 - 12, 22, -42], [X0 + 1, 12, 0], 50], [MOND, [X0 - 11, 22, -38], [X0 + 2, 9, 0], 50]]);
  else if (t < ANK) { const c = [mx - 11, 22, -36]; shot(t, [[MOND, c, [mx + 2, 8.6, 0], 50], [ANK, [mx - 15, 25, -31], [mx + 2.5, 8.6, 0], 50]]); }
  else if (t < HITT) shot(t, [[ANK, [mx - 21, 26, -36], [mx + 3.5, 8.5, 0], 52], [HITT, [X1 - 24, 23, -29], [X1 + 4.5, 9.5, -2], 52]]);
  else if (t < ENDC) shot(t, [[HITT, [X1 - 24, 23, -29], [X1 + 4.5, 9.5, -2], 52], [ENDC, [X1 - 20, 23, -25], [X1 + 4.5, 11, -2], 50]]);
  else shot(t, [[ENDC, [X1 - 20, 9.5, -19], [X1 - 2, 5.0, -1], 50], [TOT, [X1 - 25, 15, -26], [X1 + 1, 6.5, -1], 52]]);
  if (t > CLICK) camShake(t, CLICK, 0.25, 0.4); if (t > FAELLT && inSpace) camShake(t, FAELLT, 0.3, 0.5); if (t > LAND) camShake(t, LAND, 1.0, 0.8); if (t > HITT) camShake(t, HITT, 1.0, 0.9); if (t > MOND && t < HITT) camera.position.y += Math.sin(t * 40) * 0.05;
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM DUNKELN AUF DEM MOND 🌑'], [LICHT, 'LICHTSCHALTER GESUCHT 🔦'], [CLICK, 'MOND IST WIEDER AN 🌕'], [FAELLT, 'ZUG FÄLLT AUS 🚂⬇️'], [MOND, 'DER MOND FÄHRT EIN 🌕'], [HITT, 'MOND STECKT FEST ⛰️']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>12</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, 0.6, D1, 'MOND', '🌑 aus', { cls: 'red', top: 340, right: 30 });
  o.chip(t, CLICK, FAELLT, 'MOND', '💡 an', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, FAELLT, DAFUER, 'ZUG 404', '⬇️ fällt aus', { cls: 'red', top: 340, left: 30 });
  o.chip(t, MOND, FEST, 'ERSATZVERKEHR', '🌕 Mond', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, FEST, ANK, 'HALTEGRIFFE', '0 Stück', { cls: 'red', top: 340, right: 30 });
  o.chip(t, HITT, ENDC, 'TUNNEL 4,5 M · MOND', '3.474 km', { cls: 'red', top: 340, right: 30 });
  if (t >= PASST + 0.2 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - PASST - 0.2) / 0.3)})">Passt der da durch? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 13</div>`);
  finishOverlay(t, o, [D1, WALK, D2, DAFUER, ANK, ENDC], [CLICK, LAND, HITT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
