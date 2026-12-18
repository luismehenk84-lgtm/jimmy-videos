// ================= FRAME =================
const WXF = HX - 2.5, NUSE = 7, SHI = 0.45;
const BALLP = balls.map((b, i) => [V(FX - 0.3 + (rnd(i + 80) - 0.5) * 2.2, 0.18 + rnd(i + 81) * 0.25 + (i > 13 ? 0.22 : 0), FZ - 1.3 + (rnd(i + 82) - 0.5) * 1.6), 0.55 + rnd(i + 83) * 0.25]);
const WHITE = new THREE.Color('#ffffff'), WETC = new THREE.Color('#a9b9c6');
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.z = 0; p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; cow.visible = false; stnPuffs.forEach(s => s.visible = false); moon.visible = false; wWall.visible = false;
  sun.target.position.set(HX, 0, 0); sun.position.set(HX + 15, 40, -25);
  // whale stays in the living room
  const wx = WXF; whale.position.set(wx, 0, 0); whale.visible = true; whale.rotation.z = 0;
  // TV: Canada live, then World Cup 2042
  drawTV5(t >= WM ? 'wm' : 'ca', t); tvGlow.intensity = 1.2;
  // family on sofa
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); });
  famP[0].arms[0].rotation.set(-1.0, 0, 0);
  if (t > FAX && t < T7) famP.forEach((p, i) => p.head.rotation.y = 0.9); // look at the fax
  if (t > T7 && t < T7 + 1.2) famP[2].arms[1].rotation.set(-2.6 + Math.sin(t * 12) * 0.3, 0, 0);
  if (t > WM && t < SOAK) famP.forEach(p => { p.g.rotation.z = -0.08; });
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI);
  if (t > WM && t < WET + 1.5) { opa.head.rotation.y = 0.9; const c = Math.sin(t * 10) * 0.25; opa.arms[0].rotation.set(-2.9 + c, 0, 0.2); opa.arms[1].rotation.set(-2.9 - c, 0, -0.2); }
  // passenger on the whale with the 1:87 model
  const px = wx + 1.2; sit(pax, px, 4.95, 0, Math.PI / 2); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  if (t > FAX && t < T7) pax.head.rotation.y = 0.7;
  if (t > T7 && t < T7 + 1.4) { pax.arms[1].rotation.set(-3.0, 0, -0.4); }
  if (t > WET + 0.6) pax.head.rotation.x = 0.5; // sad
  mini.position.set(pax.g.position.x + 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, 0); mini.rotation.set(0, 0, 0); placeTrain(0.9);
  // fax: LED + printed train sheets
  faxLed.material.color.set(t < FAX ? '#3ad13a' : t < STAU ? (Math.floor(t * 6) % 2 ? '#3ad13a' : '#0a5a0a') : (t < T7 && Math.floor(t * 5) % 2 ? '#330000' : '#ff2020'));
  fax.position.y = (t > STAU && t < T7) ? Math.abs(Math.sin(t * 30)) * 0.05 : 0;
  sheets.forEach((s, i) => { const t0 = FAX + i * SHI; s.visible = i < NUSE && t > t0 && t < T7; if (!s.visible) return; const k = ease(clamp((t - t0) / SHI));
    const z1 = FZ - 0.95 - i * SHL * 0.98; s.rotation.set(-Math.PI / 2, 0, 0); s.position.set(FX + Math.sin(i * 1.7) * 0.06, lerp(1.2, 0.17 + i * 0.002, k), lerp(FZ - 0.5, z1, k)); });
  // paper jam: crumpled balls fly out
  balls.forEach((b, i) => { const t0 = STAU + i * 0.09; b.visible = t > t0; if (!b.visible) return; const [p1, d] = BALLP[i]; const k = clamp((t - t0) / d);
    b.position.set(lerp(FX, p1.x, k), lerp(1.35, p1.y, k) + Math.sin(k * Math.PI) * 1.4, lerp(FZ - 0.1, p1.z, k)); b.rotation.set(t * 3 + i, t * 2, 0); });
  fSmoke.forEach(s => s.visible = false); if (t > STAU) puff(fSmoke, t, STAU, V(FX, 1.5, FZ), 1.2);
  // paper wagon 7 pops up from the sheets, gets soaked by the whale and sags
  pw.visible = t > T7; pwPuffs.forEach(s => s.visible = false); if (t > T7) puff(pwPuffs, t, T7, V(PWX, 0.8, 0), 3);
  const sp = eob(clamp((t - T7) / 0.45)), wk = ease(clamp((t - WET) / 1.3));
  pw.position.set(PWX, 0.15, 0); pw.scale.set(sp, sp * lerp(1, 0.38, wk), sp); pw.rotation.set(0.05 * wk, 0, -0.1 * wk + (t > T7 && t < T7 + 0.6 ? Math.sin(t * 25) * 0.04 : 0));
  pwM.color.copy(WHITE).lerp(WETC, wk); pwEndM.color.copy(WHITE).lerp(WETC, wk);
  spout.forEach(s => s.visible = false); if (t > SOAK && t < ENDC + 0.5) doArc(t, SOAK, V(wx + 2.2, 5.0, 0), V(PWX, 1.6, 0));
  // camera
  if (t < D1) shot(t, [[0, [HX - 6, 20, -20], [HX + 1, 1.5, 0], 46], [D1, [HX - 4, 17, -16], [HX + 1.5, 1.5, 0], 46]]);
  else if (t < STAU) shot(t, [[D1, [HX - 4, 17, -16], [HX + 1.5, 1.5, 0], 46], [FAX, [HX - 1, 12, -9], [FX - 0.5, 0.6, 0.6], 44], [STAU, [HX - 1, 11, -8.5], [FX - 0.5, 0.6, 0.6], 44]]);
  else if (t < ANK) shot(t, [[STAU, [HX - 1, 11, -8.5], [FX - 0.5, 0.6, 0.6], 44], [T7, [HX - 3, 15, -10], [PWX - 0.8, 1, 0.5], 46], [ANK, [HX - 4, 15.5, -11], [PWX - 1.2, 1.2, 0.3], 46]]);
  else if (t < TVE) shot(t, [[ANK, [HX - 6, 13, -9.5], [HX + 4.5, 2.2, -3.2], 42], [TVE, [HX - 6.5, 13.5, -10], [HX + 4.5, 2.2, -3.2], 42]]);
  else if (t < ENDC) shot(t, [[TVE, [HX - 3, 15, -12], [PWX - 2.2, 2.2, 0], 46], [ENDC, [HX - 1, 13, -10], [PWX - 1.2, 1.2, 0], 44]]);
  else shot(t, [[ENDC, [HX - 6, 14, -24], [HX, 3, 0], 50], [TOT, [HX - 16, 44, -46], [HX, 0, 6], 50]]);
  if (t > T7) camShake(t, T7, 0.3, 0.6);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'IM WOHNZIMMER 🛋️'], [FAX, 'PER FAX 📠'], [STAU, 'PAPIERSTAU 📄'], [T7, 'NUR WAGEN 7'], [WM, 'NACH DER WM 2042 ⚽'], [WET, 'DURCHGEWEICHT 💦']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>5</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, FAX, STAU, 'AUS KANADA', '📠 per Fax · 412 Seiten', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, STAU, T7, 'FAXGERÄT', '📄 Papierstau', { cls: 'red', top: 340, right: 30 });
  o.chip(t, T7, REST, 'ANGEKOMMEN', '🧻 Wagen 7 (aus Papier)', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, REST, ANK, 'WAGEN 1–6', '📦 nächste Woche', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, WM, ENDC, 'ANKUNFT', '⚽ nach der WM 2042', { cls: 'red', top: 340, right: 30 });
  if (t >= WET + 0.2 && t < ENDC + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - WET - 0.2) / 0.3)})">Würdest DU einsteigen? 👇</div>`);
  if (t >= ENDC + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDC - 0.4) / 0.3)})">🚆 MORGEN: TAG 6</div>`);
  finishOverlay(t, o, [D1, D2, ANK, TVE, ENDC], [T7]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
