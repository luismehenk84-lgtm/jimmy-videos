// ================= EPISODE 083: Die Minutenbank (§ 13 Abs. 2 StVO, Parkscheibe auf die nächste halbe Stunde) =================
RED = new Set(['parkscheibe', 'halbe', 'stunde', 'aufrunden', 'bank', 'jobcenter', '9:31', '13', '10', 'uhr', '29', 'geschenkt', 'gurkenglas', '400', 'kleinanzeigen', '80', 'vb', 'sonntag', '8', 'jahre', 'sonne', 'westen', 'urknall', 'verschoben', 'falsch', '20', 'universum', 'jahren', 'buchstaben']);
const HOOK = L[1], JIM0 = 5.96, BANK = 8.0, JOB = 12.32, PARKT = 13.8, PS = 17.92, ALSO = 21.12, GESCH = 23.96, GURKE = 28.0,
  EIN = 30.82, V400 = 32.7, EUR80 = 38.44, HEINZ = 41.12, ACHT = 45.96, SONNE = 48.22, VERSCH = 52.92, AMT0 = 54.74,
  ZW1 = 57.72, UNI = 59.88, ZW2 = 61.78, TERMIN = 65.66;
const QA = [73.2, 75.44, 77.62, 80.2];
const GX = 0, GZ = -1.7; // Golf parked along the road, front +x

// ================= SET: Unterwamberg, vor dem Jobcenter =================
iss.visible = false; lane.visible = false;
house(-22, -11, '#efe6d8', '#a33b2b', Math.PI, 7, 6, 3.6); house(20, -11, '#e4ecef', '#45505e', Math.PI, 7, 6, 3.8);
house(-12, 11, '#e9e4d8', '#6a4033', 0, 7, 6, 3.6); house(4, 11, '#f2e3c8', '#a33b2b', 0, 7, 6, 3.6); house(18, 11, '#efe6e0', '#45505e', 0, 7, 6, 3.6);
[[-30, -16], [30, -15], [-24, 16], [28, 17]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.4));
// Jobcenter (grey office block, front faces +z)
const JZ = -12;
const jc = new THREE.Group(); jc.position.set(0, 0, JZ); village.add(jc);
box(14, 6.4, 6, mat('#c9ccd0'), 0, 3.2, 0, jc); box(14.3, 0.3, 6.3, mat('#8a9098'), 0, 6.5, 0, jc);
for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) if (!(r === 0 && i === 4)) box(1.3, 1.1, 0.06, mat('#33475e', { r: 0.15, m: 0.4 }), -5.6 + i * 2.2, 1.7 + r * 2.6, 3.02, jc);
const door = box(1.6, 2.4, 0.06, mat('#5a6470', { r: 0.3, m: 0.5 }), 3.2, 1.2, 3.03, jc);
{ const st = canvasTex(700, 120, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 700, 120); c.fillStyle = '#c41f2c'; c.fillRect(0, 0, 18, 120); c.fillStyle = '#1d3f8f'; c.font = '900 70px IN'; c.textAlign = 'center'; c.fillText('JOBCENTER', 360, 86); });
  plane(6, 1.03, st, -1, 5.55, 3.04, 0, jc);
  const ds = canvasTex(260, 200, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 200); c.fillStyle = '#111'; c.font = '800 24px IN'; c.textAlign = 'center'; c.fillText('Ihr Termin:', 130, 50); c.fillStyle = '#e3262f'; c.font = '900 40px IN'; c.fillText('11.12.2018', 130, 110); c.fillStyle = '#111'; c.font = '800 22px IN'; c.fillText('09:30 Uhr', 130, 160); });
  plane(0.7, 0.54, ds, 3.2, 1.65, 3.07, 0, jc); }
// wall clock on the facade (hands animated)
const clk = new THREE.Group(); jc.add(clk); clk.position.set(-5.2, 5.4, 3.1);
{ const ct = canvasTex(256, 256, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#111'; c.stroke(); c.fillStyle = '#111'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillRect(128 + Math.sin(a) * 96 - 5, 128 - Math.cos(a) * 96 - 5, 10, 10); } });
  plane(1.5, 1.5, ct, 0, 0, 0, 0, clk); }
const hHand = new THREE.Group(), mHand = new THREE.Group(); clk.add(hHand); clk.add(mHand); hHand.position.z = mHand.position.z = 0.02;
box(0.07, 0.42, 0.02, mat('#111'), 0, 0.18, 0, hHand); box(0.05, 0.62, 0.02, mat('#c41f2c'), 0, 0.28, 0.01, mHand);
const setClock = (min) => { mHand.rotation.z = -min / 60 * 6.283; hHand.rotation.z = -min / 720 * 6.283; };
// parking sign: P + Parkscheibe symbol
{ const g = new THREE.Group(); g.position.set(5.5, 0, -3.4); village.add(g); cyl(0.05, 0.05, 2.8, mat('#9aa2ab', { m: 0.6 }), 0, 1.4, 0, g, 8);
  const pt = canvasTex(256, 380, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 380); c.fillStyle = '#1b5bb5'; c.fillRect(10, 10, 236, 236); c.fillStyle = '#fff'; c.font = '900 200px IN'; c.textAlign = 'center'; c.fillText('P', 128, 202); c.strokeStyle = '#111'; c.lineWidth = 6; c.strokeRect(10, 256, 236, 114); c.fillStyle = '#1b5bb5'; c.fillRect(70, 270, 116, 86); c.fillStyle = '#fff'; c.beginPath(); c.arc(128, 313, 30, 0, 7); c.fill(); c.fillStyle = '#111'; c.font = '800 22px IN'; c.fillText('2 Std.', 128, 254 + 0); });
  plane(0.9, 1.34, pt, 0, 2.5, 0.06, 0, g); }

