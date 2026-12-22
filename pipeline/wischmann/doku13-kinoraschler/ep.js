// ================= DIE WISCHMANN-DOKU 13 – DER KINO-RASCHLER =================
RED = new Set(['kino-raschler', 'langsam', '140', 'dezibel', 'leinwand', 'bonbon']);
lane.visible = false; iss.visible = false; grass.visible = false; village.visible = false; road.visible = false; space.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const GW = 17.3, GC = 19.65, AFTER = 22.4;
const CUT = { film: w(1, 0) - 0.1, bag: w(1, 3) - 0.1, rus: w(2, 0) - 0.1, stop: w(2, 5) - 0.1, out: w(2, 9) - 0.1, wm: w(3, 0) - 0.15, crowd: GC - 0.25, after: AFTER, bon: w(4, 2) - 0.1 };
const TBL = w(2, 3) + 0.05; // "140" -> blast
// ---------- hall ----------
const hall = new THREE.Group(); scene.add(hall);
const wallM = mat('#3a2228', { r: 0.95 }), dark = mat('#1a1216', { r: 1 }), seatM = mat('#b0182a', { r: 0.7 }), seatB = mat('#8a1020', { r: 0.7 }), carpet = mat('#4a1a22', { r: 1 });
box(16, 0.1, 18, carpet, 0, -0.05, -3, hall);
const SZ = -10; // screen wall
box(16, 1.2, 0.3, wallM, 0, 0.6, SZ, hall); box(3.5, 6.8, 0.3, wallM, -6.25, 4.6, SZ, hall); box(3.5, 6.8, 0.3, wallM, 6.25, 4.6, SZ, hall); box(9, 2.2, 0.3, wallM, 0, 6.9, SZ, hall);
for (const s of [-1, 1]) { box(0.2, 8, 18, wallM, s * 8, 4, -3, hall); for (let i = 0; i < 4; i++) { const l = box(0.06, 0.3, 0.5, mat('#ffcf7a', { e: '#ffb040', ei: 1.4 }), s * 7.88, 3.2, -7 + i * 3.2, hall); l.castShadow = false; } }
box(16, 0.2, 18, dark, 0, 8, -3, hall);
for (const s of [-1, 1]) { const c = box(0.9, 5.0, 0.2, mat('#9a0f20', { r: 0.9 }), s * 4.85, 3.6, SZ + 0.25, hall); for (let i = 0; i < 4; i++) box(0.05, 5.0, 0.25, mat('#6a0814'), s * 4.85 + (i - 1.5) * 0.22, 3.6, SZ + 0.26, hall); }
// stage behind the screen = the film
const film = new THREE.Group(); scene.add(film);
box(9, 0.1, 3, mat('#d9b98a'), 0, 1.15, -11.5, film);
const mkFilm = (grey) => canvasTex(900, 460, (g) => { const gr = g.createLinearGradient(0, 0, 0, 460); gr.addColorStop(0, '#ff8a3a'); gr.addColorStop(0.55, '#ffcf6a'); gr.addColorStop(0.62, '#2a6fb0'); gr.addColorStop(1, '#1a3f70'); g.fillStyle = gr; g.fillRect(0, 0, 900, 460);
  g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(450, 270, 70, Math.PI, 0); g.fill(); g.fillStyle = 'rgba(255,240,180,.6)'; for (let i = 0; i < 6; i++) g.fillRect(400 - i * 6, 300 + i * 18, 100 + i * 12, 5);
  g.fillStyle = '#1a1208'; for (const [x, s] of [[110, 1], [790, -1]]) { g.fillRect(x - 8, 150, 16, 310); for (let i = 0; i < 6; i++) { g.save(); g.translate(x, 150); g.rotate(-1.2 + i * 0.5); g.beginPath(); g.ellipse(70, 0, 80, 18, 0, 0, 6.3); g.fill(); g.restore(); } }
  if (grey) { const d = g.getImageData(0, 0, 900, 460); for (let i = 0; i < d.data.length; i += 4) { const v = (d.data[i] + d.data[i + 1] + d.data[i + 2]) / 3; d.data[i] = d.data[i + 1] = d.data[i + 2] = v * 0.7; } g.putImageData(d, 0, 0);
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(380, 150, 50, 160); g.fillRect(470, 150, 50, 160); } });
const texF = mkFilm(false), texG = mkFilm(true);
const back = plane(9, 4.6, texF, 0, 3.5, -12.9, 0, film, true);
for (const s of [-1, 1]) box(0.1, 4.6, 3, dark, s * 4.5, 3.5, -11.5, film);
const beamM = new THREE.MeshBasicMaterial({ color: '#fff2c8', transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide });
// rows of seats
const ROWZ = [-6, -4.4, -2.8, -1.2, 0.4, 2.0], ROWH = [0, 0.32, 0.64, 0.96, 1.28, 1.6];
const SX = [-6.4, -5.5, -3.7, -2.8, -1.9, -1.0, -0.1, 0.8, 1.7, 2.6, 3.5, 4.4, 5.3, 6.2];
ROWZ.forEach((z, r) => { if (ROWH[r] > 0) box(16, ROWH[r], 1.6, carpet, 0, ROWH[r] / 2, z + 0.1, hall); SX.forEach(x => { box(0.8, 0.16, 0.62, seatM, x, ROWH[r] + 0.42, z - 0.05, hall); box(0.8, 0.85, 0.14, seatB, x, ROWH[r] + 0.85, z + 0.33, hall); }); });
// back wall with projection booth window
const BZ = 3.4;
box(9.0, 8, 0.3, wallM, -3.5, 4, BZ, hall); box(3.6, 8, 0.3, wallM, 6.2, 4, BZ, hall); box(3.4, 4.4, 0.3, wallM, 2.7, 2.2, BZ, hall); box(3.4, 1.8, 0.3, wallM, 2.7, 7.1, BZ, hall);
box(3.6, 0.1, 2.6, mat('#555'), 2.7, 3.6, 4.7, hall); box(3.6, 4.6, 0.2, mat('#6a6a72'), 2.7, 5.9, 6.0, hall); box(0.2, 4.6, 2.6, mat('#5a5a62'), 0.95, 5.9, 4.7, hall); box(0.2, 4.6, 2.6, mat('#5a5a62'), 4.45, 5.9, 4.7, hall);
{ const bl = box(0.6, 0.06, 0.3, mat('#fff', { e: '#fff6dd', ei: 1.5 }), 2.7, 7.0, 4.7, hall); bl.castShadow = false; }
const proj = new THREE.Group(); hall.add(proj); proj.position.set(1.5, 4.5, 4.1);
box(0.55, 0.5, 0.9, mat('#2a2a30', { m: 0.4 }), 0, 0, 0, proj); cyl(0.12, 0.14, 0.3, mat('#111'), 0, 0.05, -0.55, proj).rotation.x = Math.PI / 2;
for (const z of [-0.25, 0.25]) { const r = cyl(0.3, 0.3, 0.05, mat('#444', { m: 0.5 }), 0, 0.6, z * 1.4, proj, 20); r.rotation.z = Math.PI / 2; }
const beam = (() => { const a = V(1.5, 4.55, 3.5), b = V(0, 3.5, -12.8); const d = b.clone().sub(a); const L2 = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 0.12, L2, 24, 1, true), beamM); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); scene.add(m); return m; })();
const sgn = (txt, sub, bg, fg) => canvasTex(640, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 640, 256); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(14, 14, 612, 228); g.fillStyle = fg; g.textAlign = 'center'; g.font = '900 96px IN'; g.fillText(txt, 320, 125, 590); g.font = '800 54px IN'; g.fillText(sub, 320, 205, 590); });
plane(1.6, 0.64, sgn('PSSST!', 'Bitte leise sein', '#111', '#ffd21a'), -6.25, 6.2, SZ + 0.17, 0, hall);
plane(1.2, 0.48, sgn('AUSGANG', '', '#1f8a4c', '#fff'), -7.85, 5.0, -7.5, Math.PI / 2, hall, true);
hall.traverse(m => { if (m.isMesh) m.castShadow = false; }); film.traverse(m => { if (m.isMesh) m.castShadow = false; });
// ---------- people ----------
const pr = person({ shirt: '#e07a1a', pants: '#3a4a6a', buzz: '#5a3a1a', brows: true, belly: 0.08 });
const actor = person({ shirt: '#1a1a1a', pants: '#1a1a1a', tie: '#b01020', buzz: '#2a1a10', brows: true, shoes: '#111' });
const actress = person({ shirt: '#c0182a', pants: '#c0182a', shoes: '#c0182a', buzz: '#e0b050' }); { const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), mat('#e0b050')); h.position.set(0, 0.3, -0.12); actress.head.add(h); }
const AUD = [[0, -2.8, '#3f8a3a', '#2a2a2a', '#c9903a'], [0, -0.1, '#2f6fc0', '#4a3a2a', '#2a1a10'], [0, 1.7, '#8a4ac0', '#333', '#e0c070'], [1, -3.7, '#c04a80', '#3a3a4a', '#6a4020'], [1, -2.8, '#e0c020', '#2a3a5a', '#1a1a1a'], [1, -1.0, '#4ab0b0', '#3a2a2a', '#8a5a2a'], [1, 0.8, '#d04a2a', '#2a2a3a', '#2a1a10'], [1, 2.6, '#5a6a8a', '#222', '#aaa'],
  [2, -1.9, '#2a8a5a', '#333', '#c9903a'], [2, -0.1, '#f0f0f0', '#2a3a5a', '#3a2a1a'], [2, 1.7, '#b03a5a', '#2a2a2a', '#1a1a1a'], [2, 3.5, '#3a5ac0', '#4a4a4a', '#6a4020'], [3, -2.8, '#c08a3a', '#2a2a2a', '#2a1a10'], [3, 0.8, '#6a3a8a', '#333', '#e0b050']];
