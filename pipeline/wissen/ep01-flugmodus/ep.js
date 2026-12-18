// ================= WARUM EIGENTLICH? 01 – FLUGMODUS =================
RED = new Set(['flugmodus?', 'nicht.', 'funkmasten,', 'sendeleistung.', 'brummen', 'mücke', 'tower', '100', 'flugmodus.', 'akku.']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false; road.visible = false; grass.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const L0 = TIM.lines.map(l => l.start);
const CY = '#5ee0ff', ORG = '#ff9a2a';
const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false });

// ---------- world: dark tech space ----------
const floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: '#0b1426', roughness: 1 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
const grid = new THREE.GridHelper(600, 120, '#1d3a66', '#142a4c'); grid.position.y = 0.02; scene.add(grid);
const starsG = new THREE.Group(); scene.add(starsG); for (let i = 0; i < 160; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08 + rnd(i) * 0.1, 6, 4), glow('#ffffff', 0.5 + rnd(i + 3) * 0.5)); s.position.set((rnd(i * 3) - 0.5) * 300, 25 + rnd(i * 5) * 90, -60 - rnd(i * 7) * 120); starsG.add(s); }
// towers
const towers = []; for (let i = 0; i < 7; i++) { const g = new THREE.Group(); scene.add(g); const h = 9 + rnd(i) * 4;
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.9, h, 4, 1, true), new THREE.MeshStandardMaterial({ color: '#8aa4c8', wireframe: true })); leg.position.y = h / 2; g.add(leg);
  for (const y of [h * 0.55, h * 0.8]) box(1.4, 0.12, 0.12, mat('#8aa4c8'), 0, y, 0, g);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), glow('#ff3b3b')); lamp.position.y = h + 0.2; g.add(lamp); g.lamp = lamp; g.h = h;
  g.position.set(-60 + i * 20 + rnd(i + 9) * 6, 0, -25 - rnd(i + 4) * 30); towers.push(g); }