// ================= PARKSCHEIBE TEXTURE =================
function drawDisc(c, min, big) {
  const W = 256; c.clearRect(0, 0, W, W); c.fillStyle = '#1b5bb5'; c.beginPath(); c.roundRect(4, 4, W - 8, W - 8, 22); c.fill();
  c.fillStyle = '#fff'; c.font = '900 64px IN'; c.textAlign = 'left'; c.fillText('P', 18, 66); c.font = '800 19px IN'; c.fillText('ANKUNFTSZEIT', 74, 44);
  c.beginPath(); c.arc(128, 150, 80, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#111'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillRect(128 + Math.sin(a) * 66 - 3, 150 - Math.cos(a) * 66 - 3, 6, 6); }
  const hand = (a, l, w, col) => { c.save(); c.translate(128, 150); c.rotate(a); c.fillStyle = col; c.fillRect(-w / 2, -l, w, l); c.restore(); };
  hand(min / 720 * 6.283, 42, 9, '#111'); hand(min / 60 * 6.283, 64, 6, '#c41f2c');
  const m = ((Math.round(min) % 720) + 720) % 720, hh = Math.floor(m / 60) || 12, mm = m % 60;
  c.fillStyle = '#111'; c.font = '900 30px IN'; c.textAlign = 'center'; c.fillText(`${hh}:${String(mm).padStart(2, '0')}`, 128, 198);
}
function makeDiscTex() { const t = canvasTex(256, 256, () => { }); t.userData.v = null; t.userData.set = (min) => { if (t.userData.v === min) return; t.userData.v = min; drawDisc(t.userData.g, min); t.needsUpdate = true; }; return t; }
const dashTex = makeDiscTex(), handTex = makeDiscTex(), skyTex = makeDiscTex(), spaceTex = makeDiscTex();

// ================= GOLF =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#1c2a3a', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 });
  box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g); box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  for (const z of [-0.6, 0.6]) box(0.08, 0.35, 0.08, bodyM, -1.95, 0.95, z, g);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g);
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.4 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.4 }), -2.11, 0.6, z, g); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 24, 60); c.fillStyle = '#111'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('UW-JM 1', 142, 45); });
  plane(0.55, 0.13, plate, 2.115, 0.42, 0, Math.PI / 2, g);
  box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0, g);
  for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; }
  // Parkscheibe behind the windscreen (faces +x)
  const d = plane(0.5, 0.5, dashTex, 0.72, 1.02, 0.35, Math.PI / 2, g, true); d.rotation.z = 0; d.rotation.x = 0;
  // ticket under the wiper
  const tk = new THREE.Group(); g.add(tk); tk.position.set(0.74, 0.92, -0.3);
  { const tt = canvasTex(200, 260, (c) => { c.fillStyle = '#fff6c0'; c.fillRect(0, 0, 200, 260); c.fillStyle = '#1d3f8f'; c.font = '900 22px IN'; c.fillText('ORDNUNGSAMT', 12, 34); c.fillStyle = '#111'; c.font = '800 20px IN'; c.fillText('Parkscheibe', 12, 80); c.fillText('falsch', 12, 106); c.fillStyle = '#e3262f'; c.font = '900 52px IN'; c.fillText('20 €', 12, 176); c.fillStyle = '#666'; for (let i = 0; i < 3; i++) c.fillRect(12, 200 + i * 16, 170 - i * 30, 5); });
    const p = plane(0.4, 0.52, tt, 0, 0, 0, Math.PI / 2, tk, true); p.rotation.x = 0; tk.rotation.z = 0.5; }
  return { g, tk };
}
const golf = makeGolf();

// ================= JIMMY + ASSI-REQUISITEN =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch);
  const med = cyl(0.06, 0.06, 0.02, mat('#e8c040', { r: 0.2, m: 0.95 }), 0, 0.5, 0.2, jimmy.torso, 12); med.rotation.x = Math.PI / 2; }
