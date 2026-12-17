// ================= FRAME =================
const WX0 = -62, WHIT = HX - 7 - 5.8, WSTOP = HX - 2.5;
function WX(t) { if (t < WOHN) return lerp(WX0, WHIT, t / WOHN); const k = clamp((t - WOHN) / 1.3); return lerp(WHIT, WSTOP, 1 - (1 - k) * (1 - k)); }
function frame(t) {
  setSky('#4a8ad8', '#9cc6ee', '#e3eef8'); hemi.intensity = 1.35; sun.intensity = 2.2; scene.fog.near = 120; scene.fog.far = 400; grass.visible = true;
  ALL.forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); });
  WG.concat([LOCO]).forEach(wg => roofOff(wg, 0)); fam.visible = false; spot.visible = false; cookie.visible = false;
  plat.visible = false; dk.visible = false; cow.visible = false; stnPuffs.forEach(s => s.visible = false);
  sun.target.position.set(10, 0, 0); sun.position.set(25, 40, -25);
  // whale
  const wx = WX(t); whale.position.set(wx, 0, 0); whale.visible = true;
  whale.rotation.z = (t > WOHN && t < WOHN + 1.3) ? Math.sin(t * 14) * 0.025 : 0;
  // wall breaks
  wWall.visible = t < WOHN; burst(t, WOHN); wDust.forEach(s => s.visible = false); if (t > WOHN) puff(wDust, t, WOHN, V(HX - 7, 1.2, 0), 4);
  // signal blinks after WEICHE
  sigL.material.color.set(t > WEICHE && Math.floor(t * 4) % 2 ? '#ffd21a' : '#ff2a2a'); sw.rotation.z = t > WEICHE ? Math.sin((t - WEICHE) * 10) * 0.06 * Math.max(0, 1 - (t - WEICHE) / 2) : 0;
  // TV
  drawTV(t >= KANADA ? 'ca' : 'prog', t); tvGlow.intensity = 1.2;
  // family on sofa: watches TV, turns to whale at the crash, turns back
  const look = (t > WOHN + 0.3 && t < D2 + 0.4) ? -1.0 : 0;
  famP.forEach((p, i) => { p.g.visible = true; sit(p, HX - 1.4, 0.85, -4.4 + i * 1.05, Math.PI / 2); p.g.scale.setScalar(i === 2 ? 0.75 : 1); p.head.rotation.y = look * (i === 1 ? 1.2 : 1); });
  if (look) famP[2].arms[1].rotation.set(-2.6 + Math.sin(t * 12) * 0.3, 0, 0); // kid waves at whale
  famP[0].arms[0].rotation.set(-1.0, 0, 0); // holds remote
  opa.g.visible = true; sit(opa, HX + 2.4, 0.95, 3.5, Math.PI); if (t > KANADA) opa.head.rotation.y = 0.9;
  // after the crash: everybody keeps calm; at Kanada everybody leans to the TV
  if (t > KANADA) famP.forEach(p => { p.g.rotation.z = -0.08; });  else famP.forEach(p => { p.g.rotation.z = 0; });
  // passenger rides on the whale, holding the model train
  const px = wx + 1.2; sit(pax, px, 4.95, 0, Math.PI / 2); pax.g.scale.setScalar(0.9);
  pax.arms[0].rotation.set(-1.4, 0, 0.25); pax.arms[1].rotation.set(-1.4, 0, -0.25);
  if (t > MODELL - 0.2 && t < KANADA) pax.head.rotation.x = 0.55; // looks down at the model
  if (t >= KANADA) { pax.head.rotation.y = -0.6; }
  if (t > WOHN - 0.3 && t < WOHN + 0.6) pax.arms[1].rotation.set(-3.0, 0, -0.4);
  mini.position.set(pax.g.position.x + 0.5, pax.g.position.y + 0.95 * 0.9 + 0.05, 0); mini.rotation.set(0, 0, 0); placeTrain(0.9);
  if (t > MODELL && t < KANADA) mini.position.y += Math.abs(Math.sin((t - MODELL) * 6)) * 0.08;
  // whale spout soaks the family at the end
  spout.forEach(s => s.visible = false); if (t > STEHT) doSpout(t, STEHT, V(wx + 2.4, 5.0, -1.5));
  // moon rises (on sale)
  const mk = ease(clamp((t - ANK) / 2.6)); moon.visible = t > ANK - 0.5; moon.position.set(HX + 10, lerp(-14, 34, mk), 140); moon.rotation.y = Math.PI;
  moon.userData.tag.visible = t > MOND; if (t > MOND) moon.userData.tag.scale.setScalar(eob((t - MOND) / 0.35)); moon.userData.tag.rotation.z = -0.35 + Math.sin(t * 3) * 0.05;
  // camera
  const W0 = WX(0), Wd = WX(D1), Ww = WX(WEICHE);
  if (t < D1) shot(t, [[0, [W0 + 13, 13, -15], [W0 + 1, 4.5, 0], 46], [D1, [Wd + 14, 14, -16], [Wd + 1, 4.5, 0], 46]]);
  else if (t < WOHN) shot(t, [[D1, [Wd + 14, 14, -16], [Wd + 1, 4.5, 0], 46], [WEICHE, [Ww - 4, 16, -20], [Ww + 10, 2, 0], 46], [WOHN, [HX - 22, 20, -24], [HX - 4, 1.5, 0], 46]]);
  else if (t < D2) shot(t, [[WOHN, [HX - 22, 20, -24], [HX - 4, 1.5, 0], 46], [D2, [HX - 14, 22, -20], [HX, 1.5, 0], 48]]);
  else if (t < KANADA) shot(t, [[D2, [HX - 8, 15, -15], [HX + 1, 3.5, -1], 46], [MODELL, [HX - 8, 15, -9], [WSTOP + 1.5, 5.5, 0], 38], [KANADA - 0.2, [HX - 8, 15, -9], [WSTOP + 1.5, 5.5, 0], 38]]);
  else if (t < ANK) shot(t, [[KANADA - 0.2, [HX - 6, 11.5, -9.5], [HX + 4.5, 2.2, -3.2], 42], [ANK, [HX - 7, 12, -10.5], [HX + 4.5, 2.2, -3.2], 42]]);
  else if (t < ENDE) shot(t, [[ANK, [HX - 7, 12, -10.5], [HX + 4.5, 2.2, -3.2], 42], [MOND - 0.3, [HX - 6, 12, -26], [HX + 6, 16, 40], 52], [ENDE, [HX - 6, 12, -26], [HX + 4, 10, 30], 52]]);
  else shot(t, [[ENDE, [HX - 6, 14, -24], [HX, 3, 0], 50], [TOT, [HX - 16, 44, -46], [HX, 0, 6], 50]]);
  if (t > WOHN) camShake(t, WOHN, 0.5, 0.9);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const steps = [[0, 'AUF DEM WAL 🐋'], [WEICHE, 'WEICHE ⚠️'], [WOHN, 'WOHNZIMMER 🛋️'], [MODELL, 'NUR MODELL 🧸'], [KANADA, 'IN KANADA 🇨🇦'], [MOND, 'MONDABHÄNGIG 🌙']];
  let cur = steps[0], at = 0; for (const st of steps) if (t >= st[0]) { cur = st; at = st[0]; }
  const kk = at ? eob((t - at) / 0.3) : 1;
  o.h.push(`<div class="prog"><span>🚆 ZUG 404 · HAMBURG → MÜNCHEN</span><div class="tm">STATUS: <b class="r" style="display:inline-block;transform:scale(${0.8 + 0.2 * kk})">${cur[1]}</b></div></div>`);
  o.h.push(`<div class="yr"><small>TAG</small>4</div>`);
  [D1, D2].forEach((d) => { if (t >= d && t < d + 1.3) o.h.push(`<div class="ds" style="transform:translateX(-50%) scale(${eob((t - d) / 0.25)})">🔊 DURCHSAGE</div>`); });
  o.chip(t, WEICHE, WOHN, 'WEICHENSTÖRUNG', '⚠️ falsch abgebogen', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, WOHN + 0.2, D2, 'NEUER HALT', '🛋️ Wohnzimmer', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, MODELL, KANADA, 'ZUG IN DEN ARMEN', '🧸 nur Modell 1:87', { cls: 'yel', top: 340, right: 30 });
  o.chip(t, KANADA, ANK, 'ECHTER ZUG 404', '🇨🇦 Kanada (live im TV)', { cls: 'red', top: 340, right: 30 });
  o.chip(t, MOND, ENDE, 'ANKUNFT', '🌙 wenn der Mond günstig steht', { cls: 'red', top: 340, right: 30, size: 22 });
  if (t >= STEHT + 0.2 && t < ENDE + 0.4) o.h.push(`<div class="pillx" style="top:1050px;transform:scale(${eob((t - STEHT - 0.2) / 0.3)})">Modell oder echt? 👇</div>`);
  if (t >= ENDE + 0.4) o.h.push(`<div class="next" style="transform:translateX(-50%) scale(${eob((t - ENDE - 0.4) / 0.3)})">🚆 MORGEN: TAG 5</div>`);
  finishOverlay(t, o, [D1, WOHN, D2, ANK, ENDE], [WOHN, KANADA]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