// airliner
function airliner(sc = 1) {
  const g = new THREE.Group(); scene.add(g); const wm = mat('#e9eef5', { r: 0.4, m: 0.2 });
  const fus = cyl(1.1, 1.1, 16, wm, 0, 0, 0, g, 20); fus.rotation.z = Math.PI / 2;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 12), wm); nose.scale.set(1.8, 1, 1); nose.position.x = 8; g.add(nose);
  const tailc = new THREE.Mesh(new THREE.ConeGeometry(1.1, 4, 20), wm); tailc.rotation.z = Math.PI / 2; tailc.position.x = -10; g.add(tailc);
  box(5, 0.25, 18, wm, -0.5, -0.4, 0, g); box(2.2, 0.2, 7, wm, -10.5, 0.4, 0, g); box(2.8, 4.2, 0.25, mat('#1d3f8f'), -10.6, 2.4, 0, g);
  for (const z of [-4.2, 4.2]) { const e = cyl(0.65, 0.65, 2.6, mat('#9aa6b8'), 0.6, -1.3, z, g, 14); e.rotation.z = Math.PI / 2; }
  for (let i = 0; i < 14; i++) box(0.4, 0.35, 0.05, glow('#ffe9a8'), 6 - i * 1.0, 0.35, 1.09, g);
  g.scale.setScalar(sc); return g;
}
const jet = airliner(1);
// phone
const scrOff = canvasTex(256, 512, (c, W, H) => { c.fillStyle = '#0d1b33'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = '700 26px IN'; c.fillText('9:41', 20, 40); c.fillText('📶 LTE', 150, 40); c.fillStyle = '#1b2d4f'; c.fillRect(20, 200, 216, 90); c.fillStyle = '#fff'; c.font = '800 30px IN'; c.fillText('✈  Flugmodus', 34, 256); c.fillStyle = '#555c6a'; c.beginPath(); c.roundRect(170, 300, 66, 34, 17); c.fill(); });
const scrOn = canvasTex(256, 512, (c, W, H) => { c.fillStyle = '#0d1b33'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = '700 26px IN'; c.fillText('9:41', 20, 40); c.fillStyle = ORG; c.fillText('✈', 196, 40); c.fillStyle = '#1b2d4f'; c.fillRect(20, 200, 216, 90); c.fillStyle = '#fff'; c.font = '800 30px IN'; c.fillText('✈  Flugmodus', 34, 256); c.fillStyle = ORG; c.beginPath(); c.roundRect(170, 300, 66, 34, 17); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(219, 317, 13, 0, 7); c.fill(); });
const phone = new THREE.Group(); scene.add(phone);
box(1.0, 2.0, 0.1, mat('#1a1d24', { r: 0.3, m: 0.6 }), 0, 0, 0, phone);
const scrMatOff = new THREE.MeshBasicMaterial({ map: scrOff }), scrMatOn = new THREE.MeshBasicMaterial({ map: scrOn });
const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.88), scrMatOff); screen.position.z = 0.056; phone.add(screen);
// radio rings
const rings = []; for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 64), glow(CY, 0.8)); scene.add(r); rings.push(r); }
function emit(t, center, rate, maxR, strong = false, on = true, face) {
  rings.forEach((r, i) => { const k = ((t * rate + i / rings.length) % 1); r.visible = on; if (!on) return; r.position.copy(center); r.scale.setScalar(0.3 + k * maxR); r.material.opacity = (1 - k) * (strong ? 1 : 0.6); r.material.color.set(strong ? '#9ff3ff' : CY); if (face) r.lookAt(face); });
}
// beams phone -> towers
const beams = towers.map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 1, 0)]), new THREE.LineBasicMaterial({ color: CY, transparent: true, opacity: 0.8 })); scene.add(l); return l; });
// headset
const head = new THREE.Group(); scene.add(head);
{ const band = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 10, 40, Math.PI), mat('#2a2f38', { r: 0.5, m: 0.4 })); head.add(band);
  for (const x of [-1.2, 1.2]) { const cup = cyl(0.55, 0.55, 0.45, mat('#1b1f27', { r: 0.5 }), x, -0.1, 0, head, 24); cup.rotation.z = Math.PI / 2; const pad = cyl(0.45, 0.45, 0.12, mat('#3a404c'), x * 0.82, -0.1, 0, head, 24); pad.rotation.z = Math.PI / 2; }
  const boom = cyl(0.04, 0.04, 1.6, mat('#2a2f38'), -1.15, -0.75, 0.55, head, 8); boom.rotation.x = Math.PI / 2.6; const mic = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat('#111')); mic.position.set(-1.15, -1.25, 1.2); head.add(mic); }
const buzz = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.05, 8, 48), glow('#ff4b4b', 0.9)); head.add(buzz); buzz.position.x = 1.45; buzz.rotation.y = Math.PI / 2;
// 100 phones (cabin grid)
const PH = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.9, 0.06), new THREE.MeshBasicMaterial({ color: '#2b6cff' }), 100); scene.add(PH);
{ const m = new THREE.Matrix4(); for (let i = 0; i < 100; i++) { m.makeTranslation(-9 + (i % 10) * 2, 0.6 + Math.floor(i / 10) * 1.5, -400); PH.setMatrixAt(i, m); } PH.instanceMatrix.needsUpdate = true; }
const PHR = []; for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 40), glow(CY, 0.7)); scene.add(r); PHR.push(r); }
// battery
const batt = new THREE.Group(); scene.add(batt); box(1.6, 0.8, 0.1, mat('#e8eef5'), 0, 0, 0, batt); box(0.12, 0.3, 0.1, mat('#e8eef5'), 0.86, 0, 0, batt);
const battFill = box(1.4, 0.62, 0.12, glow('#3be37a'), 0, 0, 0.02, batt);