// Kippe hinterm Ohr
{ const c = cyl(0.014, 0.014, 0.16, mat('#f4f4f0'), 0.27, 0.06, 0.02, jimmy.head, 6); c.rotation.x = Math.PI / 2; c.rotation.z = 0.2; }
// Sonnenbrille auf dem Kopf
const sg = new THREE.Group(); jimmy.head.add(sg); sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
// Energy-Drink (right hand)
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#1a1a1a', { r: 0.25, m: 0.8 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.06, mat('#7cff2a', { r: 0.3, m: 0.4, e: '#3a8a10', ei: 0.4 }), 0, 0.02, 0, can, 12);
// Gurkenglas (left hand) full of glowing minutes
const jar = new THREE.Group(); jimmy.arms[0].add(jar); jar.position.set(0, -0.86, 0.12);
cyl(0.12, 0.12, 0.3, mat('#cfe8d8', { r: 0.05, t: 0.35 }), 0, 0, 0, jar, 16); cyl(0.125, 0.125, 0.06, mat('#2f8a3a', { m: 0.5, r: 0.4 }), 0, 0.17, 0, jar, 16);
{ const lt = canvasTex(160, 100, (c) => { c.fillStyle = '#fff4d0'; c.fillRect(0, 0, 160, 100); c.fillStyle = '#2f8a3a'; c.font = '900 26px IN'; c.textAlign = 'center'; c.fillText('GURKEN', 80, 40); c.fillStyle = '#c41f2c'; c.font = '900 22px IN'; c.fillText('MINUTEN', 80, 80); });
  plane(0.2, 0.12, lt, 0, -0.02, 0.122, 0, jar); }
const minM = new THREE.MeshBasicMaterial({ color: '#ffe066', toneMapped: false });
const mins = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 10), minM); m.position.set((rnd(i) - 0.5) * 0.16, -0.13 + Math.floor(i / 5) * 0.033, (rnd(i + 3) - 0.5) * 0.16); m.rotation.set(rnd(i + 1) * 3, 0, rnd(i + 2) * 3); jar.add(m); mins.push(m); }
const jarL = new THREE.PointLight('#ffd860', 0, 3, 1.5); jar.add(jarL);
const fillJar = (k) => { const n = Math.round(clamp(k) * mins.length); mins.forEach((m, i) => m.visible = i < n); jarL.intensity = n ? 1.5 + k * 3 : 0; };
// Parkscheibe in hand
const hdisc = new THREE.Group(); jimmy.arms[1].add(hdisc); hdisc.position.set(0, -0.8, 0.14);
{ const p = plane(0.34, 0.34, handTex, 0, 0, 0, 0, hdisc, true); p.rotation.x = -1.2; p.material.side = THREE.DoubleSide; }
// phone with listing
const phone = new THREE.Group(); jimmy.arms[1].add(phone); phone.position.set(0, -0.8, 0.14);
{ const pt = canvasTex(180, 340, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 180, 340); c.fillStyle = '#fff'; c.fillRect(8, 20, 164, 300); c.fillStyle = '#2f8a3a'; c.fillRect(8, 20, 164, 40); c.fillStyle = '#fff'; c.font = '900 18px IN'; c.fillText('INSERAT', 20, 47);
  c.fillStyle = '#ffe066'; c.beginPath(); c.arc(90, 120, 40, 0, 7); c.fill(); c.fillStyle = '#111'; c.font = '900 30px IN'; c.textAlign = 'center'; c.fillText('29', 90, 131); c.font = '800 18px IN'; c.fillText('Minuten,', 90, 195); c.fillText('kaum benutzt', 90, 220); c.fillStyle = '#e3262f'; c.font = '900 34px IN'; c.fillText('80 € VB', 90, 275); });
  box(0.13, 0.25, 0.015, mat('#111'), 0, 0, 0, phone); const p = plane(0.12, 0.23, pt, 0, 0, 0.009, 0, phone, true); phone.rotation.x = 0.9; }
// letter from the Ordnungsamt
const letter = new THREE.Group(); jimmy.arms[0].add(letter); letter.position.set(0.05, -0.85, 0.15);
{ const lt = canvasTex(220, 300, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 220, 300); c.fillStyle = '#1d3f8f'; c.font = '900 20px IN'; c.fillText('ORDNUNGSAMT', 12, 32); c.fillStyle = '#111'; c.font = '800 17px IN'; c.fillText('Parkscheibe falsch', 12, 76); c.fillStyle = '#e3262f'; c.font = '900 24px IN'; c.fillText('20,00 €', 12, 106); c.fillStyle = '#111'; c.font = '800 17px IN'; c.fillText('Universum falsch', 12, 150); c.fillStyle = '#e3262f'; c.font = '900 24px IN'; c.fillText('20,00 €', 12, 180); c.fillStyle = '#666'; for (let i = 0; i < 4; i++) c.fillRect(12, 212 + i * 18, 180 - i * 25, 5); });
  const p = plane(0.3, 0.41, lt, 0, 0, 0, 0, letter); p.rotation.x = -0.5; p.material.side = THREE.DoubleSide; }
const props0 = () => { can.visible = true; jar.visible = false; hdisc.visible = false; phone.visible = false; letter.visible = false; sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); };

