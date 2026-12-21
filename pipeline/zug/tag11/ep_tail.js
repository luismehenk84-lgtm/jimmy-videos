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
// steam loco
const LX = RX - 5.6, PXS = LX - 4.75, ARR = DAMPF + 0.15, LAUNCH = KOHLE2 + 0.55, SPACE = MOND - 0.35, HIT = AUSST - 0.12, FALL = UNTEN - 0.1, FLAND = UNTEN + 0.4;
const N1 = V(Math.sin(0.34), Math.cos(0.34), 0), N2 = V(Math.sin(-0.36), Math.cos(-0.36), -0.42).normalize(), N3 = V(Math.sin(-0.02), Math.cos(-0.02), 0.22).normalize(), YU = V(0, 1, 0), XU = V(1, 0, 0);
const SS = 0.85, IMP = N1.clone().multiplyScalar(MR + 3.75 * SS - 1.5);
const lxAt = (t) => t < ARR ? LX - 26 * Math.pow(clamp((ARR - t) / (ARR - D1 + 0.1), 0, 1.2), 1.7) : LX;
const LIFT = (k) => 7 * k + 34 * k * k;
const chimW = V(0, 0, 0);
// one shovel stroke: 0 = scoop behind/low, 0.5 = throw
const STR = 0.52;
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
  const inSpace = t >= SPACE; space.visible = inSpace; stars.visible = inSpace; world.visible = true;
  shovel.visible = false; torch.visible = false; torchL.intensity = 0; flame11.visible = false; pile11.visible = false; coal.visible = false; steam.visible = t > D1 - 0.05; boilM.emissiveIntensity = 0; fireL.intensity = 3; steam.scale.setScalar(1);
  if (steam.parent !== (inSpace ? space : world)) (inSpace ? space : world).add(steam);
  smoke11.concat(mDust, pDust).forEach(s => { const par = smoke11.includes(s) ? (inSpace ? space : world) : space; if (s.parent !== par) par.add(s); });
  const parP = inSpace ? space : scene; if (pax.g.parent !== parP) parP.add(pax.g);
  pax.g.quaternion.identity(); stand(pax, RX, PZ, Math.PI); pax.g.scale.setScalar(1);
  // ---- on earth ----
  if (!inSpace) {
    if (t < FG) { // still under the coal
      pax.g.position.y = 0.2; pax.g.rotation.set(-Math.PI / 2, 0, Math.PI / 2); pax.g.rotation.set(0, Math.PI / 2, 0); pax.g.rotation.x = -Math.PI / 2; pax.g.scale.setScalar(0.9);
      pax.arms[0].rotation.set(-3.0 + Math.sin(t * 9) * 0.4, 0, 0.9); pax.arms[1].rotation.set(-3.0 - Math.sin(t * 9) * 0.4, 0, -0.9); pax.legs.rotation.x = Math.sin(t * 14) * 0.12; pax.head.rotation.z = Math.sin(t * 4) * 0.2;
      coal.visible = true; coal.position.set(RX, 0.66 + Math.abs(Math.sin(t * 5)) * 0.06, PZ); coal.rotation.set(3, 2, 0.3 + Math.sin(t * 5) * 0.06); coal.scale.set(1.2, 0.85, 1);
    } else if (t < BITTE) { // proud owner of coal
      const k = eob(clamp((t - FG) / 0.4)), up = eob(clamp((t - (KOHLE - 0.35)) / 0.35));
      pax.g.position.y = 0.05 + (t > KOHLE ? Math.abs(Math.sin((t - KOHLE) * 7)) * 0.22 * clamp(1.6 - (t - KOHLE)) : 0) + Math.sin(clamp((t - FG) / 0.4) * Math.PI) * 0.5; pax.g.scale.setScalar(1.15);
      const zf = PZ - 1.2 * k; pax.g.position.z = zf; const ar = lerp(-1.35, -2.95, up); pax.arms[0].rotation.set(ar, 0, 0.12); pax.arms[1].rotation.set(ar, 0, -0.12); pax.head.rotation.x = -0.2 * up;
      if (t > D1 + 0.5) { pax.head.rotation.y = 1.1; pax.g.rotation.y = Math.PI + 0.5; }
      coal.visible = true; const y0 = pax.g.position.y; coal.position.set(RX, y0 + lerp(1.6, 3.0, up), zf - lerp(0.95, 0.12, up)); coal.rotation.set(3, 2, 0.3); coal.scale.set(1.2, 0.85, 1).multiplyScalar(0.92);
    } else if (t < LAUNCH) { // shovelling into the cab
      stand(pax, PXS, 0, Math.PI / 2); pax.g.position.y = 0.15; const sp0 = t > D2 ? STR * 0.7 : STR; const c = ((t - BITTE) / sp0) % 1, sw = Math.sin(c * Math.PI * 2);
      const stop = t > ZUVIEL + 0.2; const a = stop ? -0.4 : -0.55 - sw * 0.75;
      pax.torso.rotation.x = stop ? -0.12 : 0.28 - sw * 0.3; pax.arms[0].rotation.set(-0.75 + a * 0.6, 0, 0.25); pax.arms[1].rotation.set(-0.95 + a * 0.6, 0, -0.25); shovel.visible = true; shovel.rotation.x = a * 0.7 + 0.35; shovelCoal.visible = !stop && c < 0.32;
      if (stop) { pax.head.rotation.x = -0.35; pax.g.position.x += Math.sin(t * 50) * 0.03; pax.torso.rotation.z = Math.sin(t * 45) * 0.04; }
      pile11.visible = true; pile11.position.set(PXS - 1.7, 0.1, 0); pile11.scale.setScalar(lerp(1.35, 0.35, clamp((t - BITTE) / (ZUVIEL - BITTE))));
      bits.forEach((b, i) => { const n = Math.floor((t - BITTE) / sp0) - (i > 6 ? 1 : 0), b0 = BITTE + (n + 0.25) * sp0 + (i % 7) * 0.025; const k = (t - b0) / 0.45; b.visible = n >= 0 && k > 0 && k < 1 && b0 < ZUVIEL + 0.2; if (!b.visible) return; b.position.set(lerp(PXS + 1.1, LX - 2.0, k), lerp(1.3, 1.9, k) + Math.sin(k * Math.PI) * 0.8, (rnd(i + 950) - 0.5) * 0.7); b.rotation.set(k * 6, i, k * 5); });
    }
    if (t < LAUNCH) { const lx = lxAt(t); const pr = clamp((t - D2 - 0.2) / (LAUNCH - D2 - 0.2)), sh = pr * 0.09;
      steam.position.set(lx + Math.sin(t * 63) * sh, 0.1 + Math.abs(Math.sin(t * 47)) * sh * 1.4 + (t < ARR ? Math.abs(Math.sin(t * 22)) * 0.05 : 0), Math.cos(t * 55) * sh * 0.7); steam.rotation.set(0, 0, 0); steam.scale.set(1, 1 + pr * 0.1, 1 + pr * 0.18); boilM.emissiveIntensity = pr * 1.5 * (0.8 + 0.2 * Math.sin(t * 20)); fireL.intensity = 4 + pr * 14;
      const ra = lx / 0.72; stWheels.forEach(g => g.rotation.z = -lx / g.userData.r); rods.forEach(r => { r.position.set(-0.1 + Math.cos(-ra) * 0.4, 0.8 + Math.sin(-ra) * 0.4, r.position.z); });
      chimney(t, D1, 99, (b) => V(lxAt(b) + 3.0, 4.1, 0), t > D2 + 0.3 ? '#8a8480' : '#eceff2', t > D2 ? 5 : 3.2);
    } else { // lift-off
      const k = t - LAUNCH, th = Math.PI / 2 * ease(clamp(k / 0.38)); const y = 0.1 + 3.0 * ease(clamp(k / 0.38)) + LIFT(Math.max(0, k - 0.12));
      steam.rotation.set(0, 0, th); steam.position.set(LX - 1.5, y, 0); boilM.emissiveIntensity = 1.6; flame11.visible = true; flame11.scale.set(1 + Math.sin(t * 70) * 0.2, 1, 1);
      const rx = LX - 1.5 - 3.4 * Math.cos(th) - 1.2 * Math.sin(th), ry = y - 3.4 * Math.sin(th) + 1.2 * Math.cos(th);
      stand(pax, rx - 0.5 , -0.5, Math.PI); pax.g.position.set(lerp(PXS, LX - 4.7, clamp(k / 0.2)), y - 3.3 * Math.sin(th) - lerp(0, 2.0, clamp(k / 0.3)), -0.6); pax.g.rotation.z = Math.sin(t * 16) * 0.25; pax.arms[0].rotation.set(-3.05, 0, 0.1); pax.arms[1].rotation.set(-3.05, 0, -0.1); pax.legs.rotation.x = Math.sin(t * 24) * 0.7;
      puff(blast11, t, LAUNCH, V(LX - 2, 0.6, 0), 6); puff(blastB, t, LAUNCH, V(LX - 2, 0.6, 0), 3.5); chimney(t, LAUNCH, 99, (b) => V(LX - 3, Math.max(0.5, LIFT(Math.max(0, b - LAUNCH - 0.12)) - 1), 0), '#f4f4f4', 0.4);
    }
  } else { // ---- in space ----
    const dark = t > NEU ? clamp((t - NEU) / 0.06) : 0, full = clamp((t - VOLL + 0.1) / 0.35) * (1 - dark);
    setSky('#05060f', '#0a0c1e', '#131530'); scene.fog.near = 5000; scene.fog.far = 9000; placeStars(SP, 600, 1);
    hemi.intensity = lerp(0.7, 0.1, dark); sun.intensity = lerp(2.6, 0.06, dark); scene.environmentIntensity = lerp(0.35, 0.05, dark);
    sun.target.position.set(0, SP.y + 6, 0); sun.position.set(-14, SP.y + 28, -26);
    moonM.emissiveIntensity = lerp(0.12 + full * 0.5, 0.0, dark); cratM.emissiveIntensity = lerp(0.1 + full * 0.4, 0.0, dark);
    earth.scale.setScalar(0.2); earth.position.set(-32, -14, 150); earth.rotation.set(0.3, t * 0.05, 0);
    const k = clamp((t - SPACE) / (HIT - SPACE)), d = 26 * Math.pow(1 - k, 1.25);
    steam.scale.setScalar(SS); steam.quaternion.setFromUnitVectors(XU, N1.clone().negate()); steam.rotateX(-Math.PI / 2 + 0.5);
    steam.position.copy(IMP).addScaledVector(N1, d); const wob = t > HIT ? Math.sin((t - HIT) * 26) * 0.12 * Math.max(0, 1 - (t - HIT) / 0.8) : 0; steam.rotateZ(wob);
    boilM.emissiveIntensity = t < HIT ? 1.2 : 0.5 * Math.max(0.25, 1 - (t - HIT) / 3); flame11.visible = t < HIT; flame11.scale.set(1 + Math.sin(t * 70) * 0.2, 1, 1); fireL.intensity = 6;
    if (t > HIT) { puff(mDust, t, HIT, N1.clone().multiplyScalar(MR + 0.3), 4); chimney(t, HIT, 99, () => IMP.clone().addScaledVector(N1, 3.2 * SS), dark ? '#4a4a55' : '#d8d8dc', 2.6); }
    // passenger: dangles from the back of the loco, falls off, lands on the moon
    const TOPP = steam.position.clone().addScaledVector(N1, 3.3 * SS).add(V(0, 0, -1.1)), LANDP = N2.clone().multiplyScalar(MR);
    const qUp = new THREE.Quaternion().setFromUnitVectors(YU, N2);
    if (t < HIT) { pax.g.quaternion.setFromUnitVectors(YU, N1.clone().negate()); pax.g.rotateY(Math.sin(t * 9) * 0.5); pax.g.position.copy(TOPP).addScaledVector(N1, 1.9); pax.arms[0].rotation.set(-3.05, 0, 0.1); pax.arms[1].rotation.set(-3.05, 0, -0.1); pax.legs.rotation.x = Math.sin(t * 20) * 0.4; }
    else if (t < FALL) { pax.g.rotation.set(0, Math.PI, Math.sin((t - HIT) * 7) * 0.22); const hp = TOPP.clone().add(V(-1.1, 0, 0)); pax.g.position.set(hp.x, hp.y - 1.9, hp.z); pax.arms[0].rotation.set(-3.05, 0, 0.1); pax.arms[1].rotation.set(-3.05, 0, -0.1); pax.legs.rotation.x = Math.sin(t * 13) * 0.45; pax.head.rotation.x = 0.4; }
    else if (t < FLAND) { const q = (t - FALL) / (FLAND - FALL), hp = TOPP.clone().add(V(-1.1, -1.9, 0)); pax.g.position.lerpVectors(hp, LANDP.clone().add(V(0, 0.4, 0)), q); pax.g.position.y += Math.sin(q * Math.PI) * 1.0; pax.g.rotation.set(q * 1.6, Math.PI, q * 4.7); pax.arms[0].rotation.set(-2.6, 0, 1.0); pax.arms[1].rotation.set(-2.6, 0, -1.0); }
    else if (t < ANK + 0.2) { pax.g.quaternion.copy(qUp); pax.g.rotateY(Math.PI); pax.g.rotateX(Math.PI / 2 * 0.96); pax.g.position.copy(LANDP).addScaledVector(N2, 0.2).add(V(0, 0.75, 0.4)); pax.arms[0].rotation.set(-3.0, 0, 0.8); pax.arms[1].rotation.set(-3.0, 0, -0.8); pax.legs.rotation.x = Math.sin((t - FLAND) * 22) * 0.12 * Math.max(0, 1 - (t - FLAND)); }
    else { pax.g.quaternion.copy(qUp); pax.g.rotateY(Math.PI); pax.g.position.copy(LANDP).addScaledVector(N2, -0.02);
      if (t > VOLL - 0.1 && !dark) { const u = eob(clamp((t - VOLL + 0.1) / 0.3)); pax.arms[0].rotation.set(-2.9 * u, 0, -0.45); pax.arms[1].rotation.set(-2.9 * u, 0, 0.45); pax.g.position.addScaledVector(N2, Math.abs(Math.sin((t - VOLL) * 6)) * 0.5); }
      if (dark) { torch.visible = t > NEU + 0.45; pax.arms[1].rotation.set(-1.45 + Math.sin(t * 1.6) * 0.12, 0, -0.35 + Math.sin(t * 2.1) * 0.35); pax.head.rotation.y = Math.sin(t * 2.1) * 0.35; if (torch.visible) { torchL.intensity = 16; torchL.position.copy(LANDP).addScaledVector(N2, 1.7).add(V(0.3, 0, -1.9)); } } }
    if (t > FLAND) puff(pDust, t, FLAND, LANDP, 1.8);
    mSign.quaternion.setFromUnitVectors(YU, N3); mSign.position.copy(N3).multiplyScalar(MR - 0.1); drawMSign(dark ? 'neu' : 'mond');
    moonSale.position.set(-5.4, -1.2, -5.6); moonSale.rotation.set(0, Math.PI, -0.3 + Math.sin(t * 2) * 0.05);
  }
  faxLed.material.color.set('#3ad13a'); fax.position.y = 0;
  // Tag 7 leftovers: parcel tower on the whale, wheels/bolts on the floor
  placeParcels(t); pkPuffs.forEach(s => s.visible = false); towPuffs.forEach(s => s.visible = false); card.visible = false;
  spout.forEach(s => s.visible = false); if (t > LAUNCH && t < SPACE) doSpout(t, LAUNCH, V(wx + 2.6, 4.8, 0));
  shop.visible = true; shop.position.set(wx + 5.0, 6.3, 0.6); bill(shop); shop.scale.setScalar(0.6);
  hat.visible = true; hat.position.set(wx + 3.1, 4.35, 0); hat.rotation.set(0, 0, -0.25); hat.scale.setScalar(1.1);
  // camera
  const Y = SP.y;
  if (t < FG) shot(t, [[0, [RX - 3.5, 8.0, PZ - 8.5], [RX + 0.1, 0.8, PZ + 0.2], 46], [FG, [RX - 2.5, 6.4, PZ - 7.4], [RX, 1.0, PZ], 46]]);
  else if (t < D1) shot(t, [[FG, [RX - 2.5, 6.0, PZ - 7.6], [RX, 1.5, PZ], 46], [D1, [RX - 1.5, 4.6, PZ - 7.0], [RX, 2.0, PZ], 46]]);
  else if (t < BITTE) shot(t, [[D1, [RX + 1, 10, -17], [RX - 6, 1.5, 0], 50], [ARR, [RX - 2, 8.6, -14.5], [LX + 0.8, 1.6, 0], 50], [BITTE, [RX - 3, 8, -13.5], [LX + 0.6, 1.8, 0], 50]]);
  else if (t < D2) shot(t, [[BITTE, [PXS - 2.5, 5.2, -8.4], [PXS + 0.9, 1.7, 0], 48], [D2, [PXS - 1.5, 4.6, -7.6], [PXS + 1.2, 1.8, 0], 48]]);
  else if (t < LAUNCH) shot(t, [[D2, [LX - 5, 6.8, -15.5], [LX - 2.0, 2.0, 0], 48], [LAUNCH, [LX - 4.5, 5.8, -14], [LX - 1.9, 2.1, 0], 48]]);
  else if (t < SPACE) { const yy = Math.min(40, Math.max(0, steam.position.y - 3)); shot(t, [[LAUNCH, [LX - 5, 7.5, -21], [LX - 1.5, 3.5, 0], 52], [SPACE, [LX - 5, 7.5, -21], [LX - 1.5, 3.5, 0], 52]]); camera.position.y += yy * 0.3; camera.lookAt(LX - 1.5, 3.5 + yy * 0.75, 0); }
  else if (t < HIT) shot(t, [[SPACE, [-4, Y + 15, -36], [1.6, Y + 8.5, 0], 50], [HIT, [-3, Y + 14, -30], [1.2, Y + 7.5, 0], 50]]);
  else if (t < ANK) shot(t, [[HIT, [-3, Y + 14, -26], [0.6, Y + 8.6, 0], 50], [ANK, [-3.5, Y + 13, -21], [0.0, Y + 8.4, 0], 50]]);
  else if (t < ENDC) shot(t, [[ANK, [-4, Y + 11.5, -17.5], [-0.8, Y + 8.6, 0], 50], [NEU, [-4, Y + 11, -15.5], [-1.0, Y + 8.6, 0], 50], [ENDC, [-3.5, Y + 11, -17], [-0.8, Y + 8.6, 0], 50]]);
  else shot(t, [[ENDC, [-3.5, Y + 12, -24], [0, Y + 7, 0], 50], [TOT, [-6, Y + 15, -46], [-1, Y + 3.5, 0], 50]]);
  if (t > ZUVIEL && t < LAUNCH) camShake(t, ZUVIEL, 0.06, 9);
  if (t > LAUNCH && t < SPACE) camShake(t, LAUNCH, 0.5, 1.2); if (t > HIT) camShake(t, HIT, 0.7, 0.8); if (t > FLAND) camShake(t, FLAND, 0.2, 0.4);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'HAT ENDLICH KOHLE 🪨'], [DAMPF, 'JETZT DAMPFLOK 🚂'], [ZUVIEL, 'ZU VIEL KOHLE 🔥'], [MOND, 'NÄCHSTER HALT: MOND 🌕'], [UNTEN, 'FAHRGAST AUSGESTIEGEN ⬇️'], [VOLL, 'ANKUNFT: VOLLMOND 🌕'], [NEU, 'HEUTE IST NEUMOND 🌑']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>11</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, KOHLE, D1, 'KONTOSTAND', '🪨 1 Kohle', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, ARR, BITTE, 'ZUG 404', '🚂 Dampflok', { cls: 'yel', top: 340, right: 30 });
  if (t >= BITTE && t < LAUNCH + 0.5) { const p = Math.round(t < D2 ? lerp(4, 100, (t - BITTE) / (D2 - BITTE)) : lerp(100, 9000, Math.pow(clamp((t - D2) / (LAUNCH - D2)), 2)) / 10 * (t < D2 ? 1 : 10) / (t < D2 ? 1 : 1)); o.h.push(`<div class="chip ${p > 100 ? 'red' : 'yel'}" style="right:30px;top:340px;transform:scale(${eob((t - BITTE) / 0.28) * (p > 100 ? 1 + 0.06 * Math.sin(t * 30) : 1)})"><small>KESSELDRUCK</small>🔥 ${p.toLocaleString('de-DE')} %</div>`); }
  o.chip(t, MOND, UNTEN, 'NÄCHSTER HALT', '🌕 Mond', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, UNTEN, ANK + 0.2, 'AUSSTIEG', '⬇️ unten', { cls: 'red', top: 340, right: 30 });
  o.chip(t, VOLL, NEU, 'ANKUNFT', '🌕 bei Vollmond', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, NEU, ENDC, 'HEUTE', '🌑 Neumond', { cls: 'red', top: 340, right: 30 });
  if (t >= NEU + 0.5 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - NEU - 0.5) / 0.3)})">Würdest DU einsteigen? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 12</div>`);
  finishOverlay(t, o, [FG, D1, BITTE, D2, SPACE, ANK, ENDC], [LAUNCH, HIT]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