const aud = AUD.map(([r, x, sh, pa, hair], i) => { const p = person({ shirt: sh, pants: pa, buzz: hair, glasses: i % 4 === 1 }); p.seat = [x, ROWH[r] + 0.5, ROWZ[r]]; return p; });
const PRS = [-3.7, ROWH[0] + 0.5, ROWZ[0]];
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
wm.g.rotation.order = 'YXZ';
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]);
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
// chips bag XXL
const bag = new THREE.Group(); scene.add(bag); bag.scale.setScalar(0.72);
box(0.62, 0.78, 0.22, mat('#ffd21a', { r: 0.35, m: 0.3 }), 0, 0, 0, bag);
plane(0.56, 0.6, canvasTex(280, 300, (g) => { g.fillStyle = '#ffd21a'; g.fillRect(0, 0, 280, 300); g.fillStyle = '#d7262e'; g.beginPath(); g.ellipse(140, 120, 120, 70, -0.2, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('CHIPS', 140, 140); g.fillStyle = '#111'; g.font = '900 54px IN'; g.fillText('XXL', 140, 240); g.font = '800 26px IN'; g.fillText('extra knusprig', 140, 284); }), 0, 0, 0.115, 0, bag);
const flaps = [-1, 1].map(s => { const f = new THREE.Group(); bag.add(f); f.position.set(0, 0.39, s * 0.1); box(0.62, 0.14, 0.02, mat('#e8c010', { r: 0.35, m: 0.3 }), 0, 0.07, 0, f); return f; });
const crisps = []; for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.05, 7), mat('#f0c050', { ds: true })); scene.add(c); crisps.push(c); }
// popcorn
const buckets = [0, 2, 5, 9].map(i => { const b = cyl(0.13, 0.09, 0.28, mat('#e8e8e8'), 0, 0, 0, scene, 14); for (let k = 0; k < 4; k++) { const s = box(0.06, 0.281, 0.24, mat('#d7262e'), 0, 0, 0, b); s.rotation.y = k * 0.8; s.position.set(Math.sin(k * 1.57) * 0.08, 0, Math.cos(k * 1.57) * 0.08); s.scale.set(0.5, 1, 0.3); } const top = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 6, 0, 6.3, 0, 1.4), mat('#fff6d0')); top.position.y = 0.12; b.add(top); b.owner = aud[i]; return b; });
const corn = []; for (let i = 0; i < 70; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), mat(i % 3 ? '#fff6d0' : '#f4e0a0', { flat: true })); scene.add(c); corn.push(c); }
// sound rings
const rings = []; for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 6, 48), new THREE.MeshBasicMaterial({ color: '#ffe14a', transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false })); scene.add(r); rings.push(r); }
// bonbon
const bon = new THREE.Group(); scene.add(bon);
{ const c = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), mat('#e3262f', { r: 0.2, t: 0.95 })); c.scale.set(1.3, 1, 1); bon.add(c); }
const bonEnds = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 8), mat('#ff9ec0', { r: 0.3, t: 0.8, ds: true })); e.rotation.z = s * Math.PI / 2; e.position.x = s * 0.13; bon.add(e); return e; });
// ---------- helpers ----------
function sitAt(p, s) { sit(p, s[0], s[1], s[2], Math.PI); }
function lookAtP(p, tgt, k = 1, max = 1.3) { const d = tgt.clone().sub(p.g.position); let a = Math.atan2(d.x, d.z) - p.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); p.head.rotation.y = clamp(a, -max, max) * k; }
const PRV = V(PRS[0], PRS[1] + 0.6, PRS[2]);
const WP = V(3.0, 3.6, 4.0), CAMW = V(WP.x + 1.2, WP.y + 1.6, WP.z - 4.2), wmFace = Math.atan2(1.2, -4.2);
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
const dB = (t) => t < CUT.bag ? 0 : t < CUT.rus ? Math.round(lerp(12, 74, ease((t - CUT.bag) / (CUT.rus - CUT.bag)))) : t < TBL ? Math.round(lerp(74, 118, (t - CUT.rus) / (TBL - CUT.rus))) : t < CUT.after ? 140 : t < CUT.bon ? 0 : Math.round(lerp(60, 140, ease((t - CUT.bon) / 1.2)));
const blastK = (t) => t < TBL ? 0 : Math.exp(-(t - TBL) * 1.6) * clamp((t - TBL) / 0.1);
// ================= FRAME =================
function frame(t) {
  setSky('#0a0810', '#0a0810', '#0a0810'); scene.fog.near = 60; scene.fog.far = 170; snow.visible = false; placeStars(V(0, 0, 0), 10, 0);
  hemi.color.set('#ffd9c0'); hemi.groundColor.set('#2a1a20'); hemi.intensity = 0.9; sun.intensity = 2.0; sun.color.set('#ffe9c8');
  const stopped = t >= CUT.stop; back.material.map = stopped ? texG : texF;
  const bk = blastK(t);
  film.scale.set(1 + 0.04 * bk * Math.sin(t * 50), 1 + 0.05 * bk * Math.sin(t * 43), 1);
  beamM.opacity = stopped ? 0.04 : 0.07 + 0.02 * Math.sin(t * 9);
  // audience
  aud.forEach((p, i) => { sitAt(p, p.seat); p.arms.forEach(a => a.rotation.x = -0.35); p.head.rotation.x = -0.05;
    if (t >= CUT.bag + 1.3 && t < CUT.crowd) lookAtP(p, PRV, ease((t - CUT.bag - 1.3 - (i % 4) * 0.12) / 0.4), 1.1);
    if (bk > 0.01 && t < CUT.stop) { p.torso.rotation.x = -0.3 * bk; p.head.rotation.x = -0.35 * bk + 0.05 * Math.sin(t * 60 + i) * bk; p.arms.forEach((a, j) => a.rotation.set(-0.35 - 1.6 * bk, 0, (j ? 1 : -1) * 0.9 * bk)); }
    if (t >= CUT.stop && t < CUT.crowd) { const a = ease((t - CUT.stop - i * 0.03) / 0.3); p.head.rotation.y *= 1 - a; p.head.rotation.x = -0.15 * a; if (t > CUT.out + 0.9) lookAtP(p, actor.g.position.clone().add(V(0, 1.4, 0)), 1, 1.1); }
    if (t >= CUT.after) { lookAtP(p, PRV, 1, 1.25); p.head.rotation.x = -0.05; }
  });
  buckets.forEach(b => { const s = b.owner.seat; b.visible = true; b.position.set(s[0] + 0.05, s[1] + 0.2, s[2] - 0.32); b.rotation.set(bk * 0.8, 0, 0); });
  corn.forEach((c, i) => { const q = t - TBL; c.visible = q > 0 && q < 2.4; if (!c.visible) return; const b = buckets[i % 4].position; const vx = (rnd(i) - 0.5) * 3, vy = 3 + rnd(i + 3) * 4, vz = (rnd(i + 7) - 0.5) * 3; c.position.set(b.x + vx * q, b.y + 0.15 + vy * q - 4.9 * q * q, b.z + vz * q); c.rotation.set(q * 9 + i, q * 7, 0); if (c.position.y < 0) c.visible = false; });
  // raschler
  sitAt(pr, PRS); const bp = V(PRS[0], PRS[1] + 0.28, PRS[2] - 0.42); bag.visible = true; bag.rotation.set(0, 0, 0);
  const op = ease((t - CUT.bag - 0.2) / (CUT.rus - CUT.bag - 0.4));
  flaps.forEach((f, i) => f.rotation.x = (i ? 1 : -1) * 0.7 * op);
  if (t < CUT.after) { pr.arms.forEach((a, j) => a.rotation.set(-1.0, 0, (j ? 1 : -1) * (0.15 + 0.25 * op))); pr.head.rotation.x = t < CUT.bag ? -0.1 : 0.25 * (t < CUT.stop ? 1 : 0);
    if (t >= CUT.rus && t < CUT.stop) { const sh = 0.6 + bk; bag.rotation.set(0.12 * Math.sin(t * 31) * sh, 0.1 * Math.sin(t * 23), 0.22 * Math.sin(t * 41) * sh); pr.arms.forEach((a, j) => a.rotation.z += 0.18 * Math.sin(t * 41 + j * 2)); pr.torso.rotation.z = 0.04 * Math.sin(t * 41); }
    if (t >= CUT.stop) { pr.head.rotation.x = -0.25; if (t > CUT.out + 1.0) lookAtP(pr, actor.g.position.clone().add(V(0, 1.5, 0)), ease((t - CUT.out - 1.0) / 0.5), 1.2); }
  } else { pr.arms.forEach((a, j) => a.rotation.set(-1.55, 0, (j ? 1 : -1) * 0.45)); pr.head.rotation.x = 0.15; pr.head.rotation.y = 0; bp.z = PRS[2] - 0.36; bp.y = PRS[1] + 0.18; }
  bag.position.copy(bp);
  crisps.forEach((c, i) => { const q = (t - CUT.rus - i * 0.06); c.visible = t >= CUT.rus && t < CUT.stop + 0.6 && q > 0; if (!c.visible) return; const qq = q % 1.1; const vx = (rnd(i) - 0.5) * 2.4, vy = 2 + rnd(i + 3) * 2.5, vz = -0.5 - rnd(i + 5) * 1.5; c.position.set(bp.x + vx * qq, bp.y + 0.4 + vy * qq - 4.9 * qq * qq, bp.z + vz * qq); c.rotation.set(qq * 12 + i, qq * 9, i); });
  rings.forEach((r, i) => { const per = t < TBL ? 0.7 : 0.45; const q = ((t - CUT.rus) / per + i / rings.length) % 1; r.visible = t >= CUT.rus && t < CUT.stop; if (!r.visible) return; const s = 0.3 + q * (t < TBL ? 3 : 7); r.scale.setScalar(s); r.material.opacity = 0.85 * (1 - q); r.position.set(bp.x, bp.y + 0.3, bp.z); r.lookAt(camera.position); });
  // bonbon
  bon.visible = t >= CUT.after; if (bon.visible) { const u = clamp((t - CUT.bon) / 2.2); bon.position.set(PRS[0], PRS[1] + 0.72, PRS[2] - 0.62); bon.rotation.set(0, 0, 0.1 * Math.sin(t * 3)); bonEnds.forEach((e, i) => { e.rotation.x = t * (8 + 4 * u) * (i ? 1 : -1) * (t >= CUT.bon ? 1 : 0); e.position.x = (i ? 1 : -1) * (0.13 + 0.12 * ease(u)); e.scale.setScalar(1 + 0.6 * ease(u)); }); }
  // film actors
  stand(actress, 0.85, -11.6, -Math.PI / 2); actress.g.position.y = 1.2; const lean = stopped ? clamp((CUT.stop - CUT.film) / 6) : clamp((t - CUT.film) / 6); actress.torso.rotation.x = 0.18 * lean; actress.head.rotation.x = 0.1 * lean;
  if (stopped) { actress.head.rotation.y = -0.9 * ease((t - CUT.out - 0.3) / 0.5); }
  if (t >= CUT.crowd && t < CUT.after) gestureOn(actress, t, GC + 0.15, false);
  if (t < CUT.out) { stand(actor, -0.85, -11.6, Math.PI / 2); actor.g.position.y = 1.2; actor.torso.rotation.x = 0.18 * lean; if (stopped) actor.head.rotation.y = 1.2 * ease((t - CUT.stop - 0.5) / 0.4); }
  else { const q = t - CUT.out; let x, y, z, ry;
    if (q < 0.7) { const k = ease(q / 0.7); x = -0.85; z = lerp(-11.6, -10.15, k); y = 1.2; ry = lerp(Math.PI / 2, 0, ease(q / 0.3)); }
    else if (q < 1.15) { const k = (q - 0.7) / 0.45; x = lerp(-0.85, -1.3, k); z = lerp(-10.15, -9.3, k); y = lerp(1.2, 0, k * k) + 0.6 * Math.sin(Math.PI * k); ry = 0; }
    else { const k = clamp((q - 1.15) / 1.5); x = lerp(-1.3, -4.6, ease(k)); z = lerp(-9.3, -6.05, ease(k)); y = 0; ry = k < 1 ? Math.atan2(-3.3, 3.25) : lerp(Math.atan2(-3.3, 3.25), Math.PI / 2, ease((q - 2.65) / 0.3)); }
    stand(actor, x, z, ry); actor.g.position.y = y + 0.05; if (q >= 1.15 && q < 2.65) walk(actor, t * 1.3);
    if (q >= 0.7 && q < 1.15) { actor.arms.forEach((a, j) => a.rotation.set(0, 0, (j ? 1 : -1) * 1.0)); actor.legs.rotation.x = -0.3; }
    if (q >= 2.75) { actor.arms[0].rotation.set(-1.25, 0, 0.75); actor.arms[1].rotation.set(-1.3, 0, -0.75); actor.head.rotation.x = 0.2; actor.head.rotation.y = -0.15; }
    if (t >= CUT.crowd && t < CUT.after) gestureOn(actor, t, GC, false);
  }
  // crowd gesture
  if (t >= CUT.crowd && t < CUT.after) { aud.forEach((p, i) => { p.head.rotation.y = 0; gestureOn(p, t, GC + 0.03 * (i % 5), false); }); pr.head.rotation.y = 0.6 * Math.sin(t * 3); }
  // ---- Wischmann ----
  wm.g.visible = t >= CUT.wm && t < CUT.crowd; stand(wm, WP.x, WP.z, wmFace, wm.g.visible); wm.g.position.y = WP.y + 0.05;
  gestureOn(wm, t, GW, true);
  if (t < GW) wm.head.rotation.y = -0.5 * clamp((t - CUT.wm - 0.4) / 0.6) * (1 - clamp((t - GW + 0.6) / 0.4));
  const foc = wm.g.visible ? WP.clone() : V(-2, 1, -5);
  sun.target.position.copy(foc); sun.position.copy(foc).add(wm.g.visible ? V(-2, 9, -14) : V(3, 10, -16));
  // ---------- camera ----------
  const P0 = PRS;
  if (t < CUT.film) shot(t, [[0, [2.6, 4.6, 4.6], [-1.6, 1.8, -6.5], 50], [CUT.film, [0.2, 3.7, 0.2], [-3.2, 1.2, -6.0], 46]]);
  else if (t < CUT.bag) shot(t, [[CUT.film, [0.4, 2.3, -3.0], [0, 3.3, -12], 52], [CUT.bag, [0.2, 2.4, -4.4], [0, 3.4, -12], 50]]);
  else if (t < CUT.rus) shot(t, [[CUT.bag, [-1.9, 2.1, -9.3], [-3.4, 1.2, -6.0], 44], [CUT.rus, [-2.6, 1.95, -8.8], [-3.6, 1.2, -6.0], 42]]);
  else if (t < TBL) shot(t, [[CUT.rus, [-2.8, 1.9, -8.7], [-3.6, 1.2, -6.0], 44], [TBL, [-3.0, 1.85, -8.3], [-3.6, 1.2, -6.0], 46]]);
  else if (t < CUT.stop) { shot(t, [[TBL, [0.5, 3.4, -9.4], [-1.6, 1.3, -2.5], 52], [CUT.stop, [0.3, 3.2, -9.2], [-1.6, 1.3, -2.5], 54]]); camShake(t, TBL, 0.3, 1.2); }
  else if (t < CUT.out) shot(t, [[CUT.stop, [-5.3, 2.3, -3.0], [-0.6, 3.1, -11.5], 46], [CUT.out, [-5.0, 2.2, -3.6], [-0.7, 2.9, -11.5], 44]]);
  else if (t < CUT.wm) shot(t, [[CUT.out, [1.8, 2.6, -4.0], [-0.9, 2.4, -10.5], 50], [CUT.out + 1.2, [1.4, 2.3, -4.4], [-1.5, 1.4, -8.5], 50], [CUT.wm, [-2.2, 2.0, -8.9], [-4.1, 1.3, -6.0], 44]]);
  else if (t < CUT.crowd) shot(t, [[CUT.wm, [WP.x + 3.0, WP.y + 2.2, WP.z - 8.5], [WP.x, WP.y + 1.0, WP.z], 46], [GW - 0.2, [CAMW.x, CAMW.y, CAMW.z], [WP.x - 0.2, WP.y + 1.45, WP.z], 41], [CUT.crowd, [CAMW.x - 0.1, CAMW.y, CAMW.z + 0.2], [WP.x - 0.2, WP.y + 1.48, WP.z], 40]]);
  else if (t < CUT.after) shot(t, [[CUT.crowd, [-3.0, 2.6, -9.6], [-3.0, 1.4, -3.5], 56], [CUT.after, [-3.0, 2.5, -9.4], [-3.0, 1.4, -3.5], 56]]);
  else shot(t, [[CUT.after, [-2.5, 2.0, -9.6], [-4.0, 1.35, -6.0], 46], [CUT.bon + 1.0, [-2.9, 1.8, -8.6], [-3.95, 1.3, -6.0], 42], [TOT - 1.6, [-2.95, 1.78, -8.5], [-3.95, 1.3, -6.0], 42], [TOT, [-1.6, 3.2, -9.6], [-2.6, 1.3, -4.0], 52]]);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= w(0, 5) && t < CUT.film) o.h.push(`<div class="spec" style="right:40px;transform:scale(${eob((t - w(0, 5)) / 0.3)});transform-origin:left"><div class="n">Kino-Raschler</div><div class="l">Homo knisterus maximus</div><div class="h">LEBENSRAUM: KINOSAAL 3 · REIHE 1, PLATZ 2</div></div>`);
  const pTag = (txt, a, bg = '#ffd21a', col = '#111', top = 930) => o.h.push(`<div class="tag" style="left:60px;top:${top}px;font-size:32px;background:${bg};color:${col};transform:scale(${eob((t - a) / 0.25)})">${txt}</div>`);
  const cnt = (s, bg = '#111') => o.h.push(`<div class="tag" style="right:30px;left:auto;top:240px;font-size:32px;background:${bg};color:#fff">${s}</div>`);
  if (t >= CUT.film && t < CUT.bag) pTag('🎬 Film: „Liebe am Meer“', CUT.film + 0.1);
  if (t >= CUT.bag && t < CUT.stop) { const d = dB(t); cnt(`🔊 ${d} dB`, d >= 100 ? '#e3262f' : '#111'); }
  if (t >= CUT.bag + 0.3 && t < CUT.rus) pTag('🍿 Chips XXL · 900 g', CUT.bag + 0.3);
  if (t >= TBL && t < CUT.stop) pTag('💥 lauter als ein Düsenjet', TBL + 0.05, '#e3262f', '#fff');
  if (t >= CUT.stop && t < CUT.out) cnt('⏸ FILM ANGEHALTEN', '#e3262f');
  if (t >= CUT.out + 0.2 && t < CUT.wm) pTag('🎭 Schauspieler verlässt den Film', CUT.out + 0.2, '#1d3f8f', '#fff');
  for (const g of [GW, GC]) {
    if (t >= g + 0.1 && t < g + 0.85) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.1) / 0.2)})">„HEY.“ 👉</div>`);
    if (t >= g + 1.15 && t < g + 2.0) o.h.push(`<div class="gest" style="transform:translateX(-50%)">pff pfff ✋↔️</div>`);
  }
  if (t >= CUT.bon) { const d = dB(t); cnt(`🔊 ${d} dB`, d >= 100 ? '#e3262f' : '#111'); }
  if (t >= CUT.bon + 0.6) pTag('🍬 Bonbon: einzeln verpackt', CUT.bon + 0.6, '#ff9ec0', '#111');
  if (t >= TOT - 2.4) o.h.push(`<div class="pillx" style="top:1110px;font-size:25px;transform:scale(${eob((t - TOT + 2.4) / 0.3)})">Welche Art kommt als Nächstes? 👇</div>`);
  finishOverlay(t, o, [CUT.film, CUT.bag, CUT.rus, CUT.stop, CUT.out, CUT.wm, CUT.crowd, CUT.after], [TBL]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
