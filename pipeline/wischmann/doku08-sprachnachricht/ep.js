// ================= DIE WISCHMANN-DOKU 08 – DER SPRACHNACHRICHTEN-ROMANSCHREIBER =================
RED = new Set(['sprachnachrichten-romanschreiber', 'kurz', '3', 'wochen', '1', 'hörbuch-charts', 'senden', 'sprachnachricht']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false; village.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 14.25, GC = 16.60;
const CUT = { b: w(1, 0) - 0.1, lapse: w(2, 0) - 0.1, air: w(2, 5) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: 19.30 };
const TSEND = w(4, 2), TNEW = w(4, 5);
// ---------- street ----------
const town = new THREE.Group(); scene.add(town);
box(600, 0.04, 8, mat('#4a4d52', { r: 0.95 }), 150, 0.02, 5.5, town).castShadow = false;            // road
box(600, 0.16, 6, mat('#b9b3a8', { r: 0.95 }), 150, 0.08, -1.0, town).castShadow = false;          // sidewalk (bus stop side)
box(600, 0.16, 6, mat('#b9b3a8', { r: 0.95 }), 150, 0.08, 12.5, town).castShadow = false;          // far sidewalk
for (let x = -60; x < 400; x += 6) box(3, 0.05, 0.2, mat('#f2f2f2'), x, 0.05, 5.5, town).castShadow = false;
const HC = ['#e9d8b8', '#d9b4a0', '#c9d6c2', '#e6e0d0', '#bcc9d8', '#e4c38c'], RC = ['#8a3a2a', '#5a4a3e', '#6b2f2a', '#444a55'];
for (let i = 0; i < 44; i++) { const x = -40 + i * 9; house(x, -9, HC[i % 6], RC[i % 4], Math.PI, 8, 6, 3.6 + (i % 3) * 1.4, town); if (i % 2) house(x + 3, 20, HC[(i + 2) % 6], RC[(i + 1) % 4], 0, 8, 6, 3.6 + (i % 2) * 1.6, town); }
// bus shelter
const shel = new THREE.Group(); scene.add(shel); shel.position.set(0, 0.16, -2.6);
box(7, 0.12, 2.2, mat('#2a2f36'), 0, 2.6, 0.2, shel); box(7, 2.5, 0.06, mat('#bfe0f0', { r: 0.05, m: 0.2 }), 0, 1.3, -0.85, shel);
for (const x of [-3.4, 3.4]) box(0.1, 2.6, 0.1, mat('#2a2f36'), x, 1.3, 1.1, shel);
box(4, 0.1, 0.5, mat('#6b4a2e'), 0, 0.5, -0.5, shel);
const hTex = canvasTex(128, 128, (g) => { g.fillStyle = '#ffd21a'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#2f9a4a'; g.lineWidth = 8; g.stroke(); g.fillStyle = '#2f9a4a'; g.font = '900 80px IN'; g.textAlign = 'center'; g.fillText('H', 64, 92); });
cyl(0.05, 0.05, 3.2, mat('#888'), 4.2, 1.6, 1.4, shel, 8); plane(0.7, 0.7, hTex, 4.2, 3.2, 1.45, 0, shel);
// ---------- the Romanschreiber ----------
const guy = person({ shirt: '#3fa0a8', pants: '#2a3a5a', comb: '#3a2a1c', shoes: '#fafafa' }); guy.g.rotation.order = 'YXZ';
const phone = box(0.1, 0.03, 0.19, mat('#111', { r: 0.3 }), 0, -0.8, 0.06, guy.arms[1]);
const beardG = new THREE.Group(); guy.head.add(beardG); beardG.position.set(0, -0.16, 0.2);
const beard = box(0.3, 1, 0.12, mat('#5a3e28', { r: 1 }), 0, -0.5, 0, beardG);
const GX = 0, GZ = 0.3;
// waiting people at the bus stop
const WAIT = []; [[-2.6, -1.4], [-1.6, -1.9], [1.7, -1.5], [2.7, -1.9], [-3.4, -0.6], [3.5, -0.5]].forEach(([x, z], i) => {
  const p = person({ shirt: ['#e3262f', '#7a3ab0', '#f08a2a', '#2f9a4a', '#1d6fd0', '#6b4a2e'][i], pants: ['#2a2a2a', '#3a4a6a', '#2a2a2a', '#555'][i % 4], comb: ['#111', '#c9a06a', '#3a2a1c', '#888'][i % 4], shoes: '#222', stache: i === 3 ? '#555' : null }); p.g.rotation.order = 'YXZ';
  const bd = box(0.26, 1, 0.1, mat(['#888', '#bbb'][i % 2], { r: 1 }), 0, -0.5, 0, (() => { const gg = new THREE.Group(); p.head.add(gg); gg.position.set(0, -0.16, 0.2); return gg; })());
  WAIT.push({ p, x, z, bd, ph: rnd(i + 30) }); });
// ---------- the voice message waveform (grows out of the phone along the street) ----------
const WV = []; const WVM = mat('#25d366', { e: '#25d366', ei: 0.6 });
for (let i = 0; i < 520; i++) { const h = 0.25 + Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.31) * 0.5) * 1.1; const b = box(0.3, h, 0.3, WVM, 0.9 + i * 0.6, 2.6, 0.9); b.castShadow = false; WV.push(b); }
const wvLen = (t) => { if (t < 0.6) return 0; if (t < CUT.lapse) return lerp(0, 26, (t - 0.6) / (CUT.lapse - 0.6)); if (t < CUT.air) return lerp(26, 90, ease((t - CUT.lapse) / (CUT.air - CUT.lapse))); return lerp(90, 520, ease(clamp((t - CUT.air) / 2.6))); };
// ---------- Hörbuch-Charts billboard ----------
const bb = new THREE.Group(); scene.add(bb); bb.position.set(150, 0, -14); bb.scale.setScalar(1.6);
for (const x of [-8, 8]) box(0.6, 14, 0.6, mat('#555'), x, 7, 0, bb);
const bbTex = canvasTex(1024, 512, (g) => { g.fillStyle = '#111'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#ffd21a'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('🎧 HÖRBUCH-CHARTS', 512, 90);
  g.font = '900 230px IN'; g.fillText('#1', 230, 330); g.fillStyle = '#fff'; g.font = '900 54px IN'; g.textAlign = 'left'; g.fillText('„Wann trifft', 420, 230); g.fillText(' man sich?“', 420, 295);
  g.fillStyle = '#25d366'; g.font = '800 40px IN'; g.fillText('Sprachnachricht · 504 Std.', 420, 370); g.fillStyle = '#bbb'; g.font = '700 34px IN'; g.textAlign = 'center'; g.fillText('ungekürzt · gelesen vom Absender', 512, 470); });
plane(20, 10, bbTex, 0, 16, 0.35, 0, bb, true); box(20.6, 10.6, 0.5, mat('#222'), 0, 16, 0, bb);
// ---------- Wischmann on the kiosk across the street ----------
const kiosk = new THREE.Group(); scene.add(kiosk); kiosk.position.set(-6, 0.16, 11.5);
box(3, 2.6, 2.6, mat('#e8e2d4'), 0, 1.3, 0, kiosk); box(3.3, 0.15, 2.9, mat('#c0392b'), 0, 2.67, 0, kiosk);
const kTex = canvasTex(512, 128, (g) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#fff'; g.font = '900 80px IN'; g.textAlign = 'center'; g.fillText('KIOSK', 256, 96); });
plane(2.8, 0.7, kTex, 0, 2.0, -1.31, Math.PI, kiosk);
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const WP = V(-6, 2.91, 11.5);
const CAMW = V(-3.4, 4.6, 7.3);
const wmFace = Math.atan2(CAMW.x - WP.x, CAMW.z - WP.z);

// generic gesture on any person (timings from Luis' clip: Hey 0.10–0.70, pff 1.17, pfff 1.60–1.95)
function gestureOn(p, t, g0, withProps) {
  const k = t - g0; if (withProps) { lips.visible = false; thumb.visible = false; }
  if (k < 0) return 'pre';
  if (k < 0.85) { if (withProps) thumb.visible = true; const e = ease((k - 0.02) / 0.2); p.arms[0].rotation.set(0, 0, -1.25 * e); p.head.rotation.y = -0.35 * e; return 'he'; }
  if (k < 2.15) { // flat hand up in front of the face, swinging right-left-right-left while whistling
    const e = ease((k - 0.85) / 0.25); p.head.rotation.y = -0.35 * (1 - e); if (withProps) lips.visible = k > 1.05;
    const sw = k > 1.1 ? Math.sin((k - 1.1) * 2 * Math.PI * 1.9) * 0.38 * clamp((2.1 - k) / 0.12) : 0;
    p.arms[0].rotation.set(lerp(0, -1.95, e), lerp(0, -0.4, e), lerp(-1.25, 0.32, e) + sw); return 'wisch'; }
    const e = ease((k - 2.15) / 0.35); p.arms[0].rotation.set(lerp(-1.95, 0, e), lerp(-0.4, 0, e), lerp(0.32, 0, e)); return 'poker';
}
// time-lapse progress (0 before, 1 after the 3 weeks)
const lapseK = (t) => clamp((t - CUT.lapse) / (w(2, 4) - CUT.lapse + 0.3));
// recording timer in seconds
function recSec(t) {
  if (t < 0.3) return 0;
  if (t < CUT.lapse) return (t - 0.3) * (t < CUT.b ? 3 : 40);
  if (t < CUT.air) return lerp((CUT.lapse - 0.3) * 40, 1814400, Math.pow(lapseK(t), 1.6));
  return 1814400 + (t - CUT.air) * 7;
}
const fmt = (s) => { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = s % 60; return (h ? h.toLocaleString('de-DE') + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0'); };
// ================= FRAME =================
function frame(t) {
  const aerial = t >= CUT.air && t < CUT.wm;
  const lk = lapseK(t), lapsing = t >= CUT.lapse && t < CUT.air;
  // day/night flicker during the time-lapse
  const night = lapsing ? 0.5 + 0.5 * Math.sin((t - CUT.lapse) * 20) : 0;
  setSky(lc('#7fa8d6', '#0c1430', night), lc('#bcd3ea', '#1c2850', night), lc('#e6eef6', '#2a3560', night));
  hemi.intensity = lerp(1.6, 0.5, night); sun.intensity = lerp(2.0, 0.3, night); grass.visible = true; stars.visible = false;
  scene.fog.near = aerial ? 200 : 60; scene.fog.far = aerial ? 900 : 300;
  sun.target.position.set(aerial ? 90 : 0, 0, 0); sun.position.copy(sun.target.position).add(V(10, 40, 22));
  if (lapsing) letItSnow(t, V(0, 0, 3), 12); else snow.visible = false;
  // waveform
  const L = wvLen(t >= CUT.after && t < TSEND ? CUT.air + 3 : t);
  const sent = t >= TSEND;
  WV.forEach((b, i) => { const vis = sent ? (t >= TNEW && i < (t - TNEW) * 6) : i < L; const big = aerial ? 1 + clamp((b.position.x - 8) / 30) * 3 : 1; b.visible = vis && !(t >= CUT.wm && t < CUT.after); b.scale.set(big, (0.8 + 0.25 * Math.sin(t * 9 + i)) * big, big); if (sent && t < TNEW) b.visible = false; });
  // the guy: holds the phone flat in front of his mouth
  stand(guy, GX, GZ, 0); guy.arms[1].rotation.set(-1.55, 0, -0.45); guy.head.rotation.x = 0.05;
  guy.mouth.scale.y = 1 + 1.6 * Math.abs(Math.sin(t * 11)) * (t < TSEND || t > TNEW ? 1 : 0);
  if (t >= TSEND - 0.1 && t < TSEND + 0.6) { guy.arms[1].rotation.set(-1.3, 0, -0.2); guy.arms[0].rotation.set(-1.3, 0, 0.5); }
  const bl = t < CUT.lapse ? 0.02 : lerp(0.02, 1.25, lk); beardG.scale.y = bl; beard.visible = bl > 0.05;
  // waiting people: get older too, then the mass gesture
  WAIT.forEach((s, i) => { stand(s.p, s.x, s.z, 0.15 * (s.x > 0 ? -1 : 1)); s.bd.parent.scale.y = t < CUT.lapse ? 0.02 : lerp(0.02, 0.6 + 0.5 * s.ph, lk); s.bd.visible = t >= CUT.lapse;
    s.p.head.rotation.y = (s.x > 0 ? 0.5 : -0.5); s.p.arms[0].rotation.set(0, 0, -0.1); s.p.arms[1].rotation.set(0, 0, 0.1);
    if (t >= CUT.crowd && t < CUT.after) { s.p.head.rotation.y = 0; s.p.g.rotation.y = 0; gestureOn(s.p, t, GC + s.ph * 0.08, false); } });
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm || t < CUT.lapse; stand(wm, WP.x, WP.z, t >= CUT.wm && t < CUT.crowd ? wmFace : Math.PI - 0.4, wm.g.visible); wm.g.position.y = WP.y;
  wm.arms[0].rotation.set(0, 0, 0);
  const gs = gestureOn(wm, t, GW, true);
  // ---------- camera ----------
  if (t < CUT.b) shot(t, [[0, [-1.6, 1.9, 5.2], [0.1, 1.5, 0], 40], [CUT.b, [-1.2, 1.8, 4.3], [0.1, 1.55, 0], 36]]);
  else if (t < CUT.lapse) shot(t, [[CUT.b, [4, 3.2, 9], [8, 2.2, 0], 50], [CUT.lapse, [6, 4.0, 12], [14, 2.2, 0], 54]]);
  else if (t < CUT.air) shot(t, [[CUT.lapse, [0.4, 2.2, 7.5], [0, 1.5, -0.5], 46], [CUT.air, [0.4, 2.0, 6.2], [0, 1.4, -0.5], 40]]);
  else if (t < CUT.wm) shot(t, [[CUT.air, [-6, 14, 24], [30, 2, 0], 50], [w(2, 10), [40, 30, 50], [110, 10, -8], 52], [CUT.wm, [70, 34, 56], [150, 18, -12], 48]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [CAMW.x - 0.4, CAMW.y + 0.1, CAMW.z - 0.6], [WP.x, WP.y + 1.3, WP.z], 42], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x, WP.y + 1.42, WP.z], 34], [CUT.crowd, [CAMW.x + 0.1, CAMW.y, CAMW.z + 0.2], [WP.x, WP.y + 1.45, WP.z], 31]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [0, 2.3, 7.4], [0, 1.4, -1], 46], [CUT.after, [0, 2.2, 6.8], [0, 1.4, -1], 44]]);
  else shot(t, [[CUT.after, [-1.8, 1.9, 5.0], [0.1, 1.4, 0], 40], [TOT, [-1.3, 1.8, 3.9], [0.1, 1.45, 0], 34]]);
  ov(t, gs); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.b) o.h.push(`<div class="spec" style="transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n" style="font-size:27px">Sprachnachrichten-Romanschreiber</div><div class="l">Vocalis interminabilis</div><div class="h">LEBENSRAUM: BUSHALTESTELLE · WHATSAPP</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  const recOn = t < CUT.wm || (t >= CUT.after && t < TSEND);
  if (recOn && t >= 0.3) o.h.push(`<div class="tag" style="right:50px;left:auto;top:1090px;font-size:36px;background:#25d366;color:#fff">🎙️ ${fmt(recSec(t >= CUT.after ? CUT.wm : t))}</div>`);
  if (t >= w(1, 5) && t < CUT.lapse) pTag('💬 Geplant: 3 Sekunden', w(1, 5));
  if (t >= CUT.lapse && t < CUT.air) pTag(`📅 Tag ${Math.max(1, Math.round(lapseK(t) * 21))} der Sprachnachricht`, CUT.lapse, '#1d3f8f', '#fff');
  if (t >= w(2, 6) && t < CUT.wm) pTag('🎧 Hörbuch-Charts: Platz 1', w(2, 6), '#ffd21a', '#111');
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= TSEND && t < TNEW) pTag('✅ Gesendet · 504 Std.', TSEND, '#25d366', '#fff');
  if (t >= TNEW) { pTag('🎙️ „Ist sie angekommen?“', TNEW, '#fff', '#111'); o.h.push(`<div class="tag" style="right:50px;left:auto;top:1020px;font-size:36px;background:#25d366;color:#fff">🎙️ ${fmt((t - TNEW) * 2)}</div>`); }
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.b, CUT.lapse, CUT.air, CUT.wm, CUT.crowd, CUT.after], []);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