// Heinz-Dieter with three small jars and a fifty+thirty
const heinz = makeHeinz();
const hj = new THREE.Group(); heinz.arms[0].add(hj); hj.position.set(0, -0.82, 0.12);
for (let i = 0; i < 3; i++) { const j = new THREE.Group(); hj.add(j); j.position.set(-0.12 + i * 0.12, 0, 0); cyl(0.05, 0.05, 0.12, mat('#cfe8d8', { r: 0.05, t: 0.4 }), 0, 0, 0, j, 10); cyl(0.052, 0.052, 0.03, mat('#2f8a3a'), 0, 0.07, 0, j, 10); const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), minM); j.add(m); }
const cash = new THREE.Group(); heinz.arms[1].add(cash); cash.position.set(0, -0.82, 0.12);
box(0.24, 0.12, 0.01, mat('#d88a3a'), 0, 0, 0, cash); box(0.24, 0.12, 0.01, mat('#4a8ad8'), 0.03, 0.03, 0.012, cash);
// Ordnungsamt officer
const amt = person({ shirt: '#22356b', pants: '#1a2440', cap: '#22356b', shoes: '#111', hivis: true });
const pen = new THREE.Group(); amt.arms[1].add(pen); pen.position.set(0, -0.8, 0.1); box(0.25, 0.32, 0.02, mat('#333'), 0, 0, 0, pen);

// west signpost + rising sun in the west
const post = new THREE.Group(); village.add(post); post.position.set(-6, 0, -4.4);
cyl(0.06, 0.06, 2.6, mat('#7a5a3a'), 0, 1.3, 0, post, 8);
{ const wt = canvasTex(400, 110, (c) => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(400, 10); c.lineTo(70, 10); c.lineTo(5, 55); c.lineTo(70, 100); c.lineTo(400, 100); c.fill(); c.fillStyle = '#111'; c.font = '900 64px IN'; c.textAlign = 'center'; c.fillText('WESTEN', 225, 80); });
  plane(1.6, 0.44, wt, -0.7, 2.3, 0.07, 0, post); }
const halo = (col) => new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, col); g.addColorStop(0.3, 'rgba(255,200,120,0.55)'); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
const wsun = new THREE.Group(); scene.add(wsun);
{ const s = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffb02a', toneMapped: false, fog: false })); wsun.add(s); const h = new THREE.Sprite(halo('rgba(255,240,200,1)')); h.scale.setScalar(60); wsun.add(h); }
// giant Parkscheibe in the sky
const skyDisc = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: skyTex, toneMapped: false, transparent: true, fog: false })); scene.add(skyDisc); skyDisc.position.set(0, 44, -75);

// ================= SPACE =================
const SY = SP.y;
const bang = new THREE.Sprite(halo('rgba(255,255,255,1)')); space.add(bang); bang.position.set(0, 30, -320);
const bangCore = new THREE.Mesh(new THREE.SphereGeometry(10, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, fog: false })); space.add(bangCore); bangCore.position.copy(bang.position);
const NB = 500, bG = new THREE.BufferGeometry(); bG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NB * 3), 3));
const bpts = new THREE.Points(bG, new THREE.PointsMaterial({ color: '#ffe8b0', size: 5, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); space.add(bpts);
function setBang(r) { const p = bG.attributes.position.array; for (let i = 0; i < NB; i++) { const th = rnd(i) * 6.283, ph = Math.acos(2 * rnd(i + 7) - 1), rr = r * (0.4 + 0.6 * rnd(i + 3)); p[i * 3] = bang.position.x + Math.sin(ph) * Math.cos(th) * rr; p[i * 3 + 1] = bang.position.y + Math.cos(ph) * rr; p[i * 3 + 2] = bang.position.z + Math.sin(ph) * Math.sin(th) * rr; } bG.attributes.position.needsUpdate = true; bang.scale.setScalar(40 + r * 1.6); bangCore.scale.setScalar(0.5 + r / 60); }
const bsign = new THREE.Group(); space.add(bsign); bsign.position.set(-70, 10, -250);
{ const st = canvasTex(512, 300, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 512, 300); c.strokeStyle = '#111'; c.lineWidth = 14; c.strokeRect(8, 8, 496, 284); c.fillStyle = '#111'; c.font = '900 60px IN'; c.textAlign = 'center'; c.fillText('URKNALL', 256, 90); c.font = '800 40px IN'; c.fillText('verschoben auf', 256, 160); c.fillStyle = '#c41f2c'; c.font = '900 78px IN'; c.fillText('10:00 UHR', 256, 255); });
  bsign.add(new THREE.Mesh(new THREE.PlaneGeometry(100, 58.6), new THREE.MeshBasicMaterial({ map: st, toneMapped: false, fog: false }))); }