// ================= FRAME =================
function frame(t) {
  setSky('#050a18', '#0b1730', '#13284a'); hemi.intensity = 0.9; sun.intensity = 1.6; scene.fog.near = 60; scene.fog.far = 260;
  sun.position.set(10, 30, 20); sun.target.position.set(0, 0, 0);
  const s1 = L0[1], s3 = L0[3], s4 = L0[4], s6 = L0[6], s9 = L0[9], s11 = L0[11];
  phone.visible = true; head.visible = false; batt.visible = false; PH.visible = false; PHR.forEach(r => r.visible = false); beams.forEach(b => b.visible = false); jet.visible = true;
  screen.material = t > w(0, 8) - 0.1 && t < s3 ? scrMatOn : (t >= s11 + 0.3 ? scrMatOn : scrMatOff);
  // --- A: phone in front, plane behind; toggle on "Flugmodus?"
  if (t < s3) {
    phone.position.set(0, 3.2, 4); phone.rotation.set(-0.1, Math.sin(t * 0.6) * 0.25, 0);
    jet.position.set(-30 + t * 6, 9 + Math.sin(t) * 0.3, -18); jet.rotation.set(0, 0, 0.04);
    emit(t, phone.position, 0.9, 3, false, t < w(0, 8) - 0.1 || t > s1);
    shot(t, [[0, [0, 3.4, 9.5], [0, 3.6, 0], 40], [s1, [1.5, 4.2, 12], [-2, 5, -6], 44], [s3, [2, 5, 14], [-2, 6, -10], 46]]);
  } else if (t < s4) { // B: phone searching at full power (in the plane, high up)
    phone.position.set(0, 30, 0); phone.rotation.set(0, t * 0.3, 0);
    jet.position.set(-2, 29.2, -0.2); jet.rotation.set(0, 0, 0); jet.scale.setScalar(1);
    emit(t, phone.position, 1.6, 16, true, true, V(0, 30, 60));
    shot(t, [[s3, [8, 33, 22], [0, 29, 0], 46], [s4, [14, 36, 30], [0, 28, 0], 52]]);
  } else if (t < s6) { // C: descent, reaching the ground masts, short strong pulses
    const k = clamp((t - s4) / (s6 - s4));
    const p = V(lerp(-20, 10, k), lerp(26, 9, k), -10); jet.position.copy(p); jet.rotation.set(0, 0, -0.08);
    phone.position.copy(p).add(V(2, 0.4, 1.4)); phone.rotation.set(0, 0.8, 0); phone.scale.setScalar(0.6);
    const pulse = t > w(5, 3) ? (Math.floor(t * 6) % 3 === 0) : true;
    emit(t, phone.position, t > L0[5] ? 3 : 1.4, 8, t > L0[5], pulse);
    beams.forEach((b, i) => { const tw = towers[i]; const reach = t > w(4, 7) && Math.abs(tw.position.x - p.x) < 40; b.visible = reach && (t < L0[5] || pulse); if (b.visible) { b.geometry.setFromPoints([phone.position, V(tw.position.x, tw.h + 0.2, tw.position.z)]); } tw.lamp.material.color.set(reach ? '#5ee0ff' : '#ff3b3b'); });
    shot(t, [[s4, [p.x + 18, 18, 30], [p.x, 10, -12], 50], [s6, [22, 12, 32], [6, 7, -14], 54]]);
  } else if (t < s9) { // D: pilot headset buzz
    phone.visible = false; jet.visible = false;
    head.visible = true; head.position.set(0, 3, 0); head.rotation.set(0.1, -0.5 + Math.sin(t * 0.4) * 0.1, 0);
    const bz = t > w(6, 8) - 0.2; buzz.visible = bz && Math.floor(t * 18) % 2 === 0; buzz.scale.setScalar(0.8 + Math.random() * 0.4);
    if (bz) { head.position.x = (Math.random() - 0.5) * 0.04; }
    emit(t, V(0, 3, 0), 1, 1, false, false);
    shot(t, [[s6, [0.5, 3.6, 7.5], [0, 3, 0], 38], [s9, [-0.6, 3.4, 5.8], [0, 3, 0], 34]]);
  } else if (t < s11) { // E: one phone vs. 100 phones
    phone.visible = t < L0[10]; head.visible = false; jet.visible = false;
    phone.position.set(0, 2.5, -380); phone.rotation.set(0, 0, 0); phone.scale.setScalar(1);
    emit(t, phone.position, 1, 2.4, false, t < L0[10]);
    PH.visible = t >= L0[10];
    if (PH.visible) PHR.forEach((r, i) => { const k = ((t * 1.3 + i / PHR.length * 3) % 1); r.visible = true; r.position.set(-9 + ((i * 7) % 10) * 2, 0.6 + ((i * 3) % 10) * 1.5, -399.8); r.scale.setScalar(0.3 + k * 2.2); r.material.opacity = 1 - k; });
    shot(t, [[s9, [0, 2.8, -372], [0, 2.5, -380], 40], [L0[10], [0, 2.8, -372], [0, 2.5, -380], 40], [L0[10] + 0.8, [0, 7.4, -380], [0, 7.4, -400], 48], [s11, [0, 7.4, -382], [0, 7.4, -400], 50]]);
  } else { // F: airplane mode ON -> silence + battery
    phone.position.set(-0.9, 3.0, 4); phone.rotation.set(-0.05, 0.25, 0); phone.scale.setScalar(1); jet.visible = true; jet.position.set(-40 + t * 3, 12, -30);
    emit(t, phone.position, 1, 3, false, t < s11 + 0.3);
    batt.visible = t > L0[12]; batt.position.set(0.75, 3.0, 4.3); batt.scale.setScalar(0.65); const bk = clamp((t - L0[12]) / 1.4); battFill.scale.x = 0.35 + 0.65 * bk; battFill.position.x = -0.7 * (1 - (0.35 + 0.65 * bk));
    shot(t, [[s11, [0, 3.2, 12.5], [0, 3.0, 4], 40], [TOT, [0, 3.2, 11.6], [0, 3.0, 4], 38]]);
  }
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function wave(t, noise) { let d = ''; for (let i = 0; i <= 120; i++) { const x = i * 5.5; const y = Math.sin(i * 0.25 + t * 8) * 22 * (1 - noise * 0.3) + (noise ? (Math.random() - 0.5) * 120 * noise * (Math.floor(t * 18 + i * 0.3) % 2) : 0); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; }
function ov(t) {
  const o = makeOverlay();
  const s1 = L0[1], s3 = L0[3], s4 = L0[4], s6 = L0[6], s9 = L0[9], s11 = L0[11];
  if (t < s3) o.h.push(`<div class="qh" style="opacity:${t < 0.25 ? t / 0.25 : 1}"><small>WARUM EIGENTLICH?</small>Warum muss dein Handy in den Flugmodus?</div>`);
  if (t >= s1 && t < s3) o.h.push(`<div class="lab" style="left:120px;top:560px;transform:scale(${eob((t - s1) / 0.3)})">Navigation &amp; Steuerung: nicht gefährdet ✓</div>`);
  if (t >= w(3, 9) && t < s4) { const k = clamp((t - w(3, 9)) / 0.8); o.h.push(`<div class="lab" style="left:60px;top:300px">📶 Sendeleistung <span style="display:inline-block;width:${Math.round(220 * k)}px;height:16px;background:#ff4b4b;margin-left:10px;vertical-align:middle"></span> MAX</div>`); }
  if (t >= w(4, 9) && t < s6) o.h.push(`<div class="lab" style="left:60px;top:300px">📡 Funkmast erreicht</div>`);
  if (t >= s6 && t < s9) {
    const noise = t > w(6, 8) - 0.2 ? 1 : 0;
    o.h.push(`<svg style="position:absolute;left:30px;top:820px" width="660" height="160" viewBox="0 -80 660 160"><path d="${wave(t, noise)}" fill="none" stroke="${noise ? '#ff4b4b' : '#5ee0ff'}" stroke-width="4"/></svg>`);
    o.h.push(`<div class="lab" style="left:40px;top:300px">🎧 Cockpit-Headset</div>`);
    if (t >= w(7, 2)) o.h.push(`<div class="lab" style="left:420px;top:300px;border-color:#ff4b4b">🦟 bzzz…</div>`);
    if (t >= w(8, 6)) o.h.push(`<div class="lab" style="left:40px;top:380px">🗼 TOWER: „Sinken Sie auf drei… <span style="color:#ff4b4b">bzzz</span>…“</div>`);
  }
  if (t >= s9 && t < s11) { const many = t >= L0[10]; const n = many ? Math.min(100, Math.round(1 + 99 * clamp((t - L0[10]) / 0.8))) : 1; o.h.push(`<div class="big" style="top:270px">${n} 📱</div>`); }
  if (t >= s11 && t < TOT) o.h.push(`<div class="lab" style="left:200px;top:300px;border-color:#ff9a2a">✈ Flugmodus: AN</div>`);
  if (t >= L0[12] + 0.6) o.h.push(`<div class="end">Welche Alltagsregel sollen wir als Nächstes erklären? 👇</div>`);
  finishOverlay(t, o, [], []);
}

window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