const sdisc = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ map: spaceTex, toneMapped: false, transparent: true, fog: false })); space.add(sdisc); sdisc.position.set(70, 10, -250);
// giant ticket stuck on the Earth
const EC = V(0, -260, -40), ED = V(0, 0.6, 0.8).normalize();
const eTicket = new THREE.Group(); space.add(eTicket); eTicket.position.copy(EC.clone().add(ED.clone().multiplyScalar(226)));
{ const tt = canvasTex(300, 400, (c) => { c.fillStyle = '#fff6c0'; c.fillRect(0, 0, 300, 400); c.fillStyle = '#1d3f8f'; c.font = '900 32px IN'; c.fillText('ORDNUNGSAMT', 18, 50); c.fillStyle = '#111'; c.font = '800 30px IN'; c.fillText('Universum', 18, 130); c.fillText('falsch', 18, 168); c.fillStyle = '#e3262f'; c.font = '900 86px IN'; c.fillText('20 €', 18, 280); c.fillStyle = '#666'; for (let i = 0; i < 3; i++) c.fillRect(18, 320 + i * 22, 250 - i * 50, 7); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 120), new THREE.MeshBasicMaterial({ map: tt, toneMapped: false, fog: false, side: THREE.DoubleSide })); eTicket.add(m); }
eTicket.lookAt(eTicket.position.clone().add(ED).add(SP)); eTicket.rotateZ(0.12);

// ================= FRAME =================
const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
const DAY = () => { setSky('#3f86e0', '#8fc0f2', '#d8ecff'); hemi.intensity = 1.4; sun.intensity = 2.6; groundM.color.set('#6aa84f'); };
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true;
  DAY(); scene.fog.near = 45; scene.fog.far = 160;
  toScene(jimmy); stand(jimmy, GX + 1.0, -3.6, 0); props0(); fillJar(0);
  heinz.g.visible = false; amt.g.visible = false; wsun.visible = false; skyDisc.visible = false; post.visible = false;
  golf.g.visible = true; golf.g.position.set(GX, 0, GZ); golf.g.rotation.set(0, 0, 0); golf.tk.visible = false;
  dashTex.userData.set(9 * 60 + 31); handTex.userData.set(9 * 60 + 31); setClock(9 * 60 + 31 + (t - S.arrive) * 0.5);
  const swig = () => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
  const spaceSet = () => { grass.visible = false; road.visible = false; village.visible = false; space.visible = true; jimmy.g.visible = false; golf.g.visible = false;
    setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.8; sun.intensity = 3.0; earth.position.set(0, -260, -40); };
  const jx = GX + 1.0, jz = -3.6;

  if (t < HOOK) { // flash-forward: giant Parkscheibe in the sky spinning backwards, Jimmy with glowing jar
    setSky('#2a1f5a', '#c86a5a', '#ffc27a'); hemi.intensity = 1.0; sun.intensity = 1.4;
    skyDisc.visible = true; skyTex.userData.set(Math.round(600 - t * 90)); setClock(600 - t * 300);
    jar.visible = true; fillJar(1); jimmy.arms[0].rotation.set(-1.3, 0, 0.1); stand(jimmy, jx, jz, 0.25); jimmy.arms[0].rotation.set(-1.3, 0, 0.1); swig(); jimmy.head.rotation.x = -0.25;
    if (t < JIM0) shot(t, [[0, [jx + 3, 1.0, jz + 9], [0, 40, -75], 62], [JIM0, [jx + 2.5, 1.2, jz + 7], [0, 38, -75], 58]]);
    else { jimmy.head.rotation.x = 0; shot(t, [[JIM0, [jx + 0.6, 1.9, jz + 3.4], [jx - 0.1, 1.6, jz + 0.3], 40], [HOOK, [jx + 0.5, 1.9, jz + 3.0], [jx - 0.1, 1.65, jz + 0.3], 38]]); }
  } else if (t < S.legal) { // arrives at the Jobcenter, parks at 9:31
    const k = clamp((t - (S.arrive - 1.5)) / (PARKT - S.arrive + 1.0)); golf.g.position.set(lerp(GX - 30, GX, ease(k)), 0, GZ);
    if (t < PARKT) { jimmy.g.visible = false; shot(t, [[HOOK, [6, 5, 10], [0, 3, -10], 50], [PARKT, [7, 3.5, 8], [0, 1.5, -6], 46]]); }
    else { stand(jimmy, GX + 0.5, -3.3, 0.6); swig(); shot(t, [[PARKT, [GX + 3.2, 1.4, GZ + 0.4], [GX + 0.72, 1.02, GZ + 0.35], 30], [S.legal, [GX + 2.8, 1.3, GZ + 0.4], [GX + 0.72, 1.02, GZ + 0.35], 26]]); }
  } else if (t < S.jar) { // § 13: set to the next half hour → 10:00, 29 minutes gifted
    stand(jimmy, jx + 1.2, jz + 0.3, 0.2); hdisc.visible = true; can.visible = false; jimmy.arms[1].rotation.set(-1.25, 0, -0.2); jimmy.head.rotation.x = 0.35;
    const k = clamp((t - ALSO) / 1.2); handTex.userData.set(Math.round(lerp(9 * 60 + 31, 10 * 60, ease(k)))); dashTex.userData.set(10 * 60);
    if (t < GESCH) { dashTex.userData.set(Math.round(lerp(9 * 60 + 31, 10 * 60, ease(k)))); jimmy.g.visible = false; shot(t, [[S.legal, [GX + 3.0, 1.4, GZ + 0.4], [GX + 0.72, 1.02, GZ + 0.35], 28], [GESCH, [GX + 2.6, 1.3, GZ + 0.4], [GX + 0.72, 1.02, GZ + 0.35], 24]]); }
    else { jimmy.head.rotation.x = 0; jimmy.arms[1].rotation.set(-2.6, 0, -0.2); shot(t, [[GESCH, [jx + 1.6, 1.7, jz + 3.6], [jx + 1.2, 1.5, jz + 0.3], 40], [S.jar, [jx + 1.5, 1.7, jz + 3.2], [jx + 1.2, 1.55, jz + 0.3], 36]]); }
  } else if (t < S.loop) { // saves the minutes in a pickle jar
    stand(jimmy, jx, jz, 0.1); jar.visible = true; jimmy.arms[0].rotation.set(-1.35, 0, 0.15); jimmy.head.rotation.x = 0.35; fillJar(0.05 + clamp((t - GURKE) / 0.4) * 0.05);
    jimmy.arms[1].rotation.set(-1.4, 0, 0.5); can.visible = false;
    shot(t, [[S.jar, [jx + 0.4, 1.9, jz + 2.6], [jx - 0.3, 1.45, jz + 0.6], 38], [S.loop, [jx + 0.3, 1.85, jz + 2.3], [jx - 0.3, 1.4, jz + 0.7], 32]]);
  } else if (t < S.sell) { // ausparken, einparken, 400x a day (time-lapse)
    const n = (t - S.loop) * (t > V400 - 0.3 ? 6 : 0.5); const ph = n % 1; const d = Math.sin(ph * 6.283);
    golf.g.position.set(GX + d * (t > V400 - 0.3 ? 6 : 3), 0, GZ - Math.abs(d) * 0.0 + (ph > 0.1 && ph < 0.9 ? 1.6 : 0) * Math.sin(ph * 3.14));
    const dayk = 0.5 + 0.5 * Math.cos((t - S.loop) * (t > V400 - 0.3 ? 9 : 1.5)); setSky(lc('#0b1230', '#3f86e0', dayk), lc('#1c2a5a', '#8fc0f2', dayk), lc('#3a3f66', '#d8ecff', dayk)); hemi.intensity = lerp(0.5, 1.4, dayk); sun.intensity = lerp(0.3, 2.6, dayk);
    jimmy.g.visible = false; fillJar(clamp((t - S.loop) / (S.sell - S.loop)) * 0.8 + 0.1); setClock(600 + (t - S.loop) * 900);
    if (t < V400 - 0.3) shot(t, [[S.loop, [GX + 2, 6, 11], [GX, 0.5, GZ], 46], [V400 - 0.3, [GX + 1, 6.5, 12], [GX, 0.5, GZ], 46]]);
    else { stand(jimmy, GX - 6, -4.6, 0.3); jar.visible = true; fillJar(1); jimmy.arms[0].rotation.set(-1.0, 0, 0.1); swig(); shot(t, [[V400 - 0.3, [GX + 4, 9, 16], [GX - 2, 1.0, GZ - 1], 50], [S.sell, [GX + 6, 11, 18], [GX - 2, 1.0, GZ - 1], 52]]); }
  } else if (t < S.time) { // sells minutes online; Heinz-Dieter buys three for Sunday
    if (t < HEINZ) { stand(jimmy, jx, jz, 0.2); phone.visible = true; can.visible = false; jimmy.arms[1].rotation.set(-1.35, 0, -0.25); jimmy.head.rotation.x = 0.45; sg.position.set(0, 0.05, 0.25); sg.rotation.set(0, 0, 0);
      shot(t, [[S.sell, [jx + 0.6, 2.0, jz + 2.1], [jx + 0.35, 1.3, jz + 0.85], 32], [HEINZ, [jx + 0.55, 1.95, jz + 1.9], [jx + 0.35, 1.3, jz + 0.85], 28]]); }
    else { stand(jimmy, jx - 0.4, jz, 0.9); jar.visible = true; fillJar(0.8); jimmy.arms[0].rotation.set(-0.9, 0, 0.1); swig();
      heinz.g.visible = true; stand(heinz, jx + 1.1, jz + 0.1, -1.0); heinz.arms[0].rotation.set(-1.2, 0, 0); heinz.arms[1].rotation.set(-1.4, 0, 0); heinz.head.rotation.x = 0.15;
      shot(t, [[HEINZ, [jx + 0.4, 1.8, jz + 5.0], [jx + 0.4, 1.4, jz], 42], [S.time, [jx + 0.4, 1.75, jz + 4.5], [jx + 0.4, 1.4, jz], 40]]); }
  } else if (t < AMT0) {
    if (t < SONNE) { // earth missing 8 years: time-lapse, clock spins backwards
      const sp = (t - S.time); const dayk = 0.5 + 0.5 * Math.cos(sp * 7); setSky(lc('#0b1230', '#3f86e0', dayk), lc('#1c2a5a', '#8fc0f2', dayk), lc('#3a3f66', '#d8ecff', dayk)); hemi.intensity = lerp(0.5, 1.4, dayk); sun.intensity = lerp(0.3, 2.6, dayk);
      setClock(600 - sp * 2400); skyDisc.visible = true; skyTex.userData.set(Math.round(600 - sp * 200)); stand(jimmy, jx, jz, 0.3); jar.visible = true; fillJar(1); jimmy.arms[0].rotation.set(-1.2, 0, 0.1); swig(); jimmy.head.rotation.x = -0.3;
      if (t < ACHT) shot(t, [[S.time, [-2, 3, 6], [-5.2, 5.4, JZ + 3.1], 36], [ACHT, [-3, 4, 4], [-5.2, 5.4, JZ + 3.1], 28]]);
      else shot(t, [[ACHT, [jx + 3, 1.0, jz + 9], [0, 38, -75], 62], [SONNE, [jx + 2.5, 1.0, jz + 8], [0, 40, -75], 58]]);
    } else if (t < S.bang) { // the sun rises in the west
      const k = clamp((t - SONNE) / (S.bang - SONNE)); wsun.visible = true; wsun.position.set(-90, lerp(-12, 22, ease(k)), -40); post.visible = true;
      setSky(lc('#1c2a5a', '#3f6ac0', k), lc('#e07a4a', '#ffb07a', k), lc('#ffc27a', '#ffe0b0', k)); hemi.intensity = lerp(0.6, 1.2, k); sun.intensity = lerp(0.6, 2.0, k); sun.position.set(-40, 20, -10);
      stand(jimmy, -4.5, -3.4, -1.3); jimmy.head.rotation.x = -0.15; sg.position.set(0, 0.05, 0.25); sg.rotation.set(0, 0, 0); swig();
      shot(t, [[SONNE, [2, 1.6, 4], [-60, 8, -30], 44], [S.bang, [1.5, 1.8, 3.5], [-60, 12, -30], 44]]);
    } else { // big bang postponed to 10:00
      spaceSet(); spaceTex.userData.set(600); const k = clamp((t - S.bang) / (VERSCH - S.bang)); const r = t < VERSCH ? 20 + 160 * ease(k) : lerp(180, 4, ease((t - VERSCH) / 0.8));
      setBang(r); bsign.visible = sdisc.visible = t > VERSCH; earth.visible = false;
      shotS(t, [[S.bang, [0, 20, 140], [0, 30, -320], 50], [VERSCH, [0, 22, 125], [0, 25, -280], 62], [AMT0, [0, 22, 115], [0, 20, -260], 62]]); placeStars(camera.position, 1000, 1);
    }
  } else if (t < S.end) { // Ordnungsamt: Parkscheibe falsch 20 €, Universum falsch 20 €
    if (t < UNI) { amt.g.visible = true; stand(amt, GX + 2.9, -3.4, -2.2); amt.vest.visible = true; amt.arms[1].rotation.set(-1.1, 0, 0); amt.arms[0].rotation.set(-1.4, 0, -0.3); amt.head.rotation.x = 0.3;
      golf.tk.visible = t > ZW1 - 0.4; dashTex.userData.set(10 * 60);
      stand(jimmy, GX - 1.5, -3.6, 0.3); swig(); jimmy.head.rotation.x = 0;
      if (t < ZW1 - 0.4) shot(t, [[AMT0, [GX + 6, 1.8, GZ + 5], [GX + 1.5, 1.2, GZ - 0.5], 44], [ZW1 - 0.4, [GX + 5.5, 1.8, GZ + 4.5], [GX + 1.5, 1.2, GZ - 0.5], 40]]);
      else shot(t, [[ZW1 - 0.4, [GX + 2.0, 1.4, GZ - 0.6], [GX + 0.74, 0.95, GZ - 0.3], 34], [UNI, [GX + 1.8, 1.35, GZ - 0.6], [GX + 0.74, 0.95, GZ - 0.3], 30]]); }
    else { spaceSet(); eTicket.visible = t > ZW2 - 0.3; const cam = EC.clone().add(ED.clone().multiplyScalar(470));
      shotS(t, [[UNI, [cam.x - 60, cam.y + 40, cam.z + 80], [0, -150, -40], 52], [S.end, [cam.x, cam.y, cam.z], EC.clone().add(ED.clone().multiplyScalar(220)).toArray(), 50]]); placeStars(camera.position, 1000, 1); }
  } else { // Jimmy finally goes in; the appointment was 8 years ago
    setClock(9 * 60 + 30); const k = clamp((t - S.end) / (TERMIN - S.end - 0.3)); stand(jimmy, lerp(GX + 1.5, 3.2, k), lerp(-3.6, JZ + 3.8, k), Math.PI); walk(jimmy, t); jar.visible = true; fillJar(1);
    if (t > TERMIN - 0.3) { stand(jimmy, 3.2, JZ + 3.8, Math.PI); jar.visible = true; jimmy.arms[0].rotation.set(-0.3, 0, 0.1); swig(); jimmy.head.rotation.x = -0.1; }
    if (t < TERMIN - 0.3) shot(t, [[S.end, [GX + 4, 2.2, 6], [3.2, 1.5, JZ + 3], 44], [TERMIN - 0.3, [GX + 4.5, 2.0, 3], [3.2, 1.5, JZ + 3], 40]]);
    else if (t < S.quiz) shot(t, [[TERMIN - 0.3, [5.2, 1.9, JZ + 7.6], [3.0, 1.6, JZ + 3.07], 36], [S.quiz, [5.0, 1.85, JZ + 7.0], [3.0, 1.65, JZ + 3.07], 33]]);
    else { skyDisc.visible = true; skyTex.userData.set(600); stand(jimmy, GX + 1.0, -3.6, 0.2); swig(); shot(t, [[S.quiz, [2, 1.6, 6], [0, 38, -75], 62], [TIM.total, [2.5, 1.6, 7], [0, 40, -75], 62]]); }
  }
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'DIE', 'MINUTENBANK', 'PRÜFUNGSFRAGE 083', { top: 280, bSize: 52 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 1.7, JIM0, 'PARKSCHEIBE', '🕤 AUFRUNDEN ERLAUBT', { cls: 'yel', top: 470, size: 30 });
  o.chip(t, BANK, HOOK, 'JIMMY', '🏦 MACHT EINE BANK DRAUS', { cls: 'red', top: 470, size: 28 });
  o.chip(t, S.arrive + 0.2, PARKT, 'TERMIN', '🏢 JOBCENTER', { top: 240 });
  o.chip(t, PARKT + 0.4, S.legal, 'ANKUNFT', '🕤 9:31 UHR', { cls: 'red', top: 240 });
  o.para(t, S.legal + 0.3, ALSO, '§ 13 Abs. 2 StVO (sinngemäß)', 'PARKSCHEIBE', 'Einzustellen auf den Strich der halben Stunde, die dem Zeitpunkt des Anhaltens folgt.', { top: 210 });
  o.chip(t, ALSO, GESCH, 'EINSTELLEN AUF', '🕙 10:00 UHR', { cls: 'yel', top: 240 });
  o.stamp(t, GESCH, S.jar, '+29 MIN GRATIS', { left: 110, size: 50, green: true });
  o.chip(t, S.jar + 0.2, S.loop, 'SPARKONTO', '🥒 GURKENGLAS', { top: 240 });
  o.chip(t, S.loop + 0.2, V400 - 0.3, 'AUSPARKEN · EINPARKEN', '🔁 +29 MIN', { top: 240 });
  o.chip(t, V400 - 0.3, S.sell, 'PRO TAG', '🔁 × 400 = 193 STD.', { cls: 'red', top: 240, size: 30 });
  o.chip(t, S.sell + 0.2, EUR80, 'INSERAT', '📱 29 MINUTEN', { top: 240 });
  o.chip(t, EUR80, HEINZ, 'PREIS', '💶 80 € VB', { cls: 'yel', top: 240 });
  o.chip(t, HEINZ, S.time, 'HEINZ-DIETER KAUFT', '🥒×3 FÜR SONNTAG', { top: 240 });
  o.chip(t, S.time + 0.2, ACHT, 'ZEIT DER ERDE', '⏳ FEHLT', { top: 240 });
  o.stamp(t, ACHT, SONNE, '−8 JAHRE', { left: 170, size: 60 });
  o.chip(t, SONNE + 0.2, S.bang, 'SONNENAUFGANG', '🌅 IM WESTEN', { cls: 'red', top: 240 });
  o.chip(t, S.bang + 0.2, VERSCH, 'URKNALL', '💥 13,8 MRD. JAHRE ALT', { top: 240, size: 28 });
  o.stamp(t, VERSCH, AMT0, 'VERSCHOBEN', { left: 140, size: 56, blue: true });
  o.chip(t, AMT0 + 0.2, ZW1, 'ORDNUNGSAMT', '🧾 KONTROLLE', { top: 240 });
  o.chip(t, ZW1 - 0.4, UNI, 'PARKSCHEIBE FALSCH', '💶 20 €', { cls: 'red', top: 240 });
  o.chip(t, UNI + 0.2, ZW2, 'UNIVERSUM FALSCH', '🌍 …', { top: 240 });
  o.stamp(t, ZW2, S.end, 'AUCH 20 €', { left: 150, size: 60 });
  o.chip(t, S.end + 0.2, TERMIN, 'JIMMY', '🚪 GEHT ENDLICH REIN', { top: 240 });
  o.stamp(t, TERMIN, S.quiz, 'TERMIN: 2018', { left: 120, size: 56, top: 400 });
  o.quiz(t, S.quiz, 'Sie parken um 9:31. Was stellen Sie ein?', ['9:30 Uhr.', '10:00 Uhr.', 'Das Gurkenglas.', 'Den Urknall.'], QA, L[12]);
  finishOverlay(t, o, [JIM0, HOOK, PARKT, S.legal, GESCH, S.jar, S.loop, V400 - 0.3, S.sell, HEINZ, S.time, ACHT, SONNE, S.bang, AMT0, ZW1 - 0.4, UNI, S.end, TERMIN - 0.3, S.quiz], [VERSCH]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
